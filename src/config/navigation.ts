export interface NavItem {
  href: string;
  label: string;
  active?: boolean;
  disabled?: boolean;
  comingSoon?: boolean;
}

export const navigation: readonly NavItem[] = [
  { href: '/', label: 'Currency', active: true },
  { href: '/flights', label: 'Flights', disabled: true, comingSoon: true },
  { href: '/stays', label: 'Stays', disabled: true, comingSoon: true },
] as const;

export function getActiveItem(pathname: string): NavItem | undefined {
  return navigation.find(item => item.href === pathname);
}