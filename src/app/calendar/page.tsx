"use client";

import React, { useState } from "react";
import {
  PlusCircle,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

type ViewMode = "Month" | "Week" | "Day";

interface CalendarEvent {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string;  // YYYY-MM-DD (inclusive for multi-day)
  timeLabel: string;
  color: string;
  user: string;
  lead?: string;
  description?: string;
  type?: string;
  priority?: string;
}

interface SidebarTask {
  id: string;
  timeLabel: string;
  title: string;
  dueDate: string;
  time: string;
  lead: string;
  description: string;
  type: string;
  priority: string;
  assignTo: string;
}

const INITIAL_SIDEBAR_TASKS: SidebarTask[] = [
  {
    id: "st-1",
    timeLabel: "12p-1p",
    title: "Jhon Doe",
    dueDate: "2026-11-03",
    time: "12:00",
    lead: "Maria Jardines",
    description: "Follow up call with Jhon Doe regarding roof assessment.",
    type: "Call",
    priority: "High",
    assignTo: "Michael Cone",
  },
  {
    id: "st-2",
    timeLabel: "12p-1p",
    title: "Jhon Doe",
    dueDate: "2026-11-10",
    time: "12:00",
    lead: "Ronald Richards",
    description: "Review insurance claim documentation and schedule inspection.",
    type: "Follow Up",
    priority: "Medium",
    assignTo: "Michael Cone",
  },
];

const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: "ev-1",
    title: "All Day Event",
    startDate: "2026-11-01",
    timeLabel: "12a",
    color: "#3B82F6",
    user: "Michael Cone",
    type: "Inspection",
    priority: "Medium",
  },
  {
    id: "ev-2",
    title: "Jhon Doe",
    startDate: "2026-11-03",
    timeLabel: "12p-1p",
    color: "#635BFF",
    user: "Michael Cone",
    lead: "Jhon Doe",
    type: "Call",
    priority: "High",
  },
  {
    id: "ev-3",
    title: "Long Event",
    startDate: "2026-11-22",
    endDate: "2026-11-24",
    timeLabel: "12a",
    color: "#FFA014",
    user: "Sarah Jenkins",
    type: "Inspection",
    priority: "High",
  },
  {
    id: "ev-4",
    title: "Repeating Event",
    startDate: "2026-11-24",
    timeLabel: "4p",
    color: "#3B82F6",
    user: "Michael Cone",
    type: "Follow Up",
    priority: "Low",
  },
  {
    id: "ev-5",
    title: "Meeting",
    startDate: "2026-11-27",
    timeLabel: "10:30a",
    color: "#00A8B5",
    user: "Michael Cone",
    type: "Meeting",
    priority: "High",
  },
  {
    id: "ev-6",
    title: "Lunch",
    startDate: "2026-11-27",
    timeLabel: "12p",
    color: "#F24E4E",
    user: "David Miller",
    type: "Meeting",
    priority: "Low",
  },
  {
    id: "ev-7",
    title: "Click for Google",
    startDate: "2026-11-28",
    timeLabel: "12a",
    color: "#1E293B",
    user: "Michael Cone",
    type: "Follow Up",
    priority: "Medium",
  },
  {
    id: "ev-8",
    title: "Birthday Party",
    startDate: "2026-11-28",
    timeLabel: "7p",
    color: "#10B981",
    user: "Sarah Jenkins",
    type: "Meeting",
    priority: "Low",
  },
  {
    id: "ev-9",
    title: "Repeating Event",
    startDate: "2026-12-01",
    timeLabel: "4p",
    color: "#635BFF",
    user: "Michael Cone",
    type: "Follow Up",
    priority: "Medium",
  },
];

const DAYS_HEADER = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

function formatYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildMonthCells(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay(); // 0 = Sun
  const startDate = new Date(year, month, 1 - startOffset);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = startOffset + daysInMonth > 35 ? 42 : 35;

  return Array.from({ length: totalCells }, (_, idx) => {
    const cellDate = new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate() + idx
    );
    return {
      date: cellDate,
      ymd: formatYMD(cellDate),
      dayNum: cellDate.getDate(),
      isCurrentMonth: cellDate.getMonth() === month,
    };
  });
}

export default function CalendarPage() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(10); // 10 = November (0-indexed)
  const [viewMode, setViewMode] = useState<ViewMode>("Month");
  const [selectedUser, setSelectedUser] = useState("All");

  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [sidebarTasks, setSidebarTasks] = useState<SidebarTask[]>(
    INITIAL_SIDEBAR_TASKS
  );

  // Modal State
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formDueDate, setFormDueDate] = useState("2026-11-27");
  const [formTime, setFormTime] = useState("12:00");
  const [formLead, setFormLead] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formType, setFormType] = useState("");
  const [formPriority, setFormPriority] = useState("");
  const [formAssignTo, setFormAssignTo] = useState("");

  const cells = buildMonthCells(currentYear, currentMonth);
  const todayYmd = "2026-11-27";

  const filteredEvents =
    selectedUser === "All"
      ? events
      : events.filter((e) => e.user === selectedUser);

  const openAddModal = (prefillDate?: string) => {
    setModalMode("add");
    setEditingId(null);
    setFormTitle("");
    setFormDueDate(prefillDate || todayYmd);
    setFormTime("12:00");
    setFormLead("");
    setFormDescription("");
    setFormType("");
    setFormPriority("");
    setFormAssignTo("Michael Cone");
    setTaskModalOpen(true);
  };

  const openEditSidebarTask = (task: SidebarTask) => {
    setModalMode("edit");
    setEditingId(task.id);
    setFormTitle(task.title);
    setFormDueDate(task.dueDate);
    setFormTime(task.time);
    setFormLead(task.lead);
    setFormDescription(task.description);
    setFormType(task.type);
    setFormPriority(task.priority);
    setFormAssignTo(task.assignTo);
    setTaskModalOpen(true);
  };

  const openEditEvent = (ev: CalendarEvent) => {
    setModalMode("edit");
    setEditingId(ev.id);
    setFormTitle(ev.title);
    setFormDueDate(ev.startDate);
    setFormTime("10:30");
    setFormLead(ev.lead || "");
    setFormDescription(ev.description || "");
    setFormType(ev.type || "");
    setFormPriority(ev.priority || "");
    setFormAssignTo(ev.user);
    setTaskModalOpen(true);
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const hourNum = parseInt(formTime.split(":")[0] || "12", 10);
    const minStr = formTime.split(":")[1] || "00";
    const ampm = hourNum >= 12 ? "p" : "a";
    const h12 = hourNum % 12 === 0 ? 12 : hourNum % 12;
    const timeLabel = minStr === "00" ? `${h12}${ampm}` : `${h12}:${minStr}${ampm}`;

    if (modalMode === "edit" && editingId) {
      if (editingId.startsWith("st-")) {
        setSidebarTasks((prev) =>
          prev.map((t) =>
            t.id === editingId
              ? {
                  ...t,
                  title: formTitle.trim(),
                  dueDate: formDueDate,
                  time: formTime,
                  lead: formLead,
                  description: formDescription,
                  type: formType,
                  priority: formPriority,
                  assignTo: formAssignTo,
                }
              : t
          )
        );
      } else {
        setEvents((prev) =>
          prev.map((ev) =>
            ev.id === editingId
              ? {
                  ...ev,
                  title: formTitle.trim(),
                  startDate: formDueDate,
                  timeLabel,
                  user: formAssignTo || ev.user,
                  lead: formLead,
                  description: formDescription,
                  type: formType,
                  priority: formPriority,
                }
              : ev
          )
        );
      }
    } else {
      const newEv: CalendarEvent = {
        id: `ev-${Date.now()}`,
        title: formTitle.trim(),
        startDate: formDueDate,
        timeLabel,
        color: "#00A8B5",
        user: formAssignTo || "Michael Cone",
        lead: formLead,
        description: formDescription,
        type: formType,
        priority: formPriority,
      };
      setEvents((prev) => [...prev, newEv]);
    }
    setTaskModalOpen(false);
  };

  const goPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setCurrentYear(2026);
    setCurrentMonth(10);
  };

  return (
    <div className="space-y-4">
      {/* Top Filter Bar */}
      <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#EEF0F4] flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold text-[#1E293B]">Calendar</h2>

        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          className="rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#334155] focus:outline-none focus:border-[#00A8B5] min-w-[180px] cursor-pointer"
        >
          <option value="All">Select User</option>
          <option value="Michael Cone">Michael Cone</option>
          <option value="Sarah Jenkins">Sarah Jenkins</option>
          <option value="David Miller">David Miller</option>
        </select>
      </div>

      {/* Main Two-Column Calendar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Tasks & Illustration Panel */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-4 border border-[#EEF0F4] flex flex-col justify-between">
          <div>
            <button
              type="button"
              onClick={() => openAddModal()}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#00A8B5] hover:bg-[#00939F] text-white text-[13px] font-medium py-2.5 px-4 rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Task</span>
            </button>

            <div className="mt-3 space-y-2">
              {sidebarTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => openEditSidebarTask(task)}
                  className="w-full flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-[12px] font-medium px-3 py-2 rounded-lg transition-colors text-left cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span className="truncate">
                    {task.timeLabel} {task.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Minimal Calendar Illustration matching mockup */}
          <div className="mt-8 pt-4 flex justify-center">
            <svg
              viewBox="0 0 220 190"
              className="w-full max-w-[200px] h-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="95" cy="115" r="60" fill="#EEF9FB" />
              <rect
                x="35"
                y="32"
                width="118"
                height="112"
                rx="10"
                fill="#FFFFFF"
                stroke="#E2E8F0"
                strokeWidth="2"
              />
              <rect x="47" y="46" width="44" height="5" rx="2.5" fill="#CBD5E1" />
              <rect x="47" y="56" width="28" height="4" rx="2" fill="#E2E8F0" />
              {/* Mini grid */}
              <rect x="47" y="70" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="72" y="70" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="97" y="70" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="122" y="70" width="20" height="16" rx="3" fill="#EEF9FB" stroke="#00A8B5" />
              <rect x="47" y="92" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="72" y="92" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="97" y="92" width="20" height="16" rx="3" fill="#EEF2FF" stroke="#635BFF" />
              <rect x="122" y="92" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="47" y="114" width="20" height="16" rx="3" fill="#FFF5E6" stroke="#FFA014" />
              <rect x="72" y="114" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="97" y="114" width="20" height="16" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="122" y="114" width="20" height="16" rx="3" fill="#E6F7F9" stroke="#00A8B5" />
              {/* Dots */}
              <circle cx="52" cy="75" r="2" fill="#FFA014" />
              <circle cx="128" cy="75" r="2" fill="#00A8B5" />
              <circle cx="103" cy="97" r="2" fill="#635BFF" />
              <circle cx="128" cy="119" r="2" fill="#00A8B5" />
              {/* Person figure */}
              <circle cx="168" cy="52" r="9" fill="#F1C27D" />
              <path d="M161 48C161 43 175 43 175 48C175 50 176 58 175 62H162C160 58 161 50 161 48Z" fill="#334155" />
              <path d="M158 66C158 62 178 62 178 66L180 100H156L158 66Z" fill="#00A8B5" />
              <path d="M160 100H167L166 146H159L160 100Z" fill="#1E293B" />
              <path d="M169 100H176L177 146H170L169 100Z" fill="#334155" />
            </svg>
          </div>
        </div>

        {/* Right Full Calendar Panel */}
        <div className="lg:col-span-9 bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4]">
          {/* Calendar Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg overflow-hidden border border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={goPrevMonth}
                  className="p-2 bg-[#00A8B5] hover:bg-[#00939F] text-white transition-colors cursor-pointer"
                  title="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNextMonth}
                  className="p-2 bg-[#00A8B5] hover:bg-[#00939F] text-white border-l border-white/20 transition-colors cursor-pointer"
                  title="Next Month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={goToday}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#E6F7F9] text-[#00A8B5] hover:bg-[#00A8B5] hover:text-white transition-colors cursor-pointer"
              >
                Today
              </button>
            </div>

            <h3 className="text-[15px] font-bold tracking-wide text-[#334155]">
              {MONTH_NAMES[currentMonth]} {currentYear}
            </h3>

            <div className="inline-flex rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
              {(["Month", "Week", "Day"] as ViewMode[]).map((mode) => {
                const active = viewMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#00A8B5] text-white"
                        : "text-[#475569] hover:text-[#1E293B]"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Month View */}
          {viewMode === "Month" && (
            <div className="border border-[#EEF0F4] rounded-xl overflow-hidden">
              <div className="grid grid-cols-7 bg-[#FAFBFD] border-b border-[#EEF0F4]">
                {DAYS_HEADER.map((d) => (
                  <div
                    key={d}
                    className="py-2.5 text-center text-xs font-semibold text-[#475569] border-r last:border-r-0 border-[#EEF0F4]"
                  >
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {cells.map((cell) => {
                  const isToday = cell.ymd === todayYmd;
                  const cellEvents = filteredEvents.filter((ev) => {
                    if (ev.endDate) {
                      return cell.ymd >= ev.startDate && cell.ymd <= ev.endDate;
                    }
                    return ev.startDate === cell.ymd;
                  });

                  return (
                    <div
                      key={cell.ymd}
                      onClick={() => openAddModal(cell.ymd)}
                      className={`min-h-[100px] p-1.5 border-r border-b border-[#EEF0F4] last:border-r-0 transition-colors cursor-pointer ${
                        isToday
                          ? "bg-[#E6F7F9]/65"
                          : cell.isCurrentMonth
                          ? "bg-white hover:bg-[#FAFBFD]"
                          : "bg-[#FAFBFD]/60 hover:bg-[#F4F5F7]"
                      }`}
                    >
                      <div className="flex justify-end mb-1">
                        <span
                          className={`text-[11.5px] font-medium px-1.5 py-0.5 rounded-md ${
                            isToday
                              ? "bg-[#00A8B5] text-white font-semibold"
                              : cell.isCurrentMonth
                              ? "text-[#334155]"
                              : "text-[#94A3B8]"
                          }`}
                        >
                          {cell.dayNum}
                        </span>
                      </div>

                      <div className="space-y-1">
                        {cellEvents.map((ev) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditEvent(ev);
                            }}
                            style={{ backgroundColor: ev.color }}
                            className="w-full text-left text-white text-[10.5px] font-medium px-1.5 py-0.5 rounded-[4px] truncate block hover:opacity-90 transition-opacity cursor-pointer"
                            title={`${ev.timeLabel} ${ev.title}`}
                          >
                            <span className="font-semibold">{ev.timeLabel}</span>{" "}
                            {ev.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Week View */}
          {viewMode === "Week" && (
            <div className="border border-[#EEF0F4] rounded-xl overflow-hidden">
              <div className="grid grid-cols-7 bg-[#FAFBFD] border-b border-[#EEF0F4]">
                {["Sun 22", "Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28"].map(
                  (label, i) => (
                    <div
                      key={label}
                      className={`py-2.5 text-center text-xs font-semibold border-r last:border-r-0 border-[#EEF0F4] ${
                        i === 5 ? "text-[#00A8B5] bg-[#EEF9FB]" : "text-[#475569]"
                      }`}
                    >
                      {label}
                    </div>
                  )
                )}
              </div>
              <div className="grid grid-cols-7 min-h-[320px]">
                {["2026-11-22", "2026-11-23", "2026-11-24", "2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28"].map(
                  (ymd) => {
                    const dayEvents = filteredEvents.filter((ev) =>
                      ev.endDate ? ymd >= ev.startDate && ymd <= ev.endDate : ev.startDate === ymd
                    );
                    return (
                      <div
                        key={ymd}
                        className={`p-2 border-r last:border-r-0 border-[#EEF0F4] space-y-1.5 ${
                          ymd === todayYmd ? "bg-[#E6F7F9]/50" : "bg-white"
                        }`}
                      >
                        {dayEvents.map((ev) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => openEditEvent(ev)}
                            style={{ backgroundColor: ev.color }}
                            className="w-full text-left text-white text-[11px] font-medium px-2 py-1.5 rounded-md block cursor-pointer"
                          >
                            <span className="font-semibold">{ev.timeLabel}</span>{" "}
                            {ev.title}
                          </button>
                        ))}
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          )}

          {/* Day View */}
          {viewMode === "Day" && (
            <div className="border border-[#EEF0F4] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-[#F1F3F6]">
                <span className="text-sm font-semibold text-[#1E293B]">
                  Friday, November 27, 2026
                </span>
                <span className="text-xs font-medium text-[#00A8B5] bg-[#E6F7F9] px-2.5 py-1 rounded-full">
                  Today
                </span>
              </div>
              <div className="space-y-2">
                {filteredEvents
                  .filter((ev) => ev.startDate === todayYmd)
                  .map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => openEditEvent(ev)}
                      className="w-full flex items-center justify-between border border-[#F1F3F6] rounded-xl p-3 hover:border-[#00A8B5]/40 transition-colors cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: ev.color }}
                        />
                        <div>
                          <p className="text-[13px] font-semibold text-[#1E293B]">
                            {ev.title}
                          </p>
                          <p className="text-[11px] text-[#64748B]">
                            {ev.timeLabel} • Assigned to {ev.user}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Task Modal matching Mockup Image 2 */}
      {taskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold text-[#1E293B]">
                {modalMode === "edit" ? "Edit Task" : "Add Task"}
              </h3>
              <button
                type="button"
                onClick={() => setTaskModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Enter task title"
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={formDueDate}
                    onChange={(e) => setFormDueDate(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Time
                  </label>
                  <input
                    type="time"
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Lead
                  </label>
                  <select
                    value={formLead}
                    onChange={(e) => setFormLead(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  >
                    <option value="">Select Lead</option>
                    <option value="Maria Jardines">Maria Jardines</option>
                    <option value="Ronald Richards">Ronald Richards</option>
                    <option value="Jordan Henry">Jordan Henry</option>
                    <option value="Mitch Heckerts">Mitch Heckerts</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Write task details..."
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Type
                  </label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  >
                    <option value="">Select</option>
                    <option value="Inspection">Inspection</option>
                    <option value="Call">Call</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Follow Up">Follow Up</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Priority
                  </label>
                  <select
                    value={formPriority}
                    onChange={(e) => setFormPriority(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  >
                    <option value="">Select</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#475569] mb-1">
                    Assign To
                  </label>
                  <select
                    value={formAssignTo}
                    onChange={(e) => setFormAssignTo(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                  >
                    <option value="">Select</option>
                    <option value="Michael Cone">Michael Cone</option>
                    <option value="Sarah Jenkins">Sarah Jenkins</option>
                    <option value="David Miller">David Miller</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setTaskModalOpen(false)}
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
    </div>
  );
}
