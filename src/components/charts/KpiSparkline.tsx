"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => <div className="w-[115px] h-[54px]" />,
});

interface KpiSparklineProps {
  color: string;
  data: number[];
}

export default function KpiSparkline({ color, data }: KpiSparklineProps) {
  const options: ApexOptions = {
    chart: {
      type: "area",
      sparkline: {
        enabled: true,
      },
      animations: {
        enabled: true,
        speed: 500,
      },
      toolbar: {
        show: false,
      },
    },
    stroke: {
      curve: "smooth",
      width: 1.8,
      colors: [color],
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.28,
        opacityTo: 0.02,
        stops: [0, 95, 100],
      },
    },
    colors: [color],
    tooltip: {
      enabled: true,
      fixed: {
        enabled: false,
      },
      x: {
        show: false,
      },
      y: {
        title: {
          formatter: () => "",
        },
      },
      marker: {
        show: false,
      },
    },
  };

  const series = [
    {
      name: "Trend",
      data,
    },
  ];

  return (
    <div className="w-[112px] h-[54px] shrink-0">
      <ReactApexChart
        options={options}
        series={series}
        type="area"
        height={54}
        width={112}
      />
    </div>
  );
}
