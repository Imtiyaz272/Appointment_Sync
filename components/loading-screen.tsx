"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate loading time with progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15
        return newProgress > 100 ? 100 : newProgress
      })
    }, 200)

    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => {
        setIsLoading(false)
      }, 300)
    }
  }, [progress])

  if (!isLoading) return null

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Background animated elements */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none animated-bg">
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
                x: [0, 50, 0],
                y: [0, -30, 0],
              }}
              transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.3, 0.2],
                x: [0, -40, 0],
                y: [0, 40, 0],
              }}
              transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
            />
          </div>

          {/* Thunder animation container */}
          <motion.div
            className="relative w-32 h-32 mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Lightning effect */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 opacity-70 blur-xl animated-bg"
              animate={{
                scale: [1, 1.2, 0.9, 1.1, 1],
                opacity: [0.5, 0.8, 0.3, 0.7, 0.5],
                boxShadow: [
                  "0 0 10px 5px rgba(59, 130, 246, 0.5)",
                  "0 0 20px 10px rgba(59, 130, 246, 0.7)",
                  "0 0 15px 5px rgba(59, 130, 246, 0.3)",
                  "0 0 25px 10px rgba(59, 130, 246, 0.6)",
                  "0 0 10px 5px rgba(59, 130, 246, 0.5)",
                ],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />

            {/* Lightning bolt SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-full relative z-10">
              <motion.path
                d="M50,10 L40,50 L60,55 L45,90 L55,50 L35,45 Z"
                fill="none"
                stroke="white"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: [0, 1, 1, 1, 1],
                  opacity: [0, 1, 1, 1, 0.8],
                  stroke: [
                    "rgba(255, 255, 255, 0.8)",
                    "rgba(59, 130, 246, 1)",
                    "rgba(255, 255, 255, 1)",
                    "rgba(168, 85, 247, 1)",
                    "rgba(255, 255, 255, 0.8)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  times: [0, 0.2, 0.4, 0.6, 1],
                }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>

          <motion.h1
            className="text-3xl font-bold mb-4 text-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
              AppointSync
            </span>
          </motion.h1>

          {/* Progress bar */}
          <motion.div
            className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden mb-4 relative z-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </motion.div>

          {/* Electric pulse dots */}
          <motion.div
            className="flex space-x-2 relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            {[0, 150, 300].map((delay, i) => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full bg-blue-500"
                animate={{
                  y: [0, -10, 0],
                  backgroundColor: ["#3b82f6", "#8b5cf6", "#3b82f6"],
                  boxShadow: [
                    "0 0 5px 2px rgba(59, 130, 246, 0.3)",
                    "0 0 10px 3px rgba(139, 92, 246, 0.5)",
                    "0 0 5px 2px rgba(59, 130, 246, 0.3)",
                  ],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "loop",
                  ease: "easeInOut",
                  delay: delay / 1000,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

