import { NavigationItem } from '../types/Home';

/**
 * Apartados del menú lateral del Home. "Inicio" es el único activo en esta
 * pantalla; los demás enlazan a la pantalla "Página en construcción".
 */
export const HomeNavigation: NavigationItem[] = [
  { Key: 'Inicio', Label: 'Inicio', Href: '/home', IsActive: true },
  { Key: 'Historial', Label: 'Historial', Href: '/construction', IsActive: false },
  { Key: 'Tarjetas', Label: 'Tarjetas', Href: '/construction', IsActive: false },
  { Key: 'Pagos', Label: 'Pagos', Href: '/construction', IsActive: false },
  { Key: 'Perfil', Label: 'Perfil', Href: '/construction', IsActive: false },
];
