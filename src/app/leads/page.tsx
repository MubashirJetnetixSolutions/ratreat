"use client";

import React, { useState } from "react";
import { Plus, Search, MoreVertical, X } from "lucide-react";

interface LeadRecord {
  id: string;
  firstName: string;
  lastName: string;
  stage: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  createdDate: string;
}

const INITIAL_LEADS: LeadRecord[] = [
  {
    id: "ld-1",
    firstName: "Abc",
    lastName: "name",
    stage: "Abc date",
    email: "abc@gmail.com",
    phone: "+14565939393",
    streetAddress: "",
    city: "",
    state: "",
    zipCode: "",
    createdDate: "06/09/2023 05:00 am",
  },
];

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadRecord[]>(INITIAL_LEADS);
  const [search, setSearch] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<LeadRecord | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateVal, setStateVal] = useState("");
  const [zipCode, setZipCode] = useState("");

  const filteredLeads = leads.filter((l) => {
    const fullName = `${l.firstName} ${l.lastName}`.toLowerCase();
    const q = search.toLowerCase();
    return (
      fullName.includes(q) ||
      l.email.toLowerCase().includes(q) ||
      l.stage.toLowerCase().includes(q) ||
      l.phone.toLowerCase().includes(q)
    );
  });

  const openAddModal = () => {
    setEditingLead(null);
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setStreetAddress("");
    setCity("");
    setStateVal("");
    setZipCode("");
    setModalOpen(true);
    setOpenMenuId(null);
  };

  const openEditModal = (lead: LeadRecord) => {
    setEditingLead(lead);
    setFirstName(lead.firstName);
    setLastName(lead.lastName);
    setEmail(lead.email);
    setPhone(lead.phone);
    setStreetAddress(lead.streetAddress);
    setCity(lead.city);
    setStateVal(lead.state);
    setZipCode(lead.zipCode);
    setModalOpen(true);
    setOpenMenuId(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) return;

    if (editingLead) {
      setLeads((prev) =>
        prev.map((l) =>
          l.id === editingLead.id
            ? {
                ...l,
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: email.trim(),
                phone: phone.trim(),
                streetAddress: streetAddress.trim(),
                city: city.trim(),
                state: stateVal.trim(),
                zipCode: zipCode.trim(),
              }
            : l
        )
      );
    } else {
      const now = new Date();
      const formattedDate = `${String(now.getMonth() + 1).padStart(
        2,
        "0"
      )}/${String(now.getDate()).padStart(2, "0")}/${now.getFullYear()} ${now
        .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        .toLowerCase()}`;

      setLeads((prev) => [
        ...prev,
        {
          id: `ld-${Date.now()}`,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          stage: "New Lead",
          email: email.trim(),
          phone: phone.trim(),
          streetAddress: streetAddress.trim(),
          city: city.trim(),
          state: stateVal.trim(),
          zipCode: zipCode.trim(),
          createdDate: formattedDate,
        },
      ]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    setOpenMenuId(null);
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
      {/* Header matching Invoices minimal card style */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-[16px] font-semibold text-[#1E293B]">Leads</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage incoming leads, stages, and contact details
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#00A8B5] w-48"
            />
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Clean Borderless Table matching Invoices UI */}
      <div className="overflow-visible">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#F1F3F6] text-[11.5px] font-semibold text-[#64748B]">
              <th className="py-3 px-3">Name</th>
              <th className="py-3 px-3">Stage</th>
              <th className="py-3 px-3">Email</th>
              <th className="py-3 px-3">Phone No</th>
              <th className="py-3 px-3">Created Date</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F3F6] text-[13px]">
            {filteredLeads.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-8 text-center text-xs text-[#64748B]"
                >
                  No leads found.
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="hover:bg-[#FAFBFD] transition-colors"
                >
                  <td className="py-3.5 px-3 font-medium text-[#1E293B]">
                    <button
                      type="button"
                      onClick={() => openEditModal(lead)}
                      className="hover:text-[#00A8B5] transition-colors cursor-pointer"
                    >
                      {lead.firstName} {lead.lastName}
                    </button>
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#E6F7F9] text-[#00A8B5]">
                      {lead.stage}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-[#334155]">{lead.email}</td>
                  <td className="py-3.5 px-3 font-medium text-[#00A8B5]">
                    {lead.phone}
                  </td>
                  <td className="py-3.5 px-3 text-xs text-[#64748B]">
                    {lead.createdDate}
                  </td>
                  <td className="py-3.5 px-3 text-right relative">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId(openMenuId === lead.id ? null : lead.id)
                      }
                      className="p-1.5 rounded-lg bg-[#F4F5F7] hover:bg-[#E6F7F9] text-[#475569] hover:text-[#00A8B5] transition-colors cursor-pointer"
                      title="Actions"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>

                    {openMenuId === lead.id && (
                      <div className="absolute right-3 top-11 z-30 w-36 rounded-xl bg-white border border-[#EEF0F4] shadow-lg py-1.5 text-left text-xs">
                        <button
                          type="button"
                          onClick={() => openEditModal(lead)}
                          className="w-full px-3.5 py-2 hover:bg-[#EEF9FB] hover:text-[#00A8B5] text-[#334155] text-left cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(lead.id)}
                          className="w-full px-3.5 py-2 hover:bg-[#FEE2E2]/50 hover:text-[#F24E4E] text-[#334155] text-left cursor-pointer"
                        >
                          Delete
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

      {/* Add / Edit New Lead Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold text-[#1E293B]">
                {editingLead ? "Edit Lead" : "Add New Lead"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Phone No
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F1F3F6]">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] cursor-pointer"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
