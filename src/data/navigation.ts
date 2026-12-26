export interface NavItem {
  label: string
  to: string
}

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Pharmacy Details', to: '/pharmacy-details' },
  { label: 'Stock', to: '/stock' },
  { label: 'Owner', to: '/owner' },
]
