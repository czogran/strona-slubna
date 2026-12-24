import { NavItem } from '../models/wedding.models';

export const NAV_ITEMS: readonly NavItem[] = [
  { index: '01', label: 'Start', path: '/' },
  { index: '02', label: 'Plan wesela', path: '/plan-wesela' },
  { index: '03', label: 'Menu', path: '/menu' },
  { index: '04', label: 'Alkohole', path: '/alkohole' },
  { index: '05', label: 'Fotobudka', path: '/fotobudka' },
  { index: '06', label: 'Nasz wspólny album', path: '/', fragment: 'album' },
  { index: '07', label: 'Lokalizacje', path: '/lokalizacje' },
];

/**
 * Czy pozycja menu ma być podświetlona dla podanego adresu (ścieżka + ewentualny fragment).
 * Pozycje z fragmentem (np. „Nasz wspólny album” → /#album) są aktywne tylko wtedy,
 * gdy w URL jest dokładnie ten fragment. „Start” nie jest aktywny, gdy na stronie głównej
 * otwarty jest fragment innej pozycji.
 */
export function isNavItemActive(item: NavItem, url: string): boolean {
  const [beforeHash, fragment = ''] = url.split('#');
  const path = (beforeHash.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  const itemPath = item.path.replace(/\/+$/, '') || '/';

  if (item.fragment) {
    return path === itemPath && fragment === item.fragment;
  }

  if (itemPath === '/') {
    return path === '/' && fragment === '';
  }

  return path === itemPath || path.startsWith(`${itemPath}/`);
}
