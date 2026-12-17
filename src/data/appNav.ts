// Screens and menus of the logged-in areas (design preview, see site.prototype).
export const screens = {
  bookoptions: { title: 'Termin online buchen', need: 'visitor customer admin' },
  book: { title: 'Termin bestätigen', need: 'visitor customer admin' },
  vouchers: { title: 'Gutschein schenken', need: 'visitor customer admin' },
  account: { title: 'Mein Konto', need: 'visitor customer admin' },
  bookings: { title: 'Meine Termine', need: 'visitor customer admin' },
  'auto-login': { title: 'Login-Link abgelaufen', need: 'visitor customer admin' },
  admin: { title: 'Heute', need: 'admin' },
  bookingList: { title: 'Buchungsliste', need: 'admin' },
  clientList: { title: 'Kundenliste', need: 'admin' },
  journal: { title: 'Journal', need: 'admin' },
  drawingBoard: { title: 'Medizinische Zeichnung', need: 'admin' },
  operationPlan: { title: 'Einsatzplan', need: 'admin' },
  absences: { title: 'Abwesenheiten', need: 'admin' },
  todo: { title: 'Aufgaben', need: 'admin' },
  performance: { title: 'Leistungsbericht', need: 'admin' },
  cashRegister: { title: 'Bargeldkasse', need: 'admin' },
  voucherManagement: { title: 'Gutscheine', need: 'admin' },
  activeRoles: { title: 'Aktive Rolle', need: 'admin' },
} as const;
export type Screen = keyof typeof screens;

export const customerNav = [
  { href: '/bookings', label: 'Meine Termine' },
  { href: '/account', label: 'Mein Konto' },
];

const item = (s: Screen, icon: 'sun' | 'calendar' | 'users' | 'list' | 'calendarOff' | 'banknote' | 'gift' | 'chart' | 'clock', count?: number) =>
  ({ href: `/${s}`, label: screens[s].title, icon, count });

export const adminGroups = [
  { label: 'Praxis', items: [item('admin', 'sun'), item('bookingList', 'calendar'), item('clientList', 'users'), item('todo', 'list', 3)] },
  { label: 'Planung', items: [item('operationPlan', 'clock'), item('absences', 'calendarOff')] },
  { label: 'Finanzen', items: [item('cashRegister', 'banknote'), item('voucherManagement', 'gift'), item('performance', 'chart')] },
];
