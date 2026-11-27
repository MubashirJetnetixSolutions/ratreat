"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

interface AddNewModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: string;
}

export default function AddNewModal({
  isOpen,
  onClose,
  defaultType = "Lead",
}: AddNewModalProps) {
  const [submitted, setSubmitted] = useState(false);

  // Lead fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateVal, setStateVal] = useState("");
  const [zipCode, setZipCode] = useState("");

  // Customer fields
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [location, setLocation] = useState("");
  const [projectsCount, setProjectsCount] = useState("1");
  const [totalSpent, setTotalSpent] = useState("");
  const [status, setStatus] = useState("Active");

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen, defaultType]);

  if (!isOpen) return null;

  const isCustomer = defaultType === "Customer";

  const resetAndClose = () => {
    setSubmitted(false);
    setFirstName("");
    setLastName("");
    setLeadEmail("");
    setLeadPhone("");
    setStreetAddress("");
    setCity("");
    setStateVal("");
    setZipCode("");
    setCompanyName("");
    setContactPerson("");
    setCustEmail("");
    setCustPhone("");
    setLocation("");
    setProjectsCount("1");
    setTotalSpent("");
    setStatus("Active");
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      resetAndClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-[#1E293B]">
              {isCustomer ? "Add New Customer" : "Add New Lead"}
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              {isCustomer
                ? "Add a new residential or commercial roofing client"
                : "Add a new roofing lead to Roofing Treat LLC"}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="w-12 h-12 rounded-full bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center mx-auto mb-3 text-lg font-bold">
              ✓
            </div>
            <p className="text-sm font-semibold text-[#1E293B]">
              {isCustomer
                ? "Customer added successfully!"
                : "Lead added successfully!"}
            </p>
          </div>
        ) : isCustomer ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Company / Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Summit Builders"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Contact Person
                </label>
                <input
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={custEmail}
                  onChange={(e) => setCustEmail(e.target.value)}
                  placeholder="client@company.com"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Phone No
                </label>
                <input
                  type="text"
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="(555) 234-8910"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Austin, TX"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Projects
                </label>
                <input
                  type="number"
                  min={1}
                  value={projectsCount}
                  onChange={(e) => setProjectsCount(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                >
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1">
                Total Spent ($)
              </label>
              <input
                type="text"
                value={totalSpent}
                onChange={(e) => setTotalSpent(e.target.value)}
                placeholder="$28,500"
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F1F3F6]">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] transition-colors cursor-pointer"
              >
                Save
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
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
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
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
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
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
                className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] transition-colors cursor-pointer"
              >
                Save
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
