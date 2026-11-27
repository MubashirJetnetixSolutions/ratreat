"use client";

import React, { useState } from "react";
import { Plus, Pencil, X, User } from "lucide-react";

interface LeadItem {
  id: string;
  name: string;
}

interface Stage {
  id: string;
  name: string;
  color: string;
  leads: LeadItem[];
}

interface Pipeline {
  id: string;
  name: string;
  stages: Stage[];
}

const INITIAL_PIPELINES: Pipeline[] = [
  {
    id: "roofing-leads",
    name: "Roofing Leads",
    stages: [
      {
        id: "rl-1",
        name: "New Lead",
        color: "#E5C158",
        leads: [
          { id: "rl-l1", name: "Maria Jardines" },
          { id: "rl-l2", name: "Jordan Henry" },
        ],
      },
      {
        id: "rl-2",
        name: "Contacted - No Response",
        color: "#635BFF",
        leads: [
          { id: "rl-l3", name: "Maria Jardines" },
          { id: "rl-l4", name: "Ronald Richards" },
        ],
      },
      {
        id: "rl-3",
        name: "Contacted - Needs Follow up",
        color: "#4D6B1A",
        leads: [{ id: "rl-l5", name: "Maria Jardines" }],
      },
      {
        id: "rl-4",
        name: "Assesment Scheduled",
        color: "#A35A43",
        leads: [
          { id: "rl-l6", name: "Maria Jardines" },
          { id: "rl-l7", name: "Maria Jardines" },
        ],
      },
    ],
  },
  {
    id: "solar-leads",
    name: "Solar Leads",
    stages: [
      {
        id: "sl-1",
        name: "Contacted - No Response",
        color: "#4D6B1A",
        leads: [{ id: "sl-l1", name: "Ronald Richards" }],
      },
    ],
  },
  {
    id: "insurance-claims",
    name: "Insurance Claims",
    stages: [
      {
        id: "ic-1",
        name: "Call in Claim",
        color: "#00A8B5",
        leads: [{ id: "ic-l1", name: "Ronald Richards" }],
      },
      {
        id: "ic-2",
        name: "Claim Initiated",
        color: "#FFA014",
        leads: [
          { id: "ic-l2", name: "Mitch Heckerts" },
          { id: "ic-l3", name: "Ali Simsons" },
        ],
      },
      {
        id: "ic-3",
        name: "Adjustor Appt Set",
        color: "#5EA12B",
        leads: [
          { id: "ic-l4", name: "Phil Souza" },
          { id: "ic-l5", name: "Micheal Jordan" },
        ],
      },
      {
        id: "ic-4",
        name: "Insurance Approved",
        color: "#635BFF",
        leads: [{ id: "ic-l6", name: "Ronald Richards" }],
      },
    ],
  },
  {
    id: "justice",
    name: "Justice",
    stages: [
      {
        id: "ju-1",
        name: "Upload to Client Intake form",
        color: "#00A8B5",
        leads: [
          { id: "ju-l1", name: "Ronald Richards" },
          { id: "ju-l2", name: "Henry Clark" },
          { id: "ju-l3", name: "Alex Fay" },
        ],
      },
      {
        id: "ju-2",
        name: "Awaiting Justice",
        color: "#635BFF",
        leads: [
          { id: "ju-l4", name: "Ronald Richards" },
          { id: "ju-l5", name: "Andrei Hill" },
        ],
      },
    ],
  },
];

export default function PipelinePage() {
  const [pipelines, setPipelines] = useState<Pipeline[]>(INITIAL_PIPELINES);
  const [activePipelineId, setActivePipelineId] = useState<string>(
    INITIAL_PIPELINES[0].id
  );

  // Add Pipeline Modal
  const [newPipelineOpen, setNewPipelineOpen] = useState(false);
  const [newPipelineName, setNewPipelineName] = useState("");

  // Add Stage Modal
  const [newStageOpen, setNewStageOpen] = useState(false);
  const [newStageName, setNewStageName] = useState("");
  const [newStageColor, setNewStageColor] = useState("#00A8B5");

  // Edit Stage Modal
  const [editingStage, setEditingStage] = useState<Stage | null>(null);
  const [editStageName, setEditStageName] = useState("");

  const activePipeline =
    pipelines.find((p) => p.id === activePipelineId) || pipelines[0];

  const handleAddPipeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPipelineName.trim()) return;
    const newId = `${newPipelineName.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`;
    const created: Pipeline = {
      id: newId,
      name: newPipelineName.trim(),
      stages: [],
    };
    setPipelines((prev) => [...prev, created]);
    setActivePipelineId(newId);
    setNewPipelineName("");
    setNewPipelineOpen(false);
  };

  const handleAddStage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStageName.trim()) return;
    const createdStage: Stage = {
      id: `stage-${Date.now()}`,
      name: newStageName.trim(),
      color: newStageColor,
      leads: [],
    };
    setPipelines((prev) =>
      prev.map((p) =>
        p.id === activePipeline.id
          ? { ...p, stages: [...p.stages, createdStage] }
          : p
      )
    );
    setNewStageName("");
    setNewStageColor("#00A8B5");
    setNewStageOpen(false);
  };

  const handleEditStage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStage || !editStageName.trim()) return;
    setPipelines((prev) =>
      prev.map((p) =>
        p.id === activePipeline.id
          ? {
              ...p,
              stages: p.stages.map((s) =>
                s.id === editingStage.id ? { ...s, name: editStageName.trim() } : s
              ),
            }
          : p
      )
    );
    setEditingStage(null);
    setEditStageName("");
  };

  return (
    <div className="space-y-4">
      {/* Top Pipeline Selector Bar */}
      <div className="bg-white rounded-2xl px-4 py-3 border border-[#EEF0F4] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {pipelines.map((pipeline) => {
            const isActive = pipeline.id === activePipeline.id;
            return (
              <button
                key={pipeline.id}
                type="button"
                onClick={() => setActivePipelineId(pipeline.id)}
                className={`px-3.5 py-2 rounded-lg text-[12.5px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#00A8B5] text-white shadow-xs"
                    : "text-[#475569] hover:bg-[#F4F5F7] hover:text-[#1E293B]"
                }`}
              >
                {pipeline.name}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setNewPipelineOpen(true)}
          className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-[12.5px] font-medium px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          <span>New Pipeline</span>
        </button>
      </div>

      {/* Kanban Stages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
        {activePipeline.stages.map((stage) => (
          <div
            key={stage.id}
            className="bg-white rounded-2xl p-4 border border-[#EEF0F4] flex flex-col min-h-[260px]"
          >
            <div className="flex items-start justify-between gap-2 mb-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: stage.color }}
                  />
                  <h3 className="text-[13.5px] font-semibold text-[#1E293B] truncate">
                    {stage.name}
                  </h3>
                </div>
                <p className="text-[11px] text-[#64748B] mt-1 pl-4.5">
                  {stage.leads.length}{" "}
                  {stage.leads.length === 1 ? "Lead" : "Leads"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingStage(stage);
                  setEditStageName(stage.name);
                }}
                className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-[#E6F7F9] text-[#64748B] hover:text-[#00A8B5] transition-colors shrink-0 cursor-pointer"
                title="Edit Stage Name"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {stage.leads.map((lead) => (
                <div
                  key={lead.id}
                  className="border border-[#F1F3F6] rounded-xl px-3.5 py-3 hover:border-[#00A8B5]/40 transition-colors bg-[#FAFBFD] flex items-center justify-between gap-2 border-l-[3px]"
                  style={{ borderLeftColor: stage.color }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[13px] font-medium text-[#1E293B] truncate">
                      {lead.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Create New Stage Card */}
        <button
          type="button"
          onClick={() => setNewStageOpen(true)}
          className="rounded-2xl p-5 border-2 border-dashed border-[#CBD5E1] hover:border-[#00A8B5] bg-white/60 hover:bg-white min-h-[260px] flex flex-col items-center justify-center gap-2 text-[#64748B] hover:text-[#00A8B5] transition-colors cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[#F4F5F7] flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
          <span className="text-[13px] font-semibold">Create New Stage</span>
        </button>
      </div>

      {/* Add Pipeline Modal */}
      {newPipelineOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1E293B]">
                Add Pipeline Name
              </h3>
              <button
                type="button"
                onClick={() => setNewPipelineOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddPipeline} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Add Pipeline
                </label>
                <input
                  type="text"
                  required
                  value={newPipelineName}
                  onChange={(e) => setNewPipelineName(e.target.value)}
                  placeholder="e.g. Commercial Roofing"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewPipelineOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Stage Modal */}
      {newStageOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1E293B]">
                Add New Stage
              </h3>
              <button
                type="button"
                onClick={() => setNewStageOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddStage} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Stage Name
                </label>
                <input
                  type="text"
                  required
                  value={newStageName}
                  onChange={(e) => setNewStageName(e.target.value)}
                  placeholder="Enter stage name"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Stage Color
                </label>
                <input
                  type="color"
                  value={newStageColor}
                  onChange={(e) => setNewStageColor(e.target.value)}
                  className="w-full h-10 rounded-lg border border-[#E2E8F0] p-1 bg-white cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewStageOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Stage Name Modal */}
      {editingStage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1E293B]">
                Edit Stage Name
              </h3>
              <button
                type="button"
                onClick={() => setEditingStage(null)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleEditStage} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Edit Stage Name
                </label>
                <input
                  type="text"
                  required
                  value={editStageName}
                  onChange={(e) => setEditStageName(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingStage(null)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] cursor-pointer"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
