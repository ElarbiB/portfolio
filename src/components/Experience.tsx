"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useRef } from "react"
import { useInView } from "framer-motion"
import { Briefcase, Calendar, MapPin } from "lucide-react"
import TiltCard from "./TiltCard"

export default function Experience() {
  const t = useTranslations("experience")
  const items = t.raw("items") as Array<{
    company: string
    location: string
    role: string
    period: string
    description: string
  }>

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-secondary/[0.02] to-transparent" />
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-16 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
        >
          {t("title")}
        </motion.h2>

        <div className="relative">
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : {}}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute left-[19px] top-0 w-[2px] bg-gradient-to-b from-accent-primary via-accent-secondary to-transparent rounded-full"
          />

          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.3, type: "spring", stiffness: 100 }}
              className="relative pl-14 pb-12 last:pb-0"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.3, type: "spring" }}
                className="absolute left-0 top-0 w-10 h-10 rounded-full glass-card flex items-center justify-center shadow-lg shadow-accent-primary/10"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                >
                  <Briefcase size={16} className="text-accent-primary" />
                </motion.div>
              </motion.div>

              <TiltCard tiltDegree={5} glare>
                <div className="glass-card rounded-xl p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 gap-1">
                    <h3 className="text-xl font-semibold text-text-primary">
                      {item.role}
                    </h3>
                    <span className="text-sm text-accent-secondary font-mono flex items-center gap-1">
                      <Calendar size={14} />
                      {item.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary mb-4 text-sm">
                    <span className="font-medium text-accent-primary">
                      {item.company}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {item.location}
                    </span>
                  </div>
                  <p className="text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
