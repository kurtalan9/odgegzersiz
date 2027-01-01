import { Share } from 'lucide-react'
import { saveSettings } from '../../data/repo'

export function InstallGuide({ canDismiss = true }: { canDismiss?: boolean }) {
  return (
    <section className="grid gap-3 rounded-2xl border-2 border-text p-4">
      <h2 className="text-2xl">Önce Ana Ekrana ekle</h2>
      <ol className="grid list-decimal gap-1 pl-5">
        <li>Safari'de <Share aria-hidden size={18} className="inline align-text-bottom" /> <strong>Paylaş</strong> düğmesine dokun.</li>
        <li><strong>Ana Ekrana Ekle</strong> seçeneğini seç.</li>
        <li>Uygulamayı artık ana ekrandaki simgeden aç.</li>
      </ol>
      <p className="text-sm text-muted">Safari, bir süre açılmayan sitelerin verisini silebilir. Ana ekrandaki uygulamanın verisi ayrıdır: burada ilerlediysen Profil'den yedek indir, simgeden açınca geri yükle.</p>
      {canDismiss && <button type="button" className="btn btn-soft justify-self-start" onClick={() => void saveSettings({ installGuideSeen: true })}>Anladım</button>}
    </section>
  )
}
