import { z } from 'zod';

const cleanStringArray = z
  .array(z.string())
  .transform((arr) => arr.map((s) => s.trim()).filter(Boolean));

export const systemItemSchema = z.object({
  title: z.string().min(1, 'System title is required'),
  body: z.string().default(''),
  points: cleanStringArray.default([]),
});

export const processStepSchema = z.object({
  title: z.string().min(1, 'Step title is required'),
  description: z.string().default(''),
  confirmed: z.boolean().default(true),
});

export const faqItemSchema = z.object({
  q: z.string().min(1, 'Question is required'),
  a: z.string().min(1, 'Answer is required'),
});

export const serviceContentSchema = z
  .object({
    heroLead: z.string().optional().default(''),
    overview: z.string().optional().default(''),
    image: z.string().nullable().optional(),
    imageAlt: z.string().nullable().optional(),
    systems: z.array(systemItemSchema).optional().default([]),
    included: cleanStringArray.optional().default([]),
    whereWeInstall: cleanStringArray.optional().default([]),
    process: z.array(processStepSchema).optional().default([]),
    standards: cleanStringArray.optional().default([]),
    complianceNote: z.string().optional().default(''),
    faq: z.array(faqItemSchema).optional().default([]),
    relatedCategoryCodes: cleanStringArray.optional().default([]),
  })
  .passthrough();

export type SystemItem = z.infer<typeof systemItemSchema>;
export type ProcessStep = z.infer<typeof processStepSchema>;
export type FAQItem = z.infer<typeof faqItemSchema>;
export type ServiceContent = z.infer<typeof serviceContentSchema>;
