const paths = {
  up: 'M12 20V4m-7 7 7-7 7 7',
  calendar:
    'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16M8 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
  pin: 'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  next: 'M9 5l7 7-7 7',
  prev: 'M15 5l-7 7 7 7',
  menu: 'M2 6h20M2 12h20M2 18h20',
  close: 'M5 5l14 14M5 19L19 5',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  leaf: 'M20 3C15 7 3 2 4 15c2 10 20 5 16-12ZM3 22l13-12',
}
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.65"
      aria-hidden
    >
      <path d={paths[name]} />
    </svg>
  )
}
