const glyphs = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.8" />
      <path d="m16 16 5 5" />
    </>
  ),
  book: (
    <>
      <path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14" />
    </>
  ),
  cal: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h.5M8 17.5h1m3 0h1" />
    </>
  ),
  cap: (
    <>
      <path d="m1 9 11-5 11 5-11 5L1 9Zm4.5 2.5V17q6.5 4 13 0v-5.5M22 10v6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9.6" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.6" />
      <path d="M2.5 12h19" />
    </>
  ),
  wa: (
    <>
      <path d="M12.05 2.2a9.67 9.67 0 0 0-8.4 14.49L2.3 21.8l5.23-1.35A9.67 9.67 0 1 0 12.05 2.2Z" />
      <path
        d="M8.6 6.93c-.27 0-.6.11-.85.38-.32.36-1.1 1.09-1.1 2.55 0 1.42 1.09 2.84 1.23 3.04.15.19 2.08 3.22 5.1 4.38 2.28.88 2.92.57 3.46.5.74-.1 1.92-.89 2.1-1.65.24-.76.24-1.38.17-1.51-.08-.13-.27-.21-.57-.35-.3-.15-1.8-.89-2.08-.98-.28-.11-.49-.16-.7.15-.2.29-.79.97-.98 1.17-.18.21-.35.23-.65.08a8.26 8.26 0 0 1-2.41-1.48 9.3 9.3 0 0 1-1.67-2.05c-.18-.3-.02-.47.12-.61.14-.13.31-.34.46-.52.16-.18.22-.31.32-.53.1-.19.05-.36-.02-.53l-.95-2.23c-.17-.34-.43-.32-.63-.33Z"
        stroke="none"
        fill="currentColor"
        transform="scale(.91) translate(1.05 1)"
      />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 6.5V12l4 2.5" />
    </>
  ),
  gift: (
    <>
      <rect x="2" y="8" width="20" height="4" rx="1" />
      <path d="M4 12v9h16v-9m-8-4v13M12 8c-13 0-5-12 0 0Zm0 0c13 0 5-12 0 0Z" />
    </>
  ),
  close: (
    <>
      <path d="M5 5l14 14M19 5 5 19" />
    </>
  ),
  menu: (
    <>
      <path d="M3 5.5h18M3 12h18M3 18.5h18" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="5.5" width="13" height="13" rx="2" />
      <path d="m15 10 7-4v12l-7-4Z" />
    </>
  ),
  check: (
    <>
      <path d="m4.5 12 4.6 5L20 6.5" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M5 16H3V3h13v2" />
    </>
  ),
  learn: (
    <>
      <path d="M14 2H5Q3 2 3 4v16q0 2 2 2h14q2 0 2-2V9L14 2Zm0 0v7h7M7 13h10M7 17h7" />
    </>
  ),
  lab: (
    <>
      <path d="M8 2h8m-6 0v7L3.5 19q-1.2 2.5 1.5 2.5h14q2.7 0 1.5-2.5L14 9V2M7 14q3-1.5 5 0t5 0" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4M12 17v-5l-2-2m2 2 2-2" />
    </>
  ),
  reset: (
    <>
      <path d="M3 11a9 9 0 1 1 2.3 7M3 4v7h7" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
};
export function icon(name: keyof typeof glyphs, size = 21) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyphs[name]}
    </svg>
  );
}
