'use client'

import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import LeftButton from '../components/leftButton'
import RightOption from '../components/rightOption'
import CircularProgress from '../components/circularProgress'
import NeedData from '../components/needData'
import { RootState } from '../../redux/store'
import 'react-circular-progressbar/dist/styles.css'


const toTitleCase = (text: string): string =>
  text.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())

type Category = 'race' | 'age' | 'sex'

const cardClass = (isActive: boolean) =>
  `p-3 cursor-pointer flex-1 flex flex-col justify-between border-t ${
    isActive ? 'bg-[#1A1B1C] text-white hover:bg-black' : 'bg-[#F3F3F4] text-[#1A1B1C] hover:bg-[#E1E1E2]'
  }`

const page = () => {
  const mostProbableRace = useSelector((state: RootState) => state.analysis.mostProbableRace)
  const mostProbableAge = useSelector((state: RootState) => state.analysis.mostProbableAge)
  const mostProbableGender = useSelector((state: RootState) => state.analysis.mostProbableGender)
  const raceScores = useSelector((state: RootState) => state.analysis.raceScores)
  const ageScores = useSelector((state: RootState) => state.analysis.ageScores)
  const genderScores = useSelector((state: RootState) => state.analysis.genderScores)

  const hasData = raceScores !== null && ageScores !== null && genderScores !== null

  const [selectedRace, setSelectedRace] = useState<string | null>(null)
  const [selectedAge, setSelectedAge] = useState<string | null>(null)
  const [selectedGender, setSelectedGender] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<Category>('race')

  const activeRace = selectedRace ?? mostProbableRace ?? ''
  const activeAge = selectedAge ?? mostProbableAge ?? ''
  const activeGender = selectedGender ?? mostProbableGender ?? ''
  const displayRace = toTitleCase(activeRace)

  const categoryConfig: Record<Category, {
    label: string
    scores: Record<string, number>
    activeKey: string
    onSelect: (key: string) => void
  }> = {
    race: { label: 'RACE', scores: raceScores ?? {}, activeKey: activeRace, onSelect: setSelectedRace },
    age: { label: 'AGE', scores: ageScores ?? {}, activeKey: activeAge, onSelect: setSelectedAge },
    sex: { label: 'SEX', scores: genderScores ?? {}, activeKey: activeGender, onSelect: setSelectedGender },
  }
  const { label: categoryLabel, scores: activeScores, activeKey, onSelect } = categoryConfig[activeCategory]
  const sortedEntries = Object.entries(activeScores).sort(([, a], [, b]) => b - a)
  const activePercentage = Math.round((activeScores[activeKey] ?? 0) * 100)
  const displayActiveKey = toTitleCase(activeKey)

  return (
    <>
      <div className="h-screen flex flex-col pt-16">
        <main className="flex-1 w-full bg-white overflow-y-auto">
          <div className="max-w-full mx-5 px-4 md:px-8 flex flex-col pb-8">
            <div className="text-start ml-4 md:ml-0">
              <h2 className="text-base md:text-base font-semibold leading-[24px]">
                A.I. ANALYSIS
              </h2>
              <h3 className="text-4xl md:text-[72px] font-normal leading-[64px] tracking-tighter">
                DEMOGRAPHICS
              </h3>
              <h4 className="text-sm mt-2 leading-[24px]">
                PREDICTED RACE & AGE
              </h4>
            </div>
            {hasData ? (
              <div className="grid md:grid-cols-[1.5fr_8.5fr_3.15fr] gap-4 mt-3 mb-3 md:gap-4 md:mt-4 md:mb-0.5">
                <div className="bg-white-100 space-y-3 md:flex md:flex-col h-[62%]">
                  <div className={cardClass(activeCategory === 'race')} onClick={() => setActiveCategory('race')}>
                    <p className="text-base font-semibold">
                      {displayRace}
                    </p>
                    <h4 className="text-base font-semibold mb-1">
                      RACE
                    </h4>
                  </div>
                  <div className={cardClass(activeCategory === 'age')} onClick={() => setActiveCategory('age')}>
                    <p className="text-base font-semibold">
                      {activeAge}
                    </p>
                    <h4 className="text-base font-semibold mb-1">
                      AGE
                    </h4>
                  </div>
                  <div className={cardClass(activeCategory === 'sex')} onClick={() => setActiveCategory('sex')}>
                    <p className="text-base font-semibold">
                      {activeGender.toUpperCase()}
                    </p>
                    <h4 className="text-base font-semibold mb-1">
                      SEX
                    </h4>
                  </div>
                </div>
                <div className="relative bg-gray-100 p-2 flex flex-col items-center justify-center
                  md:items-end md:justify-end min-h-[280px] md:h-[57vh] md:border-t overflow-hidden">
                  <p className="hidden md:block md:absolute text-2xl lg:text-[40px] mb-2 left-5 top-2">
                    {displayActiveKey}
                  </p>
                  <div className="relative w-full max-w-[220px] sm:max-w-[280px] md:max-w-[300px] lg:max-w-[384px] aspect-square">
                    <CircularProgress value={activePercentage} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-3xl md:text-[40px] font-normal">
                        {activePercentage}
                        <span className="text-xl md:text-3xl align-top">%</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-100 pt-4 pb-4 md:border-t">
                  <div className="space-y-0">
                    <div className="flex justify-between px-4">
                      <h4 className="text-base leading-[24px] tracking-tight font-medium mb-2">
                        {categoryLabel}
                      </h4>
                      <h4 className="text-base leading-[24px] tracking-tight font-medium mb-2">
                        A.I. CONFIDENCE
                      </h4>
                    </div>
                    {sortedEntries.map(([label, score]) => {
                      const isActive = label === activeKey
                      return (
                        <div
                          key={label}
                          onClick={() => onSelect(label)}
                          className={`flex items-center justify-between h-[48px] hover:bg-[#E1E1E2] px-4 cursor-pointer ${
                            isActive ? 'bg-[#1A1B1C] text-white hover:bg-black' : ''
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            <img
                              src={isActive ? '/radio-button-active.svg' : '/radio-button.svg'}
                              alt="radio button"
                              className="w-[12px] h-[12px] mr-2"
                              style={{color: 'transparent'}}
                            />
                            <span className="font-normal text-base leading-6 tracking-light">
                              {toTitleCase(label)}
                            </span>
                          </div>
                          <span className="font-normal text-base leading-6 tracking-tight">
                            {Math.round(score * 100)}%
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <NeedData />
            )}
            <div className="relative w-full flex items-center justify-between px-4 md:px-0 pt-2 pb-2 bg-white">
              <LeftButton message="BACK" href="/select" />
              <p className="absolute left-1/2 -translate-x-1/2 text-center text-xs sm:text-sm text-[#A0A4AB] font-normal">
                If A.I. estimate is wrong, select the correct one.
              </p>
              <RightOption />
            </div>
          </div>

        </main>
      </div>
    </>
  )
}

export default page