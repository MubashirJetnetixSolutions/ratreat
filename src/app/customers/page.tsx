"use client";

import React, { useState } from "react";
import { Search, MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";

const CUSTOMERS = [
  { id: 1, name: "ABC Company", contact: "Johnathan Doe", email: "john@abccompany.com", phone: "(555) 234-8910", location: "Austin, TX", projects: 4, totalSpent: "$28,500", status: "Active" },
  { id: 2, name: "Summit Builders", contact: "Sarah Jenkins", email: "s.jenkins@summit.io", phone: "(555) 892-1120", location: "Dallas, TX", projects: 7, totalSpent: "$64,200", status: "Active" },
  { id: 3, name: "Oakridge Homes", contact: "David Miller", email: "dmiller@oakridge.com", phone: "(555) 401-3342", location: "Houston, TX", projects: 2, totalSpent: "$19,400", status: "Active" },
  { id: 4, name: "Carter Logistics", contact: "Emily Carter", email: "ecarter@carterlog.com", phone: "(555) 773-9021", location: "San Antonio, TX", projects: 3, totalSpent: "$31,000", status: "Completed" },
  { id: 5, name: "Vance Properties", contact: "Robert Vance", email: "rvance@vanceprop.com", phone: "(555) 612-4490", location: "Plano, TX", projects: 5, totalSpent: "$42,800", status: "Active" },
  { id: 6, name: "Horizon Estates", contact: "Amanda Brooks", email: "amanda@horizon.co", phone: "(555) 391-7840", location: "Fort Worth, TX", projects: 1, totalSpent: "$11,200", status: "Completed" },
];

export default function CustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.contact.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-[16px] font-semibold text-[#1E293B]">
              Customer Directory ({filtered.length})
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Active and past residential & commercial roofing clients
            </p>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="pl-9 pr-3 py-2 text-xs rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#00A8B5] w-60"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((customer) => (
            <div
              key={customer.id}
              className="border border-[#F1F3F6] rounded-xl p-4 hover:border-[#00A8B5]/40 transition-colors bg-[#FAFBFD]/50"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center font-semibold text-xs">
                    {customer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#1E293B]">
                      {customer.name}
                    </h3>
                    <p className="text-xs text-[#64748B]">{customer.contact}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-[#E6F7F9] text-[#00A8B5]">
                  <CheckCircle2 className="w-3 h-3" />
                  {customer.status}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-[#475569] mb-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#94A3B8]" />
                  <span>{customer.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#94A3B8]" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />
                  <span>{customer.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#F1F3F6] text-xs">
                <span className="text-[#64748B]">
                  Projects: <strong className="text-[#1E293B]">{customer.projects}</strong>
                </span>
                <span className="font-semibold text-[#00A8B5]">
                  {customer.totalSpent}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
