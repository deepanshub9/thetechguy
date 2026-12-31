'use client'

import { motion } from 'framer-motion'
import { GitBranch, Layers3, ShieldCheck, Activity } from 'lucide-react'
import { GitHubContribution } from '@/components/charts/github-contribution'
import { personalInfo } from '@/lib/constants'

const focusAreas = [
  { icon: Layers3, title: 'Platform foundations', detail: 'Cloud environments and team workflows that are consistent and straightforward to maintain.' },
  { icon: Activity, title: 'Reliability practice', detail: 'Service health, useful alerts, incident learning, and recovery plans.' },
  { icon: ShieldCheck, title: 'Secure delivery', detail: 'Identity, policy, and automated checks built into infrastructure and release workflows.' },
  { icon: GitBranch, title: 'Continuous learning', detail: 'Working through architecture ideas in small projects and writing down the decisions.' },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-14 max-w-3xl">
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">About</p>
          <h2 className="mb-5 text-3xl font-bold text-foreground sm:text-4xl">A little about how I work</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            I&apos;m Deepanshu, currently working at Cisco. This portfolio is where I share hands-on cloud,
            automation, and delivery projects, plus the system-design ideas I&apos;m working through as I
            grow toward platform and SRE engineering.
          </p>
        </motion.div>

        <div className="space-y-8">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {focusAreas.map((area, index) => {
              const Icon = area.icon
              return (
                <motion.article key={area.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08, duration: 0.5 }} viewport={{ once: true }} className="flex min-h-56 flex-col rounded-xl border border-border bg-background p-6 sm:p-7">
                  <div className="mb-5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                  <h3 className="mb-3 text-xl font-semibold leading-snug text-foreground">{area.title}</h3>
                  <p className="text-base leading-7 text-muted-foreground">{area.detail}</p>
                </motion.article>
              )
            })}
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="rounded-xl border border-border bg-background p-6 sm:p-7">
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">How I approach engineering</p>
              <h3 className="mb-4 text-xl font-semibold text-foreground">Think about the people running it, too.</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                A good design should explain what happens when a dependency slows down, a release goes
                wrong, or demand changes. I try to make those assumptions and trade-offs clear before
                calling a diagram production-ready.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="min-w-0 rounded-xl border border-border bg-background p-6 sm:p-7">
              <h3 className="mb-2 text-lg font-semibold text-foreground">GitHub activity</h3>
              <p className="mb-4 text-sm text-muted-foreground">Public contribution activity from my GitHub profile.</p>
              <GitHubContribution username={personalInfo.github} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
