// One feature, one data set, shared by all five models. Injected into each
// variation so no model can drift from the others.
const DATA = {
  services: [
    { id: 'cut',   name: 'Haircut',    mins: 45, price: 40, words: ['cut', 'hair'] },
    { id: 'color', name: 'Color',      mins: 90, price: 95, words: ['color', 'colour', 'dye'] },
    { id: 'beard', name: 'Beard trim', mins: 20, price: 20, words: ['beard', 'trim'] }
  ],
  stylists: [
    { id: 'ana', name: 'Ana' },
    { id: 'ben', name: 'Ben' },
    { id: 'cy',  name: 'Cy' }
  ],
  days: [
    { id: 'tue', label: 'Tue 17' },
    { id: 'wed', label: 'Wed 18' },
    { id: 'thu', label: 'Thu 19' }
  ],
  times: ['9:00', '10:30', '13:00', '15:30'],
  open: {
    ana: ['tue-9:00', 'tue-13:00', 'wed-10:30', 'thu-15:30'],
    ben: ['tue-10:30', 'wed-9:00', 'wed-15:30', 'thu-13:00'],
    cy:  ['tue-15:30', 'wed-13:00', 'thu-9:00', 'thu-10:30']
  }
};
const byId = (list, id) => list.find(x => x.id === id);
const slotDay = s => s.split('-')[0];
const slotTime = s => s.split('-')[1];
const slotLabel = s => byId(DATA.days, slotDay(s)).label + ' at ' + slotTime(s);
const isOpen = (stylist, slot) => DATA.open[stylist].includes(slot);
const summary = b => byId(DATA.services, b.service).name + ' with ' +
  byId(DATA.stylists, b.stylist).name + ', ' + slotLabel(b.slot);
const ICON = {
  check: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  back: '<svg class="ic" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg class="ic" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  send: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
// The same confirmation in every model: the goal is identical.
function bookedHTML(b) {
  return '<div class="booked confirmed"><div class="badge">' + ICON.check + '</div>' +
    '<h2>Booked</h2><p class="sum">' + summary(b) + '</p>' +
    '<button data-reset>Book another</button></div>';
}
