// Estimated delivery: daty doreczenia wg regionu (blok estimated-delivery, linia w koszyku).
// Czasy w dniach roboczych przychodza z ustawien motywu (snippet estimated-delivery-data).

const REGIONS = ['us', 'eu', 'uk', 'row'];

/** Dodaje n dni roboczych (pon-pt) do daty, bez godzin. */
export function addBusinessDays(from, n) {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (n > 0) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() % 6) n--;
  }
  return date;
}

const isRange = ([min, max]) => Number.isInteger(min) && Number.isInteger(max) && min > 0 && min <= max;

/** Daty nadania i doreczenia; null, gdy czasy sa puste, zerowe albo min > max. */
export function estimate(now, production, transit) {
  if (!isRange(production) || !isRange(transit)) return null;
  const shipFrom = addBusinessDays(now, production[0]);
  const shipTo = addBusinessDays(now, production[1]);
  return {
    shipFrom,
    shipTo,
    arriveFrom: addBusinessDays(shipFrom, transit[0]),
    arriveTo: addBusinessDays(shipTo, transit[1]),
  };
}

/** "Dec 21 - Jan 6" w jezyku strony; jedna data, gdy dni sa te same. */
export function formatRange(a, b, locale) {
  const format = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' });
  return a.getTime() === b.getTime() ? format.format(a) : `${format.format(a)} - ${format.format(b)}`;
}

/** Zapamietany region, gdy znany; inaczej region z kraju; inaczej reszta swiata. */
export function resolveRegion(stored, fallback) {
  if (REGIONS.includes(stored)) return stored;
  return REGIONS.includes(fallback) ? fallback : 'row';
}
