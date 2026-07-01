import React from 'react'

const rotatingBackground = () => {
  return (
    <>
      <img
        src="/Rectangle 2780.svg"
        alt="Diamond Large"
        className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-1/2
        w-[480px] h-[480px] md:w-[762px] md:h-[762px] animate-spin-slowest"
        style={{color: 'transparent'}}
      />
      <img
        src="/Rectangle 2779.svg"
        alt="Diamond Medium"
        className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-1/2
        w-[400px] h-[400px] md:w-[682px] md:h-[682px] animate-spin-slower"
        style={{color: 'transparent'}}
      />
      <img
        src="/Rectangle 2778.svg"
        alt="Diamond Small"
        className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-1/2
        w-[320px] h-[320px] md:w-[602px] md:h-[602px] animate-spin-slow"
        style={{color: 'transparent'}}
      />
    </>
  )
}

export default rotatingBackground