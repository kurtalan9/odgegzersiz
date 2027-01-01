import { useEffect } from 'react'
import { useSettings } from '../data/hooks'

const THEME_COLORS = { dark: '#0e1a1f', light: '#e9f0ef' } as const
export function useAppearance() {
  const settings = useSettings()
  const theme = settings?.theme ?? 'dark'
  const size = settings?.textSize ?? 'normal'
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.size = size
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
  }, [theme, size])
}
