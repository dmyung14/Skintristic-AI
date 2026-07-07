'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'

const header = () => {
  const pathname = usePathname()
  const photoTaken = useSelector((state: RootState) => state.cameraUi.photoTaken)

  const isCameraCapture = pathname === '/camera/capture'

  const getBracketText = () => {
    if (pathname === '/select' || pathname === '/summary') return 'ANALYSIS'
    if (isCameraCapture) return 'ANALYSIS'
    return 'INTRO'
  }

  const isBracketTextVisible = !isCameraCapture || photoTaken

  return (
    <div className='flex flex-row h-[64px] w-full justify-between py-3 absolute top-0 left-0 right-0 z-[1000]'>
        <div className='flex flex-row pt-1 scale-75 justify-center items-center'>
        <a href="/" className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md
        transition-colors h-9 px-4 py-2 font-semibold text-sm mr-2 line-clamp-4 leading-[16px]
        z-1000 ${isCameraCapture ? 'text-[#FCFCFC]' : 'text-[#1A1B1C]'}`}>
            SKINTRISTIC
        </a>
        <img
            src={isCameraCapture ? '/Rectangle 2710-white.svg' : '/Rectangle 2710.svg'}
            alt="left-bracket"
            className="w-[4px] h-[17px]"
            style={{color: "transparent"}}
        />
        <p className={`text-opacity-70 font-semibold text-sm ml-1.5 mr-1.5 ${isCameraCapture ? 'text-[#FCFCFC]' : 'text-[#1A1B1C]'} ${isBracketTextVisible ? '' : 'invisible'}`}>
            {getBracketText()}
        </p>
        <img
            src={isCameraCapture ? '/Rectangle 2711-white.svg' : '/Rectangle 2711.svg'}
            alt="left-bracket"
            className="w-[4px] h-[17px]"
            style={{color: "transparent"}}
        />
        </div>
        {!isCameraCapture && (
        <button className="inline-flex items-center justify-center gap-2
        whitespace-nowrap font-semibold transition-colors disabled: pointer-events-none
        text-primary-foreground shadow hover: bg-primary/90 h-9 px-4 py-2 mx-4 scale-[0.8]
        text-[#FCFCFC] text-[10px] bg-[#1A1B1C] leading-[16px]">
        ENTER CODE
        </button>
        )}
    </div>
  )
}

export default header