"use client"

import { motion } from "framer-motion"
import { Play, FileText } from "lucide-react"
import { useInView } from "framer-motion"
import { useRef } from "react"
import TiltCard from "./TiltCard"

type Project = {
  title: string
  subtitle: string
  description: string
  tags: string[]
  hasVideo: boolean
  reportFile?: string
}

export default function ProjectCard({
  project,
  index,
  onPlayVideo,
  onOpenReport,
}: {
  project: Project
  index: number
  onPlayVideo?: () => void
  onOpenReport?: (file: string, title: string) => void
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, type: "spring", stiffness: 80 }}
    >
      <TiltCard tiltDegree={6} glare className="h-full">
        <div className="gradient-border glass-card rounded-xl p-6 h-full">
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-text-secondary mt-1">{project.subtitle}</p>
              </div>
              <div className="flex gap-2">
                {project.hasVideo && onPlayVideo && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onPlayVideo}
                    className="p-2 rounded-lg bg-dark-border/50 text-text-secondary hover:text-accent-secondary hover:bg-dark-border transition-all"
                  >
                    <Play size={16} />
                  </motion.button>
                )}
              </div>
            </div>

            <p className="text-text-secondary text-sm leading-relaxed mb-5 line-clamp-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 items-center">
              {project.reportFile && onOpenReport && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onOpenReport(project.reportFile!, project.title)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-accent-primary/10 text-accent-primary border border-accent-primary/30 hover:bg-accent-primary/20 transition-all"
                >
                  <FileText size={14} />
                  Rapport
                </motion.button>
              )}
              {project.tags.map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  className="px-3 py-1 text-xs font-mono rounded-full bg-dark-border/50 text-text-secondary border border-dark-border"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}
