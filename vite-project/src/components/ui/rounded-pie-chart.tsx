"use client";

import { Pie, PieChart, Tooltip, ResponsiveContainer, Sector } from "recharts";
import type { PieSectorDataItem } from "recharts/types/polar/Pie"

const chartData = [
  { browser: "chrome", visitors: 250, fill: "#f97316" }, // orange
  { browser: "safari", visitors: 280, fill: "#9ca3af" }, // medium gray
  { browser: "firefox", visitors: 187, fill: "#ffffff" }, // white
  { browser: "me", visitors: 80, fill: "#6b7280" }, // shadow gray
];

export function RoundedPieChart() {
  return (
    <div className="relative w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="visitors"
            innerRadius="80%"   
            outerRadius="90%"   
            cornerRadius={8}    
            paddingAngle={4}
            activeIndex={0}
            activeShape={({
                outerRadius = 0,
                ...props
              }: PieSectorDataItem) => (
                <Sector {...props} outerRadius={outerRadius + 7} />
              )}

          />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      {/* Centered text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-lg font-bold text-white">36%</p>
          <p className="text-xs text-gray-100 ">Growth Rate</p>
      </div>
    </div>
  );
}
