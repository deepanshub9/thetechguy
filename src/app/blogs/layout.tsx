import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Engineering Notes',
  description: 'Writing about cloud infrastructure, DevOps, reliability, and software engineering.',
  alternates: { canonical: '/blogs/' },
}

export default function BlogsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
