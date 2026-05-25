"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { useRef } from "react"
import { useInView } from "framer-motion"

type SkillItem = { name: string }
type SkillCategory = {
  key: string
  items: SkillItem[]
}

export default function Skills() {
  const t = useTranslations("skills")
  const categoriesT = t.raw("categories") as Record<string, string>
  const items = t.raw("items") as Record<string, SkillItem[]>

  const categoryKeys = Object.keys(categoriesT) as (keyof typeof categoriesT)[]

  const categories: SkillCategory[] = categoryKeys.map((key) => ({
    key: key as string,
    items: items[key] || [],
  }))

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/[0.02] to-transparent" />
      <div className="absolute top-1/2 -left-40 w-72 h-72 bg-accent-secondary/5 rounded-full blur-3xl animate-mesh" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-12 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent"
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1, type: "spring", stiffness: 80 }}
            >
              <div className="glass-card rounded-xl p-6 h-full hover:shadow-lg hover:shadow-accent-primary/5 transition-shadow">
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-primary inline-block" />
                  {categoriesT[cat.key as keyof typeof categoriesT]}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill, skillIdx) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.3,
                        delay: catIdx * 0.1 + skillIdx * 0.05,
                        type: "spring",
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1.5 text-sm rounded-lg bg-dark-border/50 text-text-secondary border border-dark-border hover:border-accent-primary/30 hover:text-accent-primary hover:shadow-sm hover:shadow-accent-primary/10 transition-all cursor-default"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
