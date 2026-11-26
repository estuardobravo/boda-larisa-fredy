/** Links de Google Maps y Waze a partir de un lugar de la configuración. */
export function urlMaps(l) {
  if (l.mapsUrl) return l.mapsUrl;
  const p = new URLSearchParams({ api: '1', query: `${l.nombre}, ${l.direccion}` });
  if (l.placeId) p.set('query_place_id', l.placeId);
  return `https://www.google.com/maps/search/?${p}`;
}

export function urlWaze(l) {
  if (l.lat && l.lng) return `https://waze.com/ul?ll=${l.lat},${l.lng}&navigate=yes`;
  return `https://waze.com/ul?q=${encodeURIComponent(`${l.nombre}, ${l.direccion}`)}&navigate=yes`;
}

/** Link para llamar: quita espacios del número. */
export const urlTel = tel => `tel:${tel.replace(/\s+/g, '')}`;
