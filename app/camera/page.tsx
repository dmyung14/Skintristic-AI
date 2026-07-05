'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import SmallBackground from '../components/smallBackground'

const page = () => {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/camera/capture')
    }, 1500)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10">
        <div className="relative flex flex-col items-center justify-center w-full">
          <img 
            src="/camera.svg"
            alt="Camera Icon"
            className="w-[100px] h-[100px] md:w-[136px] md:h-[136px] bg-transparent"
          />
        <p className="text-md font-semibold text-[#1A1B1C]">
          SETTING UP CAMERA...
        </p>
        </div>
        <SmallBackground />
      </div>
      <div className="absolute bottom-30 left-0 right-0 text-center z-20">
        <p className="text-sm mb-2 font-normal leading-6 text-[#1A1B1C]">
          TO GET BETTER RESULTS MAKE SURE TO HAVE
        </p>
        <div className="flex justify-center space-x-8 text-xs leading-6 text-[#1A1B1C]">
          <p>◇ NEUTRAL EXPRESSION</p>
          <p>◇ FRONTAL POSE</p>
          <p>◇ ADEQUATE LIGHTING</p>
        </div>
      </div>
    </>
  )
}

export default page