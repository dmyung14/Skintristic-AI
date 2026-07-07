'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { useAnalyzeImageMutation } from '../../redux/slices/userSlice'
import { setAnalysis } from '../../redux/slices/analysisSlice'
import SmallBackground from '../components/smallBackground'
import LeftButton from '../components/leftButton'
import PreparingStep from '../components/preparingStep'
import CameraModal from '../components/cameraModal'

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(',')[1])
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

type Status = 'idle' | 'loading'

const page = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [analyzeImage] = useAnalyzeImageMutation()
  const [cameraModalOpen, setCameraModalOpen] = useState<boolean>(false)

  const handleGalleryClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPreviewUrl(URL.createObjectURL(file))
    setStatus('loading')

    try {
      const base64 = await fileToBase64(file)
      const response = await analyzeImage(base64).unwrap()
      console.log(response)
      dispatch(setAnalysis(response.data))
      setTimeout(() => {
        alert('Image analyzed successfully!')
        router.push('/select')
      }, 2000)
    } catch (err) {
      console.error(err)
      alert('Failed to analyze image. Please try again.')
      setStatus('idle')
    }
  }

  const handleCameraClick = () => {
    setCameraModalOpen(prev => !prev)
  }

  return (
    <div className="h-screen overflow-hidden bg-white relative pt-16 flex flex-col">
      <div className="relative px-9 md:px-8 py-3 text-left flex flex-col flex-1 min-h-0">
        <div className="flex items-start justify-between">
          <p className="font-semibold text-xs md:text-sm">
            TO START ANALYSIS
          </p>
          {(status === 'idle' || status === 'loading') && (
            <div className="text-left transition-opacity duration-300 opacity-100">
              <h1 className="text-xs md:text-sm font-normal mb-1">
                Preview
              </h1>
              <div className="w-24 h-24 md:w-32 md:h-32 border border-gray-300 overflow-hidden ml-auto">
                {previewUrl && (
                  <img src={previewUrl} alt="Selected preview" className="w-full h-full object-cover" />
                )}
              </div>
            </div>
          )}
        </div>
        {status === 'loading' ? (
          <PreparingStep />
        ) : (
          <div className="flex-[0.4] md:flex-1 flex flex-col md:flex-row items-center
            xl:justify-center relative mb-0 md:mb-30 space-y-[-20px] md:space-y-0">
            <div className={`relative md:absolute md:left-[55%] lg:left-[50%] xl:left-[40%]
              md:-translate-y-[0%] -translate-y-[1%] md:-translate-x-full flex flex-col items-center justify-center
              ${cameraModalOpen && 'z-20'}`}>
              <div className="w-[270px] h-[270px] md:w-[482px] md:h-[482px]"></div>
              <SmallBackground />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <img
                  src="/camera.svg"
                  alt="Camera Icon"
                  onClick={handleCameraClick}
                  className="absolute w-[100px] h-[100px] md:w-[136px] md:h-[136px] hover:scale-108 duration-700
                  ease-in-out cursor-pointer bg-transparent"
                />
                <div className="absolute bottom-[1%] right-[90px] md:top-[30.9%]
                md:right-[-12px] translate-y-[-20px]">
                  <p className="text-xs md:text-sm font-normal mt-1 leading-[24px]">
                    ALLOW A.I.
                    <br />
                    TO SCAN YOUR FACE
                  </p>
                  <img
                    src="/Group 39690.svg"
                    alt="Scan Line"
                    className="absolute hidden md:block md:right-[143px] md:top-[20px] bg-transparent"
                  />
                </div>
              </div>
              {cameraModalOpen && <CameraModal onDeny={() => setCameraModalOpen(false)} />}
            </div>
            <div className={`relative md:absolute md:left-[45%] lg:left-[50%] xl:left-[55%]
              mt-12 md:mt-0 md:-translate-y-[0%] -translate-y-[10%] transition-opacity duration-300
              flex flex-col items-center justify-center
              ${cameraModalOpen && 'opacity-50'}`}>
              <div className="w-[270px] h-[270px] md:w-[482px] md:h-[482px]"></div>
              <SmallBackground />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <img
                  src="/gallery-icon.svg"
                  alt="Photo Upload Icon"
                  onClick={handleGalleryClick}
                  className="absolute w-[100px] h-[100px] md:w-[136px] md:h-[136px] hover:scale-108 duration-700
                  ease-in-out cursor-pointer bg-transparent"
                />
                <div className="absolute top-[75%] md:top-[70%] md:left-[17px] translate-y-[-10px]">
                  <p className="text-[12px] md:text-[14px] font-normal mt-2 leading-[24px] text-right">
                    ALLOW A.I.
                    <br />
                    ACCESS GALLERY
                  </p>
                  <img
                    src="/Union.svg"
                    alt="Gallery Line"
                    onClick={handleGalleryClick}
                    className="absolute hidden md:block md:left-[120px] md:bottom-[39px] bg-transparent cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        )}
        <div className="pt-4 md:pt-0 pb-8 bg-white sticky md:static bottom-30.5 mb-0 md:mb-0">
          <div className="absolute inset-x-0 bottom-38.5 md:bottom-8 flex justify-between md:px-9 px-13">
            <LeftButton message="BACK" />
            
          </div>
        </div>
      </div>
    </div>
  )
}

export default page