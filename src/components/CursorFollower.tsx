"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export default function CursorFollower() {
  const [visible, setVisible] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 200, damping: 20 })
  const springY = useSpring(cursorY, { stiffness: 200, damping: 20 })

  useEffect(() => {
    const isMobile = window.matchMedia("(pointer: coarse)").matches
    if (isMobile) return

    setVisible(true)
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }
    const leave = () => {
      cursorX.set(-100)
      cursorY.set(-100)
    }
    window.addEventListener("mousemove", move)
    document.addEventListener("mouseleave", leave)
    return () => {
      window.removeEventListener("mousemove", move)
      document.removeEventListener("mouseleave", leave)
    }
  }, [])

  if (!visible) return null

  return (
    <motion.div
      style={{ translateX: springX, translateY: springY }}
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[200] mix-blend-screen"
    >
      <div className="absolute inset-0 rounded-full bg-accent-primary/30 blur-xl" />
      <div className="absolute inset-1 rounded-full bg-accent-secondary/20 blur-md" />
      <div className="absolute inset-2 rounded-full bg-white/10 blur-sm" />
    </motion.div>
  )
}
