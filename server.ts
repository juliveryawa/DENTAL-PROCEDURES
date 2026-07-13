/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import fs from "fs";

// Load environment variables
dotenv.config();

function extractLinkToFillId(url: string): string | null {
  if (!url) return null;
  
  // 1. Prioritize explicit LinkToFill / Project / Editor numeric IDs (8 to 15 digits)
  const projectIdMatch = url.match(/[?&](projectId|selectItemId|id|signature_request_id)=(\d{8,15})/i);
  if (projectIdMatch && projectIdMatch[2]) {
    return projectIdMatch[2];
  }

  // Match /editor/12345678
  const editorMatch = url.match(/\/editor\/(\d{8,15})/i);
  if (editorMatch && editorMatch[1]) {
    return editorMatch[1];
  }

  // Match /signature_requests/12345678
  const segmentMatch = url.match(/\/signature_requests?\/(\d{8,15})/i);
  if (segmentMatch && segmentMatch[1]) {
    return segmentMatch[1];
  }

  // 2. Fall back to hash parameters if no numeric ID is found
  // Match hash parameter (e.g. #dcc8fc01dda94656a9448b775a3f0b9d)
  const hashMatch = url.match(/#([a-fA-F0-9]{32})/);
  if (hashMatch && hashMatch[1]) {
    return hashMatch[1];
  }

  const hashGenericMatch = url.match(/#(\w{8,40})/);
  if (hashGenericMatch && hashGenericMatch[1]) {
    return hashGenericMatch[1];
  }

  // Match requestHash parameter
  const requestHashMatch = url.match(/[?&]requestHash=([a-fA-F0-9]{32})/i);
  if (requestHashMatch && requestHashMatch[1]) {
    return requestHashMatch[1];
  }

  // 3. Fall back to any alphanumeric ID matching parameters
  const idParamMatch = url.match(/[?&](id|signature_request_id|projectId)=(\w+)/i);
  if (idParamMatch && idParamMatch[2]) {
    return idParamMatch[2];
  }
  
  // Match any editor/abc segment
  const anyEditorMatch = url.match(/\/editor\/(\w+)/i);
  if (anyEditorMatch && anyEditorMatch[1]) {
    return anyEditorMatch[1];
  }
  
  // Match any signature_requests/abc segment
  const anySegmentMatch = url.match(/\/signature_requests?\/(\w+)/i);
  if (anySegmentMatch && anySegmentMatch[1]) {
    return anySegmentMatch[1];
  }
  
  // Generic numeric sequence of 8-15 digits
  const genericNumericMatch = url.match(/\b(\d{8,15})\b/);
  if (genericNumericMatch && genericNumericMatch[1]) {
    return genericNumericMatch[1];
  }

  // Generic alphanumeric sequence of 8-15 characters
  const genericMatch = url.match(/\b(\w{8,15})\b/);
  if (genericMatch && genericMatch[1]) {
    return genericMatch[1];
  }
  
  return null;
}

async function fetchPdfFillerToken(clientId: string, clientSecret: string, debugObj: any): Promise<string | null> {
  const endpoints = [
    "https://api.pdffiller.com/v1/oauth/token",
    "https://oauth.airslate.com/external/oauth2/token",
    "https://api.pdffiller.com/oauth/token"
  ];

  const basicAuthToken = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  for (const url of endpoints) {
    try {
      console.log(`[OAuth] Trying to get token from ${url} with client_id: ${clientId}`);
      
      const requests = [
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json"
          },
          body: new URLSearchParams({
            grant_type: "client_credentials",
            client_id: clientId,
            client_secret: clientSecret
          }).toString()
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            grant_type: "client_credentials",
            client_id: clientId,
            client_secret: clientSecret
          })
        },
        {
          headers: {
            "Authorization": `Basic ${basicAuthToken}`,
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json"
          },
          body: new URLSearchParams({
            grant_type: "client_credentials"
          }).toString()
        }
      ];

      for (let i = 0; i < requests.length; i++) {
        const reqConfig = requests[i];
        const response = await fetch(url, {
          method: "POST",
          headers: reqConfig.headers,
          body: reqConfig.body
        });

        if (response.ok) {
          const data: any = await response.json();
          if (data && data.access_token) {
            console.log(`[OAuth] Successfully fetched access token from ${url} (method ${i})`);
            return data.access_token;
          }
        } else {
          const errText = await response.text();
          debugObj[`oauth_err_${url.replace(/\//g, '_')}_method_${i}`] = {
            status: response.status,
            text: errText
          };
        }
      }
    } catch (e: any) {
      debugObj[`oauth_exc_${url.replace(/\//g, '_')}`] = e.message;
    }
  }
  return null;
}

const app = express();

async function startServer() {

  app.use(express.json());

  // API Routes
  app.all("/api/health", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // Append data to Google Sheets
  app.post("/api/sheets/append", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const { name, email, services, signed } = req.body;
      
      // Explicitly restrict access to only these emails
      const allowedEmails = ['marketing@8pm.biz', 'julivermagayon12@gmail.com', 'fijo.angelo@gmail.com'];
      if (email && !allowedEmails.includes(email.toLowerCase())) {
        return res.status(403).json({ error: "Access Denied: Your Google account is not authorized to submit data to this spreadsheet." });
      }

      const SPREADSHEET_ID = '1nlW4FsIXY28IWofdC4i1sj1-pl3k2skOGSv-WLE-kcg';

      const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/Sheet1!A1:append?valueInputOption=USER_ENTERED`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": authHeader
        },
        body: JSON.stringify({
          values: [[name, email, services, signed]]
        })
      });

      if (!response.ok) {
        const errData = await response.text();
        console.error("Sheets API Error:", errData);
        return res.status(response.status).json({ error: errData });
      }

      const data = await response.json();
      res.json(data);
    } catch (e: any) {
      console.error("Error appending to sheets:", e);
      res.status(500).json({ error: e.message });
    }
  });

  // Check PDF Filler Signature Completion Status
  app.all("/api/check-pdffiller-status", async (req, res) => {
    try {
      const email = (req.query.email || req.body?.email) as string || '';
      const name = (req.query.name || req.body?.name) as string || '';
      const documentUrl = (req.query.documentUrl || req.body?.documentUrl) as string || '';
      const serviceName = (req.query.serviceName || req.body?.serviceName) as string || '';

      if (!documentUrl) {
        return res.status(400).json({ 
          completed: false, 
          error: "Document URL is required" 
        });
      }

      const linkToFillId = extractLinkToFillId(documentUrl);
      if (!linkToFillId) {
        return res.status(400).json({ 
          completed: false, 
          error: "Could not extract a valid PDF Filler Document/LinkToFill ID from the provided URL" 
        });
      }

      let accessToken = process.env.PDFFILLER_ACCESS_TOKEN || '';
      const debugInfo: any = {};
      
      // Collect available env keys for debugging (no values logged for security)
      const envKeys = Object.keys(process.env).filter(k => 
        k.toUpperCase().includes("PDFFILLER") || 
        k.toUpperCase().includes("CLIENT") || 
        k.toUpperCase().includes("SECRET") ||
        k.toUpperCase().includes("TOKEN")
      );
      debugInfo.availableEnvKeys = envKeys;

      // Find client id / secret in environment
      const clientId = process.env.PDFFILLER_CLIENT_ID || process.env.CLIENT_ID || process.env.PDFFILLER_SECRET_ID || process.env.SECRET_ID;
      const clientSecret = process.env.PDFFILLER_CLIENT_SECRET || process.env.CLIENT_SECRET || process.env.PDFFILLER_SECRET_KEY || process.env.SECRET_KEY || process.env.PDFFILLER_SECRET || process.env.SECRET;

      if (clientId && clientSecret) {
        debugInfo.foundCredentials = { clientId: clientId.substring(0, 5) + "..." };
        console.log(`[OAuth] Found Client ID and Client Secret. Attempting to exchange for a new access token...`);
        const fetchedToken = await fetchPdfFillerToken(clientId, clientSecret, debugInfo);
        if (fetchedToken) {
          accessToken = fetchedToken;
          debugInfo.tokenSource = "oauth_exchange";
        } else {
          console.error(`[OAuth] Failed to exchange Client Credentials for token. Will fall back to PDFFILLER_ACCESS_TOKEN.`);
          debugInfo.tokenSource = "fallback_static_token_after_failed_oauth";
        }
      } else {
        debugInfo.tokenSource = "static_token";
      }

      // Clean token (remove surrounding quotes if present)
      accessToken = accessToken ? accessToken.replace(/^"|"$/g, '').trim() : '';

      // If the API credential is not configured, report the error so the UI can offer
      // a friendly mock/simulation option for local testing and developer previews.
      if (!accessToken || accessToken.trim() === "" || accessToken.trim() === "YOUR_ACCESS_TOKEN") {
        return res.json({
          completed: false,
          error: "PDFFILLER_ACCESS_TOKEN and Client Credentials are not configured.",
          unconfigured: true,
          linkToFillId,
          serviceName,
          debug: debugInfo
        });
      }

      console.log(`Checking PDF Filler API for ID: ${linkToFillId}, Email: ${email}, Name: ${name}`);

      let isCompleted = false;
      let matchedSigner: any = null;
      let matchedDoc: any = null;

      const cleanEmail = email ? email.trim().toLowerCase() : "";
      const cleanName = name ? name.trim().toLowerCase() : "";

      // 1. Try V2 Signature Request check
      try {
        const v2Response = await fetch(`https://api.pdffiller.com/v2/signature_requests/${linkToFillId}`, {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Accept": "application/json"
          }
        });
        if (v2Response.ok) {
          const v2Data = await v2Response.json();
          debugInfo.v2 = v2Data;
          try {
            fs.writeFileSync(path.join(process.cwd(), "src", "pdffiller_debug_v2.json"), JSON.stringify(v2Data, null, 2));
          } catch (e) {
            console.error("Failed to write v2 debug info", e);
          }

          if (v2Data.status === "completed" || v2Data.status === "done" || v2Data.status === "signed") {
            isCompleted = true;
          }

          const signers = Array.isArray(v2Data.signers) ? v2Data.signers : [];
          for (const s of signers) {
            const sEmail = s.email ? s.email.trim().toLowerCase() : "";
            const sName = s.name ? s.name.trim().toLowerCase() : "";
            const sStatus = s.status ? s.status.trim().toLowerCase() : "";

            const emailMatches = cleanEmail && sEmail === cleanEmail;
            const nameMatches = cleanName && sName.includes(cleanName);

            if (emailMatches || nameMatches) {
              matchedSigner = s;
              if (sStatus === "signed" || sStatus === "completed" || sStatus === "done") {
                isCompleted = true;
              }
              break;
            }
          }
        } else {
          const errText = await v2Response.text();
          debugInfo.v2Error = errText;
        }
      } catch (e: any) {
        debugInfo.v2Exception = e.message;
      }

      // 2. Try V1 LinkToFill Filled Document check
      try {
        const v1Response = await fetch(`https://api.pdffiller.com/v1/link_to_fill/${linkToFillId}/filled_document`, {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${accessToken}`,
            "Accept": "application/json"
          }
        });
        if (v1Response.ok) {
          const v1Data = await v1Response.json();
          debugInfo.v1 = v1Data;
          try {
            fs.writeFileSync(path.join(process.cwd(), "src", "pdffiller_debug_v1.json"), JSON.stringify(v1Data, null, 2));
          } catch (e) {
            console.error("Failed to write v1 debug info", e);
          }

          const filledDocs = Array.isArray(v1Data)
            ? v1Data
            : (v1Data.results || v1Data.items || []);

          for (const doc of filledDocs) {
            const docEmail = doc.email ? doc.email.trim().toLowerCase() : "";
            const docName = doc.name ? doc.name.trim().toLowerCase() : "";
            const docStatus = doc.status ? doc.status.trim().toLowerCase() : "";
            const docIsCompleted = doc.is_completed === true;

            const emailMatches = cleanEmail && docEmail === cleanEmail;
            const nameMatches = cleanName && docName.includes(cleanName);

            if (emailMatches || nameMatches) {
              matchedDoc = doc;
              if (docStatus === "completed" || docStatus === "done" || docIsCompleted) {
                isCompleted = true;
              }
              break;
            }
          }
        } else {
          const errText = await v1Response.text();
          debugInfo.v1Error = errText;
        }
      } catch (e: any) {
        debugInfo.v1Exception = e.message;
      }

      // 3. Save combined debug file
      try {
        fs.writeFileSync(path.join(process.cwd(), "src", "pdffiller_combined_debug.json"), JSON.stringify({
          isCompleted,
          cleanEmail,
          cleanName,
          debugInfo
        }, null, 2));
      } catch (e) {
        console.error("Failed to write combined debug info", e);
      }

      return res.json({
        completed: isCompleted,
        checkedAt: new Date().toISOString(),
        linkToFillId,
        details: matchedSigner ? {
          source: "v2_signature_request",
          email: matchedSigner.email,
          name: matchedSigner.name,
          status: matchedSigner.status
        } : (matchedDoc ? {
          source: "v1_link_to_fill",
          email: matchedDoc.email,
          name: matchedDoc.name,
          status: matchedDoc.status
        } : { status: "not_found", debug: debugInfo })
      });

    } catch (error: any) {
      console.error("Error in check-pdffiller-status endpoint:", error);
      return res.status(500).json({
        completed: false,
        error: error.message || "Internal Server Error"
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

export { app };
