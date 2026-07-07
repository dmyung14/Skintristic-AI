'use client'

import { useState } from 'react'
import { useGetUserMutation } from '../../redux/slices/userSlice'

interface InputProps {
  onStatusChange: (status: 'loading' | 'done') => void
}

const Input = ({ onStatusChange }: InputProps) => {
  const [step, setStep] = useState<'name' | 'location'>('name')
  const [name, setName] = useState('')
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)
  const [submitUser] = useGetUserMutation()

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault()
    if (!input.trim()) return

    if (!/^[a-zA-Z\s]+$/.test(input.trim())) {
      setError(true)
      setInput('')
      return
    }

    setError(false)

    if (step === 'name') {
      setName(input.trim())
      setInput('')
      setStep('location')
      return
    }

    try {
      onStatusChange('loading')
      await submitUser({ name, location: input.trim() }).unwrap()
      setTimeout(() => {
        setInput('')
        onStatusChange('done')
      }, 2000)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <>
      <p className="text-sm text-[#1A1B1C] tracking-wider uppercase mb-1">
        {step === 'name' ? 'CLICK TO TYPE' : 'WHERE ARE YOU FROM?'}
      </p>
      <form
        className="relative z-10"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col items-center">
          {error && (
            <p className="text-red-500 text-sm mb-2">
              Please enter a valid {step === 'name' ? 'name' : 'city'} without numbers or special characters
            </p>
          )}
        </div>
        <input
          className="text-5xl sm:text-6xl font-normal text-center bg-transparent
          border-b border-black focus:outline-none appearance-none w-[372px] sm:w-[432px]
          pt-1 tracking-[-0.07em] leading-[64px] text-[#1A1B1C] placeholder:text-[#1A1B1C] z-10"
          type="text"
          name={step}
          placeholder={step === 'name' ? 'Introduce Yourself' : 'Your City Name'}
          value={input}
          onChange={(e) => { setInput(e.target.value); setError(false) }}
          autoFocus
        />
        <button type="submit" className="sr-only">
          Submit
        </button>
      </form>
    </>
  )
}

export default Input
