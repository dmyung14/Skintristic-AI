import React from 'react'

interface PhotoCapturedProps {
  onRetake: () => void
  onUsePhoto: () => void
}

const photoCaptured = ({ onRetake, onUsePhoto }: PhotoCapturedProps) => {
  return (
    <>
      <div className="absolute left-0 right-0 top-40 text-sm leading-6 uppercase text-[#FCFCFC] text-center">
        GREAT SHOT!
      </div>
      <div className="absolute bottom-40 sm:bottom-16 left-0 right-0 flex flex-col items-center z-20">
        <h2 className="text-lg font-semibold mb-5 md:mb-7 text-[#FCFCFC] drop-shadow-md">
          Preview
        </h2>
        <div className="flex justify-center space-x-6">
          <button
            onClick={onRetake}
            className="px-4 py-1 bg-gray-200 text-gray-800 cursor-pointer hover:bg-gray-300 shadow-md text-sm">
            Retake
          </button>
          <button
            onClick={onUsePhoto}
            className="px-6 py-2 bg-[#1A1B1C] text-[#FCFCFC] cursor-pointer hover:bg-gray-800 shadow-md text-sm">
            Use This Photo
          </button>
        </div>
      </div>
    </>
  )
}

export default photoCaptured