'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const studies = [
  {
    number: '01',
    title: 'Reliable event processing',
    description: 'A duplicate-safe order workflow with bounded retries, a dead-letter path, and clear recovery signals.',
    anchor: 'event-processing',
  },
  {
    number: '02',
    title: 'GitOps platform delivery',
    description: 'A safer path from source change to production, with policy checks, environment promotion, and rollback.',
    anchor: 'gitops-platform',
  },
  {
    number: '03',
    title: 'Network configuration consistency',
    description: 'A read-only design for comparing intended and observed network state with a reviewable change path.',
    anchor: 'network-consistency',
  },
]

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="bg-muted/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }} className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">Architecture case studies</p>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Three designs, with the trade-offs out in the open.</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">These are independent portfolio design exercises. They aren&apos;t Cisco deliverables or production deployments.</p>
          </div>
          <Link href="/case-studies/" className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary transition hover:text-primary/80">
            Read the case studies <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-3">
          {studies.map((study, index) => (
            <motion.article key={study.number} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07, duration: 0.45 }} viewport={{ once: true }} className="rounded-xl border border-border bg-background p-6 transition duration-200 hover:-translate-y-0.5 hover:border-primary/30">
              <p className="mb-5 font-mono text-sm text-primary">CASE {study.number} · DESIGN STUDY</p>
              <h3 className="mb-3 text-xl font-semibold text-foreground">{study.title}</h3>
              <p className="mb-6 text-sm leading-6 text-muted-foreground">{study.description}</p>
              <Link href={`/case-studies/#${study.anchor}`} className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition hover:text-primary">
                See design decisions <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
