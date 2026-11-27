"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[250px] flex items-center justify-center text-xs text-[#94A3B8]">
      Loading chart...
    </div>
  ),
});

export type TimeframeKey = "All" | "1 M" | "6 M" | "1 Y";

const CHART_DATASETS: Record<
  TimeframeKey,
  {
    categories: string[];
    netProfit: number[];
    revenue: number[];
    freeCashFlow: number[];
  }
> = {
  All: {
    categories: [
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
    ],
    netProfit: [1390, 680, 840, 1320, 930, 1170, 1440, 1200, 680, 1260, 560, 1060],
    revenue: [1730, 800, 1020, 1620, 1130, 1430, 1780, 1460, 790, 1550, 640, 1270],
    freeCashFlow: [1160, 600, 720, 1100, 790, 980, 1210, 1000, 590, 1060, 490, 890],
  },
  "1 M": {
    categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
    netProfit: [1180, 1420, 960, 1340],
    revenue: [1520, 1780, 1240, 1690],
    freeCashFlow: [940, 1150, 810, 1120],
  },
  "6 M": {
    categories: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    netProfit: [1440, 1200, 680, 1260, 560, 1060],
    revenue: [1780, 1460, 790, 1550, 640, 1270],
    freeCashFlow: [1210, 1000, 590, 1060, 490, 890],
  },
  "1 Y": {
    categories: [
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
    ],
    netProfit: [1250, 740, 910, 1380, 1010, 1220, 1510, 1290, 750, 1340, 620, 1140],
    revenue: [1610, 890, 1120, 1710, 1210, 1490, 1840, 1540, 860, 1620, 720, 1360],
    freeCashFlow: [1040, 650, 780, 1150, 840, 1020, 1260, 1060, 630, 1120, 530, 940],
  },
};

export default function ReportsBarChart({
  timeframe = "All",
}: {
  timeframe?: TimeframeKey;
}) {
  const dataset = CHART_DATASETS[timeframe];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "inherit",
      animations: {
        enabled: true,
        speed: 450,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: timeframe === "1 M" ? "38%" : "56%",
        borderRadius: 3,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    colors: ["#00A8B5", "#635BFF", "#FFA014"],
    xaxis: {
      categories: dataset.categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: "#475569",
          fontSize: "11px",
          fontWeight: 500,
        },
      },
    },
    yaxis: {
      min: 200,
      max: 2000,
      tickAmount: 4,
      labels: {
        style: {
          colors: "#64748B",
          fontSize: "11px",
          fontWeight: 500,
        },
        formatter: (val: number) => {
          if (val < 500) return "";
          return `$${val.toLocaleString()}`;
        },
      },
    },
    grid: {
      borderColor: "#EEF0F4",
      strokeDashArray: 4,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
      padding: {
        top: 0,
        right: 8,
        bottom: 0,
        left: 4,
      },
    },
    legend: {
      show: false,
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (val: number) => `$${val.toLocaleString()}`,
      },
    },
  };

  const series = [
    { name: "Net Profit", data: dataset.netProfit },
    { name: "Revenue", data: dataset.revenue },
    { name: "Free Cash Flow", data: dataset.freeCashFlow },
  ];

  return (
    <div className="w-full h-[250px]">
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={250}
        width="100%"
      />
    </div>
  );
}
