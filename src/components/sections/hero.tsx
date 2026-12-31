'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowDown, ArrowRight, Github, Linkedin } from 'lucide-react'
import { personalInfo, socialLinks } from '@/lib/constants'

export function HeroSection() {
  const linkedin = socialLinks.find((link) => link.name === 'LinkedIn')

  return (
    <section id="hero" className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/30">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-36 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            2027 focus · Platform engineering · SRE · System design
          </div>

          <p className="mb-4 font-mono text-sm uppercase tracking-[0.22em] text-primary">
            Cloud · Reliability · Architecture
          </p>
          <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {personalInfo.name}
          </h1>
          <h2 className="mt-5 max-w-3xl text-2xl font-semibold leading-tight text-foreground sm:text-3xl lg:text-4xl">
            Cloud and platform engineering, with reliability in mind.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I currently work at Cisco. In my hands-on projects, I focus on making infrastructure
            repeatable, releases safer, and systems easier to operate. I&apos;m also building my
            system-design skills and sharing what I learn along the way.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/projects/" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90">
              Explore hands-on work <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/architecture/" className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background/70 px-6 py-3 font-semibold text-foreground transition hover:border-primary/40">
              Architecture practice <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-5 text-muted-foreground">
            <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition hover:text-foreground">
              <Github className="h-5 w-5" />
            </a>
            {linkedin && <a href={linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition hover:text-foreground"><Linkedin className="h-5 w-5" /></a>}
            <span className="h-4 border-l border-border" />
            <span className="text-sm">Dublin, Ireland</span>
          </div>
        </motion.div>

        <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground sm:flex">
          Scroll to explore <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
