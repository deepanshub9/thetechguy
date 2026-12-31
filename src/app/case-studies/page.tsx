import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Activity, ShieldCheck, Scale } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Platform & SRE Architecture Case Studies',
  description: 'Three original design exercises covering event-driven reliability, GitOps delivery, and network configuration consistency.',
  alternates: { canonical: '/case-studies/' },
}

const caseStudies = [
  {
    id: 'event-processing',
    number: '01',
    title: 'Reliable event processing',
    subtitle: 'Accept work quickly, then process it safely in the background.',
    problem: 'An order request needs to trigger several slower tasks. A dependency can time out, a message can be delivered twice, and the user still needs a clear answer about what happened.',
    flow: ['Client', 'API edge', 'Order service', 'Database + outbox', 'Event broker', 'Idempotent workers'],
    decisions: [
      { title: 'Commit before publish', detail: 'Write the order and an outbox event in one database transaction. A relay publishes the event, so a process crash cannot leave a saved order with no event to process.' },
      { title: 'Assume messages can repeat', detail: 'Use an idempotency key at the API and idempotent consumers at the worker. Treat delivery as at-least-once and make repeated work safe.' },
      { title: 'Bound retries', detail: 'Retry transient failures with backoff and jitter. After a small, defined number of attempts, move the event to a dead-letter path for investigation and controlled replay.' },
    ],
    tradeoff: 'The request can return “accepted” before every downstream task finishes. That keeps the API responsive, but the product needs a pending state and a way to show eventual completion or failure.',
    signals: ['API p95 latency', 'Outbox publication lag', 'Queue age', 'Retry and dead-letter counts'],
    buildingBlocks: ['API gateway', 'Relational store', 'Transactional outbox', 'Message broker', 'OpenTelemetry'],
    icon: Activity,
  },
  {
    id: 'gitops-platform',
    number: '02',
    title: 'GitOps platform delivery',
    subtitle: 'Make a release traceable from source change through rollback.',
    problem: 'Teams need a repeatable way to build and promote services across environments without long-lived cloud credentials or manual configuration drift.',
    flow: ['Source change', 'CI checks', 'Image registry', 'Environment config', 'GitOps controller', 'Kubernetes'],
    decisions: [
      { title: 'Build once, promote by digest', detail: 'Build and scan an immutable image once. Promote the same digest through environments so production runs the artifact that passed earlier checks.' },
      { title: 'Use short-lived identity', detail: 'Let CI request narrowly scoped, short-lived credentials through workload identity. Keep application secrets in a managed secret store and out of Git.' },
      { title: 'Make rollback a normal change', detail: 'Let the Git repository describe the desired environment state. A revert restores a known image digest, while the controller reports whether the cluster converged.' },
    ],
    tradeoff: 'GitOps adds a reconciliation layer and requires teams to understand desired versus observed state. In return, changes are reviewable, repeatable, and easier to audit.',
    signals: ['Deployment lead time', 'Reconciliation health', 'Change failure rate', 'Service SLO and error budget'],
    buildingBlocks: ['GitHub Actions', 'Container registry', 'Argo CD', 'Kubernetes', 'Policy and image scanning'],
    icon: ShieldCheck,
  },
  {
    id: 'network-consistency',
    number: '03',
    title: 'Network configuration consistency',
    subtitle: 'Compare intended and observed network state before proposing a change.',
    problem: 'Across multiple data-center environments, operators need to see whether device configuration matches an approved source of truth. Stale inventory, partial reads, and inconsistent formatting can create misleading drift reports.',
    flow: ['Inventory + intent', 'Read-only collection', 'Normalize snapshots', 'Compare + classify', 'Review and approve', 'Audited change path'],
    decisions: [
      { title: 'Separate observe from change', detail: 'Start with read-only collection and reporting. Keep any future write path behind a separate permission boundary and an explicit human approval.' },
      { title: 'Normalize before diffing', detail: 'Canonicalize ordering and formatting, redact secrets, and compare meaningful configuration fields rather than raw text alone.' },
      { title: 'Show confidence and freshness', detail: 'Mark incomplete or stale device reads clearly. A missing response is an unknown state, not proof that the device is out of sync.' },
    ],
    tradeoff: 'A normalized model makes comparisons easier to understand, but it can hide details if the model is incomplete. Keep the raw snapshot available to authorized reviewers and version the normalization rules.',
    signals: ['Collection coverage', 'Snapshot age', 'Drift by severity', 'Failed or partial reads'],
    buildingBlocks: ['Inventory source', 'Read-only APIs or adapters', 'Configuration parser', 'Diff and policy engine', 'Audit log'],
    icon: Scale,
  },
]

function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <ol aria-label="Architecture flow" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step} className="flex min-h-20 items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-semibold text-primary">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-sm font-medium leading-5 text-foreground">{step}</span>
          {index < steps.length - 1 && <ArrowRight aria-hidden="true" className="ml-auto hidden h-4 w-4 shrink-0 text-muted-foreground xl:block" />}
        </li>
      ))}
    </ol>
  )
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/#case-studies" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>

        <header className="mb-12 max-w-4xl">
          <p className="mb-4 font-mono text-sm uppercase tracking-widest text-primary">2027 · Design studies</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">The design choices behind dependable platforms.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            I put these examples together to show how I reason about reliability, delivery, and network operations.
            They are independent portfolio exercises—not completed deployments or Cisco work—and use no internal
            company configurations or data.
          </p>
        </header>

        <div className="space-y-8">
          {caseStudies.map((study) => {
            const Icon = study.icon
            return (
              <article id={study.id} key={study.id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-muted/20">
                <div className="border-b border-border p-6 sm:p-8">
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm text-primary">CASE {study.number}</span>
                    <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">Design exercise</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="mt-1 rounded-xl bg-primary/10 p-3 text-primary"><Icon className="h-5 w-5" /></span>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{study.title}</h2>
                      <p className="mt-2 text-base text-muted-foreground">{study.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 p-6 sm:p-8">
                  <section aria-label={`${study.title} architecture flow`}>
                    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Request and control flow</h3>
                    <FlowDiagram steps={study.flow} />
                  </section>

                  <div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
                    <section>
                      <h3 className="mb-3 text-lg font-semibold text-foreground">The problem</h3>
                      <p className="text-sm leading-7 text-muted-foreground">{study.problem}</p>
                      <div className="mt-6 rounded-xl border border-border bg-background p-5">
                        <h4 className="mb-2 text-sm font-semibold text-foreground">Trade-off to explain</h4>
                        <p className="text-sm leading-6 text-muted-foreground">{study.tradeoff}</p>
                      </div>
                    </section>

                    <section>
                      <h3 className="mb-4 text-lg font-semibold text-foreground">Key design decisions</h3>
                      <div className="space-y-4">
                        {study.decisions.map((decision, index) => (
                          <div key={decision.title} className="flex gap-4 rounded-xl border border-border bg-background p-4 sm:p-5">
                            <span className="font-mono text-xs text-primary">0{index + 1}</span>
                            <div>
                              <h4 className="mb-1 font-semibold text-foreground">{decision.title}</h4>
                              <p className="text-sm leading-6 text-muted-foreground">{decision.detail}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <section className="rounded-xl border border-border bg-background p-5 sm:p-6">
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">What I would monitor</h3>
                      <ul className="flex flex-wrap gap-2">
                        {study.signals.map((signal) => <li key={signal} className="rounded-md bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">{signal}</li>)}
                      </ul>
                    </section>
                    <section className="rounded-xl border border-border bg-background p-5 sm:p-6">
                      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground">Possible building blocks</h3>
                      <ul className="flex flex-wrap gap-2">
                        {study.buildingBlocks.map((block) => <li key={block} className="rounded-md border border-border px-3 py-2 text-xs font-medium text-foreground">{block}</li>)}
                      </ul>
                    </section>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Have a question about one of these designs?</h2>
            <p className="mt-1 text-sm text-muted-foreground">I&apos;m happy to talk through the assumptions and trade-offs.</p>
          </div>
          <Link href="/#contact" className="inline-flex shrink-0 items-center gap-2 font-semibold text-primary transition hover:text-primary/80">Get in touch <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </main>
  )
}
