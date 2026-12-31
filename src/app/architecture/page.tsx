import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Activity, Network, ShieldCheck, Workflow } from 'lucide-react'

export const metadata: Metadata = {
  title: 'System Design & Architecture Practice',
  description: 'Architecture learning notes on distributed systems, resilience, observability, security, and platform engineering.',
  alternates: { canonical: '/architecture/' },
}

const designTopics = [
  {
    icon: Network,
    title: 'Distributed systems',
    points: ['Timeouts, retries, and backoff', 'Idempotency and duplicate handling', 'Consistency and partition trade-offs'],
  },
  {
    icon: Activity,
    title: 'Reliability engineering',
    points: ['SLIs, SLOs, and error budgets', 'Graceful degradation and load shedding', 'Recovery objectives and failure drills'],
  },
  {
    icon: ShieldCheck,
    title: 'Security boundaries',
    points: ['Identity and least privilege', 'Private service communication', 'Secrets, policy, and auditability'],
  },
  {
    icon: Workflow,
    title: 'Platform delivery',
    points: ['Build once and promote safely', 'GitOps and environment separation', 'Progressive delivery and rollback'],
  },
]

const flow = [
  { title: 'Client', detail: 'TLS · identity · request limits' },
  { title: 'API edge', detail: 'routing · validation · auth' },
  { title: 'Service', detail: 'domain rules · idempotency' },
  { title: 'Event bus', detail: 'durable async work · retries' },
  { title: 'Workers & data', detail: 'bounded concurrency · owned state' },
]

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>

        <section className="max-w-4xl pb-12 pt-6">
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-primary">2027 · System design practice</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">How I&apos;m learning to design reliable systems</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            These notes help me think through the choices behind a system: what happens when a
            dependency slows down, an event arrives twice, or a region is unavailable? These are
            learning designs; I&apos;ll add working implementations as I build them.
          </p>
        </section>

        <section aria-labelledby="reference-design-title" className="rounded-2xl border border-border bg-muted/20 p-5 sm:p-8">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">Reference design · cloud neutral</p>
              <h2 id="reference-design-title" className="text-2xl font-bold text-foreground sm:text-3xl">An asynchronous workload with clear ownership</h2>
            </div>
            <span className="w-fit rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">Design exercise</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {flow.map((step, index) => (
              <div key={step.title} className="relative rounded-xl border border-border bg-background p-4 transition duration-200 hover:-translate-y-0.5 hover:border-primary/30">
                <p className="mb-2 font-mono text-xs text-primary">0{index + 1}</p>
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.detail}</p>
                {index < flow.length - 1 && <ArrowRight aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-primary xl:block" />}
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <article className="rounded-xl border border-border bg-background p-5">
              <h3 className="mb-2 font-semibold text-foreground">Synchronous path</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">Authenticate and validate at the edge, then return a clear acceptance response. Keep the request path short and give every dependency a timeout.</p>
            </article>
            <article className="rounded-xl border border-border bg-background p-5">
              <h3 className="mb-2 font-semibold text-foreground">Asynchronous path</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">Persist work before acknowledging it. Make consumers idempotent, cap retries, isolate poison messages, and expose queue age as a health signal.</p>
            </article>
            <article className="rounded-xl border border-border bg-background p-5">
              <h3 className="mb-2 font-semibold text-foreground">Operational path</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">Trace requests across boundaries, alert on user-visible symptoms, and document how to restore service when a dependency or region fails.</p>
            </article>
          </div>
        </section>

        <section className="py-16">
          <div className="mb-8 max-w-2xl">
            <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">What I&apos;m developing</p>
            <h2 className="text-3xl font-bold text-foreground">Architecture is a set of decisions, not a tool list.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {designTopics.map((topic) => {
              const Icon = topic.icon
              return (
                <article key={topic.title} className="rounded-xl border border-border bg-background p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-lg bg-primary/10 p-2.5 text-primary"><Icon className="h-5 w-5" /></span>
                    <h3 className="text-xl font-semibold text-foreground">{topic.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {topic.points.map((point) => <li key={point} className="flex gap-2 text-sm text-muted-foreground"><span className="text-primary">—</span>{point}</li>)}
                  </ul>
                </article>
              )
            })}
          </div>
        </section>

        <section className="border-t border-border py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">Next step</p>
              <h2 className="text-2xl font-bold text-foreground">I&apos;m turning these designs into small, reviewable projects.</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">Each project will include a diagram, assumptions, failure modes, trade-offs, and a working implementation where practical.</p>
            </div>
            <Link href="/projects/" className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:bg-primary/90">
              View hands-on projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
