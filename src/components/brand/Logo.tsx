import { Link } from 'react-router-dom';

interface Props {
  variant?: 'dark' | 'light';
  /** mark — только круглая эмблема, full — эмблема с надписью OU */
  type?: 'mark' | 'full';
  size?: number;
  link?: boolean;
  className?: string;
}

/** Фирменный логотип OU. Пропорции сохраняются: задаётся только высота. */
export function Logo({ variant = 'dark', type = 'mark', size = 44, link = true, className }: Props) {
  const src = `/brand/logo-${type}${variant === 'light' ? '-light' : ''}.webp`;
  const ratio = type === 'mark' ? 593 / 596 : 594 / 686;
  const img = (
    <img
      src={src}
      alt="OU — Өрнек Арт"
      height={size}
      width={Math.round(size * ratio)}
      className={className}
      style={{ height: size, width: 'auto' }}
    />
  );
  return link ? (
    <Link to="/" className="logo-link" aria-label="OU — на главную">
      {img}
    </Link>
  ) : (
    img
  );
}
