'use client'

import dynamic from 'next/dynamic'
import type { CircularProgressbar as CircularProgressbarType } from 'react-circular-progressbar'

const CircularProgressbar = dynamic(
  () => import('react-circular-progressbar').then((mod) => mod.CircularProgressbar),
  { ssr: false }
) as unknown as typeof CircularProgressbarType

interface CircularProgressProps {
  value: number
}

const CircularProgress = ({ value }: CircularProgressProps) => {
  return (
    <CircularProgressbar
      value={value}
      strokeWidth={2}
      styles={{
        path: { stroke: '#1A1B1C', strokeLinecap: 'butt' },
        trail: { stroke: '#F3F3F4', strokeLinecap: 'butt' },
      }}
    />
  )
}

export default CircularProgress
