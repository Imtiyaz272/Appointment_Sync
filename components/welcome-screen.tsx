"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Sparkles, Star } from "lucide-react"
import confetti from "canvas-confetti"

type WelcomeScreenProps = {
  userName: string
  role: string
  onComplete: () => void
}

export default function WelcomeScreen({ userName, role, onComplete }: WelcomeScreenProps) {
  const [step, setStep] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (showConfetti) {
      const duration = 3000
      const end = Date.now() + duration

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#3b82f6", "#8b5cf6", "#60a5fa"],
        })

        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#3b82f6", "#8b5cf6", "#60a5fa"],
        })

        if (Date.now() < end) {
          requestAnimationFrame(frame)
        }
      }

      frame()

      // After confetti finishes, complete the welcome screen
      setTimeout(() => {
        onComplete()
      }, duration)
    }
  }, [showConfetti, onComplete])

  const steps = [
    {
      title: `Welcome, ${userName}!`,
      description: `We're excited to have you on AppointSync. Let's get you started with your ${role === "student" ? "learning" : "teaching"} journey.`,
      animation: "thunderIn",
      icon: <Zap className="h-8 w-8 text-blue-500" />,
    },
    {
      title: "Your Dashboard",
      description:
        role === "student"
          ? "Here you can book appointments with faculty, check your schedule, and stay updated with college news."
          : "Here you can manage appointments, set your availability, and communicate with students.",
      animation: "thunderSlide",
      icon: <Star className="h-8 w-8 text-purple-500" />,
    },
    {
      title: "Ready to Begin?",
      description: "Your personalized experience awaits. Let's make scheduling appointments easier than ever!",
      animation: "thunderPulse",
      icon: <Sparkles className="h-8 w-8 text-blue-500" />,
    },
  ]

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      setShowConfetti(true)
    }
  }

  const animations = {
    thunderIn: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.5,
          type: "spring",
          stiffness: 200,
        },
      },
    },
    thunderSlide: {
      hidden: { x: 100, opacity: 0 },
      visible: {
        x: 0,
        opacity: 1,
        transition: {
          type: "spring",
          stiffness: 100,
          damping: 10,
        },
      },
    },
    thunderPulse: {
      hidden: { scale: 0.8, opacity: 0 },
      visible: {
        scale: [0.8, 1.1, 1],
        opacity: 1,
        transition: {
          duration: 0.6,
          times: [0, 0.6, 1],
          ease: "easeOut",
        },
      },
    },
  }

  const currentAnimation = animations[steps[step].animation as keyof typeof animations]

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Background animated elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none animated-bg">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, -40, 0],
              y: [0, 40, 0],
            }}
            transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          />
        </div>

        <motion.div
          className="relative w-full max-w-lg p-6 rounded-xl bg-card/80 backdrop-blur-md border border-blue-500/30 shadow-2xl overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
        >
          {/* Lightning background effect */}
          <motion.div
            className="absolute inset-0 opacity-20 animated-bg"
            animate={{
              background: [
                "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.5) 0%, transparent 50%)",
                "radial-gradient(circle at 80% 30%, rgba(139, 92, 246, 0.5) 0%, transparent 50%)",
                "radial-gradient(circle at 40% 70%, rgba(59, 130, 246, 0.5) 0%, transparent 50%)",
                "radial-gradient(circle at 60% 20%, rgba(139, 92, 246, 0.5) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />

          {/* Progress indicator */}
          <div className="flex justify-center mb-6 relative z-10">
            {steps.map((_, i) => (
              <motion.div
                key={i}
                className={`h-1.5 rounded-full mx-1 ${
                  i === step ? "w-8 bg-gradient-to-r from-blue-500 to-purple-500" : "w-2 bg-muted"
                }`}
                animate={
                  i === step
                    ? {
                        boxShadow: [
                          "0 0 0px rgba(59, 130, 246, 0)",
                          "0 0 10px rgba(59, 130, 246, 0.7)",
                          "0 0 0px rgba(59, 130, 246, 0)",
                        ],
                      }
                    : {}
                }
                transition={{ repeat: i === step ? Number.POSITIVE_INFINITY : 0, duration: 1.5 }}
              />
            ))}
          </div>

          <motion.div
            key={step}
            initial="hidden"
            animate="visible"
            variants={currentAnimation}
            className="text-center relative z-10 text-content"
          >
            <motion.div
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center relative"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <motion.div
                className="absolute inset-0 rounded-full animated-bg"
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(59, 130, 246, 0)",
                    "0 0 0 10px rgba(59, 130, 246, 0.3)",
                    "0 0 0 20px rgba(59, 130, 246, 0)",
                  ],
                }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              />
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center">
                {steps[step].icon}
              </div>
            </motion.div>

            <h2 className="text-2xl font-bold mb-4 gradient-text">{steps[step].title}</h2>
            <p className="text-muted-foreground mb-8">{steps[step].description}</p>

            <Button onClick={handleNext} className="relative overflow-hidden group form-control" size="lg">
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 animated-bg"
                animate={{
                  background: [
                    "linear-gradient(90deg, #3b82f6 0%, #a855f7 100%)",
                    "linear-gradient(90deg, #a855f7 0%, #3b82f6 100%)",
                    "linear-gradient(90deg, #3b82f6 0%, #a855f7 100%)",
                  ],
                }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              />
              <span className="relative z-10 flex items-center">
                {step < steps.length - 1 ? (
                  <>
                    Next <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                    Let's Go!
                  </>
                )}
              </span>
              <motion.span
                className="absolute top-0 left-0 w-full h-full bg-white/20 animated-bg"
                initial={{ x: "-100%" }}
                animate={{ x: ["100%", "-100%"] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, repeatDelay: 1 }}
              />
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

