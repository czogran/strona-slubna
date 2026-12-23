import { ResolvedWeddingRoute, WeddingLocation, WeddingRoute } from '../../models/wedding.models';

export function buildGoogleMapsEmbedUrl(query: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&hl=pl&output=embed`;
}

/**
 * Adres osadzonej mapy Google z wyznaczoną trasą samochodową między punktem startowym
 * i docelowym (dirflg=d wymusza tryb jazdy samochodem).
 */
export function buildGoogleMapsRouteEmbedUrl(origin: string, destination: string): string {
  return `https://www.google.com/maps?saddr=${encodeURIComponent(origin.trim())}&daddr=${encodeURIComponent(destination.trim())}&dirflg=d&output=embed&hl=pl&z=10`;
}

/** Link do nawigacji Google Maps — domyślnie trasą samochodową (travelmode=driving). */
export function buildGoogleMapsDirectionsUrl(destination: string, origin?: string): string {
  const originParam = origin?.trim() ? `&origin=${encodeURIComponent(origin.trim())}` : '';
  return `https://www.google.com/maps/dir/?api=1${originParam}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
}

/** Zamienia konfigurację tras na nazwy lokalizacji i gotowe linki do Google Maps. */
export function resolveWeddingRoutes(
  routes: WeddingRoute[],
  locations: WeddingLocation[],
): ResolvedWeddingRoute[] {
  return routes.flatMap((route) => {
    const origin = locations.find((loc) => loc.id === route.originId);
    const destination = locations.find((loc) => loc.id === route.destinationId);

    if (!origin || !destination) {
      return [];
    }

    return [
      {
        ...route,
        originName: origin.name,
        originShortName: origin.shortName,
        destinationName: destination.name,
        destinationShortName: destination.shortName,
        url: buildGoogleMapsDirectionsUrl(
          getLocationMapQuery(destination),
          getLocationMapQuery(origin),
        ),
      },
    ];
  });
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
