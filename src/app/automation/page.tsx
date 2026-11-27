"use client";

import React, { useState } from "react";
import { Zap, Mail, Bell, FileCheck2 } from "lucide-react";

const INITIAL_WORKFLOWS = [
  {
    id: 1,
    name: "New Lead Instant Welcome Email",
    trigger: "When a contact form is submitted",
    runs: 148,
    enabled: true,
    icon: Mail,
  },
  {
    id: 2,
    name: "Overdue Invoice Reminder",
    trigger: "3 days after invoice due date",
    runs: 64,
    enabled: true,
    icon: Bell,
  },
  {
    id: 3,
    name: "Quote Follow-Up Sequence",
    trigger: "48 hours after quote is viewed",
    runs: 92,
    enabled: false,
    icon: FileCheck2,
  },
  {
    id: 4,
    name: "Assign Territory Lead Owner",
    trigger: "When lead zip code matches TX-750",
    runs: 215,
    enabled: true,
    icon: Zap,
  },
];

export default function AutomationPage() {
  const [workflows, setWorkflows] = useState(INITIAL_WORKFLOWS);

  const toggleWorkflow = (id: number) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w))
    );
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
      <div className="mb-5">
        <h2 className="text-[16px] font-semibold text-[#1E293B]">
          Workflow Automations
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Automate follow-ups, invoice reminders, and lead assignments
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {workflows.map((wf) => {
          const Icon = wf.icon;
          return (
            <div
              key={wf.id}
              className="border border-[#F1F3F6] rounded-xl p-4 flex items-start justify-between gap-4 hover:border-[#E2E8F0] transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold text-[#1E293B]">
                    {wf.name}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">{wf.trigger}</p>
                  <p className="text-[11px] font-medium text-[#00A8B5] mt-2">
                    {wf.runs} executions this month
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleWorkflow(wf.id)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                  wf.enabled ? "bg-[#00A8B5]" : "bg-[#CBD5E1]"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    wf.enabled ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
