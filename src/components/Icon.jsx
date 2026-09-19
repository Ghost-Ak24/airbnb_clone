import React from 'react';

export function Icon({ name, size = 22, stroke = 2 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></>, globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.5 3.8 5.5 3.8 9S14.6 18.5 12 21M12 3C9.4 5.5 8.2 8.5 8.2 12s1.2 6.5 3.8 9" /></>, menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    heart: <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 6l-1.1-1.2a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.4a5.5 5.5 0 0 0-.1-7.8Z" />, share: <><path d="M12 16V3M7 8l5-5 5 5" /><path d="M5 13v6h14v-6" /></>,
    grid: <><path d="M4 4h3v3H4zM10.5 4h3v3h-3zM17 4h3v3h-3zM4 10.5h3v3H4zM10.5 10.5h3v3h-3zM17 10.5h3v3h-3zM4 17h3v3H4zM10.5 17h3v3h-3zM17 17h3v3h-3z" /></>, x: <path d="m5 5 14 14M19 5 5 19" />, left: <path d="m14.5 5-7 7 7 7" />, right: <path d="m9.5 5 7 7-7 7" />, chevron: <path d="m7 9 5 5 5-5" />,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />, tag: <path d="M20 12 12 20 3 11V4h7zM7.5 7.5h.01" />, flag: <path d="M5 21V4m0 1h10l-1.5 4L15 13H5" />,
    wifi: <><path d="M3 9a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0M9 15a4 4 0 0 1 6 0" /><circle cx="12" cy="18" r=".8" fill="currentColor" /></>, kitchen: <><path d="M5 3v8M8 3v8M5 7h3M12 3v18M12 12h5a2 2 0 0 0 2-2V3" /></>,
    pool: <><path d="M3 8h18M4 8V4m16 4V4M3 14c2 2 4 2 6 0 2 2 4 2 6 0 2 2 4 2 6 0M3 18c2 2 4 2 6 0 2 2 4 2 6 0 2 2 4 2 6 0" /></>, car: <><path d="m5 11 2-5h10l2 5v7H5z" /><path d="M3 13h18M8 18h.01M16 18h.01" /></>,
    door: <><path d="M5 21h14M7 21V4h10v17M10 12h.01" /></>, key: <><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8m-3 0h3v3" /></>, camera: <><path d="M4 7h4l1.5-2h5L16 7h4v12H4z" /><circle cx="12" cy="13" r="3.5" /></>,
    calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16m-5 4 3 3m0-3-3 3" /></>, shield: <path d="M12 3 5 6v5c0 4.7 2.9 8 7 10 4.1-2 7-5.3 7-10V6z" />, map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></>, check: <path d="m5 12 4 4L19 6" />, message: <path d="M20 15a4 4 0 0 1-4 4H8l-4 3V7a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4z" />,
  };
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.star}</svg>;
}
