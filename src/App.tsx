/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ExternalLink, 
  Check, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  Settings, 
  Plus, 
  Trash2, 
  RotateCcw, 
  Save, 
  HelpCircle,
  FilePlus,
  ArrowRight,
  Lock,
  LogOut,
  User as UserIcon,
  Mail
} from 'lucide-react';
import SmileLogo from './components/SmileLogo';
import { initAuth, googleSignIn, logout, getAccessToken } from './utils/auth';
import type { User } from 'firebase/auth';

// Exact standard services list
const SERVICES_LIST = [
  'Cleanings & Exams',
  'Dental Implants',
  'Porcelain Veneers',
  'Root Canal Treatment',
  'Dentures & Partials',
  'Teeth Whitening',
  'Tooth-Colored Fillings',
  'Porcelain Crowns',
  'Dental Emergencies'
];

interface FormMapping {
  id: string;
  name: string;
  url: string;
}

// Pre-configured default mappings based on the pdffiller link from the user's workspace
const DEFAULT_SERVICE_FORMS: Record<string, FormMapping[]> = {
  'Cleanings & Exams': [
    { 
      id: 'clean-1', 
      name: 'Patient Information Form', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    },
    { 
      id: 'clean-2', 
      name: 'Patient HIPAA Consent Form', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Dental Implants': [
    { 
      id: 'impl-1', 
      name: 'SBD - Postoperative Care Full Arch Fixed Implant Procedure (AO4)', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Porcelain Veneers': [
    { 
      id: 'ven-1', 
      name: 'SBD - Informed Consent for Porcelain Veneers', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Root Canal Treatment': [
    { 
      id: 'root-1', 
      name: 'SBD - Informed Consent for Root Canal Treatment', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Dentures & Partials': [
    { 
      id: 'dent-1', 
      name: 'SBD - Consent for Dentures or Partials', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Teeth Whitening': [
    { 
      id: 'whit-1', 
      name: 'SBD - Informed Consent for Teeth Whitening', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Tooth-Colored Fillings': [
    { 
      id: 'fill-1', 
      name: 'SBD - Informed Consent for Tooth-Colored Fillings', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Porcelain Crowns': [
    { 
      id: 'crow-1', 
      name: 'SBD - Informed Consent for Porcelain Crowns', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ],
  'Dental Emergencies': [
    { 
      id: 'emer-1', 
      name: 'Medical History & SBD Dental Emergency Consent Form', 
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2' 
    }
  ]
};

export default function App() {
  // Config Mode state
  const [showConfig, setShowConfig] = useState<boolean>(false);

  // Core Service-to-Forms mappings state, persisted in localStorage
  const [serviceForms, setServiceForms] = useState<Record<string, FormMapping[]>>(() => {
    const saved = localStorage.getItem('sbd_service_forms_v4');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse saved forms mapping', e);
      }
    }
    return { ...DEFAULT_SERVICE_FORMS };
  });

  // Keep a local copy of state during editing inside config dashboard
  const [editingForms, setEditingForms] = useState<Record<string, FormMapping[]>>({ ...serviceForms });
  const [configActiveService, setConfigActiveService] = useState<string>('Cleanings & Exams');

  // Selected services checkboxes
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // Current active forms generated for selected services
  const [activeForms, setActiveForms] = useState<FormMapping[]>([]);
  const [isServicesSubmitted, setIsServicesSubmitted] = useState<boolean>(false);

  // Track completion of each unique form by ID
  const [formCompletion, setFormCompletion] = useState<Record<string, boolean>>({});

  // Submission success indicator
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [isSubmittingToSheet, setIsSubmittingToSheet] = useState<boolean>(false);

  // Patient Info
  const [patientName, setPatientName] = useState<string>('');
  const [patientEmail, setPatientEmail] = useState<string>('');

  // Auth State
  const [needsAuth, setNeedsAuth] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setAuthUser(user);
        setNeedsAuth(false);
      },
      () => {
        setAuthUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setAuthUser(result.user);
        setNeedsAuth(false);
      }
    } catch (err: any) {
      console.error('Login failed:', err);
      alert(`Login failed: ${err.message || 'Check the console for details.'}\n\nIf you are running this in a preview iframe, please open the app in a new tab. If you deployed this, ensure your domain is added to Firebase Auth Authorized Domains.`);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setAuthUser(null);
    setNeedsAuth(true);
  };

  // Sync editing forms state when serviceForms updates
  useEffect(() => {
    setEditingForms(JSON.parse(JSON.stringify(serviceForms)));
  }, [serviceForms]);

  // Automatically update active forms when selectedServices or serviceForms change
  useEffect(() => {
    const forms: FormMapping[] = [];
    const seenIds = new Set<string>();

    selectedServices.forEach((service) => {
      const items = serviceForms[service] || [];
      items.forEach((item) => {
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          forms.push(item);
        }
      });
    });

    setActiveForms(forms);

    // Maintain completion state for forms still present, delete stale ones
    setFormCompletion((prev) => {
      const next: Record<string, boolean> = {};
      forms.forEach((f) => {
        next[f.id] = !!prev[f.id];
      });
      return next;
    });
  }, [selectedServices, serviceForms]);

  // Toggle checkboxes in the services selection
  const handleServiceToggle = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  // Process services submission to view corresponding forms
  const handleSubmitServices = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientEmail.trim() || selectedServices.length === 0) {
      alert('Please provide your name, email, and select at least one service.');
      return;
    }
    setSubmissionSuccess(false);
    setIsServicesSubmitted(true);
  };

  // Toggle "I have completed this form" checkbox
  const handleCompletionToggle = (formId: string) => {
    setFormCompletion((prev) => ({
      ...prev,
      [formId]: !prev[formId]
    }));
  };

  // Check if all needed forms are checked as completed
  const allCompleted = activeForms.length > 0 && activeForms.every(
    (f) => !!formCompletion[f.id]
  );

  // Finish patient intake flow
  const handleCompleteSubmission = async () => {
    if (!allCompleted) return;
    
    setIsSubmittingToSheet(true);
    try {
      const token = await getAccessToken();
      if (!token) {
        alert('Authentication required. Please sign in as an admin.');
        setIsSubmittingToSheet(false);
        return;
      }
      
      const response = await fetch('/api/sheets/append', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: patientName,
          email: patientEmail,
          services: selectedServices.join(', '),
          signed: 'Yes'
        })
      });

      if (!response.ok) {
        if (response.status === 403) {
          const errData = await response.json();
          alert(errData.error || 'Access Denied: Your Google account is not authorized to submit data to this spreadsheet. Please contact your administrator.');
          return;
        }
        throw new Error('Failed to save to Google Sheets');
      }

      setSubmissionSuccess(true);
    } catch (err) {
      console.error(err);
      alert('Error saving data to Google Sheets.');
    } finally {
      setIsSubmittingToSheet(false);
    }
  };

  // --- CONFIG DASHBOARD UTILITIES ---
  
  // Add a new empty form row for a service
  const handleAddFormRow = (service: string) => {
    const newForm: FormMapping = {
      id: `custom-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: 'New Fillable Document Name',
      url: 'https://www.pdffiller.com/en/editor/2082516882?flat_pdf_quality=high&mode=link_to_fill&requestHash=263d5a89f9800c438f42f11526de1431e1e354e8b8c7954d935999c0b1675600&lang=en&et=l2f&projectId=2082516882#478f1b8b8f744b0b85881050348829f2'
    };
    
    setEditingForms(prev => ({
      ...prev,
      [service]: [...(prev[service] || []), newForm]
    }));
  };

  // Remove a form from a service
  const handleRemoveFormRow = (service: string, formId: string) => {
    setEditingForms(prev => ({
      ...prev,
      [service]: (prev[service] || []).filter(item => item.id !== formId)
    }));
  };

  // Handle edit of a form's properties
  const handleEditFormValue = (service: string, formId: string, field: 'name' | 'url', value: string) => {
    setEditingForms(prev => {
      const list = prev[service] || [];
      const updatedList = list.map(item => {
        if (item.id === formId) {
          return { ...item, [field]: value };
        }
        return item;
      });
      return {
        ...prev,
        [service]: updatedList
      };
    });
  };

  // Save the full configuration to LocalStorage and apply it
  const handleSaveConfig = () => {
    setServiceForms(editingForms);
    localStorage.setItem('sbd_service_forms_v4', JSON.stringify(editingForms));
    setShowConfig(false);
  };

  // Reset to default clinic settings
  const handleResetToDefaults = () => {
    if (window.confirm('Are you sure you want to restore default form mappings? Any custom additions will be lost.')) {
      setEditingForms(JSON.parse(JSON.stringify(DEFAULT_SERVICE_FORMS)));
      setServiceForms(DEFAULT_SERVICE_FORMS);
      localStorage.setItem('sbd_service_forms_v4', JSON.stringify(DEFAULT_SERVICE_FORMS));
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased flex flex-col justify-between">
      {/* Aesthetic premium dental clinic ribbon banner */}
      <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500" />
      
      <div className="w-full max-w-3xl mx-auto px-4 py-10 sm:px-6 lg:py-14 flex-grow space-y-8">
        
        {/* Main Application Container Card */}
        <div className="bg-white rounded-2xl border border-slate-200/60 shadow-xl overflow-hidden p-6 sm:p-10 space-y-8">
          
          {/* Header Brand Block */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-8 gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <SmileLogo className="flex items-center gap-3 select-none" iconClassName="h-14 w-14 text-teal-600" />
              <div className="h-px w-full sm:h-12 sm:w-px bg-slate-200" />
              <div className="space-y-0.5">
                <span className="text-xs font-bold uppercase tracking-widest text-teal-600">DENTAL PROCEDURES</span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-none mt-1">
                  Patient Intake Portal
                </h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {needsAuth ? (
                <button
                  type="button"
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-all cursor-pointer shadow-2xs"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    <path fill="none" d="M1 1h22v22H1z" />
                  </svg>
                  {isLoggingIn ? 'Signing in...' : 'Sign in as Admin'}
                </button>
              ) : authUser && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 border-transparent rounded-xl text-xs font-semibold text-slate-700 transition-all cursor-pointer"
                  title={`Signed in as ${authUser.email}`}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setEditingForms(JSON.parse(JSON.stringify(serviceForms)));
                  setShowConfig(!showConfig);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 border rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  showConfig 
                    ? 'bg-amber-50 border-amber-300 text-amber-800' 
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 shadow-2xs'
                }`}
              >
                <Settings className={`h-4 w-4 ${showConfig ? 'animate-spin' : ''}`} />
                <span>{showConfig ? 'Exit Admin Dashboard' : 'Configure Fillables'}</span>
              </button>
            </div>
          </div>

          {/* ADMIN PORTAL: Fillable-to-Service Mapper */}
          {showConfig ? (
            <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 space-y-6 animate-fade-in shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200/60">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-slate-600" />
                    Admin: Service & Fillables Association Settings
                  </h3>
                  <p className="text-xs text-slate-500">
                    Map which PDF Filler or online signature documents are required for specific dental services.
                  </p>
                </div>
                
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={handleResetToDefaults}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-600 transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
              </div>

              {/* Service Tabs Selection */}
              <div className="flex flex-wrap gap-1.5 bg-slate-200/50 p-1 rounded-xl">
                {SERVICES_LIST.map((service) => (
                  <button
                    key={service}
                    type="button"
                    onClick={() => setConfigActiveService(service)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      configActiveService === service
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-800 hover:bg-white/45'
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>

              {/* Active Forms Mapper for Selected Service */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Target Service</h4>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{configActiveService}</p>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => handleAddFormRow(configActiveService)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 hover:text-teal-800 border border-teal-100 rounded-lg text-xs font-semibold transition-all shadow-3xs"
                  >
                    <FilePlus className="h-3.5 w-3.5" />
                    Add Document Link
                  </button>
                </div>

                {/* Form Items List */}
                <div className="space-y-4 pt-2">
                  {(!editingForms[configActiveService] || editingForms[configActiveService].length === 0) ? (
                    <div className="text-center py-6 border border-dashed border-slate-200 rounded-xl">
                      <HelpCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-xs text-slate-500">No documents mapped to this service yet.</p>
                      <button
                        type="button"
                        onClick={() => handleAddFormRow(configActiveService)}
                        className="text-xs font-bold text-teal-600 hover:underline mt-1 inline-block"
                      >
                        Create first mapped document
                      </button>
                    </div>
                  ) : (
                    editingForms[configActiveService].map((form, index) => (
                      <div key={form.id} className="relative bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-4 items-start shadow-3xs">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-600">
                          {index + 1}
                        </span>

                        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Document Title</label>
                            <input
                              type="text"
                              value={form.name}
                              onChange={(e) => handleEditFormValue(configActiveService, form.id, 'name', e.target.value)}
                              className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-3xs"
                              placeholder="e.g. Tooth Whitening Consent Form"
                            />
                          </div>
                          
                          <div className="space-y-1">
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">Fillable PDF / Document URL</label>
                            <input
                              type="url"
                              value={form.url}
                              onChange={(e) => handleEditFormValue(configActiveService, form.id, 'url', e.target.value)}
                              className="block w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-3xs text-slate-600"
                              placeholder="https://www.pdffiller.com/..."
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveFormRow(configActiveService, form.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all shrink-0 mt-4 md:mt-1 cursor-pointer"
                          title="Remove association"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Action Buttons to save map configuration */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSaveConfig}
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-teal-600/10 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Save and Apply Associations
                </button>
                <button
                  type="button"
                  onClick={() => setShowConfig(false)}
                  className="px-4 py-2.5 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* PATIENT VIEW: Step 1 Services */}
              <div className="space-y-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-teal-600">Step 1 of 2</label>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    What services are you trying to avail?
                  </h2>
                  <p className="text-xs text-slate-400 font-medium">
                    Please tick the treatments you are scheduled for or visiting us for today.
                  </p>
                </div>

                <form onSubmit={handleSubmitServices} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <UserIcon className="h-4 w-4" />
                        </div>
                        <input
                          type="text"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          className="block w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-3xs"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                          <Mail className="h-4 w-4" />
                        </div>
                        <input
                          type="email"
                          required
                          value={patientEmail}
                          onChange={(e) => setPatientEmail(e.target.value)}
                          className="block w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-3xs"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {SERVICES_LIST.map((service) => {
                      const isChecked = selectedServices.includes(service);
                      return (
                        <label
                          key={service}
                          className={`flex items-start gap-3.5 p-4 rounded-xl border transition-all cursor-pointer select-none group ${
                            isChecked
                              ? 'bg-teal-50/40 border-teal-500/70 shadow-2xs'
                              : 'bg-white hover:bg-slate-50 border-slate-200/80 hover:border-slate-300'
                          }`}
                        >
                          <div className="relative flex items-center mt-0.5">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleServiceToggle(service)}
                              className="sr-only"
                            />
                            <div className={`h-5 w-5 rounded-md border flex items-center justify-center transition-all ${
                              isChecked 
                                ? 'bg-teal-600 border-teal-600 shadow-sm shadow-teal-600/10' 
                                : 'bg-white border-slate-300 group-hover:border-slate-400'
                            }`}>
                              {isChecked && <Check className="h-3.5 w-3.5 text-white stroke-[3px]" />}
                            </div>
                          </div>
                          
                          <span className={`text-[14px] font-semibold transition-colors ${
                            isChecked ? 'text-teal-900' : 'text-slate-700 group-hover:text-slate-900'
                          }`}>
                            {service}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="pt-2">
                    <button
                      id="btn-services-submit"
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl uppercase tracking-wider transition-all shadow-md shadow-slate-900/10 cursor-pointer active:scale-[0.98] inline-flex items-center justify-center gap-1.5"
                    >
                      <span>SUBMIT SERVICES</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              </div>

              {/* PATIENT VIEW: Step 2 Interactive Custom Mapped Fillable Forms */}
              {isServicesSubmitted && activeForms.length > 0 && (
                <div className="border-t border-slate-100 pt-10 space-y-8 animate-fade-in">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-teal-600">Step 2 of 2</label>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                      Please Review and Sign Consents:
                    </h2>
                    <p className="text-xs text-slate-400 font-medium">
                      Click each mapped fillable link below, sign and submit online, then return here to confirm.
                    </p>
                  </div>

                  {/* Active Mapped Forms */}
                  <div className="space-y-4">
                    {activeForms.map((form) => {
                      const isCompleted = !!formCompletion[form.id];

                      return (
                        <div 
                          key={form.id} 
                          className={`p-5 rounded-xl border transition-all space-y-4 ${
                            isCompleted 
                              ? 'bg-slate-50/70 border-slate-200' 
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg ${isCompleted ? 'bg-slate-200 text-slate-600' : 'bg-teal-50 text-teal-600'}`}>
                                <FileText className="h-5 w-5" />
                              </div>
                              <div>
                                <a
                                  href={form.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-teal-600 hover:text-teal-800 text-sm font-bold underline decoration-teal-300 hover:decoration-teal-700 underline-offset-4 cursor-pointer inline-flex items-center gap-1.5 transition-colors"
                                >
                                  <span>{form.name} Fillable</span>
                                  <ExternalLink className="h-4 w-4" />
                                </a>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                              {isCompleted && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[11px] font-semibold">
                                  <Check className="h-3.5 w-3.5 text-slate-500" />
                                  Completed
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                            <label className="flex items-center gap-3 cursor-pointer select-none text-[13.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors pl-1">
                              <div className="relative flex items-center">
                                <input
                                  type="checkbox"
                                  checked={isCompleted}
                                  onChange={() => handleCompletionToggle(form.id)}
                                  className="sr-only"
                                />
                                <div className={`h-5 w-5 rounded-md border flex items-center justify-center transition-all ${
                                  isCompleted 
                                    ? 'bg-green-600 border-green-600 shadow-xs' 
                                    : 'bg-white border-slate-300'
                                }`}>
                                  {isCompleted && <Check className="h-3.5 w-3.5 text-white stroke-[3px]" />}
                                </div>
                              </div>
                              <span>I have completed this form.</span>
                            </label>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Submission and Confirmation Block */}
                  <div className="pt-6 border-t border-slate-100 space-y-4">
                    <button
                      id="btn-complete-submission"
                      type="button"
                      onClick={handleCompleteSubmission}
                      disabled={!allCompleted || isSubmittingToSheet}
                      className={`w-full sm:w-auto px-7 py-3.5 border text-xs font-bold uppercase tracking-wider rounded-xl transition-all inline-flex items-center justify-center gap-2 ${
                        allCompleted && !isSubmittingToSheet
                          ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800 shadow-md shadow-slate-900/15 cursor-pointer active:scale-[0.98]'
                          : 'bg-slate-100 border-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <ShieldCheck className="h-4 w-4" />
                      {isSubmittingToSheet ? 'SUBMITTING...' : 'COMPLETE SUBMISSION'}
                    </button>

                    {/* Completion Alert Success */}
                    {submissionSuccess && (
                      <div className="bg-green-50 border border-green-100 text-green-800 p-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-2xs">
                        <Sparkles className="h-5 w-5 text-green-600 shrink-0" />
                        <div className="text-sm font-medium">
                          Submission complete. We have successfully received your signature confirmations. Thank you!
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </div>

      {/* Footer block */}
      <footer className="w-full text-center py-8 border-t border-slate-100 text-[11.5px] font-semibold text-slate-400 tracking-wider bg-white">
        &copy; {new Date().getFullYear()} DENTAL PROCEDURES &bull; SECURE MEDICAL RECORD INGESTION
      </footer>
    </div>
  );
}
