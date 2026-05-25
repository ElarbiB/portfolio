"use client"

import { useState, useCallback } from "react"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"
import Certifications from "@/components/Certifications"
import VideoDemo from "@/components/VideoDemo"
import ReportModal from "@/components/ReportModal"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import CursorFollower from "@/components/CursorFollower"
import ScrollProgress from "@/components/ScrollProgress"

export default function Home() {
  const [videoOpen, setVideoOpen] = useState(false)
  const [report, setReport] = useState<{ file: string; title: string } | null>(null)

  const handleOpenReport = useCallback((file: string, title: string) => {
    setReport({ file, title })
  }, [])

  return (
    <>
      <CursorFollower />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects
          onPlayVideo={() => setVideoOpen(true)}
          onOpenReport={handleOpenReport}
        />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <VideoDemo isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
      <ReportModal
        isOpen={!!report}
        onClose={() => setReport(null)}
        file={report?.file}
        title={report?.title}
      />
    </>
  )
}
