"use client";

import React from "react";
import { Download } from "lucide-react";

const INVOICES = [
  { id: "INV-2023-001", client: "ABC Company", amount: "$5,000", issued: "01/02/2023", due: "14/02/2023", status: "Overdue" },
  { id: "INV-2023-002", client: "Summit Builders", amount: "$12,400", issued: "05/02/2023", due: "19/02/2023", status: "Paid" },
  { id: "INV-2023-003", client: "Oakridge Homes", amount: "$8,900", issued: "12/02/2023", due: "26/02/2023", status: "Pending" },
  { id: "INV-2023-004", client: "Carter Logistics", amount: "$6,200", issued: "15/02/2023", due: "01/03/2023", status: "Paid" },
  { id: "INV-2023-005", client: "Vance Properties", amount: "$4,500", issued: "20/02/2023", due: "06/03/2023", status: "Pending" },
];

const BADGE: Record<string, string> = {
  Overdue: "bg-[#FEE2E2] text-[#EF4444]",
  Paid: "bg-[#E6F7F9] text-[#00A8B5]",
  Pending: "bg-[#FFF5E6] text-[#F59E0B]",
};

export default function InvoicePage() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
      <div className="mb-5">
        <h2 className="text-[16px] font-semibold text-[#1E293B]">Invoices</h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Manage client billing, due dates, and payment statuses
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#F1F3F6] text-[11.5px] font-semibold text-[#64748B]">
              <th className="py-3 px-3">Invoice #</th>
              <th className="py-3 px-3">Client</th>
              <th className="py-3 px-3">Amount</th>
              <th className="py-3 px-3">Issued</th>
              <th className="py-3 px-3">Due Date</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3 text-right">PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F3F6] text-[13px]">
            {INVOICES.map((inv) => (
              <tr key={inv.id} className="hover:bg-[#FAFBFD]">
                <td className="py-3.5 px-3 font-medium text-[#1E293B]">
                  {inv.id}
                </td>
                <td className="py-3.5 px-3 text-[#334155]">{inv.client}</td>
                <td className="py-3.5 px-3 font-semibold text-[#00A8B5]">
                  {inv.amount}
                </td>
                <td className="py-3.5 px-3 text-xs text-[#64748B]">
                  {inv.issued}
                </td>
                <td className="py-3.5 px-3 text-xs text-[#64748B]">
                  {inv.due}
                </td>
                <td className="py-3.5 px-3">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium ${
                      BADGE[inv.status]
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-right">
                  <button
                    className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-[#E6F7F9] text-[#475569] hover:text-[#00A8B5] transition-colors cursor-pointer"
                    title="Download invoice"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
