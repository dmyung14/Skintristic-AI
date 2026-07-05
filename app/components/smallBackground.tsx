import React from 'react'

const smallBackground = () => {
  return (
    <>
      <img 
        src="/Rectangle 2780.svg" 
        alt="Diamond Large"
        className="absolute w-[270px] h-270px] md:w-[482px] md:h-[482px] 
        animate-spin-slow rotate-200 color:transparent" 
      />
      <img 
        src="/Rectangle 2779.svg" 
        alt="Diamond Medium"
        className="absolute w-[230px] h-230px] md:w-[444.34px] md:h-[444.34px] 
        animate-spin-slower rotate-190 color:transparent" 
      />
      <img 
        src="/Rectangle 2778.svg" 
        alt="Diamond Small"
        className="absolute w-[190px] h-190px] md:w-[405.18px] md:h-[405.18px] 
        animate-spin-slowest color:transparent" 
      />
    </>
  )
}

export default smallBackground