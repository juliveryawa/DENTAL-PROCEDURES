import { jsPDF } from 'jspdf';
import { PatientInfo, SignedConsentRecord } from '../types';

/**
 * Generates the Smile Dental Care high-resolution logo as a base64 PNG data URL.
 * Designed to exactly match the hand-drawn-style smiling tooth logo provided.
 */
export function getSmileDentalLogoBase64(): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.clearRect(0, 0, 400, 400);

  // Stroke styling for natural sketchy charcoal lines
  ctx.strokeStyle = '#1e293b'; // Slate-800
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Tooth outline path
  ctx.beginPath();
  ctx.moveTo(200, 85);

  // Left crown peak
  ctx.bezierCurveTo(160, 55, 110, 70, 115, 125);
  // Left side neck
  ctx.bezierCurveTo(118, 170, 135, 195, 145, 240);
  // Left root tip
  ctx.bezierCurveTo(148, 255, 155, 275, 162, 275);
  ctx.bezierCurveTo(170, 275, 174, 255, 178, 230);
  // Bifurcation between roots (bottom-center arch)
  ctx.bezierCurveTo(182, 210, 218, 210, 222, 230);
  // Right root tip
  ctx.bezierCurveTo(226, 255, 230, 275, 238, 275);
  ctx.bezierCurveTo(245, 275, 252, 255, 255, 240);
  // Right side neck
  ctx.bezierCurveTo(265, 195, 282, 170, 285, 125);
  // Right crown peak
  ctx.bezierCurveTo(290, 70, 240, 55, 200, 85);

  ctx.closePath();
  
  // Fill inside with pure white
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.stroke();

  // Draw the happy smile curve inside the tooth
  ctx.beginPath();
  ctx.moveTo(158, 140);
  ctx.bezierCurveTo(175, 195, 225, 195, 242, 140);
  ctx.stroke();

  // Draw end-dimples of the smile
  ctx.beginPath();
  ctx.moveTo(158, 140);
  ctx.lineTo(153, 130);
  ctx.moveTo(242, 140);
  ctx.lineTo(247, 130);
  ctx.stroke();

  // Draw "SMILE" text below the tooth (elegant serif font)
  ctx.fillStyle = '#0f172a'; // Slate-900
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SMILE', 200, 325);

  // Draw "DENTAL CARE" beneath "SMILE" with generous letter-spacing
  ctx.fillStyle = '#64748b'; // Slate-500
  ctx.font = 'bold 16px "Inter", "Helvetica Neue", Arial, sans-serif';
  
  const text = 'DENTAL CARE';
  const spacing = 8;
  let totalWidth = 0;
  for (let i = 0; i < text.length; i++) {
    totalWidth += ctx.measureText(text[i]).width;
    if (i < text.length - 1) totalWidth += spacing;
  }
  
  let currentX = 200 - totalWidth / 2;
  for (let i = 0; i < text.length; i++) {
    ctx.fillText(text[i], currentX + ctx.measureText(text[i]).width / 2, 368);
    currentX += ctx.measureText(text[i]).width + spacing;
  }

  return canvas.toDataURL('image/png');
}

/**
 * Generates the Smile Dental Care icon (tooth with smile only, no text) as a base64 PNG data URL.
 */
export function getSmileDentalIconBase64(): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.clearRect(0, 0, 200, 200);

  ctx.strokeStyle = '#1e293b'; // Slate-800
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Tooth path centered at X=100, Y=100
  ctx.beginPath();
  ctx.moveTo(100, 45);

  ctx.bezierCurveTo(75, 25, 43, 35, 47, 75);
  ctx.bezierCurveTo(49, 105, 60, 122, 67, 150);
  ctx.bezierCurveTo(69, 160, 73, 172, 78, 172);
  ctx.bezierCurveTo(83, 172, 85, 160, 88, 143);
  ctx.bezierCurveTo(90, 130, 110, 130, 112, 143);
  ctx.bezierCurveTo(115, 160, 117, 172, 122, 172);
  ctx.bezierCurveTo(127, 172, 131, 160, 133, 150);
  ctx.bezierCurveTo(140, 122, 151, 105, 153, 75);
  ctx.bezierCurveTo(157, 35, 125, 25, 100, 45);

  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.stroke();

  // Draw the happy smile curve
  ctx.beginPath();
  ctx.moveTo(74, 85);
  ctx.bezierCurveTo(85, 120, 115, 120, 126, 85);
  ctx.stroke();

  // Draw dimples
  ctx.beginPath();
  ctx.moveTo(74, 85);
  ctx.lineTo(71, 79);
  ctx.moveTo(126, 85);
  ctx.lineTo(129, 79);
  ctx.stroke();

  return canvas.toDataURL('image/png');
}

// Helper to generate a mock IP address
export function getMockIPAddress(): string {
  return '198.162.14.' + Math.floor(Math.random() * 254 + 1);
}

// Helper to generate a unique cryptographic-like SHA256-ish document hash
export function generateVerificationHash(patientName: string, email: string): string {
  const data = `${patientName}-${email}-${Date.now()}-${Math.random().toString(36).substring(2)}`;
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  const hex = Math.abs(hash).toString(16).toUpperCase();
  const randHex = Math.floor(Math.random() * 100000).toString(16).toUpperCase();
  return `SEC-SHA-${hex.substring(0, 4)}-${hex.substring(4, 8)}-${randHex.padStart(4, '0')}`;
}

/**
 * Formats any date string (ISO, YYYY-MM-DD, or MM/DD/YYYY) into a highly
 * understandable and readable "Month DD, YYYY" format (e.g. "June 26, 2026").
 */
export function formatFriendlyDate(dateStr: string | undefined): string {
  if (!dateStr) return '';
  const cleanStr = dateStr.trim();
  if (!cleanStr) return '';

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  try {
    // 1. Check if it's already in MM/DD/YYYY format
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(cleanStr)) {
      const parts = cleanStr.split('/');
      const mm = parseInt(parts[0], 10) - 1;
      const dd = parseInt(parts[1], 10);
      const yyyy = parseInt(parts[2], 10);
      if (mm >= 0 && mm < 12 && dd > 0 && dd <= 31) {
        return `${months[mm]} ${dd}, ${yyyy}`;
      }
    }

    // 2. Handle YYYY-MM-DD (with optional time like T00:00:00)
    const datePart = cleanStr.split('T')[0];
    if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
      const parts = datePart.split('-');
      const yyyy = parseInt(parts[0], 10);
      const mm = parseInt(parts[1], 10) - 1; // 0-indexed
      const dd = parseInt(parts[2], 10);
      if (mm >= 0 && mm < 12 && dd > 0 && dd <= 31) {
        return `${months[mm]} ${dd}, ${yyyy}`;
      }
    }

    // 3. Fallback using JS Date
    const d = new Date(cleanStr);
    if (!isNaN(d.getTime())) {
      // Use UTC if no "T" to prevent timezone shift, else use local
      if (cleanStr.includes('T')) {
        return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
      } else {
        return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
      }
    }
  } catch (e) {
    console.error("Error formatting date:", e);
  }

  return cleanStr;
}

interface GeneratePDFParams {
  documentId: string;
  patientInfo: PatientInfo;
  signedConsents: SignedConsentRecord[];
  verificationHash: string;
  timestamp: string;
}

export function downloadConsentPDF({
  documentId,
  patientInfo,
  signedConsents,
  verificationHash,
  timestamp,
}: GeneratePDFParams): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2; // 170mm

  // Colors (RGB)
  const primaryColor = [13, 148, 136]; // Teal-600
  const secondaryColor = [15, 23, 42]; // Slate-900
  const neutralDark = [51, 65, 85]; // Slate-700
  const neutralLight = [248, 250, 252]; // Slate-50
  const borderMuted = [226, 232, 240]; // Slate-200

  // Helper: Draw standard header on pages
  const drawPageHeader = () => {
    // Top Clinic Band
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, pageWidth, 5, 'F');

    // Draw small brand icon
    const iconImg = getSmileDentalIconBase64();
    if (iconImg) {
      doc.addImage(iconImg, 'PNG', margin, 7, 11, 11);
    }

    // Header logo & text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text('DENTAL PROCEDURES', margin + 14, 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text('Patient Intake & Secure Digital E-Consent Registry', margin + 14, 18);

    // Document ID right-aligned
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.text(`REG ID: ${documentId}`, pageWidth - margin, 14, { align: 'right' });

    // Date right-aligned
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(`Date Signed: ${formatFriendlyDate(timestamp)}`, pageWidth - margin, 18, { align: 'right' });

    // Line separator
    doc.setDrawColor(borderMuted[0], borderMuted[1], borderMuted[2]);
    doc.setLineWidth(0.3);
    doc.line(margin, 21, pageWidth - margin, 21);
  };

  // Helper: Draw standard footer (called at the end for all pages)
  const drawPageFooter = (pageNumber: number, totalPages: number) => {
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.25);
    doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184); // grey
    doc.text('DENTAL PROCEDURES', margin, pageHeight - 10);
  };

  // ==================== PAGE 1: DEMOGRAPHICS & CLINICAL INTAKE HISTORY ====================
  // Helper to format dates cleanly using the friendly format
  const formatDate = (dateStr: string | undefined): string => {
    return formatFriendlyDate(dateStr);
  };

  // Helper to draw an elegant form field with underline and soft peach highlight
  const drawUnderlineField = (
    label: string,
    value: string | undefined,
    x: number,
    y: number,
    fieldWidth: number,
    labelOffset: number = 0
  ) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 41, 59);
    doc.text(label, x, y);

    const labelW = labelOffset || (doc.getTextWidth(label) + 1.5);
    const startX = x + labelW;
    const endX = x + fieldWidth;

    // Underline
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.15);
    doc.line(startX, y + 0.6, endX, y + 0.6);

    // Peach highlight & value
    if (value && value.trim()) {
      doc.setFillColor(254, 237, 222); // Elegant peach color from image
      doc.rect(startX + 0.5, y - 3.3, (endX - startX) - 1, 3.8, 'F');
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42); // slate 900
      
      const maxW = (endX - startX) - 3;
      let text = value;
      if (doc.getTextWidth(text) > maxW) {
        while (text.length > 3 && doc.getTextWidth(text + '...') > maxW) {
          text = text.substring(0, text.length - 1);
        }
        text += '...';
      }
      doc.text(text, startX + 2, y - 0.5);
    }
  };

  // Helper to draw Married Checkboxes
  const drawMarriedCheckbox = (x: number, y: number, marriedValue: string | undefined) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 41, 59);
    doc.text('Married:', x, y);

    const checkY = y - 3.2;
    doc.setDrawColor(71, 85, 105);
    doc.setLineWidth(0.2);

    // Yes Checkbox
    const yesBoxX = x + 15;
    doc.rect(yesBoxX, checkY, 3.5, 3.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(15, 23, 42);
    doc.text('Yes', yesBoxX + 5, y - 0.4);

    // No Checkbox
    const noBoxX = x + 28;
    doc.rect(noBoxX, checkY, 3.5, 3.5);
    doc.text('No', noBoxX + 5, y - 0.4);

    // Fill Checked
    if (marriedValue?.toLowerCase() === 'yes') {
      doc.setFillColor(255, 120, 50); // Orange check
      doc.rect(yesBoxX + 0.6, checkY + 0.6, 2.3, 2.3, 'F');
    } else if (marriedValue?.toLowerCase() === 'no') {
      doc.setFillColor(255, 120, 50); // Orange check
      doc.rect(noBoxX + 0.6, checkY + 0.6, 2.3, 2.3, 'F');
    }
  };

  const p1Margin = 15;
  const p1Width = 180; // 210 - 30

  // 1. Draw Tooth Logo & Office Banner
  const logoImg = getSmileDentalLogoBase64();
  if (logoImg) {
    doc.addImage(logoImg, 'PNG', 105 - 12.5, 4, 25, 25);
  }

  // 2. Title "Patient Information"
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(15, 23, 42);
  doc.text('Patient Information', 105, 33.5, { align: 'center' });

  // 3. Sub-header & Date
  doc.setFont('helvetica', 'oblique');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Please print clearly.', p1Margin, 40.5);

  const formattedDate = formatDate(timestamp);
  drawUnderlineField('Date:', formattedDate, 148, 40.5, 47, 10);

  // 4. Section 1 Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Patient Information', p1Margin, 48);

  // Patient Info Fields
  let yCursor = 54;
  
  // Name & DOB
  drawUnderlineField('Name:', patientInfo.fullName, p1Margin, yCursor, 110, 12);
  drawUnderlineField('Date of Birth:', formatDate(patientInfo.dob), p1Margin + 115, yCursor, 65, 22);

  yCursor += 7;
  // Address
  drawUnderlineField('Address:', patientInfo.address, p1Margin, yCursor, p1Width, 15);

  yCursor += 7;
  // City, Zip Code, Gender, Married
  drawUnderlineField('City:', patientInfo.city || '', p1Margin, yCursor, 55, 10);
  drawUnderlineField('Zip Code:', patientInfo.zipCode || '', p1Margin + 59, yCursor, 34, 16);
  drawUnderlineField('Gender:', patientInfo.gender || '', p1Margin + 97, yCursor, 30, 14);
  drawMarriedCheckbox(p1Margin + 131, yCursor, patientInfo.married);

  yCursor += 7;
  // Cell Phone, Home Phone
  drawUnderlineField('*Cell Phone:', patientInfo.phone, p1Margin, yCursor, 86, 20);
  drawUnderlineField('Home Phone:', patientInfo.homePhone || '', p1Margin + 90, yCursor, 90, 21);

  yCursor += 7;
  // E-mail Address
  drawUnderlineField('*E-mail Address:', patientInfo.email, p1Margin, yCursor, p1Width, 26);

  yCursor += 7;
  // Pharmacy, Employer
  drawUnderlineField('*Pharmacy & Location:', patientInfo.pharmacy || '', p1Margin, yCursor, 96, 36);
  drawUnderlineField('Employer:', patientInfo.employer || '', p1Margin + 100, yCursor, 80, 16);

  // 5. Section 2: Responsible Party/Insurance Subscriber
  yCursor += 11;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Responsible Party/Insurance Subscriber', p1Margin, yCursor);
  
  yCursor += 4.5;
  doc.setFont('helvetica', 'oblique');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('(if minor, or if you are under spouse\'s insurance policy)', p1Margin, yCursor);

  yCursor += 5.5;
  // Name, Relation
  drawUnderlineField('Name:', patientInfo.subscriberName || '', p1Margin, yCursor, 100, 12);
  drawUnderlineField('Relationship to Patient:', patientInfo.subscriberRelation || '', p1Margin + 104, yCursor, 76, 35);

  yCursor += 7;
  // DOB, ID, Employer
  drawUnderlineField('Date of Birth:', formatDate(patientInfo.subscriberDob) || '', p1Margin, yCursor, 46, 21);
  drawUnderlineField('Insurance ID Number:', patientInfo.subscriberId || '', p1Margin + 50, yCursor, 65, 33);
  drawUnderlineField('Employer:', patientInfo.subscriberEmployer || '', p1Margin + 119, yCursor, 61, 16);

  yCursor += 7;
  // Address, City, Zip
  drawUnderlineField('Address:', patientInfo.subscriberAddress || '', p1Margin, yCursor, 90, 15);
  drawUnderlineField('City:', patientInfo.subscriberCity || '', p1Margin + 94, yCursor, 44, 10);
  drawUnderlineField('Zip Code:', patientInfo.subscriberZip || '', p1Margin + 142, yCursor, 38, 16);

  // 6. Section 3: Getting to know you
  yCursor += 11;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('3. Getting to know you...', p1Margin, yCursor);

  yCursor += 6;
  drawUnderlineField('How did you hear about us?', patientInfo.howHearAboutUs || '', p1Margin, yCursor, p1Width, 54);
  
  yCursor += 7;
  drawUnderlineField('When was your last dental visit?', patientInfo.dentalLastVisit || '', p1Margin, yCursor, p1Width, 47);
  
  yCursor += 7;
  drawUnderlineField('What treatment was performed?', patientInfo.dentalTreatmentPerformed || '', p1Margin, yCursor, p1Width, 46);

  // 7. Section 4: Emergency Contact
  yCursor += 11;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('4. Emergency Contact', p1Margin, yCursor);

  yCursor += 6;
  drawUnderlineField('Name:', patientInfo.emergencyName, p1Margin, yCursor, 100, 12);
  drawUnderlineField('Telephone:', patientInfo.emergencyPhone, p1Margin + 104, yCursor, 76, 18);

  // 8. Section 5: Consent Paragraph
  yCursor += 11;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  const legalHeading = '5. We submit claims to your insurance company as courtesy, but the patient is ultimately responsible for all dental expenses. I hereby authorize the payment of the insurance benefits directly to our clinic, which otherwise is payable to me. I understand that I am financially responsible for any charges not covered by this authorization. I authorize our clinic to release any information relating to dental claims.';
  const legalLines = doc.splitTextToSize(legalHeading, p1Width);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  legalLines.forEach((line: string, index: number) => {
    doc.text(line, p1Margin, yCursor + (index * 3.6));
  });

  yCursor += (legalLines.length * 3.6) + 3;

  // Draw Signature Line exactly like form
  const sigLineW = 140;
  const sigStartX = p1Margin + 20;
  doc.setDrawColor(120, 120, 120);
  doc.setLineWidth(0.2);
  doc.line(sigStartX, yCursor + 6, sigStartX + sigLineW, yCursor + 6);
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('(Signature of the Insured)', 105, yCursor + 9.5, { align: 'center' });

  // Embed E-Signature!
  const targetConsent = signedConsents.find(c => c.consentId === 'financial') || signedConsents.find(c => c.consentId === 'general') || signedConsents[0];
  const sigData = targetConsent?.signature;
  if (sigData) {
    if (sigData.type === 'drawn' && sigData.dataUrl) {
      // Handdrawn signature
      try {
        doc.setFillColor(254, 237, 222); // peach highlight under signature as well!
        doc.rect(sigStartX + 10, yCursor - 3, sigLineW - 20, 8.5, 'F');
        doc.addImage(sigData.dataUrl, 'PNG', 105 - 20, yCursor - 3.5, 40, 9);
      } catch (e) {
        console.error('Error drawing signature on Page 1:', e);
      }
    } else if (sigData.type === 'typed' && sigData.typedName) {
      // Typed signature
      doc.setFillColor(254, 237, 222); // peach highlight
      doc.rect(sigStartX + 10, yCursor - 3, sigLineW - 20, 8.5, 'F');
      doc.setFont('times', 'italic');
      doc.setFontSize(12);
      doc.setTextColor(10, 30, 130); // Royal blue ink!
      doc.text(sigData.typedName, 105, yCursor + 2.5, { align: 'center' });
    }
  }


  // ==================== PAGE 2: MEDICAL HISTORY FORM ====================
  doc.addPage();

  // Title "Medical History"
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(15, 23, 42);
  doc.text('Medical History', 105, 18, { align: 'center' });

  // Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(51, 65, 85);
  doc.text('22. Please check each box, Yes or No, if the patient has ever had any illness or conditions listed below.', p1Margin, 25);

  // Conditions list
  const col1 = [
    "AIDS/HIV", "Arthritis", "Cancer", "Dizzy Spells", "Heart Bypass",
    "Hepatitis", "Jaundice", "Lung Disease", "Rheumatic Fever", "Tuberculosis"
  ];
  const col2 = [
    "Allergies", "Artificial Joint", "Chemotherapy", "Emphysema", "Fever Blisters",
    "Heart Murmr", "High Bond Pressure", "Kidney Disease", "Radiation Therapy", "Thyroid Problems"
  ];
  const col3 = [
    "Anemia", "Asthma", "Cold Sores", "Epilepsy", "Glaucoma",
    "Heart problems", "HIV Positive", "Liver Problems", "Psychiatric Treatment", "Stroke"
  ];
  const col4 = [
    "Angina", "Bleeding Disorders", "Diabetes", "Emotional Disorder", "Heart Attack",
    "Heart Surgeries", "Immunosuppressed", "Low Blood Pressure", "Nervous/Mental Disorder", "Venereal Disease (STD)"
  ];

  let yGridStart = 31;
  const colXCoords = [15, 60, 105, 150];
  
  // Column titles "Y/N"
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  colXCoords.forEach(cx => {
    doc.text('Y/N', cx, yGridStart);
  });

  let rowY = yGridStart + 4;
  for (let i = 0; i < 10; i++) {
    colXCoords.forEach((cx, colIdx) => {
      doc.setDrawColor(100, 116, 139);
      doc.setLineWidth(0.2);
      
      // Yes box
      doc.rect(cx, rowY - 2.8, 3.2, 3.2);
      // No box
      doc.rect(cx + 4.5, rowY - 2.8, 3.2, 3.2);

      // Label text
      let label = '';
      if (colIdx === 0) label = col1[i];
      else if (colIdx === 1) label = col2[i];
      else if (colIdx === 2) label = col3[i];
      else if (colIdx === 3) label = col4[i];

      // Draw check if yes/no selected
      const condVal = patientInfo.medConditions?.[label] || '';
      if (condVal === 'yes') {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6.5);
        doc.setTextColor(10, 30, 130); // Royal blue ink for filled value
        doc.text('X', cx + 0.6, rowY - 0.4);
      } else if (condVal === 'no') {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6.5);
        doc.setTextColor(10, 30, 130); // Royal blue ink for filled value
        doc.text('X', cx + 4.5 + 0.6, rowY - 0.4);
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(15, 23, 42);
      doc.text(label, cx + 10, rowY - 0.4);
    });
    rowY += 5.2;
  }

  let yCursor2 = rowY + 3;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(51, 65, 85);
  doc.text('22. Has the patient had any diseases, serious illness/surgery, condition or problems not listed above?', p1Margin, yCursor2);
  
  const yesBoxX = p1Margin + 137;
  doc.rect(yesBoxX, yCursor2 - 3.2, 3.5, 3.5);
  doc.text('Yes', yesBoxX + 5, yCursor2 - 0.6);
  const noBoxX = yesBoxX + 13;
  doc.rect(noBoxX, yCursor2 - 3.2, 3.5, 3.5);
  doc.text('No', noBoxX + 5, yCursor2 - 0.6);

  // Check yes/no for Question 22
  const notListedVal = patientInfo.medSeriousIllnessNotListed || '';
  if (notListedVal === 'yes') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(10, 30, 130);
    doc.text('X', yesBoxX + 0.6, yCursor2 - 0.5);
  } else if (notListedVal === 'no') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(10, 30, 130);
    doc.text('X', noBoxX + 0.6, yCursor2 - 0.5);
  }

  yCursor2 += 6.5;
  drawUnderlineField('If Yes, explain.', patientInfo.medSeriousIllnessNotListedExplain || '', p1Margin, yCursor2, p1Width, 23);

  yCursor2 += 9;
  doc.setFont('helvetica', 'bolditalic');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  const statementText = 'To the best of my knowledge, I have answered every question completely and accurately. I will inform my dentist of any changes in my health and/or medication. I further certify that I consent to the performing of x-rays and oral examination.';
  const statementLines = doc.splitTextToSize(statementText, p1Width);
  statementLines.forEach((line: string, idx: number) => {
    doc.text(line, p1Margin, yCursor2 + idx * 3.8);
  });

  yCursor2 += (statementLines.length * 3.8) + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text("Patient's Signature (Responsible party's if patient is a minor):", p1Margin, yCursor2);
  doc.line(p1Margin + 85, yCursor2 + 0.6, p1Margin + 138, yCursor2 + 0.6);
  doc.text('Date:', p1Margin + 142, yCursor2);
  doc.line(p1Margin + 151, yCursor2 + 0.6, p1Margin + p1Width, yCursor2 + 0.6);

  // Embed signature image if exists
  const targetConsentP2 = signedConsents.find(c => c.consentId === 'financial') || signedConsents.find(c => c.consentId === 'general') || signedConsents[0];
  const sigDataP2 = targetConsentP2?.signature;
  if (sigDataP2) {
    if (sigDataP2.type === 'drawn' && sigDataP2.dataUrl) {
      doc.setFillColor(254, 237, 222);
      doc.rect(p1Margin + 86, yCursor2 - 4.5, 51, 5, 'F');
      try {
        doc.addImage(sigDataP2.dataUrl, 'PNG', p1Margin + 91, yCursor2 - 4.8, 41, 5);
      } catch (e) {
        console.error('Error drawing sig image on Page 2:', e);
      }
    } else if (sigDataP2.type === 'typed' && sigDataP2.typedName) {
      doc.setFillColor(254, 237, 222);
      doc.rect(p1Margin + 86, yCursor2 - 4.5, 51, 5, 'F');
      doc.setFont('times', 'italic');
      doc.setFontSize(10);
      doc.setTextColor(10, 30, 130);
      doc.text(sigDataP2.typedName, p1Margin + 111, yCursor2 - 1.0, { align: 'center' });
    }
  }

  // Embed date
  if (formattedDate) {
    doc.setFillColor(254, 237, 222);
    doc.rect(p1Margin + 152, yCursor2 - 4.5, p1Width - 152, 5, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(15, 23, 42);
    doc.text(formattedDate, p1Margin + 155, yCursor2 - 1.0);
  }

  // Doctors Use Only Section Box
  const yBox = yCursor2 + 8;
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.35);
  doc.rect(p1Margin, yBox, p1Width, 102);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(15, 23, 42);
  doc.text("For Doctors Use Only - Health History Reviewed (Doctor's Signature):", p1Margin + 4, yBox + 6);
  doc.line(p1Margin + 98, yBox + 6.6, p1Margin + 140, yBox + 6.6);
  doc.text('Date:', p1Margin + 143, yBox + 6);
  doc.line(p1Margin + 152, yBox + 6.6, p1Margin + p1Width - 4, yBox + 6.6);

  doc.text('Comments:', p1Margin + 4, yBox + 13);
  doc.line(p1Margin + 22, yBox + 13.6, p1Margin + p1Width - 4, yBox + 13.6);

  for (let i = 0; i < 5; i++) {
    const rY = yBox + 21 + (i * 15.2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(15, 23, 42);
    doc.text("Patient's Signature:", p1Margin + 4, rY);
    doc.line(p1Margin + 31, rY + 0.6, p1Margin + 85, rY + 0.6);
    
    doc.text('Date:', p1Margin + 88, rY);
    doc.line(p1Margin + 96, rY + 0.6, p1Margin + 112, rY + 0.6);

    doc.text("Doctor's Signature:", p1Margin + 115, rY);
    doc.line(p1Margin + 141, rY + 0.6, p1Margin + p1Width - 4, rY + 0.6);

    doc.setFont('helvetica', 'oblique');
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text('There have been no changes in my health history', p1Margin + 4, rY + 4);
  }


  // ==================== PAGES 3+: INDIVIDUAL CONSENT FORMS ====================
  signedConsents.forEach((record) => {
    doc.addPage();

    // Helper to draw centered logo header
    const logoImg = getSmileDentalLogoBase64();
    if (logoImg) {
      doc.addImage(logoImg, 'PNG', 105 - 12.5, 5, 25, 25);
    }

    let docY = 33;

    // Consent Header / Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42); // slate-900

    if (record.consentId === 'hipaa') {
      doc.text('PATIENT HIPAA CONSENT FORM', 105, docY, { align: 'center' });
      docY += 8;
    } else if (record.consentId === 'financial') {
      doc.text('Appointment Attendance and Confirmation Policy', 105, docY, { align: 'center' });
      docY += 8;
    } else if (record.consentId === 'general') {
      // General Consent starts directly with sections, no extra title
      docY += 2;
    } else {
      doc.text(record.title, 105, docY, { align: 'center' });
      docY += 8;
    }

    // Body Text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85); // slate-600

    // Split consent text to size
    const splitText = doc.splitTextToSize(getConsentDefinitionText(record.consentId), 180);

    for (let i = 0; i < splitText.length; i++) {
      if (docY > 240) {
        doc.addPage();
        if (logoImg) {
          doc.addImage(logoImg, 'PNG', 105 - 12.5, 5, 25, 25);
        }
        docY = 33;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(15, 23, 42);
        doc.text(`${record.title} (Continued)`, 15, docY);
        docY += 8;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
      }
      doc.text(splitText[i], 15, docY);
      docY += 3.8;
    }

    // Check if the signature block needs a page break
    let requiredYSpace = record.consentId === 'general' ? 25 : 15;
    if (docY + requiredYSpace > 245) {
      doc.addPage();
      if (logoImg) {
        doc.addImage(logoImg, 'PNG', 105 - 12.5, 5, 25, 25);
      }
      docY = 33;
    }

    docY += 5;

    // If it's HIPAA, draw the Print Name and Relation fields just above signature
    if (record.consentId === 'hipaa') {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      
      doc.text('I (Print Name):', 15, docY);
      doc.line(36, docY + 0.6, 115, docY + 0.6);
      
      // Fill print name if exists
      doc.setFillColor(254, 237, 222);
      doc.rect(37, docY - 2.8, 77, 3.2, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.text(patientInfo.fullName || '', 39, docY - 0.4);

      doc.setFont('helvetica', 'bold');
      doc.text('Relationship to Patient:', 119, docY);
      doc.line(152, docY + 0.6, 195, docY + 0.6);

      // Fill relationship if subscriber
      const relVal = patientInfo.subscriberRelation || 'Self';
      doc.setFillColor(254, 237, 222);
      doc.rect(153, docY - 2.8, 41, 3.2, 'F');
      doc.setFont('helvetica', 'normal');
      doc.text(relVal, 155, docY - 0.4);

      docY += 6.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.text('do hereby consent and acknowledge my agreement to the terms set forth in the HIPAA INFORMATION FORM and any', 15, docY);
      docY += 3.8;
      doc.text('subsequent changes in office policy. I understand that this consent shall remain in force from this time forward.', 15, docY);
      docY += 6.5;
    }

    // Signature field line
    const sigLineY = docY + 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Signature:', 15, sigLineY);
    
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.25);
    doc.line(32, sigLineY + 0.6, 125, sigLineY + 0.6);

    // Embed handdrawn/typed signature if signed
    if (record.signature.dataUrl) {
      doc.setFillColor(254, 237, 222); // peach bg matching screenshots
      doc.rect(33, sigLineY - 4.5, 91, 5, 'F');

      if (record.signature.type === 'drawn') {
        try {
          doc.addImage(record.signature.dataUrl, 'PNG', 50, sigLineY - 4.8, 45, 5.2);
        } catch (e) {
          console.error('Error rendering signature on consent:', e);
        }
      } else if (record.signature.type === 'typed' && record.signature.typedName) {
        doc.setFont('times', 'italic');
        doc.setFontSize(10.5);
        doc.setTextColor(10, 30, 130);
        doc.text(record.signature.typedName, 78, sigLineY - 1.0, { align: 'center' });
      }
    }

    // Date field line
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Date:', 130, sigLineY);
    doc.line(140, sigLineY + 0.6, 195, sigLineY + 0.6);

    // Embed signed date
    const signedDate = record.signature.timestamp.split('T')[0];
    const formattedSignedDate = formatDate(signedDate);
    if (formattedSignedDate) {
      doc.setFillColor(254, 237, 222); // peach bg
      doc.rect(141, sigLineY - 4.5, 53, 5, 'F');
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.text(formattedSignedDate, 146, sigLineY - 1.0);
    }

    // If general consent, draw Doctor and Witness below
    if (record.consentId === 'general') {
      const docWitnessY = sigLineY + 9;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      doc.text('Doctor:', 15, docWitnessY);
      doc.line(27, docWitnessY + 0.6, 110, docWitnessY + 0.6);

      doc.text('Witness:', 118, docWitnessY);
      doc.line(132, docWitnessY + 0.6, 195, docWitnessY + 0.6);
    }
  });

  // ==================== POST-PROCESSING FOOTER PASS (PAGE X of Y) ====================
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    drawPageFooter(i, totalPages);
  }

  // Trigger Save File in User Browser
  const cleanedName = patientInfo.fullName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  doc.save(`dental_procedures_consent_${cleanedName}.pdf`);
}

// Lookup function for the full dental legal text when building PDF
function getConsentDefinitionText(id: string): string {
  switch (id) {
    case 'general':
      return `1. TREATMENT TO BE DONE:
I understand that I will be receiving an oral examination that includes a number of dental x-rays that may be necessary to complete the examination and any additional appropriate diagnostic procedures that may be necessary. I also understand that if there is a need for referral to a specialist deemed necessary by my Dentist, the cost of this referral would be my responsibility.

2. DRUG AND MEDICATIONS:
I understand that antibiotics, analgesics and other medication can cause allergic reactions manifesting clinical symptoms such as redness, swelling of tissue, pain, itching, vomiting, and/or anaphylactic shock (severe allergic reactions). I understand that it is my responsibility to inform my dentist of any allergy to specific medication to avoid possible adverse effects from medications that my dentist will prescribe.

3. LOCAL ANESTHETIC:
The local anesthetic I am receiving may contain epinephrine that can cause a slight increase in the heart rate. Common complications that can occur from local anesthetic but are not limited to pain, swelling and bruising. Rare serious complications may occur that can include but are not limited to permanent numbness, abnormal sensation, transient blindness, and even death.

4. CHANGES IN TREATMENT PLAN:
I understand that during treatment, it may be necessary to change or add procedures due to conditions found while working on the teeth that were not discovered during examination, the most common being root canal therapy following routine restorative procedures. I give my permission to the Dentist to make any/all changes as necessary once I have been informed of these changes and consented to them. I also understand that by not following my dentist's recommendation, delayed treatment can lead to but not limited to more discomfort and increase in complexity of treatment outcome, or eventual loss of teeth.

5. PERIODONTAL LOSS (TISSUE & BONE):
I understand that the long term success of treatment and status of my oral condition depends on my efforts in proper oral hygiene (i.e. brushing and flossing) and maintaining regular re-care and maintenance visits. I understand that I have a serious condition causing gum and bone inflammation and/or loss that can lead to loss of my teeth and other related systemic complications. The various treatment plans have been explained to me, including non-surgical scaling and root planning followed by local delivery of antibiotics, oral gum surgery, or replacements and/or extractions. I also understand that although these treatments have a high degree of success, they cannot be guaranteed. I understand that after approved periodontal treatment there may still be a need for a referral to a periodontist.

6. FILLINGS:
I have been advised of the need for filling, either silver or composite (plastic). In cases where very little tooth structure remains or existing tooth structure fractured off, I may need to receive more extensive treatment (such as root canal therapy, post and build-up, and crowns), which would necessitate a separate charge. I understand that my newly placed fillings may cause some sensitivity and discomfort for duration and may be alleviated with time. However, I understand that if the symptom worsens, then I might need a RCT.

7. PEDODONTICS (CHILDREN'S DENTISTRY):
I understand the following procedures are routinely used in conjunction with pediatric dentistry, as well as being accepted procedures in the dental profession. As the parent or authorized caregiver, I understand and consent that the following procedures can be used on my child:
• A. POSITIVE REINFORCEMENT - Rewarding the child, who portrays desirable behavior, by use of compliments, verbal praises or toys.
• B. VOICE CONTROL - The attention of a disruptive child is gained by changing the tone or increasing the volume of the doctor's voice.

I understand that dentistry is not an exact science and that therefore, practitioners can not guarantee results. I acknowledge that no guarantee or assurance has been made by anyone regarding dental treatment, which I have requested and authorized. I have read and clearly understood the consent form language, and by signing below I acknowledge this understanding and give my consent to our dental clinic to perform the above indicated procedure(s). My dentist has encouraged me to ask questions and any/all questions have been answered to my satisfaction.`;

    case 'endodontic':
      return `1. DESCRIPTION OF ROOT CANAL THERAPY
Root canal treatment (endodontic therapy) is performed to preserve a tooth whose nerve pulp has become necrotic, inflamed, infected, or damaged. The procedure involves creating an access opening in the crown of the tooth, meticulously cleaning and shaping the internal root canal system with specialized rotary and hand instruments, disinfecting the space, and sealing the canals with a biocompatible filling material (gutta-percha).

2. CORE BENEFITS AND CRITICAL ALTERNATIVES
The primary benefit of root canal treatment is saving the natural tooth structure, preventing the spread of active bacterial infection into the jawbone, and relieving persistent tooth pain. The principal alternative is tooth extraction, followed by a dental implant, bridge, or partial denture to fill the space. I understand that leaving an infected nerve untreated can result in severe dental abscesses, systemic bacterial infection, facial swelling, and progressive bone loss.

3. COMPLICATIONS AND RISK ACKNOWLEDGMENT
While endodontic therapy has a very high success rate, I acknowledge the following potential complications:
- Instrument Separation: Small, flexible files used inside narrow, curved canals can occasionally break or separate. If the file fragment cannot be retrieved, it may be sealed inside the root canal, requiring surgical intervention (apicoectomy) or referral to an endodontist.
- Canal Calcification: Canals may be highly calcified or blocked, making complete cleaning impossible and resulting in incomplete treatment.
- Root Perforation: Accidental penetration of the side of the root wall by dental instruments, which can require specialized sealing materials or tooth extraction.
- Fracture Risk: Root-treated teeth become brittle and must be restored with a dental crown to prevent structural fracturing.

4. POST-TREATMENT HEALING AND FOLLOW-UP
I understand that post-treatment soreness and mild swelling are normal and can be managed with over-the-counter pain medications. If symptoms persist or escalate, I will contact our dental clinic immediately.`;

    case 'prosthodontic':
      return `1. PROSTHODONTIC TREATMENT OVERVIEW
This consent applies to the fabrication and placement of permanent dental crowns (caps), multi-unit fixed bridges, or aesthetic porcelain veneers. The procedure requires preparing the target tooth structure by reducing its outer enamel and dentin layer, capturing a digital scan or high-precision physical impression, placing a custom temporary restoration, and subsequently bonding or cementing the final permanent crown or bridge.

2. TEMPORARY RESTORATIONS & PATIENT DISCIPLINE
I understand that temporary crowns and bridges are fabricated from acrylic or composite materials and are cemented with temporary, water-soluble glue. I agree to:
- Avoid chewing extremely sticky, gummy, or excessively hard foods on the side of the temporary restoration.
- Floss with extreme care, pulling the floss out horizontally through the side rather than snapping it upward.
- Contact our dental clinic immediately if the temporary restoration becomes loose, dislodged, or broken, as teeth can shift rapidly, preventing the permanent restoration from fitting.

3. ESTHETICS, SHADE SELECTION & EXPECTATIONS
I understand that the clinical shade (color) of the permanent veneer, crown, or bridge is carefully selected and matched to my natural dentition before dental laboratory fabrication. Once the restoration is permanently cemented and bonded, the color cannot be altered. I agree that any custom cosmetic alterations or adjustments must be discussed and finalized prior to permanent cementation.

4. CLINICAL RISKS & SUCCESS FACTORS
Risks include post-preparation tooth sensitivity, gum margin inflammation, and in some cases, nerve inflammation requiring future endodontic (root canal) therapy. I acknowledge that maintaining meticulous home hygiene (brushing and flossing) and keeping regular 6-month cleaning appointments at our dental clinic are crucial to preventing recurrent decay around the margins of permanent restorations.`;

    case 'extraction':
      return `1. PROPOSED SURGICAL PROCEDURE
I authorize the dental surgeons and clinical team of our dental clinic to perform the surgical or simple extraction (removal) of designated non-salvageable teeth, impacted wisdom teeth, or residual roots, as discussed in my treatment plan.

2. DETAILED EXPLANATION OF RISKS
I understand that any surgical intervention carries inherent clinical risks. The risks specific to dental extractions include, but are not limited to:
- Dry Socket (Alveolar Osteitis): Loss or premature dissolution of the protective blood clot in the empty socket. This causes severe, radiating pain, usually occurring 3-5 days post-extraction, and requires palliative dressing treatments at the clinic.
- Post-Operative Bleeding, Pain, and Swelling: Anticipated symptoms that typically peak within 48-72 hours and subside with proper care.
- Infection: Post-operative bacterial invasion of the socket, requiring antibiotics or clinical irrigation.
- Nerve Injury (Paraesthesia): Due to the close anatomical proximity of lower tooth roots (especially wisdom teeth) to the mandibular nerve, temporary or, in rare cases, permanent numbness, tingling, or altered sensation in the lower lip, chin, teeth, or tongue may occur.
- Sinus Communication: The roots of upper bicuspids and molars lie extremely close to the maxillary sinus cavity. An extraction can occasionally result in an opening between the mouth and the sinus, which may require specialized suturing or surgical closure.
- Bone Splinters & Root Tips: Small fragments of bone (sequestra) may work their way through the gums during healing, and small root tips may deliberately be left behind if removing them poses a higher risk to adjacent nerves or structures.

3. PATIENT POST-OPERATIVE RESPONSIBILITIES
I agree to strictly follow all post-operative instructions provided by our dental clinic, which include: avoiding smoking, spitting, drinking through a straw, or consuming hot/hard foods for the first 24-48 hours, to protect the healing socket and blood clot.`;

    case 'whitening':
      return `1. WHITENING PROCEDURE DESCRIPTION
I consent to undergo professional teeth whitening treatment (in-office laser-assisted whitening or custom-fabricated take-home chemical tray whitening) utilizing specialized hydrogen peroxide or carbamide peroxide chemical whitening agents.

2. CORE REASONABLE EXPECTATIONS
I understand that teeth whitening is designed to lighten the natural shade of enamel and dentin. Results are highly subjective and vary significantly based on diet, lifestyle, enamel thickness, and the initial level of tooth discoloration. I acknowledge that:
- Dental restorations (including porcelain crowns, composite fillings, bridges, and veneers) will NOT whiten or change shade. I may require replacement of visible restorations after whitening to match my new shade.
- Retreatment or periodic maintenance is required to preserve the lighter shade, as teeth naturally regress and darken over time due to food and beverage staining.

3. KNOWN CHEMICAL RISKS & COMPLICATIONS
- Dentin Sensitivity: Mild to severe temporary sensitivity to hot, cold, or sweet stimuli is common during or immediately following treatment. This sensitivity is transient and typically resolves within 24 to 72 hours.
- Soft Tissue / Gum Irritation: Accidental contact of the whitening chemical with gums, lips, or cheeks can cause chemical burns, temporary white patches, or mild soreness.
- Inconsistent Whitening: Banding or uneven coloring may occur if teeth have internal tetracycline staining, fluorosis spots, or varying enamel thickness.

4. COMPLIANCE & POST-WHITENING DIET
I agree to avoid consuming staining substances (including coffee, dark tea, red wine, dark sodas, berries, and tobacco products) for at least 48 hours following whitening treatment to allow my enamel pores to close and seal.`;

    case 'hipaa':
      return `I understand that I have certain rights to privacy regarding my protected health information. These rights are given to me under the Health Insurance Portability and Accountability Act of 1996 (HIPAA). This provides a safeguard to my privacy.

What this is all about:
Specifically, there are rules and restrictions on who may see or be notified of your Protected Health Information (PHI). These restrictions do not include the normal interchange of information necessary to provide you with office services. HIPAA provides certain rights and protections to you as the patient. We balance these needs with our goal of providing you with quality professional service and care. Additional information is available from the U.S. Department of Health and Human Services. www.hhs.gov

We have adopted the following policies:
1. Patient information will be kept confidential except as is necessary to provide services or to ensure that all administrative matters related to your care are handled appropriately. This specifically includes the sharing of information with other healthcare providers, laboratories, health insurance payers as is necessary and appropriate for your care. Patient files may be stored in open file racks and will not contain any coding which identifies a patient's condition or information which is not already a matter of public record. The normal course of providing care means that such records may be left, at least temporarily, in administrative areas such as the front office, examination room, etc. These records will not be available to persons other than office staff. You agree to the normal procedures utilized within the office for the handling of charts, patient record, PHI and other documents or information.
2. It is the policy of this office to remind patients of their appointments. We may do this by telephone, e-mail, U.S. mail, or by any means convenient for the practice and/or as requested by you. We may send you other communications informing you of changes to office policy and new technology that you might find valuable or informative.
3. The practice utilizes a number of vendors in the conduct of business. These vendors may have access to the PHI but must agree to abide by the confidentiality rules of HIPAA.
4. You understand and agree to inspections of the office and review of documents which may include PHI by government agencies or insurance payers in normal performance of their duties.
5. You agree to bring any concerns or complaints regarding privacy to the attention of the office manager or the doctor.
6. Your confidential information will not be used for the purposes of marketing or advertising of products, goods or services.
7. We agree to provide patients with access to their records in accordance with state and federal laws.
8. We may change, add, delete or modify any of these provisions to better serve the needs of both the practice and the patient.
9. You have the right to request restrictions in the use of your protected health information and to request change in certain policies used within the office concerning your PHI. However, we are not obligated to alter internal policies to conform to your request.`;

    case 'financial':
      return `To our valued patients,

At our clinic, our mission is to provide the highest quality of care to each individual, ensuring timely and attentive service. Ensuring that every patient receives their deserved attention requires cooperation in terms of appointment attendance and confirmation.

With the growing demand for our services and to promote fairness to all patients, we've established the following policies:

1. Appointment Confirmation:
• Patients are required to confirm their appointments at least 24 hours prior to the scheduled time.
• If an appointment is not confirmed by the stipulated time, it may be offered to another patient in need without further notice.

2. Attendance Policy (Monday to Friday):
• Cancellations or changes made within 48 hours of the appointment will incur a fee of $50 per hour.
• Patients are allowed up to three missed appointments; after the third, the patient may be dismissed from the practice due to non-compliance.

3. Saturday Appointments:
• Saturday appointments require at least one (1) week's notice for any cancellations or changes.
• Due to high demand, only (1) missed Saturday appointment is permitted; after this, patients will no longer be eligible for future Saturday bookings.

Our goal is to maintain seamless operations and ensure that every patient can access the care they need promptly. This policy aims to uphold this standard. By signing below, you acknowledge that you have read, understood, and agreed to our Appointment Attendance and Confirmation Policy.`;

    default:
      return '';
  }
}
