import React from 'react'
import { useRouter } from 'next/navigation'

interface CameraModalProps {
  onDeny: () => void
}

const cameraModal = ({ onDeny }: CameraModalProps) => {

  const router = useRouter()

  const openCamera = () => {
    router.push('/camera')
  }

  return (
    <div className="absolute md:top-[43%] md:left-[360px] w-[352px] z-50">
      <div className="bg-[#1A1B1C] pt-4 pb-2">
        <h2 className="text-[#FCFCFC] text-base font-semibold mb-12 leading-[24px] pl-4">
          ALLOW A.I. TO ACCESS YOUR CAMERA
        </h2>
        <div className="flex mt-4 border-t border-[#FCFCFC] pt-2">
          <button
            onClick={onDeny}
            className="px-7 md:translate-x-45 text-[#fcfcfca1] font-normal text-sm
            leading-4 tracking-tight cursor-pointer hover:text-gray-500">
            DENY
          </button>
          <button 
            onClick={openCamera}
            className="px-5 md:translate-x-45 text-[#fcfcfc] font-semibold text-sm 
              leading-4 tracking-tight cursor-pointer hover:text-gray-300">
            ALLOW
          </button>
        </div>
      </div>
    </div>
  )
}

export default cameraModal