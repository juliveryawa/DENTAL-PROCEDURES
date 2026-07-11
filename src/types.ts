/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PatientInfo {
  fullName: string;
  dob: string;
  email: string;
  phone: string;
  address: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
  
  // Dental History Questionnaire
  dentalLastVisit: string;
  dentalPain: boolean;
  dentalBleedingGums: boolean;
  dentalSensitivity: boolean;
  dentalGrinding: boolean;
  dentalClicks: boolean;
  
  // Medical History Questionnaire
  medAllergies: string;
  medHighBloodPressure: boolean;
  medHeartCondition: boolean;
  medDiabetes: boolean;
  medBleedingDisorders: boolean;
  medPregnant: boolean;

  // Additional fields from Smile Dental Care Patient Information form
  city?: string;
  zipCode?: string;
  gender?: string;
  married?: 'yes' | 'no' | '';
  homePhone?: string;
  pharmacy?: string;
  employer?: string;

  // 2. Responsible Party / Insurance Subscriber
  subscriberName?: string;
  subscriberRelation?: string;
  subscriberDob?: string;
  subscriberId?: string;
  subscriberEmployer?: string;
  subscriberAddress?: string;
  subscriberCity?: string;
  subscriberZip?: string;

  // 3. Getting to know you
  howHearAboutUs?: string;
  dentalTreatmentPerformed?: string;

  // Medical History Detailed Form
  medAge?: string;
  medInGoodHealth?: 'yes' | 'no' | '';
  medInGoodHealthExplain?: string;
  medUnderPhysicianCare?: 'yes' | 'no' | '';
  medPhysicianName?: string;
  medPhysicianPhone?: string;
  medTakingMedication?: 'yes' | 'no' | '';
  medMedicationList?: string;
  medBirthControl?: 'yes' | 'no' | '';
  medPregnantDetailed?: 'yes' | 'no' | '';
  medPregnantMonths?: string;
  medSmoke?: 'yes' | 'no' | '';
  medTobacco?: 'yes' | 'no' | '';
  medRecreationalDrugs?: 'yes' | 'no' | '';
  medAlcohol?: 'yes' | 'no' | '';
  medAlcoholHowOften?: string;
  medAnestheticAllergy?: 'yes' | 'no' | '';
  medLatexAllergy?: 'yes' | 'no' | '';
  medMedicationAllergy?: 'yes' | 'no' | '';
  medMetalReaction?: 'yes' | 'no' | '';
  medBisphosphonates?: 'yes' | 'no' | '';
  medProlongedBleeding?: 'yes' | 'no' | '';
  medPacemakerValve?: 'yes' | 'no' | '';
  medFamilyHistoryDiabetesHeart?: 'yes' | 'no' | '';
  medJawPopClick?: 'yes' | 'no' | '';
  medPleasedWithSmile?: 'yes' | 'no' | '';
  medNotPleasedExplain?: string;
  
  // 40 Medical Conditions for Page 2
  medConditions?: Record<string, 'yes' | 'no' | ''>;
  medSeriousIllnessNotListed?: 'yes' | 'no' | '';
  medSeriousIllnessNotListedExplain?: string;
  
  // What would you like to discuss today?
  discussDiscussText?: string;
  discussRoutineCheckup?: boolean;
  discussOralSurgery?: boolean;
  discussPartialsDentures?: boolean;
  discussCosmeticDentistry?: boolean;
  discussToothache?: boolean;
  discussBraces?: boolean;
  discussRemovalOfWisdom?: boolean;
  discussTeethCrownBridges?: boolean;
  discussGumProblem?: boolean;
  discussSecondOpinion?: boolean;
  discussReplaceMissingTeeth?: boolean;
  discussOther?: boolean;
  discussOtherText?: string;
}

export type ConsentType = 'general' | 'endodontic' | 'prosthodontic' | 'extraction' | 'whitening' | 'hipaa' | 'financial';

export interface ConsentDefinition {
  id: ConsentType;
  title: string;
  shortDesc: string;
  fullText: string;
  category: string;
  estimatedReadTime: string;
}

export interface SignatureData {
  type: 'drawn' | 'typed';
  dataUrl: string; // Base64 png for drawn, or styled SVG/text representation for typed
  typedName?: string;
  typedFont?: string;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  documentHash: string;
}

export interface SignedConsentRecord {
  consentId: ConsentType;
  title: string;
  signedAt: string;
  signature: SignatureData;
}

export interface SavedDocument {
  id: string; // Unique Document ID
  patientInfo: PatientInfo;
  signedConsents: SignedConsentRecord[];
  timestamp: string;
  verificationHash: string;
}
