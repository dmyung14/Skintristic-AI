import React from 'react'
import Link from 'next/link'

const rightOption = () => {
  return (
    <div className="flex items-center gap-3">
      <Link href="/result">
        <button className="inline-flex items-center justify-center whitespace-nowrap font-semibold
          h-9 px-4 py-2 text-[14px] leading-[16px] border border-[#1A1B1C] text-[#1A1B1C] bg-white
          hover:bg-[#E1E1E2] transition-colors duration-300 cursor-pointer">
          RESET
        </button>
      </Link>
      <Link href="/result">
        <button className="inline-flex items-center justify-center whitespace-nowrap font-semibold
          h-9 px-4 py-2 text-[14px] leading-[16px] text-[#FCFCFC] bg-[#1A1B1C]
          hover:text-[#E1E1E2] transition-colors duration-300 cursor-pointer">
          CONFIRM
        </button>
      </Link>
    </div>
  )
}

export default rightOption
