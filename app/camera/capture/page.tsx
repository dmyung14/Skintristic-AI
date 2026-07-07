'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { useAnalyzeImageMutation } from '@/redux/slices/userSlice'
import { setAnalysis } from '@/redux/slices/analysisSlice'
import { setPhotoTaken as setPhotoTakenUi } from '@/redux/slices/cameraUiSlice'
import LeftButton from '@/app/components/leftButton'
import PhotoCaptured from '@/app/components/photoCaptured'
import CameraDataLoading from '@/app/components/cameraDataLoading'

const page = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const [analyzeImage] = useAnalyzeImageMutation()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [photoTaken, setPhotoTaken] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    dispatch(setPhotoTakenUi(photoTaken))
    return () => {
      dispatch(setPhotoTakenUi(false))
    }
  }, [photoTaken, dispatch])

  useEffect(() => {
    let stream: MediaStream | null = null

    navigator.mediaDevices.getUserMedia({ video: true })
      .then((mediaStream) => {
        stream = mediaStream
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
        }
      })
      .catch((err) => {
        console.error('Failed to access camera:', err)
      })

    return () => {
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  const handleTakePicture = () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height)

    const base64 = canvas.toDataURL('image/png')
    setCapturedImage(base64)
    setPhotoTaken(true)
  }

  const handleRetake = () => {
    setCapturedImage(null)
    setPhotoTaken(false)
  }

  const handleUsePhoto = async () => {
    if (!capturedImage) return
    const base64 = capturedImage.split(',')[1]

    setIsLoading(true)
    try {
      const response = await analyzeImage(base64).unwrap()
      console.log(response)
      dispatch(setAnalysis(response.data))
      router.push('/select')
    } catch (err) {
      console.error(err)
      alert('Failed to analyze image. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <div className="h-screen w-screen">
      {isLoading && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <CameraDataLoading />
        </div>
      )}
      <div className="relative h-screen w-screen overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-10">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`absolute inset-0 w-full h-full object-cover ${capturedImage ? 'hidden' : ''}`}
          ></video>
          {capturedImage && (
            <img
              src={capturedImage}
              alt="Captured photo"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <canvas ref={canvasRef} className="hidden"></canvas>
          {photoTaken ? (
            <PhotoCaptured onRetake={handleRetake} onUsePhoto={handleUsePhoto} />
          ) : (
            <>
              <div className="absolute right-8 top-1/2 transform -translate-y-1.2 z-20
                flex items-center space-x-3">
                <div className="font-semibold text-sm tracking-tight leading-[14px] text-[#FCFCFC] hidden sm:block">
                  TAKE PICTURE
                </div>
                <div className="transform hover:scale-105 ease-in-out duration-300">
                  <img
                    src="/take-picture.svg"
                    alt="take-picture"
                    onClick={handleTakePicture}
                    className="w-16 h-16 cursor-pointer"
                    style={{color: 'transparent'}}
                  />
                </div>
              </div>
              <div className="absolute bottom-30 left-0 right-0 text-center z-20">
                <p className="text-sm mb-2 font-normal leading-6 text-[#FCFCFC]">
                  TO GET BETTER RESULTS MAKE SURE TO HAVE
                </p>
                <div className="flex justify-center space-x-8 text-xs leading-6 text-[#FCFCFC]">
                  <p>NEUTRAL EXPRESSION</p>
                  <p>FRONTAL POSE</p>
                  <p>ADEQUATE LIGHTING</p>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="absolute md:bottom-8 bottom-60 left-8 z-20">
          <LeftButton message="BACK" href="/result" color="#FCFCFC" />
        </div>
      </div>
    </div>
  )
}

export default page