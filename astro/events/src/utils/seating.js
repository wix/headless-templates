// Reserved seating. A seated event (isSeatedEvent) sells places on the organizer's seating map instead
// of ticket quantities. Each place belongs to a category that sells one ticket definition, so the
// place decides the ticket and its price. @wix/events-registration-core builds the places, the map's
// stock and selected places, the selection, the label parts, the reservation lines and the map's
// colors (the ones the organizer gave each category); this file holds the label copy.
import { getPlaceLabel } from '@wix/events-registration-core';

/** Places keyed by id: the id the viewer reports on a click (a whole table reports its first seat). */
export function placesById(places) {
  return Object.fromEntries(places.map((p) => [p.id, p]));
}

/** "Row 3" or "Table 2" for a bare number; a named row or table ("Balcony") as it is. */
const numbered = (word, title) => (/^\d+$/.test(title) ? `${word} ${title}` : title);

/** "Table 3 (6 seats)", "Row B · Seat 4", "Standing" (an area). The section shows beside it. */
export function placeLabel(place) {
  const { area, table, row, seat } = getPlaceLabel(place);
  if (place.archetype === 'WHOLE_TABLE') return `${table ? numbered('Table', table) : 'Table'} (${place.places?.length ?? 0} seats)`;
  if (place.archetype === 'AREA') return area || 'General admission';
  return [row && numbered('Row', row), table && numbered('Table', table), seat && `Seat ${seat}`].filter(Boolean).join(' · ');
}
