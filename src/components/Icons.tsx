import type { SVGProps } from 'react';

export function DiamondPillarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12.5 11H35.5L43 20.5L24 41L5 20.5L12.5 11Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M5 20.5H43" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12.5 11L17.5 20.5L24 41L30.5 20.5L35.5 11"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 20.5L24 11L30.5 20.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CartonPillarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M24 6L40 14.5V33.5L24 42L8 33.5V14.5L24 6Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8 14.5L24 23L40 14.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M24 23V42" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M16 10.25L32 18.75V24.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShieldPillarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M24 6L38.5 12V23.8C38.5 32.8 32.3 39.2 24 42C15.7 39.2 9.5 32.8 9.5 23.8V12L24 6Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 24.5L22 29L31 19.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LaurelSealEmblem(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="tz15SealGrad" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5A12" />
          <stop offset="48%" stopColor="#D6A845" />
          <stop offset="100%" stopColor="#7C4F0C" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="54" fill="url(#tz15SealGrad)" />
      <circle cx="60" cy="60" r="48" stroke="#F7E4B2" strokeOpacity="0.65" strokeWidth="1" />
      <path
        d="M28 66C30 83 43 96 60 98M92 66C90 83 77 96 60 98"
        stroke="#FCEBC0"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 76L25 71M37 84L30 81M44 90L39 89M52 95L48 96M88 76L95 71M83 84L90 81M76 90L81 89M68 95L72 96"
        stroke="#FCEBC0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <text
        x="60"
        y="61"
        textAnchor="middle"
        fill="#FFF7E2"
        fontFamily="Playfair Display, Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="24"
        letterSpacing="-0.5"
      >
        TZ15
      </text>
      <text
        x="91"
        y="49"
        textAnchor="middle"
        fill="#FFF7E2"
        fontFamily="Source Serif 4, Georgia, serif"
        fontSize="9"
      >
        ®
      </text>
    </svg>
  );
}
