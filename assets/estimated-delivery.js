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

if (globalThis.customElements && !customElements.get('estimated-delivery')) {
  const STORAGE_KEY = 'rpg-ed-region';
  let chosenRegion = null; // wybor w obrebie strony, gdy localStorage jest niedostepny (Safari prywatne)

  const storedRegion = () => {
    if (chosenRegion) return chosenRegion;
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  };
  const toRange = (value) => (value || '').split(',').map(Number);

  // Atrybut koszyka dla obslugi (widoczny w zamowieniu), zawsze po angielsku
  const CART_ATTRIBUTE = 'Estimated delivery';
  const REGION_NAMES = { us: 'USA & Canada', eu: 'European Union', uk: 'UK & Switzerland', row: 'Rest of the world' };
  let latestAttribute = null;
  let attributeQueue = Promise.resolve();

  /** <estimated-delivery data-region data-locale data-production data-us data-eu data-uk data-row> */
  class EstimatedDelivery extends HTMLElement {
    #abort;

    connectedCallback() {
      this.#abort = new AbortController();
      const { signal } = this.#abort;
      const toggle = this.querySelector('[data-ed="toggle"]');
      const picker = this.querySelector('[data-ed="picker"]');

      document.addEventListener('ed:region-change', () => this.render(), { signal });
      toggle?.addEventListener(
        'click',
        () => {
          const open = picker.hidden;
          picker.hidden = !open;
          toggle.setAttribute('aria-expanded', String(open));
        },
        { signal }
      );
      picker?.addEventListener(
        'change',
        (event) => {
          const region = resolveRegion(event.target.value, this.dataset.region);
          chosenRegion = region;
          try {
            localStorage.setItem(STORAGE_KEY, region);
          } catch {}
          document.dispatchEvent(new CustomEvent('ed:region-change', { detail: { region } }));
        },
        { signal }
      );
      this.render();
    }

    disconnectedCallback() {
      this.#abort?.abort();
    }

    render() {
      const { dataset } = this;
      const region = resolveRegion(storedRegion(), dataset.region);
      const now = new Date();
      const dates = estimate(now, toRange(dataset.production), toRange(dataset[region]));
      this.hidden = !dates;
      if (!dates) return;

      const locale = dataset.locale || document.documentElement.lang || 'en';
      const text = {
        arrive: formatRange(dates.arriveFrom, dates.arriveTo, locale),
        ship: formatRange(dates.shipFrom, dates.shipTo, locale),
        today: formatRange(now, now, locale),
      };
      for (const element of this.querySelectorAll('[data-ed]')) {
        if (Object.hasOwn(text, element.dataset.ed)) element.textContent = text[element.dataset.ed];
      }
      const name = this.querySelector('[data-ed="region-name"]');
      for (const input of this.querySelectorAll('[data-ed="picker"] input')) {
        input.checked = input.value === region;
        if (input.checked && name) name.textContent = input.labels[0]?.textContent.trim() ?? '';
      }
      if (dataset.mode === 'cart') this.#saveCartAttribute(dates, region);
    }

    /** Zapis zakresu do atrybutu koszyka, gdy rozni sie od zapisanego; zapisy ida po kolei, wygrywa ostatni wybor. */
    #saveCartAttribute(dates, region) {
      const value = `${formatRange(dates.arriveFrom, dates.arriveTo, 'en')} (${REGION_NAMES[region]})`;
      if (value === latestAttribute || (latestAttribute === null && value === this.dataset.saved)) return;
      latestAttribute = value;
      attributeQueue = attributeQueue.then(async () => {
        if (value !== latestAttribute) return; // nowszy wybor czeka w kolejce
        try {
          const response = await fetch(`${window.Shopify?.routes?.root ?? '/'}cart/update.js`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ attributes: { [CART_ATTRIBUTE]: value } }),
          });
          if (!response.ok) throw new Error(String(response.status));
          this.dataset.saved = value;
        } catch {
          if (value === latestAttribute) latestAttribute = null; // blad sieci: koszyk dziala dalej, ponowimy przy kolejnym renderze
        }
      });
    }
  }

  customElements.define('estimated-delivery', EstimatedDelivery);
}
