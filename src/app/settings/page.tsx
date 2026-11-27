"use client";

import React, { useState } from "react";
import {
  Camera,
  Plus,
  MoreVertical,
  Search,
  Copy,
  FileSpreadsheet,
  FileText,
  ArrowUpDown,
  X,
} from "lucide-react";

type SettingsTab =
  | "Profile"
  | "Staff"
  | "Email Settings"
  | "Company Settings"
  | "Location Info";

interface StaffMember {
  id: string;
  name: string;
  email: string;
  password: string;
}

const INITIAL_STAFF: StaffMember[] = [
  {
    id: "st-1",
    name: "Dev Team",
    email: "developers.aconsultingtreat@gmail.com",
    password: "•••••••••••",
  },
  {
    id: "st-2",
    name: "Dev Team",
    email: "developers.aconsultingtreat@gmail.com",
    password: "•••••••••••",
  },
];

const LEAD_SOURCES = [
  "Google Leads",
  "Roof Maxx Leads",
  "Referral",
  "Google Leads",
  "Roof Maxx Leads",
];

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("Profile");
  const [toast, setToast] = useState<string | null>(null);

  // Profile State
  const [profileName, setProfileName] = useState("Ryan Treat");
  const [profileEmail, setProfileEmail] = useState("aconsultingtreat@gmail.com");
  const [profilePhone, setProfilePhone] = useState("9802600575");
  const [profilePassword, setProfilePassword] = useState("••••••");

  // Staff State
  const [staffList, setStaffList] = useState<StaffMember[]>(INITIAL_STAFF);
  const [staffSearch, setStaffSearch] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [staffName, setStaffName] = useState("");
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPass, setStaffPass] = useState("");
  const [staffConfirmPass, setStaffConfirmPass] = useState("");
  const [requireReset, setRequireReset] = useState(false);

  // Email Settings State
  const [smtpHost, setSmtpHost] = useState("mail.satinmedspa.com");
  const [imapHost, setImapHost] = useState("mail.satinmedspa.com");
  const [emailUser, setEmailUser] = useState("consultant@satinmedspa.com");
  const [emailPass, setEmailPass] = useState("••••••••");
  const [smtpPort, setSmtpPort] = useState("465");
  const [imapPort, setImapPort] = useState("993");
  const [encryption, setEncryption] = useState("ssl");

  // Company Settings State
  const [selectedSources, setSelectedSources] = useState<number[]>([0, 1, 2]);

  // Location Info State
  const [companyName, setCompanyName] = useState("");
  const [accountId, setAccountId] = useState("");
  const [hours, setHours] = useState<
    Record<string, { inTime: string; outTime: string }>
  >(
    Object.fromEntries(
      DAYS_OF_WEEK.map((d) => [d, { inTime: "", outTime: "" }])
    )
  );
  const [daysClosed, setDaysClosed] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const filteredStaff = staffList.filter(
    (s) =>
      s.name.toLowerCase().includes(staffSearch.toLowerCase()) ||
      s.email.toLowerCase().includes(staffSearch.toLowerCase())
  );

  const openAddStaff = () => {
    setEditingStaff(null);
    setStaffName("");
    setStaffEmail("");
    setStaffPass("");
    setStaffConfirmPass("");
    setRequireReset(false);
    setStaffModalOpen(true);
  };

  const openEditStaff = (member: StaffMember) => {
    setEditingStaff(member);
    setStaffName(member.name);
    setStaffEmail(member.email);
    setStaffPass("");
    setStaffConfirmPass("");
    setRequireReset(false);
    setOpenMenuId(null);
    setStaffModalOpen(true);
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffName.trim() || !staffEmail.trim()) return;
    if (editingStaff) {
      setStaffList((prev) =>
        prev.map((s) =>
          s.id === editingStaff.id
            ? { ...s, name: staffName.trim(), email: staffEmail.trim() }
            : s
        )
      );
      showToast("Staff updated");
    } else {
      setStaffList((prev) => [
        ...prev,
        {
          id: `st-${Date.now()}`,
          name: staffName.trim(),
          email: staffEmail.trim(),
          password: "•••••••••••",
        },
      ]);
      showToast("Staff added");
    }
    setStaffModalOpen(false);
  };

  const TABS: SettingsTab[] = [
    "Profile",
    "Staff",
    "Email Settings",
    "Company Settings",
    "Location Info",
  ];

  return (
    <div className="space-y-4">
      {/* Top Profile Banner + Tabs */}
      <div className="bg-white rounded-2xl border border-[#EEF0F4] overflow-hidden">
        <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#F1F3F6]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => showToast("Profile photo picker opened")}
              className="w-20 h-20 rounded-full bg-[#94A3B8] hover:bg-[#64748B] text-white flex flex-col items-center justify-center text-center p-2 transition-colors cursor-pointer shrink-0"
            >
              <Camera className="w-5 h-5 mb-1" />
              <span className="text-[9px] font-semibold leading-tight uppercase">
                Update Profile Photo
              </span>
            </button>
            <div>
              <h2 className="text-[16px] font-semibold text-[#1E293B]">
                Phyllis Gatlin
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">abc@gmail.com</p>
            </div>
          </div>

          {toast && (
            <span className="text-xs font-medium text-[#00A8B5] bg-[#E6F7F9] px-3 py-1.5 rounded-full">
              ✓ {toast}
            </span>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 py-2.5 flex flex-wrap items-center gap-1.5 bg-[#FAFBFD]">
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-2 rounded-lg text-[12.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#00A8B5] text-white shadow-xs"
                    : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E293B]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Profile */}
      {activeTab === "Profile" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast("Profile updated successfully");
          }}
          className="bg-white rounded-2xl p-6 border border-[#EEF0F4] space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Name
              </label>
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Phone
              </label>
              <input
                type="text"
                value={profilePhone}
                onChange={(e) => setProfilePhone(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={profilePassword}
                onChange={(e) => setProfilePassword(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] transition-colors cursor-pointer"
            >
              Update
            </button>
            <button
              type="button"
              onClick={() => showToast("Changes discarded")}
              className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#F24E4E] hover:bg-[#DC2626] transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Staff */}
      {activeTab === "Staff" && (
        <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4] space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={openAddStaff}
              className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Staff
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-lg overflow-hidden border border-[#00A8B5]">
              <button
                type="button"
                onClick={() => showToast("Staff list copied")}
                className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3 py-1.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy
              </button>
              <button
                type="button"
                onClick={() => showToast("Exported to Excel")}
                className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3 py-1.5 border-l border-white/25 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Excel
              </button>
              <button
                type="button"
                onClick={() => showToast("Exported to PDF")}
                className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3 py-1.5 border-l border-white/25 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                PDF
              </button>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={staffSearch}
                onChange={(e) => setStaffSearch(e.target.value)}
                placeholder="Search..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#00A8B5] w-48"
              />
            </div>
          </div>

          <div className="overflow-visible border border-[#F1F3F6] rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFBFD] border-b border-[#F1F3F6] text-[12px] font-semibold text-[#475569]">
                  <th className="py-3 px-4">
                    <span className="inline-flex items-center gap-1">
                      Name <ArrowUpDown className="w-3 h-3 text-[#94A3B8]" />
                    </span>
                  </th>
                  <th className="py-3 px-4">
                    <span className="inline-flex items-center gap-1">
                      Email <ArrowUpDown className="w-3 h-3 text-[#94A3B8]" />
                    </span>
                  </th>
                  <th className="py-3 px-4">
                    <span className="inline-flex items-center gap-1">
                      Password <ArrowUpDown className="w-3 h-3 text-[#94A3B8]" />
                    </span>
                  </th>
                  <th className="py-3 px-4 w-24 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F3F6] text-[13px]">
                {filteredStaff.map((member) => (
                  <tr key={member.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-3.5 px-4 font-medium text-[#1E293B]">
                      {member.name}
                    </td>
                    <td className="py-3.5 px-4 text-[#475569] text-xs">
                      {member.email}
                    </td>
                    <td className="py-3.5 px-4 text-[#64748B] text-xs">
                      {member.password}
                    </td>
                    <td className="py-3.5 px-4 text-right relative">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId(
                            openMenuId === member.id ? null : member.id
                          )
                        }
                        className="p-1.5 rounded-lg hover:bg-[#F4F5F7] text-[#475569] cursor-pointer"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {openMenuId === member.id && (
                        <div className="absolute right-4 top-11 z-30 w-36 rounded-xl bg-white border border-[#EEF0F4] shadow-lg py-1.5 text-left text-xs">
                          <button
                            type="button"
                            onClick={() => openEditStaff(member)}
                            className="w-full px-3.5 py-2 hover:bg-[#EEF9FB] hover:text-[#00A8B5] text-[#334155] text-left cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setStaffList((prev) =>
                                prev.filter((s) => s.id !== member.id)
                              );
                              setOpenMenuId(null);
                              showToast("Staff removed");
                            }}
                            className="w-full px-3.5 py-2 hover:bg-[#FEE2E2]/50 hover:text-[#F24E4E] text-[#334155] text-left cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-xs text-[#64748B] pt-1">
            Showing {filteredStaff.length === 0 ? 0 : 1} to{" "}
            {filteredStaff.length} of {filteredStaff.length} entries
          </div>
        </div>
      )}

      {/* Tab 3: Email Settings */}
      {activeTab === "Email Settings" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast("Email settings saved");
          }}
          className="bg-white rounded-2xl p-6 border border-[#EEF0F4] space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Outgoing Host(SMTP)
              </label>
              <input
                type="text"
                value={smtpHost}
                onChange={(e) => setSmtpHost(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Incoming Host(IMAP)
              </label>
              <input
                type="text"
                value={imapHost}
                onChange={(e) => setImapHost(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={emailUser}
                onChange={(e) => setEmailUser(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={emailPass}
                onChange={(e) => setEmailPass(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Outgoing Port(SMTP)
              </label>
              <input
                type="text"
                value={smtpPort}
                onChange={(e) => setSmtpPort(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Incoming Port(IMAP)
              </label>
              <input
                type="text"
                value={imapPort}
                onChange={(e) => setImapPort(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Encryption
              </label>
              <input
                type="text"
                value={encryption}
                onChange={(e) => setEncryption(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Tab 4: Company Settings */}
      {activeTab === "Company Settings" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast("Company settings saved");
          }}
          className="bg-white rounded-2xl p-6 border border-[#EEF0F4] space-y-5"
        >
          <div>
            <h3 className="text-[15px] font-semibold text-[#1E293B] mb-3.5">
              Lead Sources
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {LEAD_SOURCES.map((source, idx) => {
                const active = selectedSources.includes(idx);
                return (
                  <button
                    key={`${source}-${idx}`}
                    type="button"
                    onClick={() =>
                      setSelectedSources((prev) =>
                        prev.includes(idx)
                          ? prev.filter((i) => i !== idx)
                          : [...prev, idx]
                      )
                    }
                    className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#EEF9FB] border-[#00A8B5] text-[#00A8B5]"
                        : "bg-[#F4F5F7] border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1]"
                    }`}
                  >
                    {source}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Tab 5: Location Info */}
      {activeTab === "Location Info" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast("Location info saved");
          }}
          className="bg-white rounded-2xl p-6 border border-[#EEF0F4] space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Account ID
              </label>
              <input
                type="text"
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-[#1E293B]">
              Hours of Operation
            </h3>

            {DAYS_OF_WEEK.map((day) => (
              <div key={day} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                    {day} In
                  </label>
                  <input
                    type="time"
                    value={hours[day].inTime}
                    onChange={(e) =>
                      setHours((prev) => ({
                        ...prev,
                        [day]: { ...prev[day], inTime: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-xs text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#64748B] mb-1">
                    {day} Out
                  </label>
                  <input
                    type="time"
                    value={hours[day].outTime}
                    onChange={(e) =>
                      setHours((prev) => ({
                        ...prev,
                        [day]: { ...prev[day], outTime: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-xs text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#475569] mb-1.5">
                Days Closed
              </label>
              <input
                type="date"
                value={daysClosed}
                onChange={(e) => setDaysClosed(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />
            </div>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Add / Edit Staff Modal */}
      {staffModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1E293B]">
                {editingStaff ? "Edit Staff" : "Add Staff"}
              </h3>
              <button
                type="button"
                onClick={() => setStaffModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveStaff} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={staffName}
                  onChange={(e) => setStaffName(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={staffEmail}
                  onChange={(e) => setStaffEmail(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={staffPass}
                  onChange={(e) => setStaffPass(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={staffConfirmPass}
                  onChange={(e) => setStaffConfirmPass(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#475569] pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requireReset}
                  onChange={(e) => setRequireReset(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-[#00A8B5]"
                />
                <span>Require new password at first login</span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStaffModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#F24E4E] hover:bg-[#DC2626] cursor-pointer"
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
    </div>
  );
}
