/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ConsentDefinition } from '../types';

export const CLINIC_CONSENTS: ConsentDefinition[] = [
  {
    id: 'general',
    title: 'General Consent to Dental Treatment & Diagnostics',
    shortDesc: 'Authorizes clinical dental examinations, routine cleaning (prophylaxis), digital diagnostic X-rays, local anesthetic administration, and composite fillings.',
    category: 'General Dentistry',
    estimatedReadTime: '2 min read',
    fullText: `1. DIAGNOSTIC & PREVENTIVE SERVICES
I consent to and authorize the dental practitioners, hygienists, and clinical staff of our dental clinic to perform comprehensive oral examinations, periodontal charting, diagnostic digital X-rays (including bite-wings, periapicals, and panoramic views as necessary), tooth polishings, and preventive fluoride treatments. I understand these procedures are vital to diagnosing hidden tooth decay, bone infections, periodontal bone loss, and oral pathology.

2. ANESTHESIA AND RESTORATIVE TREATMENT
I authorize the placement of composite (tooth-colored) or amalgam dental restorations to treat dental caries (cavities) or fractured structures, and the administration of local anesthetics (lidocaine, articaine, etc.) to minimize discomfort. I understand that the risks of local anesthetic administration include temporary or, in extremely rare cases, prolonged or permanent lip, tongue, or jaw numbness, and transient rapid heartbeat.

3. UNDERSTANDING POTENTIAL RISKS
I understand that dental treatment is subject to unforeseen clinical variables. Risks of restorative fillings include post-operative tooth sensitivity to hot and cold liquids, nerve irritation that may eventually require endodontic treatment, and slight changes in bite alignment which may require minor adjustments.

4. RIGHTS OF THE PATIENT
I retain the right to discuss my dental treatment plan, the materials used, specific risks, and any viable alternatives (including no treatment) with my dental provider prior to the initiation of any procedure.`
  },
  {
    id: 'endodontic',
    title: 'Informed Consent for Endodontic (Root Canal) Therapy',
    shortDesc: 'Details endodontic nerve treatment, expected clinical outcomes, and potential procedural risks like instrument separation or root fracture.',
    category: 'Endodontics',
    estimatedReadTime: '2 min read',
    fullText: `1. DESCRIPTION OF ROOT CANAL THERAPY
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
I understand that post-treatment soreness and mild swelling are normal and can be managed with over-the-counter pain medications. If symptoms persist or escalate, I will contact our dental clinic immediately.`
  },
  {
    id: 'prosthodontic',
    title: 'Informed Consent for Crowns, Bridges, and Veneers',
    shortDesc: 'Details preparation of teeth for permanent restorations, temporary crowns, shade matching, and care guidelines.',
    category: 'Prosthodontics',
    estimatedReadTime: '2 min read',
    fullText: `1. PROSTHODONTIC TREATMENT OVERVIEW
This consent applies to the fabrication and placement of permanent dental crowns (caps), multi-unit fixed bridges, or aesthetic porcelain veneers. The procedure requires preparing the target tooth structure by reducing its outer enamel and dentin layer, capturing a digital scan or high-precision physical impression, placing a custom temporary restoration, and subsequently bonding or cementing the final permanent crown or bridge.

2. TEMPORARY RESTORATIONS & PATIENT DISCIPLINE
I understand that temporary crowns and bridges are fabricated from acrylic or composite materials and are cemented with temporary, water-soluble glue. I agree to:
- Avoid chewing extremely sticky, gummy, or excessively hard foods on the side of the temporary restoration.
- Floss with extreme care, pulling the floss out horizontally through the side rather than snapping it upward.
- Contact our dental clinic immediately if the temporary restoration becomes loose, dislodged, or broken, as teeth can shift rapidly, preventing the permanent restoration from fitting.

3. ESTHETICS, SHADE SELECTION & EXPECTATIONS
I understand that the clinical shade (color) of the permanent veneer, crown, or bridge is carefully selected and matched to my natural dentition before dental laboratory fabrication. Once the restoration is permanently cemented and bonded, the color cannot be altered. I agree that any custom cosmetic alterations or adjustments must be discussed and finalized prior to permanent cementation.

4. CLINICAL RISKS & SUCCESS FACTORS
Risks include post-preparation tooth sensitivity, gum margin inflammation, and in some cases, nerve inflammation requiring future endodontic (root canal) therapy. I acknowledge that maintaining meticulous home hygiene (brushing and flossing) and keeping regular 6-month cleaning appointments at our dental clinic are crucial to preventing recurrent decay around the margins of permanent restorations.`
  },
  {
    id: 'extraction',
    title: 'Informed Consent for Tooth Extractions and Oral Surgery',
    shortDesc: 'Details procedural risks of tooth removal, including post-operative pain, dry socket, bleeding, infection, and potential nerve injury.',
    category: 'Oral Surgery',
    estimatedReadTime: '3 min read',
    fullText: `1. PROPOSED SURGICAL PROCEDURE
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
I agree to strictly follow all post-operative instructions provided by our dental clinic, which include: avoiding smoking, spitting, drinking through a straw, or consuming hot/hard foods for the first 24-48 hours, to protect the healing socket and blood clot.`
  },
  {
    id: 'whitening',
    title: 'Informed Consent for Teeth Whitening and Esthetics',
    shortDesc: 'Details application of professional chemical whitening agents, tooth sensitivity, gum irritation, and shade regression.',
    category: 'Cosmetic Dentistry',
    estimatedReadTime: '2 min read',
    fullText: `1. WHITENING PROCEDURE DESCRIPTION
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
I agree to avoid consuming staining substances (including coffee, dark tea, red wine, dark sodas, berries, and tobacco products) for at least 48 hours following whitening treatment to allow my enamel pores to close and seal.`
  },
  {
    id: 'hipaa',
    title: 'Clinic Notice of Privacy Practices (HIPAA)',
    shortDesc: 'Explains how your protected dental and health information (PHI) is managed, shared, and secured under federal law.',
    category: 'Privacy & Rights',
    estimatedReadTime: '3 min read',
    fullText: `NOTICE OF PRIVACY PRACTICES (HEALTH INSURANCE PORTABILITY AND ACCOUNTABILITY ACT - HIPAA)

1. USE AND DISCLOSURE OF PROTECTED HEALTH INFORMATION (PHI)
Our dental clinic is committed to protecting your dental and medical records. We may use and disclose your Protected Health Information (PHI) for the following primary clinical and administrative purposes:
- Dental Treatment: Disclosing dental histories, diagnostic radiographs, and treatment charts to general dentists, dental specialists (periodontists, endodontists, oral surgeons), or referral dental labs involved in your direct clinical care.
- Billing and Payment: Sharing dental diagnostic codes, procedure logs, dental insurance credentials, and billing histories with dental insurance carriers or clearinghouses to secure correct payment for services.
- Healthcare Operations: Utilizing clinical records internally for dental quality control, clinical audits, staff training, scheduling, and recall reminders.

2. INDIVIDUAL PATIENT PRIVACY RIGHTS
Under federal law (45 CFR Parts 160 and 164), you possess the following critical rights regarding your dental PHI:
- Right to Access and Copy: You may request access to view, download, or obtain digital or printed copies of your complete clinical charts, dental x-rays, and billing records.
- Right to Amend: If you believe information in your dental chart is inaccurate, outdated, or incomplete, you may submit a formal written request for amendment.
- Right to Disclosures Accounting: You have the right to request a detailed log of non-routine disclosures of your dental information.
- Right to Confidential Communication: You can request that our dental clinic contact you through specific personal numbers, email addresses, or physical mailing locations.

3. CLINIC SECURITY STANDARDS & BREACH NOTIFICATION
We enforce rigorous administrative, technical, and physical safeguards—including encrypted networks, secure multi-factor portal access, and locked paper archives—to secure your dental record system. We are required by law to maintain the confidentiality of your PHI and notify you promptly in the highly unlikely event of a security breach.

4. QUESTIONS AND COMPLAINTS
If you believe your dental privacy rights have been compromised, you may submit a written complaint to our HIPAA Privacy Officer at our dental clinic, or contact the Secretary of the U.S. Department of Health and Human Services. No retaliation will occur.`
  },
  {
    id: 'financial',
    title: 'Appointment Attendance and Confirmation Policy',
    shortDesc: 'Outlines standard cancellation fees, confirmation requirements, and Saturday booking rules.',
    category: 'Office Policies',
    estimatedReadTime: '2 min read',
    fullText: `To our valued patients,

At our dental clinic, our mission is to provide the highest quality of care to each individual, ensuring timely and attentive service. Ensuring that every patient receives their deserved attention requires cooperation in terms of appointment attendance and confirmation.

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

Our goal is to maintain seamless operations and ensure that every patient can access the care they need promptly. This policy aims to uphold this standard. By signing below, you acknowledge that you have read, understood, and agreed to our Appointment Attendance and Confirmation Policy.`
  }
];
