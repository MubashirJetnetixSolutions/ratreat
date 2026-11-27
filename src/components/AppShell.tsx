"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  UserPlus,
  UserCheck,
  LayoutGrid,
  Cog,
  Calendar,
  FileText,
  ReceiptText,
  FileBadge,
  Files,
  ClipboardList,
  Mail,
  Loader,
  TrendingUp,
  Settings,
  LogOut,
  Bell,
  ChevronDown,
  Plus,
  Menu,
  X,
  User,
} from "lucide-react";
import AddNewModal from "./AddNewModal";

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: Home },
  { label: "Leads", href: "/leads", icon: UserPlus },
  { label: "Customers", href: "/customers", icon: UserCheck },
  { label: "Pipeline", href: "/pipeline", icon: LayoutGrid },
  { label: "Automation", href: "/automation", icon: Cog },
  { label: "Calendar", href: "/calendar", icon: Calendar },
  { label: "Notes", href: "/notes", icon: FileText },
  { label: "Invoice", href: "/invoice", icon: ReceiptText },
  { label: "Quotes", href: "/quotes", icon: FileBadge },
  { label: "Files", href: "/files", icon: Files },
  { label: "Contact Forms", href: "/contact-forms", icon: ClipboardList },
  { label: "Email", href: "/email", icon: Mail },
  { label: "Overview", href: "/overview", icon: Loader },
  { label: "Reports", href: "/reports", icon: TrendingUp },
  { label: "Settings", href: "/settings", icon: Settings },
];

function RoofingLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 px-5 pt-5 pb-4 select-none">
      {/* Geometric roof & ribbon mark matching mockup */}
      <svg
        width="38"
        height="32"
        viewBox="0 0 38 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M2 16L13 5H24L13 16H2Z"
          fill="#00A8B5"
        />
        <path
          d="M13 5L24 5L35 16H24L13 5Z"
          fill="#00909C"
        />
        <path
          d="M2 16H13V28H4C2.89543 28 2 27.1046 2 26V16Z"
          fill="#FFA014"
        />
        <path
          d="M13 16L22 28H13V16Z"
          fill="#F59E0B"
        />
      </svg>
      <div className="leading-none">
        <div className="text-[14px] font-extrabold tracking-tight text-[#1E293B]">
          ROOFING
        </div>
        <div className="text-[11px] font-semibold tracking-wide text-[#334155] mt-0.5">
          TREAT LLC
        </div>
      </div>
    </Link>
  );
}

function AvatarImage({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-full overflow-hidden bg-[#E2E8F0] shrink-0 border border-[#E2E8F0]`}
    >
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <rect width="40" height="40" fill="#CBD5E1" />
        <circle cx="20" cy="15" r="7" fill="#64748B" />
        <path
          d="M8 36C8 28.8203 13.3726 24 20 24C26.6274 24 32 28.8203 32 36"
          fill="#475569"
        />
        <circle cx="20" cy="14" r="5.5" fill="#F1C27D" />
        <path
          d="M14.5 13C14.5 9.5 17 8 20 8C23 8 25.5 9.5 25.5 13C25.5 11.5 23.5 10.5 20 10.5C16.5 10.5 14.5 11.5 14.5 13Z"
          fill="#3E2723"
        />
        <path
          d="M15.5 16.5C16.5 18.5 18.2 19.5 20 19.5C21.8 19.5 23.5 18.5 24.5 16.5"
          fill="#3E2723"
          opacity="0.35"
        />
      </svg>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [addModalType, setAddModalType] = useState<"Lead" | "Customer" | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadNotifs, setUnreadNotifs] = useState(true);
  const [logoutToast, setLogoutToast] = useState(false);

  const handleLogout = () => {
    setProfileOpen(false);
    setLogoutToast(true);
    setTimeout(() => setLogoutToast(false), 2500);
  };

  const currentNav =
    NAV_ITEMS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    ) || NAV_ITEMS[0];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-[#EAECEF]">
      <RoofingLogo />

      <nav className="flex-1 overflow-y-auto py-2 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`relative flex items-center gap-3 px-5 py-2.5 text-[13px] transition-colors ${
                isActive
                  ? "bg-[#EEF9FB] text-[#00A8B5] font-medium"
                  : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A] font-normal"
              }`}
            >
              <Icon
                className={`w-[17px] h-[17px] shrink-0 ${
                  isActive ? "text-[#00A8B5]" : "text-[#475569]"
                }`}
                strokeWidth={1.75}
              />
              <span>{item.label}</span>
              {isActive && (
                <span className="absolute right-0 top-1 bottom-1 w-[3px] rounded-l-full bg-[#00A8B5]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom User Card */}
      <div className="p-3 mt-auto">
        <div className="flex items-center justify-between bg-[#F4F5F7] rounded-xl px-3 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <AvatarImage className="w-9 h-9" />
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-[#1E293B] truncate">
                Michael Cone
              </p>
              <p className="text-[10.5px] text-[#64748B] truncate">
                Administrator
              </p>
            </div>
          </div>
          <Link
            href="/settings"
            title="Sign out"
            className="text-[#475569] hover:text-[#1E293B] p-1 rounded-md transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7F8FA]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[216px] shrink-0 sticky top-0 h-screen z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-[230px] max-w-[80vw] h-full z-10">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-3 z-20 p-1.5 rounded-lg bg-[#F4F5F7] text-[#475569]"
            >
              <X className="w-4 h-4" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#EAECEF] px-5 lg:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-[#F4F5F7] text-[#475569]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-[11.5px] text-[#64748B] leading-tight">
                Hello, Michael
              </p>
              <h1 className="text-[20px] font-semibold text-[#1E293B] leading-tight tracking-tight">
                {currentNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAddMenuOpen((prev) => !prev);
                  setNotifOpen(false);
                  setProfileOpen(false);
                }}
                className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-[13px] font-medium px-3.5 py-2 rounded-lg transition-colors shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2.2} />
                <span>Add New</span>
                <ChevronDown className="w-3.5 h-3.5 ml-0.5" />
              </button>

              {addMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-[#EAECEF] shadow-lg py-1.5 z-40 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setAddMenuOpen(false);
                      setAddModalType("Lead");
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[#334155] hover:bg-[#EEF9FB] hover:text-[#00A8B5] transition-colors text-left cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Add New Lead</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAddMenuOpen(false);
                      setAddModalType("Customer");
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[#334155] hover:bg-[#EEF9FB] hover:text-[#00A8B5] transition-colors text-left cursor-pointer"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Add New Customer</span>
                  </button>
                </div>
              )}
            </div>

            <Link
              href="/settings"
              className="w-9 h-9 rounded-lg bg-[#F4F5F7] hover:bg-[#E8EAEE] flex items-center justify-center text-[#475569] transition-colors"
              title="Settings"
            >
              <Settings className="w-[17px] h-[17px]" strokeWidth={1.75} />
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                className="w-9 h-9 rounded-lg bg-[#F4F5F7] hover:bg-[#E8EAEE] flex items-center justify-center text-[#475569] transition-colors cursor-pointer relative"
                title="Notifications"
              >
                <Bell className="w-[17px] h-[17px]" strokeWidth={1.75} />
                {unreadNotifs && (
                  <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-[#F24E4E]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white border border-[#EAECEF] shadow-lg p-3.5 z-40">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#F1F3F6]">
                    <span className="text-xs font-semibold text-[#1E293B]">
                      Notifications
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setUnreadNotifs(false)}
                        className="text-[11px] text-[#00A8B5] font-medium hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-[11px] text-[#64748B] hover:text-[#1E293B] cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                  <div className="divide-y divide-[#F1F3F6] text-xs">
                    <Link
                      href="/leads"
                      onClick={() => setNotifOpen(false)}
                      className="block py-2.5 hover:bg-[#FAFBFD] rounded-lg px-1.5 -mx-1.5 transition-colors"
                    >
                      <p className="font-medium text-[#1E293B]">
                        New Lead: ABC Company
                      </p>
                      <p className="text-[#64748B] text-[11px] mt-0.5">
                        Payment Overdue • $5,000
                      </p>
                    </Link>
                    <Link
                      href="/calendar"
                      onClick={() => setNotifOpen(false)}
                      className="block py-2.5 hover:bg-[#FAFBFD] rounded-lg px-1.5 -mx-1.5 transition-colors"
                    >
                      <p className="font-medium text-[#1E293B]">
                        Task Due Soon
                      </p>
                      <p className="text-[#64748B] text-[11px] mt-0.5">
                        Business Development • Due 01 May, 2023
                      </p>
                    </Link>
                    <Link
                      href="/email"
                      onClick={() => setNotifOpen(false)}
                      className="block py-2.5 hover:bg-[#FAFBFD] rounded-lg px-1.5 -mx-1.5 transition-colors"
                    >
                      <p className="font-medium text-[#1E293B]">
                        New Email from Randy
                      </p>
                      <p className="text-[#64748B] text-[11px] mt-0.5">
                        Last pic over my village • 5:01 am
                      </p>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 pl-1 pr-1.5 py-1 rounded-lg hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <AvatarImage className="w-9 h-9" />
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-[12.5px] font-semibold text-[#1E293B]">
                    Michael Con
                  </p>
                  <p className="text-[10.5px] text-[#64748B]">Administrator</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#64748B] ml-0.5" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-[#EAECEF] shadow-lg py-1.5 z-40 text-xs">
                  <div className="px-3.5 py-2 border-b border-[#F1F3F6]">
                    <p className="font-semibold text-[#1E293B]">Michael Cone</p>
                    <p className="text-[10.5px] text-[#64748B]">
                      Administrator
                    </p>
                  </div>
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-3.5 py-2 text-[#334155] hover:bg-[#EEF9FB] hover:text-[#00A8B5] transition-colors"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Profile & Settings</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3.5 py-2 text-[#F24E4E] hover:bg-[#FEE2E2]/40 transition-colors text-left cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-5 lg:p-6">{children}</main>
      </div>

      <AddNewModal
        isOpen={addModalType !== null}
        onClose={() => setAddModalType(null)}
        defaultType={addModalType || "Lead"}
      />

      {logoutToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1E293B] text-white text-xs font-medium px-4 py-2.5 rounded-xl shadow-lg">
          Logged out of Michael Cone (Administrator)
        </div>
      )}
    </div>
  );
}
