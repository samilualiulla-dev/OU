const PATHS = {
  search: 'M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Zm5.3-2.2L21 21',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z',
  bag: 'M5 8h14l-1 12H6L5 8Zm3.5 0V6.5a3.5 3.5 0 0 1 7 0V8',
  menu: 'M3.5 7.5h17M3.5 16.5h17',
  close: 'M5.5 5.5l13 13m0-13-13 13',
  minus: 'M6 12h12',
  plus: 'M12 6v12M6 12h12',
  chevronDown: 'M6 9.5l6 6 6-6',
  filter: 'M4 7h10m4 0h2M4 17h4m4 0h8M14 5v4M8 15v4',
  trash: 'M5 7h14M10 7V5h4v2m-7 0 1 13h8l1-13',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 22, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
