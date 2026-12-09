import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from './Magnetic';
import { trackEvent, getStoredUtm, captureUtmParams } from '../utils/analytics';

const CUSTOMER_TYPES = ['Homeowner', 'Contractor', 'Builder', 'Architect', 'Dealer', 'Developer'];
const BLOCK_SIZES = ['4"', '6"', '8"'];

function generateLeadRef() {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const code = Math.floor(1000 + Math.random() * 9000);
  return `JB-${stamp}-${code}`;
}

const PROJECT_TYPES = [
  {
    id: 'new-project',
    label: 'New Project',
    description: 'Ground-up residential, commercial, or infrastructure build',
  },
  {
    id: 'renovation',
    label: 'Renovation',
    description: 'Structural repair, re-plastering, or upgrading existing walls',
  },
  {
    id: 'extension',
    label: 'Extension',
    description: 'Adding new floors, rooms, or boundary structures',
  },
];

const PROJECT_SCALES = [
  {
    id: 'individual',
    label: 'Individual Home / Villa',
    hint: 'Single plot construction, home remodel, or boundary wall',
  },
  {
    id: 'multi-storey',
    label: 'Multi-Storey / Apartments',
    hint: 'Residential complex, G+3 & above, or layout development',
  },
  {
    id: 'commercial',
    label: 'Commercial / Infrastructure',
    hint: 'Industrial sheds, warehouses, roads, or bulk supply',
  },
];

const MATERIAL_OPTIONS = [
  { id: 'Solid Cement Blocks', note: '4" · 6" · 8" Hydro-Pressed' },
  { id: 'AAC Blocks', note: '4" · 6" · 8" Lightweight' },
  { id: 'Aggregates', note: '6mm · 12mm · 20mm · 40mm' },
  { id: 'Washed & Crushed Sand', note: 'M-Sand · P-Sand · C-Sand' },
];

const STEPS = [
  { num: 1, key: 'project', label: 'Project' },
  { num: 2, key: 'details', label: 'Details' },
  { num: 3, key: 'contact', label: 'Contact' },
];

function ProjectIllustration({ id, selected }) {
  const accent = selected ? '#c87a5d' : '#9e9e9e';
  const accentFill = selected ? 'rgba(200, 122, 93, 0.28)' : 'rgba(255, 255, 255, 0.06)';
  const mutedFill = 'rgba(255, 255, 255, 0.04)';
  const mutedStroke = selected ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.25)';

  if (id === 'new-project') {
    return (
      <svg viewBox="0 0 120 96" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
        {/* Concrete slab base */}
        <polygon points="60,82 18,62 60,44 102,62" fill={mutedFill} stroke={mutedStroke} strokeWidth="1.2" />
        {/* Main rising structural blockwork volume */}
        <polygon points="60,72 30,58 30,30 60,44" fill={accentFill} stroke={accent} strokeWidth="1.5" />
        <polygon points="60,72 90,58 90,30 60,44" fill={accentFill} stroke={accent} strokeWidth="1.5" />
        <polygon points="60,44 30,30 60,16 90,30" fill={selected ? 'rgba(200,122,93,0.42)' : 'rgba(255,255,255,0.1)'} stroke={accent} strokeWidth="1.5" />
        {/* Block course lines */}
        <line x1="30" y1="40" x2="60" y2="54" stroke={accent} strokeWidth="0.9" strokeOpacity="0.65" />
        <line x1="30" y1="49" x2="60" y2="63" stroke={accent} strokeWidth="0.9" strokeOpacity="0.65" />
        <line x1="60" y1="54" x2="90" y2="40" stroke={accent} strokeWidth="0.9" strokeOpacity="0.65" />
        <line x1="60" y1="63" x2="90" y2="49" stroke={accent} strokeWidth="0.9" strokeOpacity="0.65" />
        {/* Corner foundation markers */}
        <line x1="60" y1="10" x2="60" y2="16" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
        <line x1="56" y1="13" x2="64" y2="13" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'renovation') {
    return (
      <svg viewBox="0 0 120 96" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
        {/* Existing structure left wall & roof */}
        <polygon points="60,74 26,58 26,34 60,50" fill={mutedFill} stroke={mutedStroke} strokeWidth="1.3" />
        <polygon points="60,50 26,34 60,18 94,34" fill={mutedFill} stroke={mutedStroke} strokeWidth="1.3" />
        {/* Renovated right facade */}
        <polygon points="60,74 94,58 94,34 60,50" fill={accentFill} stroke={accent} strokeWidth="1.5" />
        {/* Highlighted structural patch / resurfaced grid */}
        <polygon points="67,64 87,54 87,41 67,51" fill={selected ? 'rgba(200,122,93,0.45)' : 'rgba(255,255,255,0.12)'} stroke={accent} strokeWidth="1.3" />
        <line x1="77" y1="46" x2="77" y2="59" stroke={accent} strokeWidth="1" strokeOpacity="0.8" />
        <line x1="67" y1="57" x2="87" y2="47" stroke={accent} strokeWidth="1" strokeOpacity="0.8" />
        {/* Existing window on left */}
        <polygon points="36,53 46,58 46,47 36,42" fill="rgba(255,255,255,0.08)" stroke={mutedStroke} strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 96" className="w-24 h-20 mx-auto" fill="none" aria-hidden="true">
      {/* Existing structure (left) */}
      <polygon points="48,74 20,61 20,38 48,51" fill={mutedFill} stroke={mutedStroke} strokeWidth="1.2" />
      <polygon points="48,74 72,63 72,40 48,51" fill={mutedFill} stroke={mutedStroke} strokeWidth="1.2" />
      <polygon points="48,51 20,38 44,27 72,40" fill={mutedFill} stroke={mutedStroke} strokeWidth="1.2" />
      {/* New extension wing (right) */}
      <polygon points="72,69 54,61 54,38 72,46" fill={accentFill} stroke={accent} strokeWidth="1.5" />
      <polygon points="72,69 100,56 100,33 72,46" fill={accentFill} stroke={accent} strokeWidth="1.5" />
      <polygon points="72,46 54,38 82,25 100,33" fill={selected ? 'rgba(200,122,93,0.42)' : 'rgba(255,255,255,0.12)'} stroke={accent} strokeWidth="1.5" />
      {/* Extension alignment guide */}
      <line x1="82" y1="17" x2="82" y2="22" stroke={accent} strokeWidth="1.3" strokeDasharray="2 2" />
      <line x1="78" y1="20" x2="86" y2="20" stroke={accent} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function GuidedQuoteForm() {
  const [searchParams] = useSearchParams();
  const initialMaterial = searchParams.get('material');
  const initialItem = searchParams.get('item');
  const initialSize = searchParams.get('size');
  const initialQty = searchParams.get('qty');
  const validInitialMaterial = MATERIAL_OPTIONS.some((m) => m.id === initialMaterial)
    ? [initialMaterial]
    : [];

  useEffect(() => {
    captureUtmParams();
  }, []);

  const [step, setStep] = useState(1);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [submitError, setSubmitError] = useState('');
  const [focused, setFocused] = useState('');
  const [leadRef, setLeadRef] = useState('');

  const [formData, setFormData] = useState({
    projectType: '',
    projectScale: '',
    customerType: 'Homeowner',
    materials: validInitialMaterial,
    blockSize: BLOCK_SIZES.includes(initialSize) ? initialSize : '6"',
    quantity: initialQty || '',
    location: '',
    requiredDate: '',
    name: '',
    phone: '',
    company: '',
    email: '',
    notes: initialItem ? `Enquiry regarding: ${initialItem}` : '',
    consent: true,
    websiteHoneypot: '',
  });

  const selectedProjectObj = PROJECT_TYPES.find((p) => p.id === formData.projectType);
  const selectedScaleObj = PROJECT_SCALES.find((s) => s.id === formData.projectScale);
  const showBlockSizePicker =
    formData.materials.includes('Solid Cement Blocks') ||
    formData.materials.includes('AAC Blocks');

  const toggleMaterial = (materialId) => {
    trackEvent('select_material', { material: materialId });
    setFormData((prev) => {
      const exists = prev.materials.includes(materialId);
      return {
        ...prev,
        materials: exists
          ? prev.materials.filter((m) => m !== materialId)
          : [...prev.materials, materialId],
      };
    });
  };

  const handleReset = () => {
    setFormData({
      projectType: '',
      projectScale: '',
      customerType: 'Homeowner',
      materials: [],
      blockSize: '6"',
      quantity: '',
      location: '',
      requiredDate: '',
      name: '',
      phone: '',
      company: '',
      email: '',
      notes: '',
      consent: true,
      websiteHoneypot: '',
    });
    setLeadRef('');
    setSubmitError('');
    setStep(1);
    setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.websiteHoneypot) return; // Honeypot spam guard
    if (!formData.consent) {
      setSubmitError('Please confirm consent so our team may contact you regarding this enquiry.');
      return;
    }

    const refId = generateLeadRef();
    const utm = getStoredUtm();
    const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    const googleSheetWebhookUrl = import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL?.trim();
    const webhookUrl = import.meta.env.VITE_ENQUIRY_WEBHOOK_URL?.trim();
    setSubmitError('');
    setStatus('submitting');

    const selectedMaterials = formData.materials.length
      ? formData.materials.join(', ')
      : 'Need recommendation';

    const payload = {
      leadId: refId,
      timestamp: new Date().toISOString(),
      customerName: formData.name,
      mobile: formData.phone,
      email: formData.email || 'Not provided',
      company: formData.company || 'Not provided',
      customerType: formData.customerType,
      projectType: selectedProjectObj?.label || formData.projectType,
      projectScale: selectedScaleObj?.label || formData.projectScale,
      category: selectedMaterials,
      size: showBlockSizePicker ? formData.blockSize : 'N/A',
      estimatedQuantity: formData.quantity || 'Not specified',
      location: formData.location,
      requiredDate: formData.requiredDate || 'Flexible',
      utmSource: utm.utm_source || 'direct',
      status: 'New',
      ownerRemarks: formData.notes,
    };

    const sheetPayload = {
      leadId: refId,
      timestamp: payload.timestamp,
      name: formData.name,
      phone: formData.phone,
      email: formData.email || 'Not provided',
      company: formData.company || 'Not provided',
      customerType: formData.customerType,
      projectType: payload.projectType,
      projectScale: payload.projectScale,
      material: showBlockSizePicker
        ? `${selectedMaterials} (${formData.blockSize})`
        : selectedMaterials,
      quantity: formData.quantity || 'Not specified',
      location: formData.location,
      requiredDate: payload.requiredDate,
      message: formData.notes || '',
      utmSource: payload.utmSource,
    };

    try {
      // Fire Google Sheets Apps Script POST in the background alongside Web3Forms
      const googleSheetPromise = googleSheetWebhookUrl
        ? fetch(googleSheetWebhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(sheetPayload),
          }).catch(() => null)
        : Promise.resolve(null);

      if (web3formsKey) {
        const web3Payload = {
          access_key: web3formsKey,
          subject: `New Quote Request (${refId}) — ${formData.name}`,
          from_name: 'Jelly Briicks Website',
          ...(formData.email ? { replyto: formData.email } : {}),
          botcheck: false,
          ...payload,
        };

        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(web3Payload),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms rejected request');
        }
      }

      if (webhookUrl) {
        const isAppsScript =
          webhookUrl.includes('script.google.com') ||
          webhookUrl.includes('script.googleusercontent.com');

        if (isAppsScript) {
          await fetch(webhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload),
          });
        } else {
          const res = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('Webhook rejected request');
        }
      }

      await googleSheetPromise;
      setLeadRef(refId);
      setStatus('success');
      trackEvent('generate_lead', {
        lead_ref: refId,
        customer_type: formData.customerType,
        has_materials: formData.materials.length > 0,
      });
    } catch {
      setSubmitError('Unable to submit quote request right now — please try again or message us directly on WhatsApp.');
      setStatus('idle');
    }
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hello Jelly Briicks team, I would like a project quote:',
      leadRef ? `• Reference ID: ${leadRef}` : null,
      `• Customer Type: ${formData.customerType}`,
      `• Project Type: ${selectedProjectObj?.label || formData.projectType}`,
      `• Build Scale: ${selectedScaleObj?.label || formData.projectScale}`,
      `• Materials: ${formData.materials.length ? formData.materials.join(', ') : 'Need recommendation'}`,
      showBlockSizePicker ? `• Block Size: ${formData.blockSize}` : null,
      formData.quantity ? `• Est. Quantity: ${formData.quantity}` : null,
      formData.requiredDate ? `• Required Date: ${formData.requiredDate}` : null,
      `• Site Location: ${formData.location}`,
      `• Name: ${formData.name}`,
      `• Phone: ${formData.phone}`,
      formData.company ? `• Company: ${formData.company}` : null,
      formData.email ? `• Email: ${formData.email}` : null,
      formData.notes ? `• Notes: ${formData.notes}` : null,
    ].filter(Boolean);

    return `https://wa.me/917892881650?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const inputClass = (field) =>
    `w-full bg-white/[0.03] border rounded-xl px-4 py-3.5 text-white font-light text-sm focus:outline-none transition-all duration-300 placeholder:text-white/25 ${
      focused === field
        ? 'border-jelly-rust bg-white/[0.05]'
        : 'border-white/[0.1] hover:border-white/25'
    }`;

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-8 sm:p-12 md:p-14"
      >
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-14 h-14 rounded-full bg-jelly-rust/15 border border-jelly-rust/40 flex items-center justify-center text-2xl text-jelly-rust mb-6">
            ✓
          </div>
          <h3 className="font-display text-4xl text-white mb-3">Quote Request Received.</h3>
          <p className="text-white/60 font-light max-w-md text-sm leading-relaxed">
            Our team will review your project specifications and contact you within 24 hours.
          </p>
        </div>

        {/* Structured Enquiry Summary */}
        <div className="bg-black/40 border border-white/[0.08] rounded-xl p-6 mb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-[10px] tracking-[0.25em] text-jelly-rust font-bold uppercase">
              ENQUIRY SUMMARY
            </span>
            {leadRef && (
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-white/65 px-2.5 py-1 rounded bg-white/[0.05] border border-white/10">
                REF: {leadRef}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="block text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">Customer Category</span>
              <span className="text-white font-medium">{formData.customerType}</span>
            </div>
            <div>
              <span className="block text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">Project Type &amp; Scale</span>
              <span className="text-white font-medium">
                {selectedProjectObj?.label} · {selectedScaleObj?.label}
              </span>
            </div>
            <div>
              <span className="block text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">Materials</span>
              <span className="text-white font-medium">
                {formData.materials.length > 0 ? formData.materials.join(', ') : 'Open to recommendations'}
                {showBlockSizePicker ? ` (${formData.blockSize})` : ''}
              </span>
            </div>
            <div>
              <span className="block text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">Site Location</span>
              <span className="text-white font-medium">{formData.location}</span>
            </div>
            <div>
              <span className="block text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">Contact</span>
              <span className="text-white font-medium">
                {formData.name} · <span className="whitespace-nowrap">{formData.phone}</span>
              </span>
            </div>
            {formData.quantity && (
              <div>
                <span className="block text-[10px] tracking-[0.2em] text-white/40 uppercase mb-1">Est. Quantity</span>
                <span className="text-white font-medium">{formData.quantity}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Magnetic>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { lead_ref: leadRef })}
              className="w-full sm:w-auto px-6 py-4 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.18em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust inline-flex items-center justify-center gap-2 rounded-xl whitespace-nowrap"
            >
              Send Directly on WhatsApp ↗
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto px-6 py-4 border border-white/15 text-white/70 text-[11px] font-bold tracking-[0.18em] uppercase hover:border-white/40 hover:text-white transition-all duration-300 rounded-xl cursor-pointer whitespace-nowrap"
          >
            Start Another Enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6 sm:p-10 md:p-12 border border-white/[0.08]">
      {/* 3-Step Top Progress Bar */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-10">
        {STEPS.map((s) => {
          const isCompleted = step > s.num;
          const isCurrent = step === s.num;
          const canJump = s.num < step;
          return (
            <button
              key={s.key}
              type="button"
              disabled={!canJump}
              onClick={() => canJump && setStep(s.num)}
              className={`text-left group ${canJump ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden mb-2.5">
                <motion.div
                  initial={false}
                  animate={{
                    width: isCompleted ? '100%' : isCurrent ? '60%' : '0%',
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-jelly-rust rounded-full"
                />
              </div>
              <div
                className={`text-[10px] tracking-[0.2em] font-bold uppercase transition-colors ${
                  isCurrent
                    ? 'text-white'
                    : isCompleted
                    ? 'text-jelly-rust group-hover:text-white'
                    : 'text-white/30'
                }`}
              >
                0{s.num} · {s.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8">
              <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">
                What kind of project are you planning?
              </h2>
              <p className="text-sm text-white/50 font-light">
                Tap an option below so we can tailor your quote before asking for contact details.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {PROJECT_TYPES.map((type) => {
                const isSelected = formData.projectType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, projectType: type.id }))}
                    aria-pressed={isSelected}
                    className={`relative text-left p-5 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col group ${
                      isSelected
                        ? 'border-jelly-rust bg-jelly-rust/[0.08] shadow-[0_0_30px_rgba(200,122,93,0.12)]'
                        : 'border-white/[0.08] bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    {/* Top-right radio indicator */}
                    <div className="flex justify-end w-full mb-2">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-jelly-rust bg-jelly-rust'
                            : 'border-white/25 group-hover:border-white/50'
                        }`}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                    </div>

                    {/* Isometric Architectural SVG */}
                    <div className="my-2 w-full">
                      <ProjectIllustration id={type.id} selected={isSelected} />
                    </div>

                    {/* Label & short copy */}
                    <div className="mt-4 text-center flex-1">
                      <div className="text-sm font-semibold text-white tracking-wide mb-1">
                        {type.label}
                      </div>
                      <div className="text-[11px] text-white/45 font-light leading-snug">
                        {type.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={!formData.projectType}
                onClick={() => {
                  trackEvent('enquiry_start', { project_type: formData.projectType });
                  setStep(2);
                }}
                className={`w-full sm:w-auto px-10 py-4 rounded-xl text-[11px] font-bold tracking-[0.25em] uppercase transition-all duration-300 ${
                  formData.projectType
                    ? 'bg-jelly-rust text-white hover:bg-white hover:text-black cursor-pointer glow-rust'
                    : 'bg-white/[0.06] text-white/25 cursor-not-allowed'
                }`}
              >
                Continue →
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8">
              <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">
                What is the build scale &amp; material need?
              </h2>
              <p className="text-sm text-white/50 font-light">
                Select your project size and tap any materials you require.
              </p>
            </div>

            {/* Project Scale — Stacked Radio Rows */}
            <div className="mb-8">
              <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-3">
                Project Scale *
              </label>
              <div className="space-y-3">
                {PROJECT_SCALES.map((scale) => {
                  const isSelected = formData.projectScale === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, projectScale: scale.id }))}
                      aria-pressed={isSelected}
                      className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? 'border-jelly-rust bg-jelly-rust/[0.08]'
                          : 'border-white/[0.08] bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium text-white">{scale.label}</div>
                        <div className="text-xs text-white/45 font-light mt-0.5">{scale.hint}</div>
                      </div>
                      <span
                        className={`w-4 h-4 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                          isSelected ? 'border-jelly-rust bg-jelly-rust' : 'border-white/25'
                        }`}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Materials Needed — Multi-Select Tap Cards */}
            <div className="mb-8">
              <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-3">
                Materials Interested In (Tap all that apply)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MATERIAL_OPTIONS.map((mat) => {
                  const isSelected = formData.materials.includes(mat.id);
                  return (
                    <button
                      key={mat.id}
                      type="button"
                      onClick={() => toggleMaterial(mat.id)}
                      aria-pressed={isSelected}
                      className={`text-left px-4 py-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-jelly-rust bg-jelly-rust/[0.08]'
                          : 'border-white/[0.08] bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold text-white tracking-wide">{mat.id}</div>
                        <div className="text-[11px] text-white/40 font-light">{mat.note}</div>
                      </div>
                      <span
                        className={`w-4 h-4 shrink-0 rounded border flex items-center justify-center text-[10px] transition-colors ${
                          isSelected
                            ? 'border-jelly-rust bg-jelly-rust text-white'
                            : 'border-white/25 text-transparent'
                        }`}
                      >
                        ✓
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Block Size Selector (only when Solid Cement Blocks or AAC Blocks selected) */}
            {showBlockSizePicker && (
              <div className="mb-8">
                <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-3">
                  Block Thickness Size
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {BLOCK_SIZES.map((sz) => {
                    const activeSz = formData.blockSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, blockSize: sz }));
                          trackEvent('select_block_size', { block_size: sz });
                        }}
                        className={`py-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          activeSz
                            ? 'border-jelly-rust bg-jelly-rust/15 text-white'
                            : 'border-white/[0.08] bg-white/[0.02] text-white/60 hover:text-white'
                        }`}
                      >
                        {sz} Thickness
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Quantity & Required Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              <div>
                <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2.5">
                  Estimated Quantity (Optional)
                </label>
                <input
                  type="text"
                  value={formData.quantity}
                  onChange={(e) => setFormData((prev) => ({ ...prev, quantity: e.target.value }))}
                  onFocus={() => setFocused('quantity')}
                  onBlur={() => setFocused('')}
                  placeholder="e.g. 5,000 blocks or 40 tonnes aggregates"
                  className={inputClass('quantity')}
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2.5">
                  Required Delivery Date (Optional)
                </label>
                <input
                  type="date"
                  value={formData.requiredDate}
                  onChange={(e) => setFormData((prev) => ({ ...prev, requiredDate: e.target.value }))}
                  onFocus={() => setFocused('requiredDate')}
                  onBlur={() => setFocused('')}
                  className={inputClass('requiredDate')}
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/15 text-white/70 text-[11px] font-bold tracking-[0.2em] uppercase hover:border-white/40 hover:text-white transition-all duration-300 cursor-pointer"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!formData.projectScale}
                onClick={() => setStep(3)}
                className={`w-full sm:w-auto px-10 py-4 rounded-xl text-[11px] font-bold tracking-[0.25em] uppercase transition-all duration-300 ${
                  formData.projectScale
                    ? 'bg-jelly-rust text-white hover:bg-white hover:text-black cursor-pointer glow-rust'
                    : 'bg-white/[0.06] text-white/25 cursor-not-allowed'
                }`}
              >
                Continue →
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.form
            key="step-3"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Selected Project Pill Recap */}
            <div className="flex flex-wrap items-center gap-2 mb-6 pb-5 border-b border-white/[0.06]">
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-full bg-jelly-rust/15 text-jelly-rust border border-jelly-rust/30">
                {selectedProjectObj?.label}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded-full bg-white/[0.05] text-white/70 border border-white/[0.08]">
                {selectedScaleObj?.label}
              </span>
              {formData.materials.map((m) => (
                <span
                  key={m}
                  className="text-[10px] tracking-[0.15em] uppercase font-semibold px-3 py-1 rounded-full bg-white/[0.04] text-white/60 border border-white/[0.08]"
                >
                  {m}
                </span>
              ))}
            </div>

            <div className="mb-8">
              <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">
                Where is the site &amp; how can we reach you?
              </h2>
              <p className="text-sm text-white/50 font-light">
                Final step — enter your contact details for delivery pricing and lead times.
              </p>
            </div>

            <div className="space-y-5 mb-10">
              {/* Hidden spam honeypot field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.websiteHoneypot}
                onChange={(e) => setFormData((prev) => ({ ...prev, websiteHoneypot: e.target.value }))}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2">
                    Customer Category *
                  </label>
                  <select
                    value={formData.customerType}
                    onChange={(e) => setFormData((prev) => ({ ...prev, customerType: e.target.value }))}
                    className={`${inputClass('customerType')} bg-[#0c0c0c]`}
                  >
                    {CUSTOMER_TYPES.map((ct) => (
                      <option key={ct} value={ct}>
                        {ct}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2">
                    Site Location / City *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                    onFocus={() => setFocused('location')}
                    onBlur={() => setFocused('')}
                    placeholder="e.g. Nelamangala, Whitefield, Bengaluru"
                    className={inputClass('location')}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused('')}
                    placeholder="Your full name"
                    className={inputClass('name')}
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    onFocus={() => setFocused('phone')}
                    onBlur={() => setFocused('')}
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClass('phone')}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2">
                    Company (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
                    onFocus={() => setFocused('company')}
                    onBlur={() => setFocused('')}
                    placeholder="Builder / Contractor name"
                    className={inputClass('company')}
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                    placeholder="you@example.com"
                    className={inputClass('email')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-2">
                  Additional Requirements / Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                  onFocus={() => setFocused('notes')}
                  onBlur={() => setFocused('')}
                  placeholder="Preferred delivery schedule or unloading notes..."
                  className={`${inputClass('notes')} resize-none`}
                />
              </div>

              {/* Explicit Contact Consent */}
              <label className="flex items-start gap-3 text-xs text-white/65 font-light cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData((prev) => ({ ...prev, consent: e.target.checked }))}
                  className="mt-0.5 accent-[#c87a5d] shrink-0"
                />
                <span>
                  I consent to Jelly Briicks (by Marutii Rocks) contacting me via phone or WhatsApp regarding this quotation enquiry per the{' '}
                  <Link to="/privacy-policy" className="text-jelly-rust hover:underline">
                    Privacy Policy
                  </Link>.
                </span>
              </label>

              {submitError && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300">
                  {submitError}
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/15 text-white/70 text-[11px] font-bold tracking-[0.2em] uppercase hover:border-white/40 hover:text-white transition-all duration-300 cursor-pointer"
              >
                ← Back
              </button>
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto px-12 py-4 rounded-xl bg-jelly-rust text-white text-[11px] font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust cursor-pointer disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Quote Request'}
                </button>
              </Magnetic>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
