import React from 'react'
import Link from 'next/link'

interface LeftButtonProps {
  message: string,
  href?: string,
  color?: string
}

const leftButton = ({ message, href, color }: LeftButtonProps) => {
  const iconColor = color ? color : '#1A1B1C'
  return (
    <Link className="inset-0" aria-label={message} href={href ? href : '/'}>
      <div className={`relative w-12 h-12 flex items-center justify-center border
      border-[${iconColor}] rotate-45 scale-[1] sm:hidden`}>
        <span className={`rotate-[-45deg] text-xs font-semibold sm:hidden text-[${iconColor}]`}>{message}</span>
      </div>
      <div className="group hidden sm:flex flex-row relative justify-center items-center">
        <div className={`w-12 h-12 hidden sm:flex justify-center border border-[${iconColor}]
        rotate-45 scale-[0.85] group-hover:scale-[0.92] ease duration-300`}></div>
        <span className={`absolute left-[15px] bottom-[13px] scale-[0.9] rotate-180 hidden
        sm:block group-hover:scale-[0.92] ease duration-300 text-[${iconColor}]`}>▶</span>
        <span className={`text-sm font-semibold hidden sm:block ml-6 text-[${iconColor}]`}>{message}</span>
      </div>
    </Link>
  )
}

export default leftButton