'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { serviceEnquirySchema, ServiceEnquiryInput } from '@/lib/validation';
import { dictionary } from '@/lib/dictionary';
import { trackConversion } from '@/lib/analytics';
import CustomSelect from '@/components/ui/CustomSelect';
import { CheckCircle2, AlertCircle, Loader2, Send, RotateCcw } from 'lucide-react';

const contactFormSchema = serviceEnquirySchema.extend({
  emirate: z.string().min(1, { message: 'Please select a location' }),
  projectType: z.string().min(1, { message: 'Please select an enquiry type' }),
});

const LOCATION_OPTIONS = dictionary.emirates.map((em) => ({
  value: em,
  label: em,
}));

const ENQUIRY_TYPE_OPTIONS = dictionary.projectTypes.map((pt) => ({
  value: pt,
  label: pt,
}));

export default function ContactFormClient() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [successRef, setSuccessRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ServiceEnquiryInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      serviceSlug: 'general-contact-enquiry',
      serviceTitle: 'General Contact Us Enquiry',
      name: '',
      company: '',
      phone: '',
      email: '',
      emirate: '',
      projectType: '',
      message: '',
      sourceUrl: '',
      consent: false,
      website: '',
    },
  });

  const selectedEmirate = watch('emirate') || '';
  const selectedProjectType = watch('projectType') || '';

  const onSubmit = async (data: ServiceEnquiryInput) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const payload: ServiceEnquiryInput = {
        ...data,
        sourceUrl:
          typeof window !== 'undefined'
            ? window.location.href
            : 'https://www.visionenergyme.com/contact',
      };
      const res = await fetch('/api/enquiries/service', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Failed to submit contact enquiry');
      }
      trackConversion('enquiry_submit', {
        form: 'contact_page',
        ref: String(result.reference || ''),
        location: data.emirate || '',
      });
      setSuccessRef(result.reference);
      router.push(
        `/thank-you?ref=${encodeURIComponent(String(result.reference || ''))}&type=contact`
      );
    } catch (err: unknown) {
      setServerError(
        err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (successRef) {
    return (
      <div className="bg-[#050608] border border-[#8DC63F]/40 p-8 rounded-2xl text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-[#8DC63F]/15 border border-[#8DC63F]/30 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-[#8DC63F]" />
        </div>
        <h3 className="text-xl font-bold text-white">Message Received</h3>
        <p className="text-xs sm:text-sm text-[#A9B4C0] max-w-md mx-auto">
          Thank you for contacting Vision Energy International. Your enquiry reference is:
        </p>
        <div className="inline-block px-4 py-2 bg-[#0D1117] border border-[#8DC63F] rounded-full text-sm sm:text-base font-mono text-[#8DC63F] font-bold pill-glow">
          {successRef}
        </div>
        <p className="text-xs text-[#A9B4C0]">
          Our technical sales team will review your message and reply shortly.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSuccessRef(null);
              reset();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B65B3] dark:text-[#8DC63F] hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Send another enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  const inputBaseClass =
    'w-full h-11 bg-[#050608] border border-[#1F2937] rounded-xl px-3.5 text-white focus:outline-none focus:border-[#8DC63F] text-sm transition-colors';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {serverError && (
        <div className="p-3.5 bg-red-950/60 border border-red-500/50 rounded-xl text-red-200 text-xs flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Hidden honeypot */}
      <input
        type="text"
        {...register('website')}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-gray-300 mb-1.5"
          >
            Full Name <span className="text-[#8DC63F]">*</span>
          </label>
          <input
            id="contact-name"
            {...register('name')}
            type="text"
            autoComplete="name"
            className={inputBaseClass}
          />
          {errors.name && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold text-gray-300 mb-1.5"
          >
            Company / Organization
          </label>
          <input
            id="contact-company"
            {...register('company')}
            type="text"
            autoComplete="organization"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-gray-300 mb-1.5"
          >
            Phone / WhatsApp <span className="text-[#8DC63F]">*</span>
          </label>
          <input
            id="contact-phone"
            {...register('phone')}
            type="tel"
            autoComplete="tel"
            placeholder="+971 ..."
            className={inputBaseClass}
          />
          {errors.phone && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-gray-300 mb-1.5"
          >
            Email Address <span className="text-[#8DC63F]">*</span>
          </label>
          <input
            id="contact-email"
            {...register('email')}
            type="email"
            autoComplete="email"
            className={inputBaseClass}
          />
          {errors.email && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-emirate"
            className="block text-xs font-semibold text-gray-300 mb-1.5"
          >
            Emirate / Location <span className="text-[#8DC63F]">*</span>
          </label>
          <CustomSelect
            id="contact-emirate"
            variant="field"
            align="left"
            ariaLabel="Emirate or Location"
            placeholder="Select location"
            options={LOCATION_OPTIONS}
            value={selectedEmirate}
            hasError={Boolean(errors.emirate)}
            onChange={(val) =>
              setValue('emirate', val, { shouldValidate: true, shouldDirty: true })
            }
          />
          {errors.emirate && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-1">
              {errors.emirate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-enquiry-type"
            className="block text-xs font-semibold text-gray-300 mb-1.5"
          >
            Enquiry Type <span className="text-[#8DC63F]">*</span>
          </label>
          <CustomSelect
            id="contact-enquiry-type"
            variant="field"
            align="left"
            ariaLabel="Enquiry Type"
            placeholder="Select enquiry type"
            options={ENQUIRY_TYPE_OPTIONS}
            value={selectedProjectType}
            hasError={Boolean(errors.projectType)}
            onChange={(val) =>
              setValue('projectType', val, { shouldValidate: true, shouldDirty: true })
            }
          />
          {errors.projectType && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-1">
              {errors.projectType.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-gray-300 mb-1.5"
        >
          Message Details <span className="text-[#8DC63F]">*</span>
        </label>
        <textarea
          id="contact-message"
          {...register('message')}
          rows={4}
          placeholder="Describe your requirements..."
          className="w-full bg-[#050608] border border-[#1F2937] rounded-xl px-3.5 py-3 text-white focus:outline-none focus:border-[#8DC63F] text-sm transition-colors resize-y"
        />
        {errors.message && (
          <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.message.message}</p>
        )}
      </div>

      <div className="space-y-1.5 pt-0.5">
        <label
          htmlFor="contact-consent"
          className="flex items-start gap-2.5 cursor-pointer select-none"
        >
          <input
            {...register('consent')}
            id="contact-consent"
            type="checkbox"
            className="mt-0.5 accent-[#0B65B3] dark:accent-[#8DC63F] w-4 h-4 rounded shrink-0 cursor-pointer"
          />
          <span className="text-xs text-gray-300 leading-relaxed">
            I consent to Vision Energy International processing my contact information.{' '}
            <span className="text-[#8DC63F]">*</span>
          </span>
        </label>
        {errors.consent && (
          <p className="text-xs text-red-500 dark:text-red-400">{errors.consent.message}</p>
        )}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          data-preserve-contrast="true"
          style={{ color: '#FFFFFF' }}
          className="w-full h-12 bg-gradient-brand text-white font-bold text-sm rounded-xl hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(11,101,179,0.28)] disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 text-white" />
              <span>Send Contact Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
