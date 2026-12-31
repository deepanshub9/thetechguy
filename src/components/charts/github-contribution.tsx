import Link from 'next/link'
import { ArrowUpRight, Github } from 'lucide-react'

interface GitHubContributionProps {
  username: string
}

export function GitHubContribution({ username }: GitHubContributionProps) {
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-border bg-muted/20 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="rounded-xl bg-primary/10 p-3 text-primary"><Github className="h-5 w-5" /></span>
        <div>
          <h4 className="font-semibold text-foreground">My public GitHub activity</h4>
          <p className="mt-1 max-w-prose text-sm leading-6 text-muted-foreground">Browse my repositories, recent work, and contribution history on GitHub.</p>
        </div>
      </div>
      <Link href={`https://github.com/${username}?tab=overview`} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary/80">
        View GitHub <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  )
}
