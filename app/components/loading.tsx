import React from 'react'

const loading = () => {
  return (
    <div className="relative z-10">
      <p className="text-lg text-gray-500 mb-2">
        Processing submission
      </p>
      <div className="flex items-center justify-center space-x-4 py-8">
        <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  )
}

export default loading