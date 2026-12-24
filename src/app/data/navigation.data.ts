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
