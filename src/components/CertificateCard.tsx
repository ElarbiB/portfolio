"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { useTranslations } from "next-intl"
import { useInView } from "framer-motion"
import { useRef } from "react"
import TiltCard from "./TiltCard"

type Certificate = {
  title: string
  platform: string
  date: string
  file: string
  verifyUrl: string
  platformLogo: string
}

export default function CertificateCard({
  cert,
  index,
}: {
  cert: Certificate
  index: number
}) {
  const t = useTranslations("certifications")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })

  const platformColors: Record<string, string> = {
    coursera: "border-blue-500/30 text-blue-400",
    oracle: "border-red-500/30 text-red-400",
    skilljar: "border-green-500/30 text-green-400",
  }

  const platformColor = platformColors[cert.platformLogo] || "border-accent-primary/30 text-accent-primary"

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <TiltCard tiltDegree={5} glare>
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="aspect-[4/3] bg-dark-border/30 relative overflow-hidden">
            <object
              data={cert.file}
              type="application/pdf"
              className="w-full h-full"
              aria-label={cert.title}
            >
              <div className="flex items-center justify-center h-full text-text-secondary text-sm p-4 text-center">
                Aperçu non disponible
              </div>
            </object>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full border ${platformColor} bg-dark-border/50`}
              >
                {cert.platform}
              </span>
              <span className="text-xs text-text-secondary font-mono shrink-0 ml-2">{cert.date}</span>
            </div>
            <h3 className="text-sm font-medium text-text-primary leading-relaxed line-clamp-2 mb-3">
              {cert.title}
            </h3>
            <div className="flex gap-3">
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-accent-primary hover:text-accent-secondary transition-colors"
              >
                <ExternalLink size={14} />
                Ouvrir
              </a>
              {cert.verifyUrl && cert.verifyUrl !== "#" && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-accent-secondary transition-colors"
                >
                  <ExternalLink size={14} />
                  {t("verify")}
                </a>
              )}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}
