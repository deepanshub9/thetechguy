import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Engineering Projects',
  description: 'Hands-on cloud infrastructure, automation, CI/CD, and operations projects by Deepanshu Bhardwaj.',
  alternates: { canonical: '/projects/' },
}

export default function ProjectsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
