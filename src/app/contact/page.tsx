import React from 'react';
import { dictionary } from '@/lib/dictionary';
import {
  MapPin,
  Phone,
  Mail,
  Building2,
  ShieldCheck,
  Navigation,
  ArrowUpRight,
  Globe2,
} from 'lucide-react';
import ContactFormClient from '@/components/contact/ContactFormClient';

export const metadata = {
  title: 'Contact Vision Energy | RAK HQ, Dubai, Abu Dhabi & GCC',
  description:
    'Contact Vision Energy International in RAK HQ, Dubai & Abu Dhabi (+971 7 204 2763, info@visionenergyme.com). Quotes for UAE & GCC.',
  keywords: [
    'Contact Vision Energy Dubai',
    'Lightning Protection Supplier UAE Contact',
    'Earthing Supplier Abu Dhabi Phone',
    'Vision Energy Ras Al Khaimah HQ',
    'Vision Energy GCC Enquiries',
  ],
  alternates: {
    canonical: 'https://www.visionenergyme.com/contact',
  },
  openGraph: {
    title: 'Contact Vision Energy | RAK HQ, Dubai, Abu Dhabi & GCC',
    description:
      'Contact Vision Energy International in Ras Al Khaimah HQ, Dubai & Abu Dhabi for lightning protection, earthing, gym & lab equipment quotes.',
    url: 'https://www.visionenergyme.com/contact',
    type: 'website',
  },
};

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Vision Energy International',
  description:
    'Technical sales and project enquiry desk serving Dubai, Abu Dhabi, Ras Al Khaimah, the UAE, and GCC from our Ras Al Khaimah head office.',
  url: 'https://www.visionenergyme.com/contact',
  mainEntity: {
    '@id': 'https://www.visionenergyme.com/#organization',
  },
};

const MAPS_URL =
  'https://maps.google.com/?q=RAK+Business+Centre+BC4+RAK+FTZ+Business+Park+Al+Nakheel+Ras+Al+Khaimah+UAE';

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <section className="relative overflow-hidden bg-[#050608] pt-[calc(var(--header-offset,80px)+32px)] lg:pt-[calc(var(--header-offset,80px)+52px)] pb-16 lg:pb-24">
        {/* Subtle Brand Ambient Glows */}
        <div
          className="pointer-events-none absolute top-0 left-1/4 w-[28rem] h-[28rem] bg-[#0B65B3]/10 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-10 right-1/4 w-[26rem] h-[26rem] bg-[#8DC63F]/10 rounded-full blur-3xl"
          aria-hidden="true"
        />

        <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 lg:space-y-12">
          {/* Page Header */}
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8DC63F] uppercase tracking-[0.14em] bg-[#8DC63F]/10 border border-[#8DC63F]/30 px-4 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8DC63F]" aria-hidden="true" />
              <span>Direct Communication &amp; Sales</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
              Contact Vision Energy
            </h1>

            <p className="text-sm sm:text-base text-[#A9B4C0] leading-relaxed max-w-2xl mx-auto">
              Our technical sales team across Ras Al Khaimah, Dubai, and Abu Dhabi is ready to assist with product submittals, BOQ pricing, and project execution.
            </p>

            {/* Quick Credentials Row */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0D1117] border border-white/10 text-gray-300 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8DC63F]" aria-hidden="true" />
                <span>Est. 2018 • UAE &amp; GCC</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0D1117] border border-white/10 text-gray-300 font-medium">
                <Building2 className="w-3.5 h-3.5 text-[#0B65B3]" aria-hidden="true" />
                <span>RAK HQ • Dubai • Abu Dhabi</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0D1117] border border-white/10 text-gray-300 font-medium">
                <Globe2 className="w-3.5 h-3.5 text-[#8DC63F]" aria-hidden="true" />
                <span>Technical Submittals &amp; BOQ Support</span>
              </span>
            </div>
          </div>

          {/* Main 12-Column Asymmetric Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column (5/12): Contact Channels + Regional Presence + Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-white flex items-center gap-2">
                    <span className="w-1.5 h-4 rounded-full bg-[#8DC63F]" aria-hidden="true" />
                    <span>Instant Contact Channels</span>
                  </h2>
                </div>

                {/* Channel 1: Head Office Phone */}
                <a
                  href={dictionary.company.primaryPhoneHref}
                  className="w-full bg-[#0D1117] border border-white/10 hover:border-[#8DC63F]/70 p-4 rounded-2xl flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] group shadow-sm"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#8DC63F]/10 border border-[#8DC63F]/25 flex items-center justify-center text-[#8DC63F] shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">
                        Call Head Office
                      </span>
                      <span className="text-sm sm:text-base font-bold text-white group-hover:text-[#8DC63F] transition-colors tabular-nums">
                        {dictionary.company.primaryPhone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#8DC63F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>

                {/* Channel 2: Sales Line */}
                <a
                  href={dictionary.company.secondaryPhoneHref}
                  className="w-full bg-[#0D1117] border border-white/10 hover:border-[#0B65B3]/70 p-4 rounded-2xl flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] group shadow-sm"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#0B65B3]/10 border border-[#0B65B3]/25 flex items-center justify-center text-[#0B65B3] shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">
                        Call Sales Line
                      </span>
                      <span className="text-sm sm:text-base font-bold text-white group-hover:text-[#0B65B3] transition-colors tabular-nums">
                        {dictionary.company.secondaryPhone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#0B65B3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>

                {/* Channel 3: Technical Email */}
                <a
                  href="mailto:engineering@visionenergyme.com"
                  className="w-full bg-[#0D1117] border border-white/10 hover:border-[#8DC63F]/70 p-4 rounded-2xl flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] group shadow-sm"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#8DC63F]/10 border border-[#8DC63F]/25 flex items-center justify-center text-[#8DC63F] shrink-0 group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">
                        Email Technical Team
                      </span>
                      <span className="text-sm font-bold text-white group-hover:text-[#8DC63F] transition-colors truncate block">
                        engineering@visionenergyme.com
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#8DC63F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>

                {/* Channel 4: Head Office Location */}
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0D1117] border border-white/10 hover:border-[#F2C230]/80 p-4 rounded-2xl flex items-center justify-between transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] group shadow-sm"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#F2C230]/10 border border-[#F2C230]/30 flex items-center justify-center text-[#F2C230] shrink-0 group-hover:scale-105 transition-transform">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold text-gray-400 block uppercase tracking-wider">
                        Head Office Address
                      </span>
                      <span className="text-sm font-bold text-white group-hover:text-[#F2C230] transition-colors block">
                        HQ: Ras Al Khaimah, UAE
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#F2C230] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              </div>

              {/* Offices & Regional Coverage */}
              <div className="p-5 bg-[#0D1117] border border-white/10 rounded-2xl space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-[#8DC63F] uppercase tracking-wider block">
                    Offices
                  </span>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-3 py-1 bg-[#050608] border border-white/10 rounded-full text-white font-medium">
                      Ras Al Khaimah (Head Office)
                    </span>
                    <span className="px-3 py-1 bg-[#050608] border border-white/10 rounded-full text-white font-medium">
                      Dubai Branch
                    </span>
                    <span className="px-3 py-1 bg-[#050608] border border-white/10 rounded-full text-white font-medium">
                      Abu Dhabi Branch
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[11px] font-bold text-[#8DC63F] uppercase tracking-wider">
                    Markets Served
                  </span>
                  <span className="px-3 py-1 bg-[#050608] border border-white/10 rounded-full text-white font-medium">
                    UAE &amp; GCC
                  </span>
                </div>
              </div>

              {/* Interactive Location Map */}
              <div className="bg-[#0D1117] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-gray-300">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#8DC63F]" />
                    <span>Head Office Location Map</span>
                  </span>
                  <span className="text-[11px] text-gray-400">Al Nakheel, RAK</span>
                </div>

                <div className="w-full h-52 bg-[#050608] border border-white/10 rounded-xl relative overflow-hidden">
                  <iframe
                    title="Vision Energy International Ras Al Khaimah Head Office Map"
                    src="https://maps.google.com/maps?q=RAK%20FTZ%20Business%20Park%20Al%20Nakheel%20Ras%20Al%20Khaimah%20UAE&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0 grayscale contrast-125 opacity-90"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <p className="text-xs font-medium text-[#A9B4C0]">HQ: Ras Al Khaimah, UAE</p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-preserve-contrast="true"
                    style={{ color: '#FFFFFF' }}
                    className="px-4 py-1.5 bg-[#0B65B3] hover:bg-[#095292] text-white text-xs font-bold rounded-full transition-colors inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>Open in Maps</span>
                    <Navigation className="w-3 h-3 text-white" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (7/12): Modern Direct Sales Enquiry Card */}
            <div className="lg:col-span-7 bg-[#0D1117] border border-white/10 rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.22)] relative overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-brand" aria-hidden="true" />
              <div className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="space-y-2 border-b border-white/10 pb-5">
                  <span className="text-[11px] font-bold text-[#0B65B3] dark:text-[#60A5FA] uppercase tracking-wider bg-[#0B65B3]/10 border border-[#0B65B3]/25 px-3 py-1 rounded-full inline-block">
                    Direct Sales Enquiry
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Send Engineering Enquiry
                  </h2>
                  <p className="text-xs sm:text-sm text-[#A9B4C0]">
                    Share your details below for BOQ pricing, datasheets, and technical support.
                  </p>
                </div>

                <ContactFormClient />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
