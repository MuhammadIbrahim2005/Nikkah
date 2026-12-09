/* ============ EDIT YOUR DETAILS HERE ============ */
export const C = {
  host: 'Mr. & Mrs. Dr. Sher Afgun Khan',
  bride: 'Zainab Muhammad',
  groom: 'Abdul Qadeer Khan',
  brideShort: 'Zainab',
  groomShort: 'Abdul Qadeer',
  credit: 'MuhammadIbrahim',
  musicUrl: '', // optional .mp3 link; blank = built-in soft melody
  event: {
    id: 'nikkah',
    title: 'Nikkah',
    weekday: 'Thursday',
    day: '24',
    month: 'December',
    year: '2026',
    dateText: 'Thursday, 24 December 2026',
    arrival: '12:00 PM',
    lunch: '1:00 PM',
    venue: 'La Sortie',
    address: 'Naval Anchorage Club Islamabad',
    mapQuery: 'La Sortie Naval Anchorage Club Islamabad',
    start: '2026-12-24T12:00:00+05:00',
    end: '2026-12-24T16:00:00+05:00',
  },
}
/* ================================================= */

export const E = C.event
export const FULL = `${E.venue}, ${E.address}`
export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(E.mapQuery)
