import '@fontsource-variable/bricolage-grotesque/wght.css'
import '@fontsource-variable/literata/wght.css'
import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { router } from './app/router'
import { importLegacy, readLegacyStorage } from './data/repo'
import { dayKey } from './domain/day'
import { askPersistence } from './services/device'

const root = document.getElementById('root')
if (!root) throw new Error('#root bulunamadı')
const app = createRoot(root)
const start = () => app.render(<StrictMode><RouterProvider router={router} /></StrictMode>)

// Eski ilerleme taşınamasa da uygulama açılır; sonraki açılışta yeniden denenir.
importLegacy(readLegacyStorage(), dayKey(new Date()))
  .catch((error: unknown) => console.error('Eski ilerleme taşınamadı', error))
  .finally(start)
askPersistence().catch((error: unknown) => console.error('Kalıcı depolama istenemedi', error))
