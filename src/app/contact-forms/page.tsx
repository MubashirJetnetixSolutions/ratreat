"use client";

import React, { useState } from "react";
import {
  Plus,
  MoreVertical,
  Search,
  ArrowUpDown,
  ArrowLeft,
  Trash2,
  X,
  Code2,
  FileSpreadsheet,
  Copy,
  FileText,
  GripVertical,
  ListFilter,
  MousePointerClick,
  CheckSquare,
  Calendar,
  Upload,
  Heading,
  EyeOff,
  Hash,
  AlignLeft,
  CircleDot,
  ChevronDownSquare,
  Type,
  FileInput,
} from "lucide-react";

interface FormFieldItem {
  id: string;
  type: string;
  label: string;
}

interface ContactFormRow {
  id: string;
  name: string;
  date: string;
  fields: FormFieldItem[];
  submissions: number;
}

const INITIAL_FORMS: ContactFormRow[] = [
  {
    id: "cf-1",
    name: "Abc form",
    date: "Abc date",
    fields: [
      { id: "f-1", type: "Header", label: "Contact Us" },
      { id: "f-2", type: "Text Field", label: "Full Name" },
      { id: "f-3", type: "Text Area", label: "Project Details" },
      { id: "f-4", type: "Button", label: "Submit" },
    ],
    submissions: 12,
  },
];

const PALETTE_FIELDS = [
  { type: "Autocomplete", icon: ListFilter },
  { type: "Button", icon: MousePointerClick },
  { type: "Checkbox Group", icon: CheckSquare },
  { type: "Date Field", icon: Calendar },
  { type: "File Upload", icon: Upload },
  { type: "Header", icon: Heading },
  { type: "Hidden Input", icon: EyeOff },
  { type: "Number", icon: Hash },
  { type: "Paragraph", icon: AlignLeft },
  { type: "Radio Group", icon: CircleDot },
  { type: "Select", icon: ChevronDownSquare },
  { type: "Text Field", icon: Type },
  { type: "Text Area", icon: FileInput },
];

export default function ContactFormsPage() {
  const [forms, setForms] = useState<ContactFormRow[]>(INITIAL_FORMS);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  // Builder state
  const [builderOpen, setBuilderOpen] = useState(false);
  const [editingFormId, setEditingFormId] = useState<string | null>(null);
  const [templateName, setTemplateName] = useState("");
  const [canvasFields, setCanvasFields] = useState<FormFieldItem[]>([]);
  const [draggedType, setDraggedType] = useState<string | null>(null);

  // Modals
  const [viewCodeForm, setViewCodeForm] = useState<ContactFormRow | null>(null);
  const [submissionsForm, setSubmissionsForm] =
    useState<ContactFormRow | null>(null);
  const [jsonModalOpen, setJsonModalOpen] = useState(false);

  const filteredForms = forms
    .filter(
      (f) =>
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.date.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );

  const openCreateBuilder = () => {
    setEditingFormId(null);
    setTemplateName("");
    setCanvasFields([]);
    setBuilderOpen(true);
    setOpenMenuId(null);
  };

  const openEditBuilder = (form: ContactFormRow) => {
    setEditingFormId(form.id);
    setTemplateName(form.name);
    setCanvasFields(form.fields);
    setBuilderOpen(true);
    setOpenMenuId(null);
  };

  const addFieldToCanvas = (type: string) => {
    setCanvasFields((prev) => [
      ...prev,
      { id: `fld-${Date.now()}-${Math.random()}`, type, label: type },
    ]);
  };

  const handleSaveTemplate = () => {
    const finalName = templateName.trim() || "Untitled Form";
    if (editingFormId) {
      setForms((prev) =>
        prev.map((f) =>
          f.id === editingFormId
            ? { ...f, name: finalName, fields: canvasFields }
            : f
        )
      );
    } else {
      const todayStr = new Date().toLocaleDateString("en-GB");
      setForms((prev) => [
        ...prev,
        {
          id: `cf-${Date.now()}`,
          name: finalName,
          date: todayStr,
          fields: canvasFields,
          submissions: 0,
        },
      ]);
    }
    setBuilderOpen(false);
  };

  const handleDeleteForm = (id: string) => {
    setForms((prev) => prev.filter((f) => f.id !== id));
    setOpenMenuId(null);
  };

  const triggerExportToast = (label: string) => {
    setCopiedNotice(`${label} exported!`);
    setTimeout(() => setCopiedNotice(null), 1800);
  };

  // Builder View (Image 3)
  if (builderOpen) {
    return (
      <div className="space-y-4">
        <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#EEF0F4] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setBuilderOpen(false)}
              className="p-2 rounded-lg bg-[#F4F5F7] hover:bg-[#E2E8F0] text-[#475569] transition-colors cursor-pointer"
              title="Back to Contact Forms"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h2 className="text-[15px] font-semibold text-[#1E293B]">
              Web Form Template
            </h2>
          </div>

          <button
            type="button"
            onClick={handleSaveTemplate}
            className="bg-[#00A8B5] hover:bg-[#00939F] text-white text-[12.5px] font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
          >
            Save
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4] space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#475569] mb-1.5">
              Name
            </label>
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Enter form template name..."
              className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Dropzone */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (draggedType) {
                  addFieldToCanvas(draggedType);
                  setDraggedType(null);
                }
              }}
              className="lg:col-span-9 min-h-[460px] rounded-xl border-2 border-dashed border-[#CBD5E1] bg-[#FAFBFD] p-4 flex flex-col"
            >
              {canvasFields.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-xs text-[#64748B]">
                  Drag a field from the right to this area (or click a field to add)
                </div>
              ) : (
                <div className="space-y-2.5">
                  {canvasFields.map((field) => (
                    <div
                      key={field.id}
                      className="bg-white border border-[#E2E8F0] rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <GripVertical className="w-4 h-4 text-[#94A3B8]" />
                        <div>
                          <p className="text-xs font-semibold text-[#1E293B]">
                            {field.label}
                          </p>
                          <p className="text-[10.5px] text-[#64748B]">
                            {field.type}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setCanvasFields((prev) =>
                            prev.filter((f) => f.id !== field.id)
                          )
                        }
                        className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F24E4E] hover:bg-[#FEE2E2]/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Field Palette */}
            <div className="lg:col-span-3 space-y-2">
              <div className="border border-[#EEF0F4] rounded-xl divide-y divide-[#F1F3F6] overflow-hidden bg-white">
                {PALETTE_FIELDS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.type}
                      type="button"
                      draggable
                      onDragStart={() => setDraggedType(item.type)}
                      onClick={() => addFieldToCanvas(item.type)}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium text-[#334155] hover:bg-[#EEF9FB] hover:text-[#00A8B5] transition-colors text-left cursor-pointer"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>{item.type}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => setCanvasFields([])}
                  className="flex-1 py-2 rounded-lg text-xs font-medium bg-[#F24E4E] hover:bg-[#DC2626] text-white transition-colors cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setJsonModalOpen(true)}
                  className="px-2.5 py-2 rounded-lg text-xs font-medium bg-[#F4F5F7] hover:bg-[#E2E8F0] text-[#475569] transition-colors cursor-pointer"
                  title="View JSON"
                >
                  {"[{...}]"}
                </button>
                <button
                  type="button"
                  onClick={handleSaveTemplate}
                  className="flex-1 py-2 rounded-lg text-xs font-medium bg-[#00A8B5] hover:bg-[#00939F] text-white transition-colors cursor-pointer"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>

        {jsonModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#1E293B]">
                  Form Schema JSON
                </h3>
                <button
                  type="button"
                  onClick={() => setJsonModalOpen(false)}
                  className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <pre className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 text-xs text-[#334155] overflow-auto max-h-72">
                {JSON.stringify(canvasFields, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
      {/* Header matching Leads / Invoices minimal card style */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-[16px] font-semibold text-[#1E293B]">
            View All Contact Forms
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage web lead capture forms, submissions, and embed codes
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search forms..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#00A8B5] w-48"
            />
          </div>

          <button
            type="button"
            onClick={openCreateBuilder}
            className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>Create Contact Form</span>
          </button>
        </div>
      </div>

      {/* Clean Borderless Table matching Leads UI */}
      <div className="overflow-visible">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#F1F3F6] text-[11.5px] font-semibold text-[#64748B]">
              <th className="py-3 px-3">Web Form</th>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3">Submissions</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F3F6] text-[13px]">
            {filteredForms.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="py-8 text-center text-xs text-[#64748B]"
                >
                  No matching contact forms found.
                </td>
              </tr>
            ) : (
              filteredForms.map((form) => (
                <tr
                  key={form.id}
                  className="hover:bg-[#FAFBFD] transition-colors"
                >
                  <td className="py-3.5 px-3 font-medium text-[#1E293B]">
                    <button
                      type="button"
                      onClick={() => openEditBuilder(form)}
                      className="hover:text-[#00A8B5] transition-colors cursor-pointer"
                    >
                      {form.name}
                    </button>
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#64748B]">
                    {form.date}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#E6F7F9] text-[#00A8B5]">
                      {form.submissions} Submissions
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-right relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId(openMenuId === form.id ? null : form.id)
                      }
                      className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-[#E6F7F9] text-[#475569] hover:text-[#00A8B5] transition-colors cursor-pointer"
                      title="Actions"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>

                    {openMenuId === form.id && (
                      <div className="absolute right-3 top-11 z-30 w-44 rounded-xl bg-white border border-[#EEF0F4] shadow-lg py-1.5 text-left text-xs">
                        <button
                          type="button"
                          onClick={() => openEditBuilder(form)}
                          className="w-full px-3.5 py-2 hover:bg-[#EEF9FB] hover:text-[#00A8B5] text-[#334155] text-left cursor-pointer"
                        >
                          Edit/View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteForm(form.id)}
                          className="w-full px-3.5 py-2 hover:bg-[#FEE2E2]/50 hover:text-[#F24E4E] text-[#334155] text-left cursor-pointer"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmissionsForm(form);
                            setOpenMenuId(null);
                          }}
                          className="w-full px-3.5 py-2 hover:bg-[#EEF9FB] hover:text-[#00A8B5] text-[#334155] text-left cursor-pointer"
                        >
                          Form Submission
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setViewCodeForm(form);
                            setOpenMenuId(null);
                          }}
                          className="w-full px-3.5 py-2 hover:bg-[#EEF9FB] hover:text-[#00A8B5] text-[#334155] text-left cursor-pointer"
                        >
                          View Code
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* View Code Modal */}
      {viewCodeForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#00A8B5]" />
                <h3 className="text-sm font-semibold text-[#1E293B]">
                  Embed Code — {viewCodeForm.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewCodeForm(null)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <pre className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 text-xs text-[#334155] overflow-x-auto">
              {`<iframe src="https://roofingtreat.com/forms/${viewCodeForm.id}" width="100%" height="520" frameborder="0"></iframe>`}
            </pre>
          </div>
        </div>
      )}

      {/* Form Submissions Modal */}
      {submissionsForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-[#1E293B]">
                Submissions — {submissionsForm.name}
              </h3>
              <button
                type="button"
                onClick={() => setSubmissionsForm(null)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#64748B] mb-3">
              Total Submissions:{" "}
              <strong className="text-[#00A8B5]">
                {submissionsForm.submissions}
              </strong>
            </p>
            <div className="border border-[#F1F3F6] rounded-xl divide-y divide-[#F1F3F6] text-xs">
              <div className="p-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#1E293B]">Maria Jardines</p>
                  <p className="text-[#64748B]">maria@example.com</p>
                </div>
                <span className="text-[#94A3B8]">Today</span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[#1E293B]">Ronald Richards</p>
                  <p className="text-[#64748B]">ronald@example.com</p>
                </div>
                <span className="text-[#94A3B8]">Yesterday</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
