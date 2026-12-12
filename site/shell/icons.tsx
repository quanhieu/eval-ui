const P: Record<string, React.ReactNode> = {
  menu: <path d="M2.25 4h11.5M2.25 8h11.5M2.25 12h11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />,
  search: (
    <>
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.45" />
      <path d="m10.4 10.4 3.2 3.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="square" />
    </>
  ),
  spark: (
    <path d="M8 1.75 9.55 6.45 14.25 8 9.55 9.55 8 14.25 6.45 9.55 1.75 8 6.45 6.45 8 1.75Z" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="miter" />
  ),
  soundOn: (
    <path d="M2 6h2.5L8 3v10L4.5 10H2ZM10.5 5.75a3.2 3.2 0 0 1 0 4.5M12.4 3.9a5.8 5.8 0 0 1 0 8.2" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="miter" />
  ),
  soundOff: (
    <path d="M2 6h2.5L8 3v10L4.5 10H2ZM10.5 6l4 4M14.5 6l-4 4" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="miter" />
  ),
  prev: <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />,
  next: <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />,
  upstream: (
    <path d="M5 3h8v8M13 3 3.5 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
  ),
};
export function Icon({ name, size = 14 }: { name: keyof typeof P | string; size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true">
      {P[name]}
    </svg>
  );
}
