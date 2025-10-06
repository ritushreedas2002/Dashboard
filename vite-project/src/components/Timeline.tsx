import { BarChart3 } from "lucide-react"

const Timeline = () => {
  return (
    <div className="bg-gray-100 rounded-3xl p-4 relative w-1/2 h-full ">
      <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
        <BarChart3 className="text-black w-5 h-5" />
      </div>

      {/* Grid background */}
      <div className="grid grid-rows-6 grid-cols-6 w-full h-full [mask-image:linear-gradient(to_right,transparent_2%,black_29%,black_85%,transparent_98%)]">
        {Array.from({ length: 36 }).map((_, i) => (
          <div
            key={i}
            className="border-b border-r border-gray-300"
          ></div>
        ))}
      </div>

      {/* markers */}
      {/* 2022 marker */}
      <div className="absolute left-6 top-25 flex flex-col items-center">
        <div className="rounded-full bg-gray-300 text-black px-4 py-1 font-medium shadow">
          2022
        </div>
        <div className="w-0.5 h-14 bg-gray-300"></div>
      </div>

      {/* 2023 marker */}
      <div className="absolute left-26 top-15 flex flex-col items-center">
        <div className="rounded-full bg-orange-500 text-white px-4 py-1 font-medium shadow">
          2023
        </div>
        <div className="w-0.5 h-24 bg-orange-500"></div>
      </div>
    </div>
  )
}

export default Timeline
