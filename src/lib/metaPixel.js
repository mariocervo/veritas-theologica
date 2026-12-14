// src/lib/metaPixel.js
// Substitua 'SEU_PIXEL_ID_AQUI' quando tiver um Pixel válido liberado
const PIXEL_ID = 'SEU_PIXEL_ID_AQUI';

let initialized = false;

export function initMetaPixel() {
  if (
    !PIXEL_ID ||
    PIXEL_ID === 'SEU_PIXEL_ID_AQUI' ||
    initialized ||
    typeof window === 'undefined'
  ) {
    return;
  }

  if (!window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('init', PIXEL_ID);
  }

  initialized = true;
}

export function track(eventName, data = {}) {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, data);
  } else {
    console.log(`[Meta Pixel - modo seguro] Evento: ${eventName}`, data);
  }
}

export function trackCustom(eventName, data = {}) {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', eventName, data);
  }
}