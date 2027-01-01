import { analyze, type VoiceReport } from '../domain/recording'

const TYPES = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'] as const
export const canRecord = (): boolean => typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia
export interface ActiveRecording { stop: () => Promise<Blob>; cancel: () => void }

/** Ses yalnızca bu cihazda kalır, hiçbir yere gönderilmez. */
export async function startRecording(): Promise<ActiveRecording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const release = () => { for (const track of stream.getTracks()) track.stop() }
  try {
    const mimeType = TYPES.find((t) => MediaRecorder.isTypeSupported(t))
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : {})
    const parts: Blob[] = []
    recorder.ondataavailable = (e) => { if (e.data.size > 0) parts.push(e.data) }
    const finished = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => { release(); resolve(new Blob(parts, { type: recorder.mimeType || mimeType || 'audio/mp4' })) }
      recorder.onerror = () => { release(); reject(new Error('Kayıt yarıda kesildi')) }
    })
    finished.catch(() => undefined)
    recorder.start()
    const stop = () => { if (recorder.state !== 'inactive') recorder.stop() }
    return { stop: () => { stop(); return finished }, cancel: () => { stop(); release() } }
  } catch (error) {
    release()
    throw error
  }
}
export async function measure(blob: Blob, syllables: number): Promise<VoiceReport> {
  const context = new AudioContext()
  try {
    const buffer = await context.decodeAudioData(await blob.arrayBuffer())
    return analyze(buffer.getChannelData(0), buffer.sampleRate, syllables)
  } finally {
    void context.close()
  }
}
export function recordingError(error: unknown): string {
  const name = error instanceof DOMException ? error.name : ''
  if (name === 'NotAllowedError') return 'Mikrofon izni verilmedi. Alıştırmayı kayıtsız da yapabilirsin; izni cihaz ayarlarından açabilirsin.'
  if (name === 'NotFoundError') return 'Mikrofon bulunamadı.'
  return 'Kayıt başlatılamadı. Alıştırmayı kayıtsız sürdürebilirsin.'
}
