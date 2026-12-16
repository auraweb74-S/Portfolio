const shapes = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  back: <path d="M20 12H5m6-6-6 6 6 6" />,
  up: <path d="M12 20V5m-6 6 6-6 6 6" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  expand: <path d="M8 4H4v4m12-4h4v4M8 20H4v-4m12 4h4v-4" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  theme: <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" /></>,
  terminal: <><path d="m6 7 5 5-5 5m7 0h5" /><rect x="2.5" y="3.5" width="19" height="17" rx="3" /></>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  people: <><path d="M4 20v-2a5 5 0 0 1 5-5h1a5 5 0 0 1 5 5v2m3-7a4 4 0 0 1 3 4v3" /><circle cx="9.5" cy="7" r="3" /><path d="M16 4a3 3 0 0 1 0 6" /></>,
  search: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5" /></>,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></>,
}

export default function Icon({ name }: { name: keyof typeof shapes }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {shapes[name]}
    </svg>
  )
}
