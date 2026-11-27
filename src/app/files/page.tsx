"use client";

import React from "react";
import { FileText, Image as ImageIcon, Download, Folder } from "lucide-react";

const FILES = [
  { name: "ABC_Company_Roof_Blueprint.pdf", size: "4.2 MB", updated: "14 Feb, 2023", type: "pdf" },
  { name: "Summit_Site_Inspection_Photos.zip", size: "18.6 MB", updated: "18 Feb, 2023", type: "image" },
  { name: "GAF_Warranty_Certificate_2023.pdf", size: "1.1 MB", updated: "21 Feb, 2023", type: "pdf" },
  { name: "Oakridge_Material_Specs.docx", size: "840 KB", updated: "25 Feb, 2023", type: "doc" },
  { name: "Insurance_Claim_Checklist.pdf", size: "620 KB", updated: "01 Mar, 2023", type: "pdf" },
  { name: "Aerial_Drone_Survey_Austin.png", size: "6.4 MB", updated: "03 Mar, 2023", type: "image" },
];

export default function FilesPage() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-[16px] font-semibold text-[#1E293B]">
            Project Files & Documents
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Blueprints, inspection photos, contracts, and warranties
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] bg-[#F4F5F7] px-3 py-1.5 rounded-lg">
          <Folder className="w-4 h-4 text-[#00A8B5]" />
          {FILES.length} Files
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {FILES.map((file) => (
          <div
            key={file.name}
            className="border border-[#F1F3F6] rounded-xl p-4 flex items-center justify-between gap-3 hover:border-[#00A8B5]/40 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center shrink-0">
                {file.type === "image" ? (
                  <ImageIcon className="w-5 h-5" />
                ) : (
                  <FileText className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-[#1E293B] truncate">
                  {file.name}
                </p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  {file.size} • {file.updated}
                </p>
              </div>
            </div>

            <button
              className="p-2 rounded-lg bg-[#F4F5F7] hover:bg-[#E6F7F9] text-[#475569] hover:text-[#00A8B5] transition-colors shrink-0 cursor-pointer"
              title="Download"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
