import React from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/ui/Reveal';

interface IntroStandardsProps {
  productCategoryCount?: number;
}

export default function IntroStandards({ productCategoryCount }: IntroStandardsProps) {
  return (
    <section
      aria-labelledby="intro-standards-heading"
      className="py-14 md:py-20 lg:py-24 bg-[#050608] relative overflow-hidden"
    >
      {/* Background Subtle Gradient Accents */}
      <div
        className="absolute top-1/4 left-0 w-96 h-96 bg-[#0B65B3]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#8DC63F]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Intro: 2-Column Desktop Grid / Stacked Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5/12 split on lg+) */}
          <div className="lg:col-span-5">
            <SectionHeader
              id="intro-standards-heading"
              eyebrow="About Vision Energy"
              title="Specialist Supplier Practical Engineering."
            />
          </div>

          {/* Right Column (7/12 split on lg+) */}
          <div className="lg:col-span-7 space-y-5 pt-2 lg:pt-0">
            <Reveal staggerIndex={1} className="space-y-3.5">
              <p className="text-base md:text-lg text-slate-600 dark:text-[#A9B4C0] leading-[1.7]">
                Established in 2018, Vision Energy International combines technical expertise, industry knowledge and a diversified portfolio to serve industries across the UAE and GCC.
              </p>
              <p className="text-base md:text-lg text-slate-600 dark:text-[#A9B4C0] leading-[1.7]">
                We specialize in Lightning Protection, Earthing &amp; Grounding, and Surge Protection Systems, alongside a diverse range of electrical, mechanical and renewable energy solutions, laboratory equipment, Gym equipment, sports equipment, and other specialized products and services catering to the evolving needs of diverse industry sectors.
              </p>
              <p className="text-base md:text-lg text-slate-600 dark:text-[#A9B4C0] leading-[1.7]">
                We are committed to delivering quality products and reliable engineering solutions in accordance with international standards and local regulations, with a focus on technical excellence and customer satisfaction.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
