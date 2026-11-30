"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import FormShell from "./FormShell";
import SeoPanel from "./SeoPanel";
import ImageUploader from "./ImageUploader";
import { showToast } from "./Toast";
import { AdminSelect } from "./AdminSelect";
import { Plus, Trash2, X, Loader2 } from "lucide-react";

interface ServiceFormProps {
  initialData?: any;
  id?: string;
}

const cleanLines = (items: string[]) =>
  items.map((item) => item.trim()).filter(Boolean);

export default function ServiceForm({ initialData, id }: ServiceFormProps) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"core" | "advanced" | "seo">("core");

  // Basic Fields
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(Boolean(initialData?.slug));
  const [summary, setSummary] = useState(initialData?.summary || "");
  const [icon, setIcon] = useState(initialData?.icon || "zap");
  const [metaChips, setMetaChips] = useState<string[]>(initialData?.metaChips || []);
  const [chipInput, setChipInput] = useState("");
  const [sortOrder, setSortOrder] = useState<number>(initialData?.sortOrder ?? 1);
  const [status] = useState<"DRAFT" | "PUBLISHED">(initialData?.status || "DRAFT");
  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initialData?.seoDescription || "");

  // Content JSON sub-fields
  const content = initialData?.content || {};
  const [image, setImage] = useState<string>(content.image || initialData?.image || "");
  const [imageAlt, setImageAlt] = useState<string>(content.imageAlt || initialData?.imageAlt || "");
  const [heroLead, setHeroLead] = useState(content.heroLead || content.hero?.lead || "");
  const [overview, setOverview] = useState(content.overview || "");

  const [includedText, setIncludedText] = useState<string>(
    Array.isArray(content.included) ? content.included.filter(Boolean).join("\n") : ""
  );
  const [standardsText, setStandardsText] = useState<string>(
    Array.isArray(content.standards) ? content.standards.filter(Boolean).join("\n") : ""
  );
  const [whereWeInstallText, setWhereWeInstallText] = useState<string>(
    Array.isArray(content.whereWeInstall) ? content.whereWeInstall.filter(Boolean).join("\n") : ""
  );

  const [systems, setSystems] = useState<Array<{ title: string; body: string; points: string[] }>>(
    content.systems || []
  );
  const [processSteps, setProcessSteps] = useState<
    Array<{ title: string; description: string; confirmed: boolean }>
  >(content.process || []);

  const [complianceNote, setComplianceNote] = useState(content.complianceNote || "");
  const [faq, setFaq] = useState<Array<{ q: string; a: string }>>(content.faq || []);
  const [relatedCategoryCodes, setRelatedCategoryCodes] = useState<string[]>(
    content.relatedCategoryCodes || []
  );

  const [allCategories, setAllCategories] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch available product categories for related links
  useEffect(() => {
    fetch("/api/admin/products?limit=200")
      .then((res) => res.json())
      .then((data) => setAllCategories(data.items || []))
      .catch(() => {});
  }, []);

  // Auto-generate slug from title when creating
  useEffect(() => {
    if (!slugManuallyEdited && title) {
      const generated = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .substring(0, 80);
      setSlug(generated);
    }
  }, [title, slugManuallyEdited]);

  const handleAddChip = () => {
    const trimmed = chipInput.trim();
    if (!trimmed) return;
    if (!metaChips.includes(trimmed)) {
      setMetaChips((prev) => [...prev, trimmed]);
      setIsDirty(true);
    }
    setChipInput("");
  };

  const handleAddSystem = () => {
    setSystems((prev) => [...prev, { title: "", body: "", points: [] }]);
    setIsDirty(true);
  };

  const handleAddProcessStep = () => {
    setProcessSteps((prev) => [...prev, { title: "", description: "", confirmed: true }]);
    setIsDirty(true);
  };

  const handleAddFaq = () => {
    setFaq((prev) => [...prev, { q: "", a: "" }]);
    setIsDirty(true);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim() || title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }
    if (!slug.trim() || slug.trim().length < 3) {
      newErrors.slug = "Slug must be at least 3 characters";
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim())) {
      newErrors.slug = "Slug must use lowercase letters, numbers, and hyphens only";
    }
    if (!summary.trim() || summary.trim().length < 10) {
      newErrors.summary = "Summary must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitForm = async (targetStatus: "DRAFT" | "PUBLISHED") => {
    if (!validate()) {
      setActiveTab("core");
      showToast("Please fix validation errors before saving", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const cleanSystems = systems
        .filter((sys) => sys.title.trim().length > 0)
        .map((sys) => ({
          title: sys.title.trim(),
          body: sys.body.trim(),
          points: Array.isArray(sys.points) ? cleanLines(sys.points) : [],
        }));

      const cleanProcess = processSteps
        .filter((step) => step.title.trim().length > 0)
        .map((step) => ({
          title: step.title.trim(),
          description: step.description.trim(),
          confirmed: Boolean(step.confirmed),
        }));

      const cleanFaq = faq
        .filter((item) => item.q.trim().length > 0 && item.a.trim().length > 0)
        .map((item) => ({ q: item.q.trim(), a: item.a.trim() }));

      const formattedContent = {
        ...content,
        image: image || null,
        imageAlt: imageAlt || null,
        heroLead: heroLead.trim() || summary.trim(),
        overview: overview.trim(),
        systems: cleanSystems,
        included: cleanLines(includedText.split("\n")),
        whereWeInstall: cleanLines(whereWeInstallText.split("\n")),
        process: cleanProcess,
        standards: cleanLines(standardsText.split("\n")),
        complianceNote: complianceNote.trim(),
        faq: cleanFaq,
        relatedCategoryCodes: cleanLines(relatedCategoryCodes),
      };

      const payload = {
        title: title.trim(),
        slug: slug.trim(),
        summary: summary.trim(),
        icon,
        metaChips: cleanLines(metaChips),
        sortOrder: Number(sortOrder) || 0,
        status: targetStatus,
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
        content: formattedContent,
        updatedAt: initialData?.updatedAt,
      };

      const url = id ? `/api/admin/services/${id}` : "/api/admin/services";
      const method = id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok) {
        if (res.status === 409) {
          throw new Error("changed elsewhere");
        }
        showToast(json.error || "Save failed", "error");
        return;
      }

      showToast(
        id ? `Service "${payload.title}" updated` : `Service "${payload.title}" created`,
        "success"
      );
      setIsDirty(false);
      router.push("/admin/services");
      router.refresh();
    } catch (err: any) {
      if (err.message === "changed elsewhere") throw err;
      showToast("Failed to save service", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteService = async () => {
    if (!id) return;
    if (!confirm(`Delete service "${title}"? It will be removed from the public site.`)) return;

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        showToast(json.error || "Failed to delete service", "error");
        return;
      }
      showToast("Service moved to trash", "success");
      setIsDirty(false);
      router.push("/admin/services");
      router.refresh();
    } catch {
      showToast("Failed to delete service", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const tabButtons = [
    { id: "core", label: "Core Details & Content" },
    { id: "advanced", label: "Modules, Process & FAQ" },
    { id: "seo", label: "SEO" },
  ] as const;

  return (
    <FormShell
      title={id ? `Edit Service: ${title}` : "New Service"}
      type="service"
      id={id}
      status={status}
      updatedAt={initialData?.updatedAt}
      isDirty={isDirty}
      isSubmitting={isSubmitting}
      errors={errors}
      requirePublishConfirmation={false}
      onSaveDraft={() => submitForm("DRAFT")}
      onPublish={() => submitForm("PUBLISHED")}
    >
      {/* Simplified 3-Tab Bar */}
      <div className="flex border-b border-[#1F2937] gap-2 overflow-x-auto pb-px">
        {tabButtons.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`py-2.5 px-4 text-xs font-bold border-b-2 rounded-t-xl transition-colors shrink-0 min-h-[44px] ${
              activeTab === tab.id
                ? "border-[#A3E635] text-[#A3E635] bg-[#A3E635]/10"
                : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Core Details & Content */}
      {activeTab === "core" && (
        <div className="space-y-6">
          <div className="bg-[#0D1117] border border-[#1F2937] p-5 rounded-xl space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-[#1F2937] pb-3">
              Basic Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-300">
                  Service Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="e.g. Surge Protection & Bonding"
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl px-3 py-2.5 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#A3E635]"
                />
                {errors.title && <p className="text-[11px] text-red-400">{errors.title}</p>}
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-300">
                  URL Slug <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
                    setSlugManuallyEdited(true);
                    setIsDirty(true);
                  }}
                  placeholder="surge-protection-and-bonding"
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs font-mono rounded-xl px-3 py-2.5 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#A3E635]"
                />
                {errors.slug && (
                  <p className="text-[11px] text-red-400 font-mono">{errors.slug}</p>
                )}
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-300">
                  Short Summary <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => {
                    setSummary(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="Brief description shown on the Services listing page and hero..."
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#A3E635] resize-y"
                />
                {errors.summary && <p className="text-[11px] text-red-400">{errors.summary}</p>}
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-300">
                  Overview Description
                </label>
                <textarea
                  rows={4}
                  value={overview}
                  onChange={(e) => {
                    setOverview(e.target.value);
                    setIsDirty(true);
                  }}
                  placeholder="Detailed overview shown on the service detail page..."
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#A3E635] leading-relaxed"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-300">Icon</label>
                <AdminSelect
                  value={icon}
                  onChange={(val) => {
                    setIcon(val);
                    setIsDirty(true);
                  }}
                  options={[
                    { label: "zap (Lightning Bolt)", value: "zap" },
                    { label: "users (Manpower & Personnel)", value: "users" },
                    { label: "shield (Earthing & Protection)", value: "shield" },
                    { label: "activity (Surge & Testing)", value: "activity" },
                    { label: "wrench (Engineering & Rentals)", value: "wrench" },
                    { label: "bolt (High Voltage)", value: "bolt" },
                  ]}
                  placeholder="Select icon..."
                  className="w-full"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-gray-300">Sort Order</label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={(e) => {
                    setSortOrder(parseInt(e.target.value, 10) || 0);
                    setIsDirty(true);
                  }}
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs font-mono rounded-xl px-3 py-2.5 min-h-[44px]"
                />
              </div>

              {/* Service Image (Max 3 MB) */}
              <div className="sm:col-span-2 pt-2 border-t border-[#1F2937]">
                <ImageUploader
                  value={image}
                  altValue={imageAlt}
                  onChange={(url, alt) => {
                    setImage(url);
                    if (alt !== undefined) setImageAlt(alt);
                    setIsDirty(true);
                  }}
                  onAltChange={(alt) => {
                    setImageAlt(alt);
                    setIsDirty(true);
                  }}
                  type="services"
                  maxSizeKB={3000}
                  label="Service Card & Hero Image (Max 3 MB)"
                  requiredAlt={Boolean(image)}
                />
              </div>
            </div>
          </div>

          {/* Key Highlights / Standards / Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0D1117] border border-[#1F2937] p-5 rounded-xl space-y-2">
              <label className="block text-xs font-bold text-white">
                What&apos;s Included / Key Highlights (one per line)
              </label>
              <textarea
                rows={4}
                value={includedText}
                onChange={(e) => {
                  setIncludedText(e.target.value);
                  setIsDirty(true);
                }}
                placeholder="Enter one item per line..."
                className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 min-h-[110px] leading-relaxed"
              />
            </div>

            <div className="bg-[#0D1117] border border-[#1F2937] p-5 rounded-xl space-y-2">
              <label className="block text-xs font-bold text-white">
                Applicable Standards (one per line)
              </label>
              <textarea
                rows={4}
                value={standardsText}
                onChange={(e) => {
                  setStandardsText(e.target.value);
                  setIsDirty(true);
                }}
                placeholder="e.g. IEC 61643&#10;BS EN 62305"
                className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 min-h-[110px] leading-relaxed"
              />
            </div>
          </div>

          {/* Feature Chips */}
          <div className="bg-[#0D1117] border border-[#1F2937] p-5 rounded-xl space-y-3">
            <label className="block text-xs font-bold text-white">Feature Badges (Optional)</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={chipInput}
                onChange={(e) => setChipInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddChip();
                  }
                }}
                placeholder="Add a short tag (e.g. Type 1 & 2 SPD)"
                className="flex-1 bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl px-3 py-2 min-h-[44px]"
              />
              <button
                type="button"
                onClick={handleAddChip}
                className="px-4 py-2 bg-[#0B65B3] text-white text-xs font-bold rounded-xl min-h-[44px]"
              >
                Add Tag
              </button>
            </div>
            {metaChips.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {metaChips.map((chip, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-[#050608] border border-[#1F2937] rounded-xl text-xs text-gray-300"
                  >
                    <span>{chip}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setMetaChips((prev) => prev.filter((_, idx) => idx !== i));
                        setIsDirty(true);
                      }}
                      className="p-1 text-gray-400 hover:text-red-400 flex items-center justify-center"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Advanced Sections (Optional) */}
      {activeTab === "advanced" && (
        <div className="space-y-6">
          {/* Hero Subtitle & Where We Install */}
          <div className="bg-[#0D1117] border border-[#1F2937] p-5 rounded-xl space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-[#1F2937] pb-3">
              Additional Copy &amp; Deployment
            </h3>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-gray-300">
                Hero Subtitle (Optional — defaults to Short Summary if left blank)
              </label>
              <textarea
                rows={2}
                value={heroLead}
                onChange={(e) => {
                  setHeroLead(e.target.value);
                  setIsDirty(true);
                }}
                className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 resize-y"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-gray-300">
                Where We Install / Applications (one per line)
              </label>
              <textarea
                rows={3}
                value={whereWeInstallText}
                onChange={(e) => {
                  setWhereWeInstallText(e.target.value);
                  setIsDirty(true);
                }}
                placeholder="Commercial Towers&#10;Industrial Substations"
                className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 leading-relaxed"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-gray-300">
                Compliance Note (Optional)
              </label>
              <textarea
                rows={2}
                value={complianceNote}
                onChange={(e) => {
                  setComplianceNote(e.target.value);
                  setIsDirty(true);
                }}
                className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 resize-y"
              />
            </div>
          </div>

          {/* System Modules */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">System Modules</h3>
              <button
                type="button"
                onClick={handleAddSystem}
                className="px-3 py-2 bg-[#A3E635] text-[#050608] font-bold text-xs rounded-xl flex items-center gap-1 min-h-[40px]"
              >
                <Plus className="w-4 h-4" />
                <span>Add Module</span>
              </button>
            </div>

            {systems.map((sys, idx) => (
              <div
                key={idx}
                className="bg-[#0D1117] border border-[#1F2937] p-4 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[#1F2937] pb-2">
                  <span className="font-mono text-xs font-bold text-[#A3E635]">
                    Module #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSystems((prev) => prev.filter((_, i) => i !== idx));
                      setIsDirty(true);
                    }}
                    className="p-1.5 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <input
                  type="text"
                  value={sys.title}
                  onChange={(e) => {
                    const updated = [...systems];
                    updated[idx].title = e.target.value;
                    setSystems(updated);
                    setIsDirty(true);
                  }}
                  placeholder="Module title"
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl px-3 py-2 min-h-[40px]"
                />
                <textarea
                  rows={2}
                  value={sys.body}
                  onChange={(e) => {
                    const updated = [...systems];
                    updated[idx].body = e.target.value;
                    setSystems(updated);
                    setIsDirty(true);
                  }}
                  placeholder="Module description"
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 resize-y"
                />
                <input
                  type="text"
                  value={Array.isArray(sys.points) ? sys.points.join("; ") : ""}
                  onChange={(e) => {
                    const updated = [...systems];
                    updated[idx].points = e.target.value.split(";");
                    setSystems(updated);
                    setIsDirty(true);
                  }}
                  placeholder="Bullet points (semicolon separated)"
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl px-3 py-2 min-h-[40px]"
                />
              </div>
            ))}
          </div>

          {/* Process Steps */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Process Steps</h3>
              <button
                type="button"
                onClick={handleAddProcessStep}
                className="px-3 py-2 bg-[#A3E635] text-[#050608] font-bold text-xs rounded-xl flex items-center gap-1 min-h-[40px]"
              >
                <Plus className="w-4 h-4" />
                <span>Add Step</span>
              </button>
            </div>

            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#0D1117] border border-[#1F2937] p-4 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[#1F2937] pb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#A3E635]">
                      Step #{idx + 1}
                    </span>
                    <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={step.confirmed}
                        onChange={(e) => {
                          const updated = [...processSteps];
                          updated[idx].confirmed = e.target.checked;
                          setProcessSteps(updated);
                          setIsDirty(true);
                        }}
                        className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-[#A3E635]"
                      />
                      <span>Visible on site</span>
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProcessSteps((prev) => prev.filter((_, i) => i !== idx));
                      setIsDirty(true);
                    }}
                    className="p-1.5 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => {
                      const updated = [...processSteps];
                      updated[idx].title = e.target.value;
                      setProcessSteps(updated);
                      setIsDirty(true);
                    }}
                    placeholder="Step title"
                    className="bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl px-3 py-2 min-h-[40px]"
                  />
                  <input
                    type="text"
                    value={step.description}
                    onChange={(e) => {
                      const updated = [...processSteps];
                      updated[idx].description = e.target.value;
                      setProcessSteps(updated);
                      setIsDirty(true);
                    }}
                    placeholder="Step description"
                    className="sm:col-span-2 bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl px-3 py-2 min-h-[40px]"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Frequently Asked Questions</h3>
              <button
                type="button"
                onClick={handleAddFaq}
                className="px-3 py-2 bg-[#A3E635] text-[#050608] font-bold text-xs rounded-xl flex items-center gap-1 min-h-[40px]"
              >
                <Plus className="w-4 h-4" />
                <span>Add FAQ</span>
              </button>
            </div>

            {faq.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0D1117] border border-[#1F2937] p-4 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[#1F2937] pb-2">
                  <span className="font-mono text-xs font-bold text-gray-400">FAQ #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFaq((prev) => prev.filter((_, i) => i !== idx));
                      setIsDirty(true);
                    }}
                    className="p-1.5 text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={item.q}
                  onChange={(e) => {
                    const updated = [...faq];
                    updated[idx].q = e.target.value;
                    setFaq(updated);
                    setIsDirty(true);
                  }}
                  placeholder="Question"
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl px-3 py-2 min-h-[40px]"
                />
                <textarea
                  rows={2}
                  value={item.a}
                  onChange={(e) => {
                    const updated = [...faq];
                    updated[idx].a = e.target.value;
                    setFaq(updated);
                    setIsDirty(true);
                  }}
                  placeholder="Answer"
                  className="w-full bg-[#050608] border border-[#1F2937] text-white text-xs rounded-xl p-3 resize-y"
                />
              </div>
            ))}
          </div>

          {/* Related Product Category Codes */}
          {allCategories.length > 0 && (
            <div className="bg-[#0D1117] border border-[#1F2937] p-5 rounded-xl space-y-3">
              <h3 className="text-sm font-bold text-white">Related Product Categories</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-56 overflow-y-auto custom-scrollbar pr-1">
                {allCategories.map((cat) => {
                  const checked = relatedCategoryCodes.includes(cat.code);
                  return (
                    <label
                      key={cat.id}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                        checked
                          ? "bg-[#0B65B3]/20 border-[#0B65B3] text-white font-semibold"
                          : "bg-[#050608] border-[#1F2937] text-gray-400 hover:text-white"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setRelatedCategoryCodes((prev) => [...prev, cat.code]);
                          } else {
                            setRelatedCategoryCodes((prev) => prev.filter((c) => c !== cat.code));
                          }
                          setIsDirty(true);
                        }}
                        className="rounded border-gray-600 bg-gray-800 text-[#0B65B3]"
                      />
                      <span className="font-mono truncate">{cat.code}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: SEO Panel */}
      {activeTab === "seo" && (
        <SeoPanel
          seoTitle={seoTitle}
          seoDescription={seoDescription}
          defaultTitle={`${title || "Service"} UAE | Vision Energy`}
          defaultDescription={summary || "Specialist engineering and installation services in the UAE."}
          slug={`services/${slug}`}
          onTitleChange={(v) => {
            setSeoTitle(v);
            setIsDirty(true);
          }}
          onDescriptionChange={(v) => {
            setSeoDescription(v);
            setIsDirty(true);
          }}
        />
      )}

      {/* Simple Delete Action in Edit Mode */}
      {id && (
        <div className="pt-4 border-t border-[#1F2937] flex items-center justify-between">
          <p className="text-xs text-gray-400">
            Removing this service moves it to Trash and hides it from the public site.
          </p>
          <button
            type="button"
            onClick={handleDeleteService}
            disabled={isDeleting || isSubmitting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-red-500/40 bg-red-950/30 hover:bg-red-950/60 text-red-400 text-xs font-bold transition-colors disabled:opacity-50"
          >
            {isDeleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
            <span>Delete Service</span>
          </button>
        </div>
      )}
    </FormShell>
  );
}
