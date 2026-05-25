"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useRef } from "react"
import { useInView } from "framer-motion"
import ProjectCard from "./ProjectCard"

type Project = {
  title: string
  subtitle: string
  description: string
  tags: string[]
  hasVideo: boolean
  reportFile?: string
}

export default function Projects({
  onPlayVideo,
  onOpenReport,
}: {
  onPlayVideo?: () => void
  onOpenReport?: (file: string, title: string) => void
}) {
  const t = useTranslations("projects")
  const items = t.raw("items") as Project[]
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-secondary/[0.02] to-transparent" />
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl animate-mesh" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-accent-secondary/5 rounded-full blur-3xl animate-mesh-reverse" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((project, i) => (
            <ProjectCard
              key={i}
              project={project}
              index={i}
              onPlayVideo={project.hasVideo ? onPlayVideo : undefined}
              onOpenReport={project.reportFile ? onOpenReport : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
