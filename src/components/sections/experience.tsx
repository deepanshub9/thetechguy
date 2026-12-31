import { Network, Cloud } from 'lucide-react'

const roles = [
  {
    company: 'Cisco',
    period: 'Nov 2026 — Present',
    area: 'Network engineering · current focus',
    detail: 'I joined recently and am getting familiar with NSO-related service orchestration and SD-WAN. My current work also involves checking configuration consistency across data-center environments.',
    icon: Network,
    current: true,
  },
  {
    company: 'Central Bank of Ireland',
    period: 'Through Nov 2026',
    area: 'Cloud and DevOps engineering',
    detail: 'Earlier work in a regulated financial environment, focused on cloud platforms, infrastructure automation, and reliable delivery practices.',
    icon: Cloud,
    current: false,
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl animate-fade-in">
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-primary">Experience</p>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">A short view of my path so far.</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">I recently moved from cloud and DevOps work into network engineering. Here&apos;s what I&apos;m focused on now and where I&apos;ve been building experience.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <article key={role.company} className="rounded-2xl border border-border bg-muted/20 p-6 transition duration-200 hover:border-primary/30 sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${role.current ? 'border-primary/25 bg-primary/5 text-primary' : 'border-border bg-background text-muted-foreground'}`}>
                    <span className={`h-2 w-2 rounded-full ${role.current ? 'bg-emerald-500' : 'bg-muted-foreground/50'}`} />
                    {role.current ? 'Current role' : 'Previous role'}
                  </span>
                  <span className="text-sm text-muted-foreground">{role.period}</span>
                </div>
                <div className="mb-3 flex items-start gap-4">
                  <span className="mt-0.5 rounded-xl bg-primary/10 p-3 text-primary"><Icon className="h-5 w-5" /></span>
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground">{role.company}</h3>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">{role.area}</p>
                  </div>
                </div>
                <p className="mt-5 max-w-prose text-base leading-7 text-muted-foreground">{role.detail}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

