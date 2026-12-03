import React from 'react';
import type { ExpertiseFaqItem } from '@/lib/data/expertise/faq.data';

interface ExpertiseFaqAnswerProps {
  item: ExpertiseFaqItem;
  paragraphClassName?: string;
}

/**
 * Renders a structured list, specification table (when provided), or
 * the plain-text FAQ answer paragraph.
 */
export default function ExpertiseFaqAnswer({
  item,
  paragraphClassName = 'text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1] leading-[1.65]',
}: ExpertiseFaqAnswerProps) {
  if (item.structuredList) {
    const { title, items, footer } = item.structuredList;
    return (
      <div data-aeo-answer="true" className="space-y-2.5 text-sm sm:text-[15px] text-[#475569] dark:text-[#CBD5E1] leading-[1.6]">
        <p className="font-bold text-[#0A192F] dark:text-white">{title}</p>
        <ul className="list-disc pl-5 space-y-1.5">
          {items.map((entry) => (
            <li key={entry.label}>
              <span className="font-semibold text-[#0A192F] dark:text-white">
                {entry.label}:
              </span>{' '}
              {entry.value}
            </li>
          ))}
        </ul>
        {footer && (
          <p className="text-[#475569] dark:text-[#CBD5E1] pt-0.5">{footer}</p>
        )}
      </div>
    );
  }

  if (!item.table) {
    return (
      <p data-aeo-answer="true" className={paragraphClassName}>
        {item.answer}
      </p>
    );
  }

  const { title, headers, rows, caption } = item.table;

  return (
    <div data-aeo-answer="true" className="space-y-2.5">
      <p className="text-[13.5px] sm:text-sm font-bold text-[#0A192F] dark:text-white">
        {title}
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-300 dark:border-white/20">
        <table className="w-full border-collapse text-center text-xs sm:text-[13.5px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-white/[0.05] border-b border-slate-300 dark:border-white/20">
              {headers.map((header, idx) => (
                <th
                  key={header}
                  scope="col"
                  className={`px-3 py-2 font-bold text-[#0A192F] dark:text-white whitespace-nowrap ${
                    idx < headers.length - 1
                      ? 'border-r border-slate-300 dark:border-white/20'
                      : ''
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIdx) => (
              <tr
                key={row[0] ?? rowIdx}
                className={
                  rowIdx < rows.length - 1
                    ? 'border-b border-slate-300 dark:border-white/20'
                    : ''
                }
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={`${rowIdx}-${cellIdx}`}
                    className={`px-3 py-2 text-[#1E293B] dark:text-[#E2E8F0] whitespace-nowrap ${
                      cellIdx < row.length - 1
                        ? 'border-r border-slate-300 dark:border-white/20'
                        : ''
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {caption && (
        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#94A3B8]">
          {caption}
        </p>
      )}
    </div>
  );
}
