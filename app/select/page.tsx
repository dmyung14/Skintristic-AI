'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import LeftButton from '../components/leftButton'
import RightButton from '../components/rightButton'

type HoverZone = 'demographics' | 'cosmetic' | 'skinType' | 'weather' | null

const page = () => {
  const [hoverZone, setHoverZone] = useState<HoverZone>(null)

  return (
    <div className="h-screen overflow-hidden bg-white relative pt-16 flex flex-col">
      <div className="absolute top-10 left-8 text-left mt-5">
        <h1 className="text-base font-semibold leading-[24px] tracking-tight">
          A.I. ANALYSIS
        </h1>
        <p className="text-sm mt-1 text-muted-foreground uppercase leading-[24px]">
          A.I. has estimated the following.
          <br />
          Fix estimated information if needed.
        </p>
      </div>
      <div className="h-[78.3vh] flex flex-col items-center justify-center bg-white">
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`absolute transition-all duration-400 w-[500px] h-[500px] ${
              hoverZone === 'demographics' ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}>
              <img
                src="/Diamond-dark-small.svg"
                alt="Diamond Small"
                style={{position: 'absolute', height: '100%', width: '100%', inset: '0px', objectFit: 'contain', color: 'transparent'}}
              />
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`absolute transition-all duration-400 w-[800px] h-[800px] ${
              hoverZone === 'weather' ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}>
              <img
                src="/Diamond-dark-small.svg"
                alt="Diamond Large"
                style={{position: 'absolute', height: '100%', width: '100%', inset: '0px', objectFit: 'contain', color: 'transparent'}}
              />
            </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`absolute transition-all duration-400 w-[650px] h-[650px] ${
              hoverZone === 'cosmetic' || hoverZone === 'skinType' ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}>
              <img
                src="/Diamond-dark-small.svg"
                alt="Diamond Medium"
                style={{position: 'absolute', height: '100%', width: '100%', inset: '0px', objectFit: 'contain', color: 'transparent'}}
              />
            </div>
          </div>
          <div className="relative z-10 grid grid-cols-3 grid-rows-3 gap-0">
            <div className="flex items-center justify-center col-start-2">
              <Link href="/summary">
                <button
                  onMouseEnter={() => setHoverZone('demographics')}
                  onMouseLeave={() => setHoverZone(null)}
                  className="w-[153.88px] h-[153.88px] bg-gray-200 hover:bg-gray-300 transform rotate-45
                  flex items-center justify-center -m-5 cursor-pointer font-semibold leading-[24px] tracking-tight
                  uppercase hover:scale-[1.05] transition-transform duration-300">
                  <span className="transform -rotate-45">Demographics</span>
                </button>
              </Link>
            </div>
            <div className="flex items-center justify-center row-start-2 col-start-1">
                <button
                  onMouseEnter={() => setHoverZone('cosmetic')}
                  onMouseLeave={() => setHoverZone(null)}
                  className="w-[153.88px] h-[153.88px] bg-gray-100 hover:bg-gray-300 transform rotate-45
                  flex items-center justify-center -m-5 cursor-not-allowed font-semibold leading-[24px] tracking-tight
                  uppercase hover:scale-[1.05] transition-transform duration-300">
                  <span className="transform -rotate-45">Cosmetic Concerns</span>
                </button>
            </div>
            <div className="flex items-center justify-center row-start-2 col-start-3">
                <button
                  onMouseEnter={() => setHoverZone('skinType')}
                  onMouseLeave={() => setHoverZone(null)}
                  className="w-[153.88px] h-[153.88px] bg-gray-100 hover:bg-gray-300 transform rotate-45
                  flex items-center justify-center -m-5 cursor-not-allowed font-semibold leading-[24px] tracking-tight
                  uppercase hover:scale-[1.05] transition-transform duration-300">
                  <span className="transform -rotate-45">Skin Type Details</span>
                </button>
            </div>
            <div className="flex items-center justify-center row-start-3 col-start-2">
                <button
                  onMouseEnter={() => setHoverZone('weather')}
                  onMouseLeave={() => setHoverZone(null)}
                  className="w-[153.88px] h-[153.88px] bg-gray-100 hover:bg-gray-300 transform rotate-45
                  flex items-center justify-center -m-5 cursor-not-allowed font-semibold leading-[24px] tracking-tight
                  uppercase hover:scale-[1.05] transition-transform duration-300">
                  <span className="transform -rotate-45">Weather</span>
                </button>
            </div>
          </div>
        </div>
      </div>
      <div className="pt-4 md:pt-12 pb-8 bg-white sticky
        md:static bottom-40 md:mb-0">
        <div className="absolute inset-x-0 bottom-8 flex justify-between md:px-9 px-13">
          <LeftButton message='BACK' href='/result' />
          <RightButton message='GET SUMMARY' href='/summary' shortMessage='SUM' />
        </div>
      </div>
    </div>
  )
}

export default page