import { C, E, FULL } from './data/config.js'

export function downloadCalendar() {
  const f = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const t = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT',
    'UID:' + E.id + '@wedding', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(E.start), 'DTEND:' + f(E.end),
    'SUMMARY:Nikkah Ceremony - ' + C.bride + ' & ' + C.groom,
    'LOCATION:' + FULL.replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' }))
  a.download = E.id + '.ics'
  a.click()
}

export async function shareInvite(notify) {
  const d = {
    title: document.title,
    text: `${C.host} invite you to the Nikkah ceremony of ${C.bride} & ${C.groom}`,
    url: location.href,
  }
  try {
    if (navigator.share) await navigator.share(d)
    else {
      await navigator.clipboard.writeText(location.href)
      notify('Link copied')
    }
  } catch (e) { /* cancelled */ }
}

export async function copyAddress(notify) {
  try {
    await navigator.clipboard.writeText(FULL)
    notify('Address copied')
  } catch (e) {
    notify(FULL)
  }
}
