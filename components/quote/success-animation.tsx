"use client"

import { CheckCircle } from "lucide-react"
import { useEffect, useState } from "react"

interface SuccessAnimationProps {
  type?: "quote" | "invoice"
}

export default function SuccessAnimation({ type = "quote" }: SuccessAnimationProps) {
  const [animationStage, setAnimationStage] = useState(0)

  useEffect(() => {
    // Start animation sequence
    const timer1 = setTimeout(() => setAnimationStage(1), 100)
    const timer2 = setTimeout(() => setAnimationStage(2), 600)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center h-full bg-white">
      <div
        className={`transform transition-all duration-500 ease-out ${
          animationStage === 0
            ? "scale-0 opacity-0"
            : animationStage === 1
              ? "scale-110 opacity-100"
              : "scale-100 opacity-100"
        }`}
      >
        <CheckCircle size={100} className="text-green-500" />
      </div>
      <h2
        className={`mt-6 text-2xl font-medium text-gray-800 transition-opacity duration-500 ${
          animationStage < 2 ? "opacity-0" : "opacity-100"
        }`}
      >
        {type === "invoice" ? "Invoice sent successfully!" : "Quote sent successfully!"}
      </h2>
      <p
        className={`mt-2 text-gray-600 transition-opacity duration-500 ${
          animationStage < 2 ? "opacity-0" : "opacity-100"
        }`}
      >
        Your client will be notified shortly.
      </p>
    </div>
  )
}
