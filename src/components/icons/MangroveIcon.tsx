import type { SVGProps } from 'react';

export function MangroveIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22V12" />
      <path d="M12 12L8 8" />
      <path d="M12 12L16 8" />
      <path d="M4 14L8 12" />
      <path d="M20 14L16 12" />
      <path d="M4 10C4 7.79086 5.79086 6 8 6C10.2091 6 12 7.79086 12 10" />
      <path d="M12 10C12 7.79086 13.7909 6 16 6C18.2091 6 20 7.79086 20 10" />
    </svg>
  );
}
