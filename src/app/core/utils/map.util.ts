import { WeddingLocation } from '../../models/wedding.models';

export function buildGoogleMapsEmbedUrl(query: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&hl=pl&output=embed`;
}

export function buildGoogleMapsDirectionsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

/** Zwraca zapytanie do mapy: pełny adres, jeśli podany, w przeciwnym razie mapQuery. */
export function getLocationMapQuery(location: WeddingLocation): string {
  return location.address?.trim() || location.mapQuery.trim() || location.name;
}

export function isAddressMissing(location: WeddingLocation): boolean {
  return !location.address?.trim();
}

export function getLocationAddressText(location: WeddingLocation): string {
  return location.address?.trim() || 'Adres podamy wkrótce';
}

export function getLocationTimeText(location: WeddingLocation): string | null {
  if (!location.timeLabel) {
    return null;
  }

  return location.time?.trim()
    ? `${location.timeLabel} · ${location.time.trim()}`
    : `${location.timeLabel} · godzina wkrótce`;
}

export function isTimeMissing(location: WeddingLocation): boolean {
  return Boolean(location.timeLabel) && !location.time?.trim();
}

export function getLocationDetailsText(location: WeddingLocation): string | null {
  if (location.details?.trim()) {
    return location.details.trim();
  }

  if (location.kind === 'reception') {
    return 'Informacje o przyjęciu pojawią się wkrótce.';
  }

  if (location.kind === 'venue') {
    return 'Informacje o tym miejscu pojawią się wkrótce.';
  }

  return null;
}

export function isDetailsMissing(location: WeddingLocation): boolean {
  return !location.details?.trim() && location.kind !== 'church';
}
