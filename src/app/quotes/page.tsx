"use client";

import React from "react";
import { FileCheck2, Send } from "lucide-react";

const QUOTES = [
  { id: "QT-401", project: "Commercial TPO Roof", client: "ABC Company", total: "$14,500", validUntil: "30 Mar, 2023", status: "Approved" },
  { id: "QT-402", project: "Architectural Shingle Replacement", client: "Summit Builders", total: "$12,400", validUntil: "05 Apr, 2023", status: "Sent" },
  { id: "QT-403", project: "Standing Seam Metal Roof", client: "Oakridge Homes", total: "$18,900", validUntil: "12 Apr, 2023", status: "Draft" },
  { id: "QT-404", project: "Storm Damage & Flashing", client: "Vance Properties", total: "$4,500", validUntil: "18 Apr, 2023", status: "Sent" },
];

const BADGE: Record<string, string> = {
  Approved: "bg-[#E6F7F9] text-[#00A8B5]",
  Sent: "bg-[#EEF2FF] text-[#635BFF]",
  Draft: "bg-[#F4F5F7] text-[#64748B]",
};

export default function QuotesPage() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
      <div className="mb-5">
        <h2 className="text-[16px] font-semibold text-[#1E293B]">
          Project Quotes & Estimates
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Create, send, and track roofing proposals
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {QUOTES.map((q) => (
          <div
            key={q.id}
            className="border border-[#F1F3F6] rounded-xl p-4 hover:border-[#00A8B5]/40 transition-colors flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    {q.id}
                  </span>
                  <h3 className="text-[14px] font-semibold text-[#1E293B]">
                    {q.project}
                  </h3>
                  <p className="text-xs text-[#64748B]">{q.client}</p>
                </div>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                  BADGE[q.status]
                }`}
              >
                {q.status}
              </span>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#F1F3F6]">
              <div>
                <p className="text-[10.5px] text-[#64748B]">
                  Valid until {q.validUntil}
                </p>
                <p className="text-[15px] font-bold text-[#00A8B5]">
                  {q.total}
                </p>
              </div>
              <button className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E293B] bg-[#F4F5F7] hover:bg-[#E6F7F9] hover:text-[#00A8B5] px-3 py-1.5 rounded-lg transition-colors cursor-pointer">
                <Send className="w-3.5 h-3.5" />
                Send Quote
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
