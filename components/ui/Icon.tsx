import type { ReactNode } from "react";

/**
 * Inline SVG icon set with a consistent 1.5px stroke style.
 * All icons share a 24×24 viewBox and inherit `currentColor`.
 */
const paths: Record<string, ReactNode> = {
  // --- Service icons -------------------------------------------------------
  smartphone: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  antenna: (
    <>
      <circle cx="12" cy="7" r="2" />
      <path d="M12 9v12" />
      <path d="M8 21h8" />
      <path d="M8.5 3.5a5.5 5.5 0 0 1 7 0" />
      <path d="M6.3 1.6a9 9 0 0 1 11.4 0" />
    </>
  ),
  switchboard: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 7.5h8" />
      <path d="M8 12h8" />
      <path d="M8 16.5h4" />
      <path d="M16 16.5h.01" />
    </>
  ),
  bolt: <path d="M13 2 4.5 13.5H11L10 22l9.5-11.5H13L14.5 2Z" />,
  sliders: (
    <>
      <path d="M6 4v16" />
      <path d="M12 4v16" />
      <path d="M18 4v16" />
      <circle cx="6" cy="9" r="1.8" />
      <circle cx="12" cy="15" r="1.8" />
      <circle cx="18" cy="7" r="1.8" />
    </>
  ),
  cable: (
    <>
      <rect x="2" y="9" width="5" height="6" rx="1" />
      <path d="M7 12h3" />
      <path d="M10 12c4.5 0 4-5 8-5h3.5" />
      <path d="M10 12c4.5 0 4 5 8 5h3.5" />
    </>
  ),
  monitorShield: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M12 16v4" />
      <path d="M8 20h8" />
      <path d="m12 6.5 2.5 1v2.2c0 1.6-1.1 2.5-2.5 2.9-1.4-.4-2.5-1.3-2.5-2.9V7.5Z" />
    </>
  ),
  fan: (
    <>
      <path d="M12 2v20" />
      <path d="m3.3 7 17.4 10" />
      <path d="M20.7 7 3.3 17" />
      <path d="m9.5 4 2.5 2 2.5-2" />
      <path d="m9.5 20 2.5-2 2.5 2" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <circle cx="12" cy="13.5" r="3.5" />
      <path d="M8.5 7 10 4h4l1.5 3" />
    </>
  ),
  gps: (
    <>
      <path d="M12 21s-6.5-5.5-6.5-10.2A6.5 6.5 0 0 1 12 4.3a6.5 6.5 0 0 1 6.5 6.5C18.5 15.5 12 21 12 21Z" />
      <circle cx="12" cy="10.8" r="2.2" />
    </>
  ),
  modem: (
    <>
      <rect x="3" y="13" width="18" height="6" rx="2" />
      <path d="M7 16h.01" />
      <path d="M10.5 16h.01" />
      <path d="M17 13V7" />
      <path d="M14.5 4.5a3.5 3.5 0 0 1 5 0" />
    </>
  ),
  satellite: (
    <>
      <path d="M4 10a7.31 7.31 0 0 0 10 10Z" />
      <path d="m9 15 3-3" />
      <path d="M17 13a6 6 0 0 0-6-6" />
      <path d="M21 13A10 10 0 0 0 11 3" />
    </>
  ),
  radio: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M4.9 19.1a10 10 0 0 1 0-14.2" />
      <path d="M7.8 16.2a6 6 0 0 1 0-8.4" />
      <path d="M16.2 7.8a6 6 0 0 1 0 8.4" />
      <path d="M19.1 4.9a10 10 0 0 1 0 14.2" />
    </>
  ),
  network: (
    <>
      <rect x="9" y="2" width="6" height="5" rx="1" />
      <rect x="2" y="17" width="6" height="5" rx="1" />
      <rect x="16" y="17" width="6" height="5" rx="1" />
      <path d="M12 7v4" />
      <path d="M12 11H5v6" />
      <path d="M12 11h7v6" />
    </>
  ),
  gauge: (
    <>
      <path d="m12 14 4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </>
  ),
  optical: (
    <>
      <path d="M2.5 12H8" />
      <path d="M8 8.5 15 12l-7 3.5v-7Z" />
      <path d="M15.5 12h6" />
      <path d="m15.5 9.5 5-2.5" />
      <path d="m15.5 14.5 5 2.5" />
    </>
  ),
  amplifier: (
    <>
      <path d="M4 19.5v-4" />
      <path d="M9 19.5v-8" />
      <path d="M14 19.5v-12" />
      <path d="M19 19.5v-16" />
    </>
  ),
  car: (
    <>
      <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.5-1.9L18 10l-2.4-3.6a2 2 0 0 0-1.6-.9H10a2 2 0 0 0-1.6.9L6 10l-2.5 1.1A2 2 0 0 0 2 13v3a1 1 0 0 0 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
      <path d="M9 17h6" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12h.01" />
      <path d="m12 12 6.4-6.4" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1" />
      <rect x="10.5" y="10.5" width="3" height="3" />
      <path d="M4 9.5h3" />
      <path d="M4 14.5h3" />
      <path d="M17 9.5h3" />
      <path d="M17 14.5h3" />
      <path d="M9.5 4v3" />
      <path d="M14.5 4v3" />
      <path d="M9.5 17v3" />
      <path d="M14.5 17v3" />
    </>
  ),
  ipSwitch: (
    <>
      <rect x="3" y="9" width="18" height="6" rx="1.5" />
      <path d="M7 12h7" />
      <path d="m12 10 2 2-2 2" />
      <path d="M17.5 12h.01" />
      <path d="m8 4 2 2H8" />
      <path d="m16 20-2-2h2" />
    </>
  ),
  relay: (
    <>
      <path d="m4 21 3-13 3 13" />
      <path d="m14 21 3-13 3 13" />
      <path d="M5.2 16.5h3.6" />
      <path d="M15.2 16.5h3.6" />
      <path d="M8.5 8.5c2.2-2 4.8-2 7 0" />
    </>
  ),
  tower: (
    <>
      <path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
      <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />
      <circle cx="12" cy="9" r="2" />
      <path d="M16.2 4.8c2 2 2.26 5.1.8 7.47" />
      <path d="M19.1 1.9a9.9 9.9 0 0 1 0 14.1" />
      <path d="M9.5 18h5" />
      <path d="m8 22 4-11 4 11" />
    </>
  ),
  // --- UI icons -------------------------------------------------------------
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  mapPin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a13.5 13.5 0 0 1 0 18" />
      <path d="M12 3a13.5 13.5 0 0 0 0 18" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  check: <path d="M20 6 9 17l-5-5" />,
  fileText: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </>
  ),
  fileSearch: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <circle cx="11.5" cy="14.5" r="2.5" />
      <path d="m13.3 16.3 1.7 1.7" />
    </>
  ),
  externalLink: (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </>
  ),
  shieldCheck: (
    <>
      <path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  clipboard: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
    </>
  ),
  flask: (
    <>
      <path d="M10 2v6.3L4.6 18a2 2 0 0 0 1.8 3h11.2a2 2 0 0 0 1.8-3L14 8.3V2" />
      <path d="M8.5 2h7" />
      <path d="M7 15h10" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="m9 13.2-1.5 7.8L12 18.5 16.5 21 15 13.2" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
};

export type IconName = keyof typeof paths & string;

type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
};

export function Icon({ name, className = "h-6 w-6", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
