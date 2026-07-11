import React, { useState, useEffect } from 'react';
import { PatientInfo } from '../types';
import { User, Calendar, Mail, Phone, MapPin, ShieldAlert, ChevronRight, Activity, Heart, Shield } from 'lucide-react';

const MEDICAL_CONDITIONS_LIST = [
  "AIDS/HIV",
  "Allergies",
  "Anemia",
  "Angina",
  "Arthritis",
  "Artificial Joint",
  "Asthma",
  "Bleeding Disorders",
  "Cancer",
  "Chemotherapy",
  "Cold Sores",
  "Diabetes",
  "Dizzy Spells",
  "Emphysema",
  "Emotional Disorder",
  "Epilepsy",
  "Fever Blisters",
  "Glaucoma",
  "Heart Attack",
  "Heart Bypass",
  "Heart Murmr",
  "Heart problems",
  "Heart Surgeries",
  "Hepatitis",
  "High Bond Pressure",
  "HIV Positive",
  "Immunosuppressed",
  "Jaundice",
  "Kidney Disease",
  "Liver Problems",
  "Low Blood Pressure",
  "Lung Disease",
  "Nervous/Mental Disorder",
  "Psychiatric Treatment",
  "Radiation Therapy",
  "Rheumatic Fever",
  "Stroke",
  "Thyroid Problems",
  "Tuberculosis",
  "Venereal Disease (STD)"
];

interface IntakeFormProps {
  patientInfo: PatientInfo;
  onChange: (info: PatientInfo) => void;
  onNext: () => void;
}

export default function IntakeForm({ patientInfo, onChange, onNext }: IntakeFormProps) {
  const [errors, setErrors] = useState<Partial<Record<keyof PatientInfo, string>>>({});

  const calculateAge = (dobString: string): string => {
    if (!dobString) return '';
    const dobDate = new Date(dobString);
    if (isNaN(dobDate.getTime())) return '';
    const today = new Date();
    let age = today.getFullYear() - dobDate.getFullYear();
    const m = today.getMonth() - dobDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
      age--;
    }
    return age >= 0 ? age.toString() : '';
  };

  // Sync medAge dynamically whenever dob changes
  useEffect(() => {
    if (patientInfo.dob) {
      const computedAge = calculateAge(patientInfo.dob);
      if (patientInfo.medAge !== computedAge) {
        onChange({
          ...patientInfo,
          medAge: computedAge,
        });
      }
    }
  }, [patientInfo.dob]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof PatientInfo, string>> = {};
    
    if (!patientInfo.fullName.trim()) newErrors.fullName = 'Full legal name is required';
    if (!patientInfo.dob) {
      newErrors.dob = 'Date of birth is required';
    } else {
      const selectedDate = new Date(patientInfo.dob);
      const today = new Date();
      if (selectedDate > today) {
        newErrors.dob = 'Date of birth cannot be in the future';
      }
    }
    
    if (!patientInfo.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(patientInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!patientInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (patientInfo.phone.replace(/\D/g, '').length < 7) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!patientInfo.address.trim()) newErrors.address = 'Home address is required';
    if (!patientInfo.emergencyName.trim()) newErrors.emergencyName = 'Emergency contact name is required';
    if (!patientInfo.emergencyRelation.trim()) newErrors.emergencyRelation = 'Relationship to emergency contact is required';
    
    if (!patientInfo.emergencyPhone.trim()) {
      newErrors.emergencyPhone = 'Emergency contact phone is required';
    } else if (patientInfo.emergencyPhone.replace(/\D/g, '').length < 7) {
      newErrors.emergencyPhone = 'Please enter a valid emergency phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof PatientInfo, value: any) => {
    onChange({
      ...patientInfo,
      [field]: value,
    });
    // Clear error on change
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: undefined,
      });
    }
  };

  const handleConditionChange = (cond: string, val: 'yes' | 'no' | '') => {
    const updated = {
      ...(patientInfo.medConditions || {}),
      [cond]: val,
    };
    handleChange('medConditions', updated);
  };

  const handleMarkAllNo = () => {
    const updated: Record<string, 'yes' | 'no' | ''> = {};
    MEDICAL_CONDITIONS_LIST.forEach((cond) => {
      updated[cond] = 'no';
    });
    handleChange('medConditions', updated);
  };

  const handleClearAllConditions = () => {
    handleChange('medConditions', {});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in" id="intake-form">
      {/* SECTION 1: Patient Demographics */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
          <span className="p-1.5 bg-teal-50 rounded-lg text-teal-600">
            <User className="h-5 w-5" />
          </span>
          Patient Demographics
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div className="space-y-2">
            <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
              Full Legal Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                id="fullName"
                type="text"
                placeholder="Johnathan Doe"
                value={patientInfo.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                  errors.fullName ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.fullName && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.fullName}</p>}
          </div>

          {/* Date of Birth */}
          <div className="space-y-2">
            <label htmlFor="dob" className="block text-sm font-medium text-slate-700">
              Date of Birth <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Calendar className="h-4 w-4" />
              </div>
              <input
                id="dob"
                type="date"
                value={patientInfo.dob}
                onChange={(e) => handleChange('dob', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                  errors.dob ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.dob && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.dob}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4 w-4" />
              </div>
              <input
                id="email"
                type="email"
                placeholder="yourname@domain.com"
                value={patientInfo.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                  errors.email ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.email && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
              Phone Number <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Phone className="h-4 w-4" />
              </div>
              <input
                id="phone"
                type="tel"
                placeholder="(555) 000-0000"
                value={patientInfo.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                  errors.phone ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.phone && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.phone}</p>}
          </div>

          {/* Home Address */}
          <div className="space-y-2 md:col-span-2">
            <label htmlFor="address" className="block text-sm font-medium text-slate-700">
              Residential Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <MapPin className="h-4 w-4" />
              </div>
              <input
                id="address"
                type="text"
                placeholder="123 Clinical Way"
                value={patientInfo.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                  errors.address ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.address && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.address}</p>}
          </div>

          {/* City */}
          <div className="space-y-2">
            <label htmlFor="city" className="block text-sm font-medium text-slate-700">
              City
            </label>
            <input
              id="city"
              type="text"
              placeholder="Los Angeles"
              value={patientInfo.city || ''}
              onChange={(e) => handleChange('city', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Zip Code */}
          <div className="space-y-2">
            <label htmlFor="zipCode" className="block text-sm font-medium text-slate-700">
              Zip Code
            </label>
            <input
              id="zipCode"
              type="text"
              placeholder="90001"
              value={patientInfo.zipCode || ''}
              onChange={(e) => handleChange('zipCode', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <label htmlFor="gender" className="block text-sm font-medium text-slate-700">
              Gender
            </label>
            <input
              id="gender"
              type="text"
              placeholder="e.g. Male, Female"
              value={patientInfo.gender || ''}
              onChange={(e) => handleChange('gender', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Married Status */}
          <div className="space-y-2">
            <label htmlFor="married" className="block text-sm font-medium text-slate-700">
              Married Status
            </label>
            <select
              id="married"
              value={patientInfo.married || ''}
              onChange={(e) => handleChange('married', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-700"
            >
              <option value="">Select Status...</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          {/* Home Phone */}
          <div className="space-y-2">
            <label htmlFor="homePhone" className="block text-sm font-medium text-slate-700">
              Home Phone Number
            </label>
            <input
              id="homePhone"
              type="tel"
              placeholder="(555) 000-0000"
              value={patientInfo.homePhone || ''}
              onChange={(e) => handleChange('homePhone', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Pharmacy & Location */}
          <div className="space-y-2">
            <label htmlFor="pharmacy" className="block text-sm font-medium text-slate-700">
              Preferred Pharmacy & Location
            </label>
            <input
              id="pharmacy"
              type="text"
              placeholder="CVS, 5th Ave"
              value={patientInfo.pharmacy || ''}
              onChange={(e) => handleChange('pharmacy', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Employer */}
          <div className="space-y-2 md:col-span-2">
            <label htmlFor="employer" className="block text-sm font-medium text-slate-700">
              Employer
            </label>
            <input
              id="employer"
              type="text"
              placeholder="Company Name"
              value={patientInfo.employer || ''}
              onChange={(e) => handleChange('employer', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: Responsible Party/Insurance Subscriber */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-2 flex items-center gap-2">
          <span className="p-1.5 bg-teal-50 rounded-lg text-teal-600">
            <Shield className="h-5 w-5" />
          </span>
          Responsible Party / Insurance Subscriber
        </h3>
        <p className="text-xs text-slate-400 mb-6 font-medium italic">
          (if minor, or if you are under spouse's insurance policy)
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Subscriber Name */}
          <div className="space-y-2">
            <label htmlFor="subscriberName" className="block text-sm font-medium text-slate-700">
              Subscriber / Responsible Party Name
            </label>
            <input
              id="subscriberName"
              type="text"
              placeholder="Full Legal Name"
              value={patientInfo.subscriberName || ''}
              onChange={(e) => handleChange('subscriberName', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Relationship to Patient */}
          <div className="space-y-2">
            <label htmlFor="subscriberRelation" className="block text-sm font-medium text-slate-700">
              Relationship to Patient
            </label>
            <input
              id="subscriberRelation"
              type="text"
              placeholder="e.g. Spouse, Parent"
              value={patientInfo.subscriberRelation || ''}
              onChange={(e) => handleChange('subscriberRelation', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Subscriber DOB */}
          <div className="space-y-2">
            <label htmlFor="subscriberDob" className="block text-sm font-medium text-slate-700">
              Subscriber Date of Birth
            </label>
            <input
              id="subscriberDob"
              type="date"
              value={patientInfo.subscriberDob || ''}
              onChange={(e) => handleChange('subscriberDob', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Insurance ID */}
          <div className="space-y-2">
            <label htmlFor="subscriberId" className="block text-sm font-medium text-slate-700">
              Insurance ID Number
            </label>
            <input
              id="subscriberId"
              type="text"
              placeholder="ID Number / Policy Number"
              value={patientInfo.subscriberId || ''}
              onChange={(e) => handleChange('subscriberId', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Subscriber Employer */}
          <div className="space-y-2">
            <label htmlFor="subscriberEmployer" className="block text-sm font-medium text-slate-700">
              Subscriber Employer
            </label>
            <input
              id="subscriberEmployer"
              type="text"
              placeholder="Employer Company"
              value={patientInfo.subscriberEmployer || ''}
              onChange={(e) => handleChange('subscriberEmployer', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Subscriber Address */}
          <div className="space-y-2">
            <label htmlFor="subscriberAddress" className="block text-sm font-medium text-slate-700">
              Subscriber Address
            </label>
            <input
              id="subscriberAddress"
              type="text"
              placeholder="Address (if different)"
              value={patientInfo.subscriberAddress || ''}
              onChange={(e) => handleChange('subscriberAddress', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Subscriber City */}
          <div className="space-y-2">
            <label htmlFor="subscriberCity" className="block text-sm font-medium text-slate-700">
              Subscriber City
            </label>
            <input
              id="subscriberCity"
              type="text"
              placeholder="City"
              value={patientInfo.subscriberCity || ''}
              onChange={(e) => handleChange('subscriberCity', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Subscriber Zip */}
          <div className="space-y-2">
            <label htmlFor="subscriberZip" className="block text-sm font-medium text-slate-700">
              Subscriber Zip Code
            </label>
            <input
              id="subscriberZip"
              type="text"
              placeholder="Zip Code"
              value={patientInfo.subscriberZip || ''}
              onChange={(e) => handleChange('subscriberZip', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* SECTION 3: Getting To Know You */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
          <span className="p-1.5 bg-teal-50 rounded-lg text-teal-600">
            <Activity className="h-5 w-5" />
          </span>
          Getting to know you...
        </h3>

        <div className="space-y-6">
          {/* How did you hear about us */}
          <div className="space-y-2">
            <label htmlFor="howHearAboutUs" className="block text-sm font-medium text-slate-700">
              How did you hear about us?
            </label>
            <input
              id="howHearAboutUs"
              type="text"
              placeholder="Google search, Friend recommendation, Flyer, etc."
              value={patientInfo.howHearAboutUs || ''}
              onChange={(e) => handleChange('howHearAboutUs', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* What treatment was performed */}
          <div className="space-y-2">
            <label htmlFor="dentalTreatmentPerformed" className="block text-sm font-medium text-slate-700">
              What treatment was performed during your last dental visit?
            </label>
            <input
              id="dentalTreatmentPerformed"
              type="text"
              placeholder="e.g. Cleaning, Filling, Root Canal, Crown, or None"
              value={patientInfo.dentalTreatmentPerformed || ''}
              onChange={(e) => handleChange('dentalTreatmentPerformed', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* SECTION 4: Emergency Contact */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
          <span className="p-1.5 bg-rose-50 rounded-lg text-rose-600">
            <ShieldAlert className="h-5 w-5" />
          </span>
          Emergency Contact
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Emergency Name */}
          <div className="space-y-2 md:col-span-1">
            <label htmlFor="emergencyName" className="block text-sm font-medium text-slate-700">
              Contact Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                id="emergencyName"
                type="text"
                placeholder="Jane Doe"
                value={patientInfo.emergencyName}
                onChange={(e) => handleChange('emergencyName', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                  errors.emergencyName ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.emergencyName && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.emergencyName}</p>}
          </div>

          {/* Emergency Relation */}
          <div className="space-y-2 md:col-span-1">
            <label htmlFor="emergencyRelation" className="block text-sm font-medium text-slate-700">
              Relationship <span className="text-rose-500">*</span>
            </label>
            <input
              id="emergencyRelation"
              type="text"
              placeholder="Spouse, Parent, Friend..."
              value={patientInfo.emergencyRelation}
              onChange={(e) => handleChange('emergencyRelation', e.target.value)}
              className={`block w-full px-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                errors.emergencyRelation ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
              }`}
            />
            {errors.emergencyRelation && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.emergencyRelation}</p>}
          </div>

          {/* Emergency Phone */}
          <div className="space-y-2 md:col-span-1">
            <label htmlFor="emergencyPhone" className="block text-sm font-medium text-slate-700">
              Contact Phone <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Phone className="h-4 w-4" />
              </div>
              <input
                id="emergencyPhone"
                type="tel"
                placeholder="(555) 123-4567"
                value={patientInfo.emergencyPhone}
                onChange={(e) => handleChange('emergencyPhone', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all ${
                  errors.emergencyPhone ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-teal-500'
                }`}
              />
            </div>
            {errors.emergencyPhone && <p className="text-xs font-medium text-rose-500 flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> {errors.emergencyPhone}</p>}
          </div>
        </div>
      </div>

      {/* SECTION 5: Dental History Questionnaire */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
          <span className="p-1.5 bg-teal-50 rounded-lg text-teal-600">
            <Activity className="h-5 w-5" />
          </span>
          Dental Health History
        </h3>

        <div className="space-y-4">
          {/* Last Dental Visit */}
          <div className="max-w-md space-y-2">
            <label htmlFor="dentalLastVisit" className="block text-sm font-medium text-slate-700">
              Approximate Date of Last Dental Visit / Cleaning
            </label>
            <input
              id="dentalLastVisit"
              type="text"
              placeholder="e.g., 6 months ago, January 2026"
              value={patientInfo.dentalLastVisit}
              onChange={(e) => handleChange('dentalLastVisit', e.target.value)}
              className="block w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Yes/No dental question blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              { id: 'dentalPain', label: 'Are you currently experiencing any tooth pain or swelling?' },
              { id: 'dentalBleedingGums', label: 'Do your gums bleed when brushing or flossing?' },
              { id: 'dentalSensitivity', label: 'Are your teeth sensitive to hot, cold, or sweets?' },
              { id: 'dentalGrinding', label: 'Do you grind or clench your teeth (awake or during sleep)?' },
              { id: 'dentalClicks', label: 'Does your jaw click, pop, or feel sore when chewing?' },
            ].map((q) => (
              <div key={q.id} className="flex items-center justify-between p-3.5 border border-slate-100 rounded-xl bg-slate-50/50">
                <span className="text-xs font-medium text-slate-700 pr-4">{q.label}</span>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleChange(q.id as keyof PatientInfo, true)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                      patientInfo[q.id as keyof PatientInfo] === true
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange(q.id as keyof PatientInfo, false)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                      patientInfo[q.id as keyof PatientInfo] === false
                        ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 6: Medical History Questionnaire */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
              <span className="p-1.5 bg-rose-50 rounded-lg text-rose-600">
                <Heart className="h-5 w-5" />
              </span>
              Medical History
            </h3>
            <p className="text-xs text-slate-500 mt-1">Please answer the clinical medical questionnaire below</p>
          </div>
          {/* Patient's Age field */}
          <div className="flex items-center gap-2">
            <label htmlFor="medAge" className="text-sm font-semibold text-slate-700 shrink-0">
              Patient's Age:
            </label>
            <input
              id="medAge"
              type="text"
              readOnly
              disabled
              placeholder="Auto"
              value={patientInfo.medAge || ''}
              className="w-20 px-2.5 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-center text-slate-500 font-semibold cursor-not-allowed select-none"
              title="Calculated automatically from demographics Date of Birth"
            />
          </div>
        </div>

        <div className="space-y-5">
          {/* Question 1 */}
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">1. Is the patient in good health?</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medInGoodHealth', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medInGoodHealth === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medInGoodHealth', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medInGoodHealth === 'no'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {patientInfo.medInGoodHealth === 'no' && (
              <div className="pt-2">
                <label htmlFor="medInGoodHealthExplain" className="block text-xs font-bold text-slate-600 mb-1">If No, Explain:</label>
                <input
                  id="medInGoodHealthExplain"
                  type="text"
                  placeholder="Explain good health exception..."
                  value={patientInfo.medInGoodHealthExplain || ''}
                  onChange={(e) => handleChange('medInGoodHealthExplain', e.target.value)}
                  className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                />
              </div>
            )}
          </div>

          {/* Question 2 */}
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">2. Is the patient under physician's care now?</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medUnderPhysicianCare', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medUnderPhysicianCare === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medUnderPhysicianCare', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medUnderPhysicianCare === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {patientInfo.medUnderPhysicianCare === 'yes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label htmlFor="medPhysicianName" className="block text-xs font-bold text-slate-600 mb-1">If Yes, Physician's Name:</label>
                  <input
                    id="medPhysicianName"
                    type="text"
                    placeholder="Dr. Smith"
                    value={patientInfo.medPhysicianName || ''}
                    onChange={(e) => handleChange('medPhysicianName', e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="medPhysicianPhone" className="block text-xs font-bold text-slate-600 mb-1">Phone Number:</label>
                  <input
                    id="medPhysicianPhone"
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={patientInfo.medPhysicianPhone || ''}
                    onChange={(e) => handleChange('medPhysicianPhone', e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Question 3 */}
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">3. Is the patient taking any prescribed or over-the-counter medication?</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medTakingMedication', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medTakingMedication === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medTakingMedication', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medTakingMedication === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {patientInfo.medTakingMedication === 'yes' && (
              <div className="pt-2">
                <label htmlFor="medMedicationList" className="block text-xs font-bold text-slate-600 mb-1">If Yes, list all medication/s:</label>
                <textarea
                  id="medMedicationList"
                  rows={2}
                  placeholder="List medicines, dosages..."
                  value={patientInfo.medMedicationList || ''}
                  onChange={(e) => handleChange('medMedicationList', e.target.value)}
                  className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none"
                />
              </div>
            )}
          </div>

          {/* Question 4 & 5 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Question 4 */}
            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">4. Birth Control?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleChange('medBirthControl', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medBirthControl === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medBirthControl', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medBirthControl === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            {/* Question 5 */}
            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-700">5. Is the patient pregnant?</span>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleChange('medPregnantDetailed', 'yes')}
                    className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                      patientInfo.medPregnantDetailed === 'yes'
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange('medPregnantDetailed', 'no')}
                    className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                      patientInfo.medPregnantDetailed === 'no'
                        ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
              {patientInfo.medPregnantDetailed === 'yes' && (
                <div className="pt-1">
                  <label htmlFor="medPregnantMonths" className="block text-xs font-bold text-slate-600 mb-1">If Yes, how many months?</label>
                  <input
                    id="medPregnantMonths"
                    type="text"
                    placeholder="e.g. 3 months"
                    value={patientInfo.medPregnantMonths || ''}
                    onChange={(e) => handleChange('medPregnantMonths', e.target.value)}
                    className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Questions 6, 7, 8 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Question 6 */}
            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">6. Does the patient smoke?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleChange('medSmoke', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medSmoke === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medSmoke', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medSmoke === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            {/* Question 7 */}
            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">7. Use of Tobacco?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleChange('medTobacco', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medTobacco === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medTobacco', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medTobacco === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            {/* Question 8 */}
            <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">8. Use recreational drugs?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleChange('medRecreationalDrugs', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medRecreationalDrugs === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medRecreationalDrugs', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medRecreationalDrugs === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          </div>

          {/* Question 9 */}
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">9. Does the patient consume alcohol?</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medAlcohol', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medAlcohol === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medAlcohol', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medAlcohol === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {patientInfo.medAlcohol === 'yes' && (
              <div className="pt-2">
                <label htmlFor="medAlcoholHowOften" className="block text-xs font-bold text-slate-600 mb-1">If Yes, how often?</label>
                <input
                  id="medAlcoholHowOften"
                  type="text"
                  placeholder="e.g. Occasional, Social, Weekly..."
                  value={patientInfo.medAlcoholHowOften || ''}
                  onChange={(e) => handleChange('medAlcoholHowOften', e.target.value)}
                  className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                />
              </div>
            )}
          </div>

          {/* Question 10 */}
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">10. Has the patient ever had an allergic reaction to local anesthetic? (e.g. Novocaine)</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medAnestheticAllergy', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medAnestheticAllergy === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medAnestheticAllergy', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medAnestheticAllergy === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            
            {/* Latex reaction sub-question */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/50">
              <span className="text-xs font-semibold text-slate-600 pl-2">Allergic to Latex?</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medLatexAllergy', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medLatexAllergy === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medLatexAllergy', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medLatexAllergy === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          </div>

          {/* Simple Yes/No Dental-Medical List questions (11 to 17) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { id: 'medMedicationAllergy', label: '11. Is the patient allergic to any medication (e.g. Penicillin)?' },
              { id: 'medMetalReaction', label: '12. Has the patient ever had a skin reaction to metal or jewelry?' },
              { id: 'medBisphosphonates', label: '13. Has the patient taken Bisphosphonates? (Fosamax, Actonel, Boniva)' },
              { id: 'medProlongedBleeding', label: '14. Has the patient ever had prolonged bleeding after injury or extraction?' },
              { id: 'medPacemakerValve', label: '15. Does the patient have a cardiac pacemaker or an artificial heart valve?' },
              { id: 'medFamilyHistoryDiabetesHeart', label: '16. Is there any family history of diabetes, heart murmur/problems, tumors?' },
              { id: 'medJawPopClick', label: '17. Does the patient\'s jaw pop or click when chewing? (TMJ)' },
            ].map((q) => (
              <div key={q.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 flex flex-col justify-between gap-3">
                <span className="text-xs font-semibold text-slate-700">{q.label}</span>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleChange(q.id as keyof PatientInfo, 'yes')}
                    className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                      patientInfo[q.id as keyof PatientInfo] === 'yes'
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange(q.id as keyof PatientInfo, 'no')}
                    className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                      patientInfo[q.id as keyof PatientInfo] === 'no'
                        ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Question 18 & 19 (Pleased with smile & explain) */}
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">18. Are you pleased with the appearance of your smile?</span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medPleasedWithSmile', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medPleasedWithSmile === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medPleasedWithSmile', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medPleasedWithSmile === 'no'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {patientInfo.medPleasedWithSmile === 'no' && (
              <div className="pt-2">
                <label htmlFor="medNotPleasedExplain" className="block text-xs font-bold text-slate-600 mb-1">19. If No, Explain:</label>
                <input
                  id="medNotPleasedExplain"
                  type="text"
                  placeholder="Explain why you are not pleased..."
                  value={patientInfo.medNotPleasedExplain || ''}
                  onChange={(e) => handleChange('medNotPleasedExplain', e.target.value)}
                  className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                />
              </div>
            )}
          </div>

          {/* 40 Medical Conditions Checklist */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  22. Illnesses & Conditions Checklist
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Please check Yes or No for each condition below.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="btn-mark-all-no"
                  type="button"
                  onClick={handleMarkAllNo}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  Mark All as No
                </button>
                <button
                  id="btn-clear-all-cond"
                  type="button"
                  onClick={handleClearAllConditions}
                  className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold rounded-lg transition-all cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 bg-slate-50/30 p-4 border border-slate-100 rounded-xl">
              {MEDICAL_CONDITIONS_LIST.map((cond) => {
                const value = patientInfo.medConditions?.[cond] || '';
                return (
                  <div key={cond} className="flex items-center justify-between p-2 border border-slate-100 rounded-lg bg-white shadow-sm/5">
                    <span className="text-[11px] font-semibold text-slate-700 pr-2 line-clamp-2 leading-snug">{cond}</span>
                    <div className="flex gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleConditionChange(cond, 'yes')}
                        className={`px-2 py-0.5 text-[10px] font-bold rounded transition-all cursor-pointer border ${
                          value === 'yes'
                            ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => handleConditionChange(cond, 'no')}
                        className={`px-2 py-0.5 text-[10px] font-bold rounded transition-all cursor-pointer border ${
                          value === 'no'
                            ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Question 22 (Serious illness not listed) */}
          <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">
                22b. Has the patient had any diseases, serious illness/surgery, condition or problems not listed above?
              </span>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleChange('medSeriousIllnessNotListed', 'yes')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medSeriousIllnessNotListed === 'yes'
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('medSeriousIllnessNotListed', 'no')}
                  className={`px-4 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                    patientInfo.medSeriousIllnessNotListed === 'no'
                      ? 'bg-slate-700 text-white border-slate-700 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
            {patientInfo.medSeriousIllnessNotListed === 'yes' && (
              <div className="pt-2">
                <label htmlFor="medSeriousIllnessNotListedExplain" className="block text-xs font-bold text-slate-600 mb-1">If Yes, Explain:</label>
                <input
                  id="medSeriousIllnessNotListedExplain"
                  type="text"
                  placeholder="Explain any other serious illnesses, surgeries or conditions..."
                  value={patientInfo.medSeriousIllnessNotListedExplain || ''}
                  onChange={(e) => handleChange('medSeriousIllnessNotListedExplain', e.target.value)}
                  className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 7: What would you like to discuss today? */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-teal-50 rounded-lg text-teal-600">
              <Activity className="h-5 w-5" />
            </span>
            What would you like to discuss with the dentist today?
          </h3>
          <p className="text-xs text-slate-500 mt-1">Select all of the dental options that apply to you today</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { id: 'discussRoutineCheckup', label: 'Routine check up' },
            { id: 'discussOralSurgery', label: 'Oral Surgery' },
            { id: 'discussPartialsDentures', label: 'Partials/Dentures' },
            { id: 'discussCosmeticDentistry', label: 'Cosmetic Dentistry' },
            { id: 'discussToothache', label: 'Toothache' },
            { id: 'discussBraces', label: 'Braces' },
            { id: 'discussRemovalOfWisdom', label: 'Removal of Wisdom' },
            { id: 'discussTeethCrownBridges', label: 'Teeth Crown/Bridges' },
            { id: 'discussGumProblem', label: 'Gum Problem' },
            { id: 'discussSecondOpinion', label: 'Second Opinion' },
            { id: 'discussReplaceMissingTeeth', label: 'Replace missing teeth' },
            { id: 'discussOther', label: 'Other' },
          ].map((item) => {
            const isChecked = !!patientInfo[item.id as keyof PatientInfo];
            return (
              <label
                id={`lbl-${item.id}`}
                key={item.id}
                className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
                  isChecked
                    ? 'border-teal-200 bg-teal-50/20 text-teal-950 shadow-sm/5'
                    : 'border-slate-100 hover:border-slate-200 bg-slate-50/30 text-slate-700'
                }`}
              >
                <input
                  id={`chk-${item.id}`}
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => handleChange(item.id as keyof PatientInfo, e.target.checked)}
                  className="h-5 w-5 rounded border-slate-300 text-teal-600 focus:ring-teal-500 focus:ring-offset-0 bg-slate-50 transition-all"
                />
                <span className="text-xs font-semibold leading-tight">{item.label}</span>
              </label>
            );
          })}
        </div>

        {patientInfo.discussOther && (
          <div className="pt-2">
            <label htmlFor="discussOtherText" className="block text-xs font-bold text-slate-600 mb-1">Please specify Other:</label>
            <input
              id="discussOtherText"
              type="text"
              placeholder="Specify other treatment or request..."
              value={patientInfo.discussOtherText || ''}
              onChange={(e) => handleChange('discussOtherText', e.target.value)}
              className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div className="flex justify-end pt-4">
        <button
          id="intake-next-btn"
          type="submit"
          className="px-6 py-3 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-medium rounded-xl text-sm shadow-sm hover:shadow transition-all flex items-center gap-2 group cursor-pointer"
        >
          Proceed to Consent Selection
          <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </form>
  );
}
