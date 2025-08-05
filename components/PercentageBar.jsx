import React from 'react'

const PercentageBar = ({ label = "", percentage = 0 }) => {
  return (
    <div className="flex items-center gap-4 w-full max-w-md">
      <span className="w-24 text-black font-medium">{label}</span>
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-black rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <span className="w-10 text-right text-gray-700 font-medium">{percentage}%</span>
    </div>
  )
}

export default PercentageBar