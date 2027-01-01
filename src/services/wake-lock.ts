import { useEffect } from 'react'

/** Alıştırma sırasında ekranın kararmasını önler. Desteklenmiyorsa sessizce geçilir; çalışmayı etkilemez. */
export function useWakeLock(): void {
  useEffect(() => {
    let lock: WakeLockSentinel | null = null
    let isActive = true
    const request = () => {
      if (document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return
      navigator.wakeLock.request('screen').then((next) => {
        if (isActive) lock = next
        else void next.release()
      }, () => undefined)
    }
    request()
    document.addEventListener('visibilitychange', request)
    return () => {
      isActive = false
      document.removeEventListener('visibilitychange', request)
      void lock?.release()
    }
  }, [])
}
