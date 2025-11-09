import { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      {...props}
    >
      {/* Outer Circle */}
      <circle cx="50" cy="50" r="40" strokeWidth="5" />

      {/* Bridge Deck */}
      <path d="M15 65 H85" strokeWidth="5" />

      {/* Left Tower */}
      <path d="M40 65 V45 L38 35 L42 35 L40 45" strokeWidth="3" />
      <path d="M38 35 H42" strokeWidth="3" />


      {/* Right Tower */}
      <path d="M60 65 V45 L58 35 L62 35 L60 45" strokeWidth="3" />
      <path d="M58 35 H62" strokeWidth="3" />

      {/* Suspension Cables */}
      <path d="M15 65 C 30 20, 70 20, 85 65" strokeWidth="2" />
      <path d="M40 35 V65" strokeWidth="1" />
      <path d="M60 35 V65" strokeWidth="1" />
    </svg>
  );
}
