import { useRouteError } from 'react-router'

function goHome() {
  location.hash = '#/'
  location.reload()
}
export function ErrorPage() {
  const error = useRouteError()
  return (
    <main className="mx-auto grid min-h-dvh max-w-md content-center gap-4 p-6">
      <h1 className="text-3xl">Bu ekran açılamadı</h1>
      <p className="text-muted">İlerlemen cihazında duruyor. Ana sayfaya dönüp yeniden dene.</p>
      <p className="text-sm text-muted">Ayrıntı: {error instanceof Error ? error.message : 'bilinmeyen hata'}</p>
      <button type="button" className="btn btn-main" onClick={goHome}>Ana sayfaya dön</button>
    </main>
  )
}
