/** Metronom vuruşu ve cihazın Türkçe sesi. İkisi de ilk kez dokunma olayında çağrılmalıdır. */
let context: AudioContext | null = null

export function unlockSound(): void {
  if (typeof AudioContext === 'undefined') return
  context ??= new AudioContext()
  if (context.state !== 'running') void context.resume().catch(() => undefined)
}
export function tick(isAccent = false): void {
  // Arama ya da arka plan sesi durdurur; sıradaki vuruşta geri açmayı dene.
  if (context && context.state !== 'running') void context.resume().catch(() => undefined)
  if (context?.state !== 'running') return
  const at = context.currentTime
  const osc = context.createOscillator()
  const gain = context.createGain()
  osc.type = 'triangle'
  osc.frequency.value = isAccent ? 1180 : 820
  gain.gain.setValueAtTime(0.18, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.05)
  osc.connect(gain).connect(context.destination)
  osc.start(at)
  osc.stop(at + 0.06)
}

/** Safari çöp toplamasın diye etkin okuma burada tutulur. */
let active: SpeechSynthesisUtterance | null = null
const synth = (): SpeechSynthesis | null =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null

export type VoiceStatus = 'ready' | 'missing' | 'unsupported'
const turkish = () => synth()?.getVoices().filter((v) => v.lang.toLowerCase().startsWith('tr')) ?? []
/** Ses listesi boşsa "yok" denmez; Safari listeyi geç doldurur. */
export function voiceStatus(): VoiceStatus {
  const s = synth()
  if (!s) return 'unsupported'
  return s.getVoices().length > 0 && turkish().length === 0 ? 'missing' : 'ready'
}
export function speak(text: string, rate = 0.95): void {
  const s = synth()
  if (!s) return
  s.cancel()
  const utterance = new SpeechSynthesisUtterance(text.replace(/[<>|*‿↗↘]/g, ' '))
  const voices = turkish()
  const voice = voices.find((v) => v.localService) ?? voices[0]
  utterance.lang = 'tr-TR'
  utterance.rate = rate
  if (voice) utterance.voice = voice
  active = utterance
  utterance.onend = () => { if (active === utterance) active = null }
  s.speak(utterance)
}
export const stopSpeaking = (): void => synth()?.cancel()
