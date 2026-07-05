'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

type HoverSide = 'left' | 'right' | null

export default function Home() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const leftSectionRef = useRef<HTMLDivElement>(null)
  const rightSectionRef = useRef<HTMLDivElement>(null)
  const [hoverSide, setHoverSide] = useState<HoverSide>(null)

  useEffect(() => {
    const targetX = hoverSide === 'right' ? '-20rem' : hoverSide === 'left' ? '20rem' : '0rem'
    // 0 = flush left, 0.5 = centered, 1 = flush right
    const alignFactor = hoverSide === 'right' ? 0 : hoverSide === 'left' ? 1 : 0.5

    gsap.to(titleRef.current, { x: targetX, duration: 1.1, ease: 'power3.out' })

    if (line1Ref.current && line2Ref.current) {
      const width1 = line1Ref.current.offsetWidth
      const width2 = line2Ref.current.offsetWidth
      const maxWidth = Math.max(width1, width2)

      gsap.to(line1Ref.current, { x: (maxWidth - width1) * alignFactor, duration: 1.1, ease: 'power3.out' })
      gsap.to(line2Ref.current, { x: (maxWidth - width2) * alignFactor, duration: 1.1, ease: 'power3.out' })
    }

    gsap.to(leftSectionRef.current, { opacity: hoverSide === 'right' ? 0 : 1, duration: 0.7, ease: 'power2.out' })
    gsap.to(rightSectionRef.current, { opacity: hoverSide === 'left' ? 0 : 1, duration: 0.7, ease: 'power2.out' })

    return () => {
      gsap.killTweensOf([titleRef.current, leftSectionRef.current, rightSectionRef.current, line1Ref.current, line2Ref.current])
    }
  }, [hoverSide])

  return (
    <div className="max-sm:scale-[0.75] max-sm:origin-center max-sm:p-6">
      <div className="flex flex-col items-center justify-center h-[71dvh]
      md:fixed md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
        <div className="absolute inset-0 flex items-center justify-center lg:hidden">
          <div className="w-[350px] h-[350px] border border-dotted border-[#A0A4AB]
          rotate-45 absolute top-1/2 left-1/2 -translate-x-[52%] -translate-y-1/2"></div>
          </div>
        <div className="absolute inset-0 flex items-center justify-center lg:hidden">
          <div className="w-[420px] h-[420px] border border-dotted border-[#A0A4AB]
          rotate-45 absolute top-1/2 left-1/2 -translate-x-[52%] -translate-y-1/2"></div>
        </div>
        <div
          id="main-heading"
          className="relative z-10">
          <h1
            ref={titleRef}
            className="text-[60px] text-[#1A1B1C] lg:text-[100px] font-inter font-normal
            tracking-tighter leading-none"
          >
            <div>
              <span ref={line1Ref} className="inline-block">Sophisticated</span>
            </div>
            <div>
              <span ref={line2Ref} className="inline-block">skincare</span>
            </div>
          </h1>
        </div>
        <p className="z-10 block lg:hidden w-[30ch] mt-4 text-[16px] font-semibold text-center text-muted-foreground text-[#1a1b1c83]">
          Skintristic developed an A.I. that creates a highly-personalized routine tailored to what your skin needs.
        </p>
        <div className="z-10 mt-4 lg:hidden">
          <a href="/testing">
            <button className="relative flex items-center gap-4 hover:scale-105 duration-300">
              <span className="text-[12px] font-bold cursor-pointer">
                ENTER EXPERIENCE
              </span>
              <div className="relative w-[24px] h-[24px] flex items-center justify-center">
                <div className="absolute w-[24px] h-[24px] border border-solid border-black rotate-45 cursor-pointer"></div>
                <span className="absolute text-[10px] scale-90 cursor-pointer">▶</span>
              </div>
            </button>
          </a>
        </div>
        <div className="hidden lg:block fixed bottom-[calc(-7vh)] left-[calc(-20vw)]
        xl:left-[calc(-22vw)] [@media(width>=1920px)]:left-[calc(-25vw)]
        font-normal text-sm text-[#1A1B1C] space-y-3 uppercase">
          <p>
            Skintristic developed an A.I. that creates a
            <br />
            highly-personalized routine tailored to
            <br />
            what your skin needs.
          </p>
        </div>
        <div
          id="left-section"
          ref={leftSectionRef}
          className="hidden lg:block fixed left-[calc(-53vw)] xl:left-[calc(-50vw)] top-1/2 -translate-y-1/2
          w-[500px] h-[500px]"
        >
          <div className="relative w-full h-full">
            <div className="w-full h-full border border-dotted border-[#A0A4AB] rotate-45 fixed inset-0"></div>
            <button
              id="discover-button"
              onMouseEnter={() => setHoverSide('left')}
              onMouseLeave={() => setHoverSide(null)}
              className="group inline-flex items-center justify-center gap-4 whitespace-nowrap
              rounded-md text-sm font-normal text-[#1A1B1C] transition-colors focus-visible:outline-none
              focus-visible:ring-1 focus-visible:ring-ring cursor-pointer disabled:opacity-50 h-5 absolute
              top-1/2 right-0 -translate-y-1/2 xl:translate-x-1/6 2xl:translate-x-1/2 [@media(min-width:1920px)]:translate-x-1/1.5
              px-3 py-1"
            >
              <div className="w-[30px] h-[30px] border border-solid border-black rotate-45 cursor-pointer
              group-hover:scale-110 duration-300"></div>
              <span className="absolute left-[18px] top-[0px] scale-[0.9] rotate-180
              group-hover:scale:105 duration-300">
                ▶
              </span>
              <span>DISCOVER A.I.</span>
            </button>
          </div>
        </div>
        <div
          id="right-section"
          ref={rightSectionRef}
          className="hidden lg:block fixed right-[calc(-53vw)] xl:right-[calc(-50vw)] top-1/2 -translate-y-1/2
          w-[500px] h-[500px]"
        >
          <div className="relative w-full h-full">
            <div className="w-full h-full border border-dotted border-[#A0A4AB] rotate-45 fixed inset-0"></div>
            <a href="/testing">
              <button
                id="take-test-button"
                onMouseEnter={() => setHoverSide('right')}
                onMouseLeave={() => setHoverSide(null)}
                className="group inline-flex items-center justify-center gap-4 whitespace-nowrap
                rounded-md text-sm font-normal text-[#1A1B1C] transition-colors focus-visible:outline-none
                focus-visible:ring-1 focus-visible:ring-ring cursor-pointer disabled:opacity-50 h-5.5 absolute
                top-1/2 left-0 -translate-y-1/2 xl:-translate-x-1/2 [@media(min-width:1920px)]:-translate-x-20
                px-3 py-1"
              >
                <span>TAKE TEST</span>
                <div className="w-[30px] h-[30px] border border-solid border-black rotate-45 cursor-pointer
                group-hover:scale-110 duration-300"></div>
                <span className="absolute left-[107px] top-[0px] scale-[0.9]
                group-hover:scale:105 duration-300">
                  ▶
                </span>
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
