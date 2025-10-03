import { X } from "lucide-react"

const ReviewRating = () => {
  return (
    <div className="bg-gray-100 rounded-xl p-4 flex flex-col gap-2 shadow-sm h-[40%]">
      {/* Top bar with dots + close */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-gray-400"></div>
          <div className="w-2 h-2 rounded-full bg-gray-400"></div>
          <div className="w-3 h-2 rounded-full bg-black"></div>
        </div>
        <button className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-200 cursor-pointer">
          <X size={16} className="text-gray-600" />
        </button>
      </div>

      {/* Subtitle */}
      <p className="text-sm text-gray-500">Review rating</p>

      {/* Question */}
      <h2 className="text-lg font-semibold text-gray-900">
        How is your business <br /> management going?
      </h2>

      {/* Rating faces */}
      <div className="flex justify-between mt-4">
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-2xl cursor-pointer">
          <span className="text-2xl">🙁</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-2xl cursor-pointer">
          <span className="text-2xl">😕</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-2xl cursor-pointer">
          <span className="text-2xl">😐</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-2xl cursor-pointer">
          <span className="text-2xl">🙂</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm hover:shadow-2xl cursor-pointer">
          <span className="text-2xl">😄</span>
        </div>
      </div>
    </div>
  )
}

export default ReviewRating
