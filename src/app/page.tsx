"use client";

import React, { useState } from "react";
import {
  UserPlus,
  UserCheck,
  FileText,
  FileCheck2,
  Plus,
  Calendar as CalendarIcon,
  Check,
  X,
} from "lucide-react";
import KpiSparkline from "@/components/charts/KpiSparkline";
import ReportsBarChart, {
  TimeframeKey,
} from "@/components/charts/ReportsBarChart";
import AddNewModal from "@/components/AddNewModal";

const KPI_CARDS = [
  {
    title: "Total Leads",
    value: "21",
    change: "10%",
    icon: UserPlus,
    iconBg: "bg-[#00A8B5]",
    color: "#00A8B5",
    sparkData: [15, 62, 48, 22, 26, 60, 20],
  },
  {
    title: "Total Customer",
    value: "74",
    change: "10%",
    icon: UserCheck,
    iconBg: "bg-[#635BFF]",
    color: "#635BFF",
    sparkData: [18, 60, 42, 20, 28, 62, 16],
  },
  {
    title: "Pending Invoices",
    value: "154",
    change: "10%",
    icon: FileText,
    iconBg: "bg-[#FFA014]",
    color: "#FFA014",
    sparkData: [14, 58, 44, 18, 24, 59, 18],
  },
  {
    title: "Closed Files",
    value: "152",
    change: "10%",
    icon: FileCheck2,
    iconBg: "bg-[#F24E4E]",
    color: "#F24E4E",
    sparkData: [16, 61, 45, 21, 25, 58, 17],
  },
];

const NEW_LEADS = [
  {
    id: 1,
    initials: "AS",
    title: "Payment Overdue",
    company: "ABC Company",
    amount: "$5000",
    date: "14/02/2023",
    tone: "teal",
  },
  {
    id: 2,
    initials: "AS",
    title: "Payment Overdue",
    company: "ABC Company",
    amount: "$5000",
    date: "14/02/2023",
    tone: "teal",
  },
  {
    id: 3,
    initials: "AS",
    title: "Payment Overdue",
    company: "ABC Company",
    amount: "$5000",
    date: "14/02/2023",
    tone: "amber",
  },
  {
    id: 4,
    initials: "AS",
    title: "Payment Overdue",
    company: "ABC Company",
    amount: "$5000",
    date: "14/02/2023",
    tone: "amber",
  },
  {
    id: 5,
    initials: "AS",
    title: "Payment Overdue",
    company: "ABC Company",
    amount: "$5000",
    date: "14/02/2023",
    tone: "amber",
  },
];

const INITIAL_TASKS = [
  {
    id: 1,
    title: "Dashboard Design Service",
    dueBy: "Due By:01 May,2023",
    checked: false,
  },
  {
    id: 2,
    title: "Business Development",
    dueBy: "Due By:01 May,2023",
    checked: true,
  },
  {
    id: 3,
    title: "Project Proposal & Quotation",
    dueBy: "Due By:01 May,2023",
    checked: false,
  },
  {
    id: 4,
    title: "Business Development",
    dueBy: "Due By:01 May,2023",
    checked: true,
  },
  {
    id: 5,
    title: "Backend & Frontend Development",
    dueBy: "Due By:01 May,2023",
    checked: false,
  },
  {
    id: 6,
    title: "Bug Fixing & Error Issues",
    dueBy: "Due By:01 May,2023",
    checked: false,
  },
  {
    id: 7,
    title: "Low Code No Code Project",
    dueBy: "Due By:01 May,2023",
    checked: false,
  },
];

const OVERVIEW_ITEMS = [
  {
    id: 1,
    title: "Design Dashboard Sketch",
    time: "20 August, 2022 / 05:30 PM",
  },
  {
    id: 2,
    title: "Beautifull Day with Friends",
    time: "20 August, 2022 / 05:30 PM",
  },
  {
    id: 3,
    title: "Prototyping & Wireframing",
    time: "20 August, 2022 / 05:30 PM",
  },
  {
    id: 4,
    title: "Bug Issues solving Now",
    time: "20 August, 2022 / 05:30 PM",
  },
  {
    id: 5,
    title: "Coffee with friends",
    time: "20 August, 2022 / 05:30 PM",
  },
];

const REPORT_STATS = [
  { label: "Today", value: "0", dotColor: "bg-[#FFA014]", textColor: "text-[#FFA014]" },
  { label: "This Week", value: "0", dotColor: "bg-[#3B82F6]", textColor: "text-[#3B82F6]" },
  { label: "This Month", value: "7", dotColor: "bg-[#00A8B5]", textColor: "text-[#00A8B5]" },
  { label: "This Six Months", value: "3", dotColor: "bg-[#00A8B5]", textColor: "text-[#00A8B5]" },
  { label: "This Year", value: "45", dotColor: "bg-[#00A8B5]", textColor: "text-[#00A8B5]" },
];

const TIMEFRAMES: TimeframeKey[] = ["All", "1 M", "6 M", "1 Y"];

export default function DashboardPage() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [timeframe, setTimeframe] = useState<TimeframeKey>("All");
  const [modalType, setModalType] = useState<string | null>(null);
  const [todoModalOpen, setTodoModalOpen] = useState(false);
  const [todoTitle, setTodoTitle] = useState("");
  const [todoDueDate, setTodoDueDate] = useState("2023-05-01");

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, checked: !t.checked } : t))
    );
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!todoTitle.trim()) return;
    const d = todoDueDate ? new Date(`${todoDueDate}T00:00:00`) : new Date();
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const formattedDue = `Due By:${String(d.getDate()).padStart(2, "0")} ${
      months[d.getMonth()]
    },${d.getFullYear()}`;
    setTasks((prev) => [
      {
        id: Date.now(),
        title: todoTitle.trim(),
        dueBy: formattedDue,
        checked: false,
      },
      ...prev,
    ]);
    setTodoTitle("");
    setTodoDueDate("2023-05-01");
    setTodoModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Row 1: 4 KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KPI_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4] shadow-[0_1px_2px_rgba(16,24,40,0.02)] flex flex-col justify-between"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-full ${card.iconBg} flex items-center justify-center text-white shrink-0`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                </div>
                <span className="text-[14.5px] font-medium text-[#1E293B]">
                  {card.title}
                </span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[28px] font-bold text-[#1E293B] leading-none tracking-tight">
                    {card.value}
                  </div>
                  <p className="text-[11px] text-[#475569] mt-2 leading-snug">
                    <span className="font-semibold text-[#00A8B5]">
                      {card.change}
                    </span>{" "}
                    increase since last month
                  </p>
                </div>

                <KpiSparkline color={card.color} data={card.sparkData} />
              </div>
            </div>
          );
        })}
      </section>

      {/* Row 2: New Leads | Total Leads | Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* New Leads */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4] shadow-[0_1px_2px_rgba(16,24,40,0.02)] flex flex-col">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[15px] font-semibold text-[#1E293B]">
              New Leads
            </h2>
            <button
              onClick={() => setModalType("Lead")}
              className="inline-flex items-center gap-1 bg-[#00A8B5] hover:bg-[#00939F] text-white text-[11.5px] font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.3} />
              <span>Add New</span>
            </button>
          </div>

          <div className="space-y-2.5 flex-1">
            {NEW_LEADS.map((lead) => (
              <div
                key={lead.id}
                className="flex items-center justify-between border border-[#F1F3F6] rounded-xl px-3 py-2.5 hover:border-[#E2E8F0] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                      lead.tone === "teal"
                        ? "bg-[#E6F7F9] text-[#00A8B5]"
                        : "bg-[#FFF5E6] text-[#F59E0B]"
                    }`}
                  >
                    {lead.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-[#1E293B] truncate">
                      {lead.title}
                    </p>
                    <p className="text-[10.5px] text-[#64748B] truncate">
                      {lead.company}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0 ml-2">
                  <p className="text-[12.5px] font-semibold text-[#00A8B5]">
                    {lead.amount}
                  </p>
                  <p className="text-[10px] text-[#64748B]">{lead.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* To Do List Checklist */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4] shadow-[0_1px_2px_rgba(16,24,40,0.02)] flex flex-col">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[15px] font-semibold text-[#1E293B]">
              To Do List
            </h2>
            <button
              onClick={() => setTodoModalOpen(true)}
              className="inline-flex items-center gap-1 bg-[#00A8B5] hover:bg-[#00939F] text-white text-[11.5px] font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.3} />
              <span>Add New</span>
            </button>
          </div>

          <div className="space-y-2 flex-1">
            {tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleTask(task.id)}
                className="w-full flex items-center justify-between border border-[#F1F3F6] rounded-xl px-3 py-2 text-left hover:border-[#E2E8F0] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-4 h-4 rounded-[4px] flex items-center justify-center shrink-0 border transition-colors ${
                      task.checked
                        ? "bg-[#00A8B5] border-[#00A8B5] text-white"
                        : "bg-white border-[#E2E8F0]"
                    }`}
                  >
                    {task.checked && (
                      <Check className="w-3 h-3" strokeWidth={3} />
                    )}
                  </span>
                  <span className="text-[12px] font-medium text-[#334155] truncate">
                    {task.title}
                  </span>
                </div>
                <span className="text-[10px] text-[#64748B] shrink-0 ml-2">
                  {task.dueBy}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4] shadow-[0_1px_2px_rgba(16,24,40,0.02)] flex flex-col">
          <div className="flex items-center justify-between mb-3.5 min-h-[30px]">
            <h2 className="text-[15px] font-semibold text-[#1E293B]">
              Overview
            </h2>
          </div>

          <div className="space-y-2.5 flex-1">
            {OVERVIEW_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border border-[#F1F3F6] rounded-xl px-3.5 py-2.5 hover:border-[#E2E8F0] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium text-[#1E293B] truncate">
                    {item.title}
                  </p>
                  <p className="text-[10.5px] text-[#64748B] mt-0.5 truncate">
                    {item.time}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-lg bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center shrink-0 ml-2">
                  <CalendarIcon className="w-3.5 h-3.5" strokeWidth={2} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Row 3: Reports Card with ApexCharts Grouped Bar Chart */}
      <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4] shadow-[0_1px_2px_rgba(16,24,40,0.02)]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <h2 className="text-[15px] font-semibold text-[#1E293B]">Reports</h2>

          {/* Series Legend */}
          <div className="flex flex-wrap items-center gap-5 text-[11.5px] font-medium text-[#334155]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-1.5 rounded-full bg-[#00A8B5]" />
              <span>Net Profit</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-1.5 rounded-full bg-[#635BFF]" />
              <span>Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-1.5 rounded-full bg-[#FFA014]" />
              <span>Free Cash Flow</span>
            </div>
          </div>

          {/* Timeframe Pills */}
          <div className="flex items-center gap-1 bg-[#F8FAFC] p-1 rounded-lg border border-[#F1F3F6]">
            {TIMEFRAMES.map((tf) => {
              const active = timeframe === tf;
              return (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#E2E8F0]/70 text-[#1E293B]"
                      : "text-[#64748B] hover:text-[#1E293B]"
                  }`}
                >
                  {tf}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-9">
            <ReportsBarChart timeframe={timeframe} />
          </div>

          <div className="lg:col-span-3">
            <div className="bg-[#FAFBFD] border border-[#F1F3F6] rounded-xl p-4 space-y-3.5">
              {REPORT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between text-[12px]"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2.5 h-1.5 rounded-full ${stat.dotColor}`}
                    />
                    <span className="text-[#334155] font-medium">
                      {stat.label}
                    </span>
                  </div>
                  <span className={`font-semibold ${stat.textColor}`}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AddNewModal
        isOpen={modalType !== null}
        onClose={() => setModalType(null)}
        defaultType={modalType || "Lead"}
      />

      {/* To Do List Modal */}
      {todoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-[#1E293B]">
                  Add To Do Item
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Add a new task to your To Do List
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTodoModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddTodo} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  value={todoTitle}
                  onChange={(e) => setTodoTitle(e.target.value)}
                  placeholder="e.g. Follow up on Roof Proposal"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#475569] mb-1">
                  Due Date
                </label>
                <input
                  type="date"
                  value={todoDueDate}
                  onChange={(e) => setTodoDueDate(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setTodoModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] transition-colors cursor-pointer"
                >
                  Add To Do
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
