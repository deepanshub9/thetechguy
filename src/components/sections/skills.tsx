'use client'

import { motion } from 'framer-motion'
import { Cloud, Workflow, Activity, Shield, Network, Compass } from 'lucide-react'

const groups = [
  {
    icon: Cloud,
    title: 'Cloud & infrastructure',
    label: 'Hands-on portfolio',
    description: 'Provisioning, networking, and operating cloud environments.',
    items: ['Microsoft Azure', 'AWS', 'Terraform', 'Linux', 'Cloud networking'],
  },
  {
    icon: Workflow,
    title: 'Delivery & platform',
    label: 'Hands-on portfolio',
    description: 'Repeatable builds and delivery workflows for application teams.',
    items: ['GitHub Actions', 'Jenkins', 'Docker', 'Kubernetes', 'Helm', 'Argo CD'],
  },
  {
    icon: Activity,
    title: 'Reliability & operations',
    label: 'Practice and implementation',
    description: 'Making system health observable and recovery part of the design.',
    items: ['Prometheus', 'Grafana', 'Alerting', 'Incident response', 'Recovery planning'],
  },
  {
    icon: Shield,
    title: 'Security & governance',
    label: 'Practice and implementation',
    description: 'Applying controls throughout infrastructure and delivery workflows.',
    items: ['Least privilege', 'Secrets management', 'Image scanning', 'Policy checks', 'Private networking'],
  },
  {
    icon: Network,
    title: 'Network operations',
    label: 'Current role focus',
    description: 'Getting familiar with orchestration and configuration consistency across network environments.',
    items: ['Cisco NSO', 'SD-WAN', 'Data-center networking', 'Configuration consistency'],
  },
  {
    icon: Network,
    title: 'Distributed systems',
    label: 'Design study',
    description: 'Reasoning about communication, state, load, and partial failure.',
    items: ['Event-driven design', 'Consistency', 'Idempotency', 'Retries & backoff', 'Queues & streams'],
  },
  {
    icon: Compass,
    title: 'Architecture & scale',
    label: 'Design study',
    description: 'Comparing options against reliability, security, cost, and operability.',
    items: ['Capacity planning', 'Caching', 'Rate limiting', 'SLOs & error budgets', 'Disaster recovery'],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-14 max-w-3xl">
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">What I work with and what I&apos;m learning</p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">The tools I use, and the ideas I&apos;m exploring next.</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            I&apos;ve grouped hands-on portfolio work separately from the design topics I&apos;m developing through
            architecture exercises, so you can see where I&apos;ve built and where I&apos;m learning.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {groups.map((group, index) => {
            const Icon = group.icon
            return (
              <motion.article key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06, duration: 0.5 }} viewport={{ once: true }} className="rounded-xl border border-border bg-muted/20 p-6 transition hover:border-primary/30 hover:bg-muted/30">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="inline-flex rounded-lg bg-primary/10 p-3 text-primary"><Icon className="h-5 w-5" /></div>
                  <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{group.label}</span>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{group.title}</h3>
                <p className="mb-5 min-h-10 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => <span key={item} className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground">{item}</span>)}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
