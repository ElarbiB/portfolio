"use client"

import { useRef, useState, useCallback } from "react"
import { motion } from "framer-motion"

type TiltCardProps = {
  children: React.ReactNode
  className?: string
  tiltDegree?: number
  glare?: boolean
}

export default function TiltCard({ children, className = "", tiltDegree = 8, glare = false }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 })
  const [hover, setHover] = useState(false)

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      setRotate({ x: -(y - 0.5) * tiltDegree, y: (x - 0.5) * tiltDegree })
      setGlarePos({ x: x * 100, y: y * 100 })
    },
    [tiltDegree]
  )

  const reset = useCallback(() => {
    setRotate({ x: 0, y: 0 })
    setHover(false)
  }, [])

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={reset}
      style={{ transformPerspective: 1000 }}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className={`relative ${className}`}
    >
      {children}
      {glare && hover && (
        <div
          className="absolute inset-0 rounded-xl pointer-events-none opacity-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
          }}
        />
      )}
    </motion.div>
  )
}
