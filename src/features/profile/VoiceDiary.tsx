import { Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { db, type RecordingRow } from '../../data/db'
import { useRecordings } from '../../data/hooks'

function Entry({ row }: { row: RecordingRow }) {
  const [url, setUrl] = useState('')
  const [isAsking, setAsking] = useState(false)
  useEffect(() => {
    const next = URL.createObjectURL(new Blob([row.bytes], { type: row.type }))
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [row])
  return (
    <li className="grid gap-2 border-b border-line py-3">
      <div className="flex items-center justify-between gap-2">
        <span><strong>{row.title}</strong><br /><span className="text-sm text-muted">{row.day.split('-').reverse().join('.')}</span></span>
        {isAsking
          ? <button type="button" className="btn btn-line text-warn" onClick={() => { if (row.id !== undefined) void db.recordings.delete(row.id) }}>Silinsin mi?</button>
          : <button type="button" className="icon-btn text-muted" aria-label={`${row.title} kaydını sil`} onClick={() => setAsking(true)}><Trash2 aria-hidden size={20} /></button>}
      </div>
      {url && <audio controls preload="metadata" src={url} className="w-full"><track kind="captions" /></audio>}
    </li>
  )
}
export function VoiceDiary() {
  const rows = useRecordings()
  return (
    <section>
      <h2 className="text-2xl">Ses günlüğü</h2>
      <p className="text-muted">{rows?.length ? 'İlk kaydınla sonuncuyu karşılaştır. En çok 20 kayıt tutulur, ilk kayıt hep kalır.' : 'Alıştırmada kaydettiğin sesi günlüğe koyarsan gelişimini buradan dinlersin.'}</p>
      <ul>{rows?.map((r) => <Entry key={r.id} row={r} />)}</ul>
    </section>
  )
}
