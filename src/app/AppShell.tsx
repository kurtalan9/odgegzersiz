import { AudioLines, BookOpenText, Repeat2, Sun, UserRound } from 'lucide-react'
import { NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useAppearance } from './appearance'

const TABS = [
  { to: '/', label: 'Bugün', icon: Sun },
  { to: '/diksiyon', label: 'Diksiyon', icon: AudioLines },
  { to: '/okuma', label: 'Okuma', icon: BookOpenText },
  { to: '/tekrar', label: 'Tekrar', icon: Repeat2 },
  { to: '/profil', label: 'Profil', icon: UserRound },
] as const

/** Görünüm ayarı sekmesiz ekranlarda da geçerli olsun diye en üstte uygulanır. */
export function Root() {
  useAppearance()
  return <><Outlet /><ScrollRestoration /></>
}
export function AppShell() {
  const { pathname } = useLocation()
  return (
    <div className="app-min wide:grid wide:grid-cols-[13.5rem_minmax(0,1fr)]">
      <nav aria-label="Ana menü" className="tab-bar wide:sticky wide:inset-auto wide:top-0 wide:h-dvh wide:border-t-0 wide:border-r wide:px-3 wide:pt-[calc(1.25rem+env(safe-area-inset-top))]">
        <p className="mb-6 hidden px-3 text-2xl font-bold wide:block">ODG Egzersiz</p>
        <ul className="grid grid-cols-5 wide:grid-cols-1 wide:gap-1">
          {TABS.map(({ to, label, icon: Icon }) => {
            const isActive = pathname === to
            return (
              <li key={to}>
                <NavLink to={to} aria-current={isActive ? 'page' : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs wide:min-h-12 wide:flex-row wide:justify-start wide:gap-3 wide:rounded-full wide:px-4 wide:text-base ${isActive ? 'font-bold text-text wide:bg-raised' : 'text-muted'}`}>
                  <Icon aria-hidden size={22} strokeWidth={isActive ? 2.5 : 2} />{label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="pb-[calc(5rem+env(safe-area-inset-bottom))] wide:pb-8"><Outlet /></div>
    </div>
  )
}
