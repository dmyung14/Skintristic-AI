'use client'

import { useState } from 'react'
import Input from '../components/input'
import Loading from '../components/loading'
import NextStep from '../components/nextStep'
import RightButton from '../components/rightButton'
import LeftButton from '../components/leftButton'
import RotatingBackground from '../components/rotatingBackground'

type Status = 'idle' | 'loading' | 'done'

const Page = () => {
  const [status, setStatus] = useState<Status>('idle')

  return (
    <div className="h-screen overflow-hidden relative flex flex-col items-center justify-center
    bg-white text-center">
      <div className="absolute top-16 left-9 text-left">
        <p className="font-semibold text-xs">
          TO START ANALYSIS
        </p>
      </div>
      <div className="relative flex flex-col items-center justify-center w-full">
        {status === 'idle' && <Input onStatusChange={setStatus} />}
        {status === 'loading' && <Loading />}
        {status === 'done' && <NextStep />}
        <RotatingBackground />
      </div>
      <div className="absolute bottom-38.5 md:bottom-8 w-full flex justify-between md:px-9 px-13">
        <LeftButton message="BACK" />
        {status === 'done' && <RightButton message="PROCEED" />}
      </div>
    </div>
  )
}

export default Page
