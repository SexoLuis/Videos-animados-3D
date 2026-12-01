import type { LatLng } from './geo';

export interface Place extends LatLng {
  id: string;
  name: string;
  address: string;
}

/**
 * DEMO places in Richmond, VA (approximate coordinates).
 * Used only until a geocoding provider is connected (Stage 5).
 */
export const DEMO_PLACES: Place[] = [
  { id: 'monroe-park', name: 'Monroe Park', address: '620 W Main St, Richmond, VA', lat: 37.5465, lng: -77.4512 },
  { id: 'capitol', name: 'Virginia State Capitol', address: '1000 Bank St, Richmond, VA', lat: 37.5387, lng: -77.4336 },
  { id: 'main-st-station', name: 'Main Street Station', address: '1500 E Main St, Richmond, VA', lat: 37.532, lng: -77.429 },
  { id: 'shockoe', name: 'Shockoe Bottom', address: '17th St Farmers Market, Richmond, VA', lat: 37.5306, lng: -77.4268 },
  { id: 'browns-island', name: "Brown's Island", address: '500 Tredegar St, Richmond, VA', lat: 37.5355, lng: -77.444 },
  { id: 'carytown', name: 'Carytown', address: 'W Cary St, Richmond, VA', lat: 37.5547, lng: -77.484 },
  { id: 'scotts-addition', name: "Scott's Addition", address: 'W Leigh St, Richmond, VA', lat: 37.57, lng: -77.474 },
  { id: 'maymont', name: 'Maymont', address: '1700 Hampton St, Richmond, VA', lat: 37.5363, lng: -77.4762 },
  { id: 'vmfa', name: 'Virginia Museum of Fine Arts', address: '200 N Arthur Ashe Blvd, Richmond, VA', lat: 37.5565, lng: -77.4747 },
  { id: 'u-richmond', name: 'University of Richmond', address: '410 Westhampton Way, Richmond, VA', lat: 37.5741, lng: -77.5397 },
  { id: 'stony-point', name: 'Stony Point Fashion Park', address: '9200 Stony Point Pkwy, Richmond, VA', lat: 37.5199, lng: -77.5967 },
  { id: 'short-pump', name: 'Short Pump Town Center', address: '11800 W Broad St, Henrico, VA', lat: 37.654, lng: -77.62 },
  { id: 'ric-airport', name: 'Richmond International Airport (RIC)', address: '1 Richard E Byrd Terminal Dr, VA', lat: 37.5052, lng: -77.3197 },
];

/** Demo "current location" — real GPS is not connected yet. */
export const DEMO_CURRENT_LOCATION = DEMO_PLACES[0]!;

export function findPlace(id: string | null | undefined) {
  return DEMO_PLACES.find((p) => p.id === id);
}

export function searchPlaces(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return DEMO_PLACES;
  return DEMO_PLACES.filter((p) => `${p.name} ${p.address}`.toLowerCase().includes(q));
}
