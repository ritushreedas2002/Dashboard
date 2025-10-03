"use client"

import {
  Bar,
  BarChart,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const data = [
  { day: "05-01", temperature: [-1, 10] },
  { day: "05-02", temperature: [2, 15] },
  { day: "05-03", temperature: [3, 12] },
  { day: "05-04", temperature: [4, 12] },
  { day: "05-05", temperature: [12, 16] },
  { day: "05-06", temperature: [5, 16] },
  { day: "05-07", temperature: [3, 12] },
  { day: "05-08", temperature: [0, 8] },
  { day: "05-09", temperature: [-3, 5] },
]

// Custom rounded bar shape
const RoundedBar = (props: any) => {
  const { x, y, width, height, index } = props
  const barWidth = 6
  const color = index % 2 === 0 ? "#f97316" : "#D3D3D3" 
  
  return (
    <rect
      x={x + width / 2 - barWidth / 2}
      y={y}
      width={barWidth}
      height={height}
      rx={3}
      fill={color}
    
    />
  )
}

export function ChartBarNegative() {
  return (
    <div className="w-36 h-32">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap={12}>
          <Tooltip cursor={false} />
          <Bar dataKey="temperature" shape={<RoundedBar />} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
