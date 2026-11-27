"use client";

import React, { useState } from "react";
import ReportsBarChart, {
  TimeframeKey,
} from "@/components/charts/ReportsBarChart";
import KpiSparkline from "@/components/charts/KpiSparkline";

const TIMEFRAMES: TimeframeKey[] = ["All", "1 M", "6 M", "1 Y"];

export default function ReportsPage() {
  const [timeframe, setTimeframe] = useState<TimeframeKey>("All");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4] flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Net Profit (YTD)</p>
            <p className="text-2xl font-bold text-[#1E293B] mt-1">$13,360</p>
            <p className="text-[11px] text-[#00A8B5] mt-1 font-medium">
              +14.2% vs last year
            </p>
          </div>
          <KpiSparkline color="#00A8B5" data={[20, 45, 38, 60, 52, 74]} />
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4] flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Gross Revenue (YTD)</p>
            <p className="text-2xl font-bold text-[#1E293B] mt-1">$16,320</p>
            <p className="text-[11px] text-[#635BFF] mt-1 font-medium">
              +18.5% vs last year
            </p>
          </div>
          <KpiSparkline color="#635BFF" data={[25, 50, 40, 65, 58, 80]} />
        </div>

        <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4] flex items-center justify-between">
          <div>
            <p className="text-xs text-[#64748B]">Free Cash Flow</p>
            <p className="text-2xl font-bold text-[#1E293B] mt-1">$10,930</p>
            <p className="text-[11px] text-[#FFA014] mt-1 font-medium">
              +9.4% vs last year
            </p>
          </div>
          <KpiSparkline color="#FFA014" data={[18, 38, 32, 48, 44, 62]} />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-[#EEF0F4]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-[16px] font-semibold text-[#1E293B]">
              Financial Performance
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Monthly Net Profit, Revenue, and Free Cash Flow breakdown
            </p>
          </div>

          <div className="flex items-center gap-1 bg-[#F8FAFC] p-1 rounded-lg border border-[#F1F3F6]">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  timeframe === tf
                    ? "bg-[#E2E8F0]/70 text-[#1E293B]"
                    : "text-[#64748B] hover:text-[#1E293B]"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <ReportsBarChart timeframe={timeframe} />
      </div>
    </div>
  );
}
