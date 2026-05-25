"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTranslations } from "next-intl"
import { useInView } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import CertificateCard from "./CertificateCard"

type Certificate = {
  title: string
  platform: string
  date: string
  file: string
  verifyUrl: string
  platformLogo: string
}

const ITEMS_PER_PAGE = 4
const AUTO_PLAY_INTERVAL = 4000

export default function Certifications() {
  const t = useTranslations("certifications")
  const items = t.raw("items") as Certificate[]
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE)
  const [direction, setDirection] = useState(1)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback(
    (p: number) => {
      setDirection(p > page ? 1 : -1)
      setPage(p)
    },
    [page]
  )

  const next = useCallback(() => {
    setDirection(1)
    setPage((p) => (p + 1) % totalPages)
  }, [totalPages])

  const prev = useCallback(() => {
    setDirection(-1)
    setPage((p) => (p - 1 + totalPages) % totalPages)
  }, [totalPages])

  useEffect(() => {
    if (!isInView) return
    autoPlayRef.current = setInterval(next, AUTO_PLAY_INTERVAL)
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    }
  }, [isInView, next])

  const start = page * ITEMS_PER_PAGE
  const visible = items.slice(start, start + ITEMS_PER_PAGE)

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 400 : -400, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -400 : 400, opacity: 0, scale: 0.95 }),
  }

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/[0.02] to-transparent" />
      <div className="absolute bottom-1/3 -right-32 w-80 h-80 bg-accent-secondary/5 rounded-full blur-3xl animate-mesh-reverse" />

      <div className="max-w-6xl mx-auto px-6" ref={sectionRef}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
        >
          {t("title")}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-secondary mb-10"
        >
          {t("subtitle")}
        </motion.p>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              >
                {visible.map((cert, i) => (
                  <CertificateCard key={start + i} cert={cert} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prev}
                className="p-2.5 rounded-xl glass-card text-text-secondary hover:text-accent-primary transition-all"
              >
                <ChevronLeft size={18} />
              </motion.button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <motion.button
                    key={i}
                    onClick={() => goTo(i)}
                    className="relative h-2 rounded-full transition-all duration-300 cursor-pointer"
                    animate={{
                      width: i === page ? 24 : 8,
                      backgroundColor: i === page ? "#6366f1" : "#1e1e2e",
                    }}
                    whileHover={{ backgroundColor: i === page ? "#6366f1" : "#94a3b8" }}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={next}
                className="p-2.5 rounded-xl glass-card text-text-secondary hover:text-accent-primary transition-all"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
