import dynamic from 'next/dynamic'

const ClientShell = dynamic(
  () => import('@/components/client-shell'),
  { ssr: false, loading: () => null }
)

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <ClientShell>{children}</ClientShell>
}
