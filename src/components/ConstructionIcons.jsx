function Icon({ children, size = 24, className = '' }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}

export function HardHat(props) {
  return <Icon {...props}><path d="M3 15h18"/><path d="M4 15a8 8 0 0 1 16 0"/><path d="M12 7V4"/><path d="M2 18h20"/></Icon>;
}

export function Building2(props) {
  return <Icon {...props}><path d="M4 21V4h11v17"/><path d="M15 10h5v11"/><path d="M8 8h3M8 12h3M8 16h3M18 14h.01M18 18h.01M2 21h20"/></Icon>;
}

export function Truck(props) {
  return <Icon {...props}><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></Icon>;
}

export function Hammer(props) {
  return <Icon {...props}><path d="m14 6 4-4 4 4-4 4"/><path d="m12 8 4 4"/><path d="m3 21 9-9"/><path d="m2 17 5 5"/></Icon>;
}

export function Construction(props) {
  return <Icon {...props}><path d="M3 21h18M6 21V9h12v12M4 9l8-6 8 6M9 13h2M13 13h2M9 17h2M13 17h2"/></Icon>;
}

export function X(props) {
  return <Icon {...props}><path d="m18 6-12 12M6 6l12 12"/></Icon>;
}

export function User(props) {
  return <Icon {...props}><circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/></Icon>;
}

export function Mail(props) {
  return <Icon {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></Icon>;
}

export function MessageSquare(props) {
  return <Icon {...props}><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-9.5A7.5 7.5 0 0 1 10.5 4H12a8 8 0 0 1 8 7.5Z"/><path d="M8 11h8M8 14h5"/></Icon>;
}

export function CheckCircle2(props) {
  return <Icon {...props}><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16.5 9"/></Icon>;
}

export function ArrowRight(props) {
  return <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6"/></Icon>;
}

export function Phone(props) {
  return <Icon {...props}><path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-4.5-2-2 2a14 14 0 0 1-5.5-5.5l2-2L9 3H7Z"/></Icon>;
}

export function Clock3(props) {
  return <Icon {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>;
}

export function ShieldCheck(props) {
  return <Icon {...props}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></Icon>;
}

export function ImageIcon(props) {
  return <Icon {...props}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></Icon>;
}
