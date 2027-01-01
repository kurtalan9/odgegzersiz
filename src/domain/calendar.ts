/** Her gün tekrarlanan takvim hatırlatması (RFC 5545). Sunucusuz uygulamada anlık bildirim gönderilemez. */
const pad = (n: number) => String(n).padStart(2, '0')
export function reminderIcs(day: string, hour: number, minute: number, minutes: number, stamp: Date): string {
  const date = day.replaceAll('-', '')
  const utc = stamp.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ODG Egzersiz//TR', 'BEGIN:VEVENT', 'UID:gunluk@odgegzersiz', `DTSTAMP:${utc}`,
    `DTSTART:${date}T${pad(hour)}${pad(minute)}00`, `DURATION:PT${minutes}M`, 'RRULE:FREQ=DAILY', 'SUMMARY:ODG Egzersiz: günlük çalışma',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Günlük çalışma zamanı', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')
}
