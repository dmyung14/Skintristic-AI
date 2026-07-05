import React from 'react'
import Link from 'next/link'

const needData = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 
      px-4 text-center mb-4">
      <p className="text-xl mb-4">
        No analysis data found. Please upload an image first.
      </p>
      <Link href='/result'>
        <button className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800">
          Go to Upload Page or take a Picture with your device
        </button>
      </Link>
    </div>
  )
}

export default needData