import React from 'react'

const cameraDataLoading = () => {
  return (
    <div className="bg-[#FCFCFC] opacity-50 p-6 rounded-lg shadlow-lg text-center">
      <p className="text-xl animate-pulse">
        ANALYZING IMAGE...
      </p>
      <div className="flex items-center justify-center space-x-4 py-8">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  )
}

export default cameraDataLoading