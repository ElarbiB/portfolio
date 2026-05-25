"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { MapPin, Globe, Download, Code2, Award, Briefcase } from "lucide-react"
import { useInView } from "framer-motion"
import { useRef } from "react"

const stats = [
  { icon: Briefcase, value: "3", labelKey: "Stages" },
  { icon: Award, value: "10", labelKey: "Certifications" },
  { icon: Code2, value: "4+", labelKey: "Projets" },
]

export default function About() {
  const t = useTranslations("about")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/[0.03] to-transparent" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            {t("title")}
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-secondary text-lg leading-relaxed mb-8"
          >
            {t("description")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-6 text-text-secondary mb-8"
          >
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-accent-primary" />
              {t("location")}
            </div>
            <div className="flex items-center gap-2">
              <Globe size={16} className="text-accent-primary" />
              {t("languages")}
            </div>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            href="/Elarbi_Bennani_CV_Francais copie.pdf"
            download
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-dark-border text-text-primary hover:border-accent-primary/50 hover:text-accent-primary transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/10 to-accent-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Download size={16} className="relative" />
            <span className="relative">{t("download_cv")}</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.1, type: "spring" }}
              className="glass-card rounded-2xl p-5 text-center"
            >
              <stat.icon size={22} className="text-accent-primary mx-auto mb-2" />
              <span className="text-2xl font-bold text-text-primary block">{stat.value}</span>
              <span className="text-xs text-text-secondary">{stat.labelKey}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
