import React from 'react'
import Loading from './loading'
import SmallBackground from './smallBackground'

const preparingStep = () => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10">
      <p className="text-md font-semibold text-[#1A1B1C] mb-2">
        PREPARING YOUR ANALYSIS...
      </p>
      <div className="relative flex flex-col items-center justify-center w-full">
        <div className="relative z-10">
          <div className="flex items-center justify-center space-x-4">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
        <SmallBackground />
      </div>
    </div>
  )
}

export default preparingStep