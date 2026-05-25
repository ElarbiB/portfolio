"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { ArrowDown, FileText } from "lucide-react"
import Link from "next/link"

function FloatingShape({
  className,
  delay = 0,
}: {
  className: string
  delay?: number
}) {
  return (
    <motion.div
      className={`absolute rounded-full ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.15 }}
      transition={{ delay, duration: 2 }}
    >
      <motion.div
        className="w-full h-full"
        animate={{
          y: [0, -30, 15, 0],
          x: [0, 20, -15, 0],
          rotate: [0, 10, -5, 0],
        }}
        transition={{
          duration: 12 + delay,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      />
    </motion.div>
  )
}

export default function Hero() {
  const t = useTranslations("hero")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 40, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { delay: i * 0.03, duration: 0.5, ease: "easeOut" },
    }),
  }

  const name = t("name")

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-accent-primary/5 via-transparent to-transparent" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShape
          className="w-64 h-64 bg-accent-primary top-[15%] left-[10%]"
          delay={0}
        />
        <FloatingShape
          className="w-48 h-48 bg-accent-secondary bottom-[20%] right-[15%]"
          delay={2}
        />
        <FloatingShape
          className="w-32 h-32 bg-purple-500 top-[40%] right-[25%]"
          delay={4}
        />
        <FloatingShape
          className="w-40 h-40 bg-accent-primary/60 bottom-[30%] left-[20%]"
          delay={1}
        />
        <FloatingShape
          className="w-24 h-24 bg-accent-secondary/60 top-[25%] right-[35%]"
          delay={3}
        />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.08)_0%,_transparent_70%)]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto px-6 text-center relative z-10"
      >
        <motion.p
          variants={itemVariants}
          className="text-text-secondary text-lg mb-4 font-mono tracking-wider"
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            &gt;
          </motion.span>{" "}
          {t("greeting")}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          {name.split("").map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              className="inline-block bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-primary bg-[length:200%_auto] bg-clip-text text-transparent"
              style={{
                backgroundSize: "200% auto",
                animation: "shimmer 4s linear infinite",
                animationDelay: `${i * 0.05}s`,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-2xl md:text-3xl font-semibold text-text-primary mb-4"
        >
          {t("title")}
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-text-secondary text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {t("tagline")}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#projects"
            className="group relative px-8 py-3 rounded-full overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent-primary to-accent-secondary opacity-100 group-hover:opacity-90 transition-opacity" />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
            <span className="relative text-white font-medium">{t("cta_work")}</span>
          </Link>
          <a
            href="/Elarbi_Bennani_CV_Francais copie.pdf"
            download
            className="group relative px-8 py-3 rounded-full overflow-hidden border border-dark-border hover:border-accent-primary/50 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/10 to-accent-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative text-text-primary group-hover:text-accent-primary transition-colors flex items-center gap-2">
              <FileText size={16} />
              {t("cta_cv")}
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <Link
            href="#about"
            className="text-text-secondary hover:text-accent-primary transition-colors"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={24} />
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
