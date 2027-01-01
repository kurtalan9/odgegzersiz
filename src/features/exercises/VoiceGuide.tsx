import { Volume2, VolumeX } from 'lucide-react'
import { saveSettings } from '../../data/repo'
import type { Settings } from '../../domain/schemas'
import { speak, stopSpeaking, voiceStatus } from '../../services/sound'

/** Açma dokunuşu aynı zamanda iOS'ta sesli okumayı açar; bu yüzden hemen konuşur. */
export function VoiceGuideToggle({ settings, label }: { settings: Settings; label: string }) {
  if (voiceStatus() === 'unsupported') return null
  const isOn = settings.voiceGuide
  const toggle = () => {
    if (isOn) stopSpeaking()
    else speak('Sesli yönlendirme açık.')
    void saveSettings({ voiceGuide: !isOn })
  }
  const Icon = isOn ? Volume2 : VolumeX
  return <button type="button" aria-pressed={isOn} className={`btn ${isOn ? 'bg-voice text-on-tone' : 'btn-line'}`} onClick={toggle}><Icon aria-hidden size={20} />{label}: {isOn ? 'açık' : 'kapalı'}</button>
}
