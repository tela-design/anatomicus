// Made-up example rows so the screens can be judged. No real people, nothing is stored.
export const customers = [
  { name: 'Anna Muster', age: 34, mail: 'anna.muster@example.com', phone: '079 000 00 01', lang: 'DE', town: 'Glattbrugg', since: '12.03.2025', future: 2, past: 9, cancelled: 1, next: 'Heute, 10:00' },
  { name: 'Jonas Beispiel', age: 47, mail: 'jonas.beispiel@example.com', phone: '079 000 00 02', lang: 'DE', town: 'Opfikon', since: '03.09.2025', future: 1, past: 4, cancelled: 0, next: 'Heute, 14:30' },
  { name: 'Lea Vorlage', age: 29, mail: 'lea.vorlage@example.com', phone: '079 000 00 03', lang: 'EN', town: 'Zürich', since: '21.01.2026', future: 3, past: 2, cancelled: 0, next: 'Morgen, 09:30' },
  { name: 'Marco Probe', age: 52, mail: 'marco.probe@example.com', phone: '079 000 00 04', lang: 'IT', town: 'Wallisellen', since: '15.06.2026', future: 0, past: 6, cancelled: 2, next: '–' },
];

export const appointments = [
  { day: 'Mi, 16.12.2026', from: '10:00', to: '10:55', min: 55, chf: 140, therapy: 'Klassische Massage', who: 'Anna Muster', status: 'Bezahlt', tone: 'badge-good' },
  { day: 'Mi, 16.12.2026', from: '14:30', to: '15:55', min: 85, chf: 215, therapy: 'Triggerpunkttherapie', who: 'Jonas Beispiel', status: 'Bevorstehende Therapie', tone: '' },
  { day: 'Do, 17.12.2026', from: '09:30', to: '09:55', min: 25, chf: 75, therapy: 'Kopfschmerztherapie', who: 'Lea Vorlage', status: 'Bevorstehende Therapie', tone: '' },
  { day: 'Do, 17.12.2026', from: '11:00', to: '11:55', min: 55, chf: 140, therapy: 'Sportmassage', who: 'Marco Probe', status: 'Zahlung offen', tone: 'badge-warn' },
  { day: 'Fr, 18.12.2026', from: '16:00', to: '16:55', min: 55, chf: 140, therapy: 'Faszientherapie', who: 'Anna Muster', status: 'Storniert', tone: 'badge-bad' },
];

export const slots = [
  { day: 'Mi 16.12.', times: ['11:30', '13:00', '17:30'] },
  { day: 'Do 17.12.', times: ['10:00', '13:30', '15:00', '18:00'] },
  { day: 'Fr 18.12.', times: ['09:30', '12:00'] },
  { day: 'Sa 19.12.', times: ['09:30', '10:30', '14:00', '16:30'] },
  { day: 'Mo 21.12.', times: ['11:00', '14:30', '18:30'] },
];

/** Position of a time on the 20-slat day that starts at 09:30. */
export const slot = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return (h * 60 + m - 570) / 30;
};
