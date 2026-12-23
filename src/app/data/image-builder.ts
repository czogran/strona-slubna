import { ResponsiveImage } from '../models/wedding.models';

/**
 * Buduje opis responsywnego obrazu dla plików leżących w /public/images.
 * Pliki są generowane w kilku szerokościach i zapisywane w formacie WebP.
 *
 * Ścieżki są względne (bez wiodącego "/"), żeby działały względem <base href>
 * — także przy publikacji strony w podkatalogu (np. /slub-ani-i-pawla/).
 */
export function buildImage(
  name: string,
  widths: readonly number[],
  width: number,
  height: number,
  alt: string,
  sizes = '100vw',
  position?: string,
): ResponsiveImage {
  const fallbackWidth = widths[Math.floor(widths.length / 2)] ?? widths[0];

  return {
    src: `images/${name}-${fallbackWidth}.webp`,
    srcset: widths.map((w) => `images/${name}-${w}.webp ${w}w`).join(', '),
    sizes,
    alt,
    width,
    height,
    position,
  };
}
