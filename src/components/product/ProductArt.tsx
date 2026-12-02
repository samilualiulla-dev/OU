import { useId } from 'react';
import type { ArtKind, Product } from '@/types/product';
import { Band, HornPair, Rosette } from '@/components/brand/Ornament';

/**
 * ВРЕМЕННАЯ иллюстрация товара, пока нет настоящих фотографий.
 * Как только у товара заполнено `images`, вместо неё показывается фото
 * (см. ProductImage). Иллюстрация рисуется в цвете выбранного варианта.
 */

export type ArtView = 'front' | 'back' | 'detail';

interface Props {
  product: Pick<Product, 'art' | 'artPlacement' | 'name'>;
  color: string;
  view?: ArtView;
  className?: string;
}

const W = 400;
const H = 500;

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/** Нить/гравировка: тёмная на светлой ткани, песочная — на тёмной */
const threadFor = (hex: string) => (luminance(hex) > 0.55 ? '#6A4632' : '#D6C0A0');
const shade = (hex: string) => (luminance(hex) > 0.55 ? 'rgba(56,37,28,.16)' : 'rgba(0,0,0,.28)');

/* --------------------------------- силуэты --------------------------------- */

const PATHS: Record<string, string> = {
  tshirt:
    'M140 100 L172 86 Q200 106 228 86 L260 100 L338 142 L312 212 L290 200 L292 408 Q200 416 108 408 L110 200 L88 212 L62 142 Z',
  sweatshirt:
    'M146 98 L168 92 Q200 112 232 92 L254 98 L288 116 Q314 136 320 190 L338 388 Q324 396 304 392 L288 236 L276 222 L276 438 Q200 446 124 438 L124 222 L112 236 L96 392 Q76 396 62 388 L80 190 Q86 136 112 116 Z',
  hoodie:
    'M140 112 L112 122 Q86 140 80 190 L62 388 Q76 396 96 392 L112 236 L124 222 L124 438 Q200 446 276 438 L276 222 L288 236 L304 392 Q324 396 338 388 L320 190 Q314 140 288 122 L260 112 Z',
  tote: 'M108 200 L292 200 L300 448 L100 448 Z',
  crossbody:
    'M118 262 Q118 242 140 242 L260 242 Q282 242 282 262 L284 420 Q284 438 266 438 L134 438 Q116 438 116 420 Z',
  scarf: 'M200 66 L352 250 L200 434 L48 250 Z',
};

function Garment({ kind, color, view, gid }: { kind: ArtKind; color: string; view: ArtView; gid: string }) {
  const line = shade(color);
  const body = PATHS[kind];
  return (
    <g>
      {kind === 'hoodie' && (
        <path d="M140 112 Q136 44 200 40 Q264 44 260 112 Q230 136 200 136 Q170 136 140 112 Z" fill={color} />
      )}
      <path d={body} fill={color} />
      {/* мягкий свет слева и тень справа — объём ткани */}
      <path d={body} fill={`url(#${gid}-light)`} />
      <path d={body} filter={`url(#${gid}-grain)`} opacity=".5" />

      <g fill="none" stroke={line} strokeWidth="1.6" strokeLinecap="round">
        {kind === 'tshirt' && (
          <>
            {view === 'back' ? (
              <path d="M172 86 Q200 98 228 86" strokeWidth="5" />
            ) : (
              <>
                <path d="M176 88 Q200 104 224 88 Q200 96 176 88 Z" fill={line} stroke="none" />
                <path d="M172 86 Q200 110 228 86" strokeWidth="5" />
              </>
            )}
            <path d="M110 200 Q116 140 140 100" />
            <path d="M290 200 Q284 140 260 100" />
            <path d="M110 396 Q200 404 290 396" />
            <path d="M150 260 Q160 330 146 396" opacity=".5" />
            <path d="M252 236 Q244 300 256 380" opacity=".4" />
          </>
        )}
        {(kind === 'sweatshirt' || kind === 'hoodie') && (
          <>
            {kind === 'sweatshirt' && <path d="M168 92 Q200 114 232 92" strokeWidth="8" />}
            <path d="M124 222 Q118 160 112 120" />
            <path d="M276 222 Q282 160 288 120" />
            <path d="M124 416 Q200 424 276 416" strokeWidth="2" />
            <path d="M66 366 L98 370 M302 370 L334 366" strokeWidth="2" />
            <path d="M164 260 Q172 330 156 400" opacity=".5" />
          </>
        )}
        {kind === 'hoodie' && (
          <>
            {view !== 'back' && (
              <>
                <path
                  d="M156 108 Q160 62 200 60 Q240 62 244 108 Q222 124 200 124 Q178 124 156 108 Z"
                  fill={line}
                  stroke="none"
                />
                <path d="M186 128 L182 200 M214 128 L218 200" stroke={threadFor(color)} strokeWidth="3" />
                <path d="M148 330 L252 330 L270 404 L130 404 Z" strokeWidth="2" />
              </>
            )}
            {view === 'back' && <path d="M200 44 Q204 90 200 132" />}
          </>
        )}
        {kind === 'tote' && (
          <>
            <path d="M108 216 L292 216" strokeDasharray="5 5" />
            <path d="M120 440 L280 440" strokeDasharray="5 5" opacity=".6" />
          </>
        )}
        {kind === 'crossbody' && (
          <path d="M118 256 Q118 242 140 242 L260 242 Q282 242 282 256 L282 338 Q200 368 118 338 Z" fill={line} />
        )}
        {kind === 'scarf' && <path d="M200 96 L326 250 L200 404 L74 250 Z" stroke={threadFor(color)} strokeWidth="3" />}
      </g>

      {/* ручки и ремни поверх силуэта */}
      {kind === 'tote' && (
        <g fill="none" strokeLinecap="round">
          <path d="M162 202 Q162 116 200 116 Q238 116 238 202" stroke={color} strokeWidth="13" />
          <path d="M162 202 Q162 116 200 116 Q238 116 238 202" stroke="rgba(56,37,28,.18)" strokeWidth="13" />
          <path d="M146 202 Q146 92 200 92 Q254 92 254 202" stroke={color} strokeWidth="14" />
          <path d="M146 202 Q146 92 200 92 Q254 92 254 202" stroke={line} strokeWidth="1.4" strokeDasharray="4 4" />
        </g>
      )}
      {kind === 'crossbody' && (
        <path
          d="M134 248 C118 130 160 48 200 48 C240 48 282 130 266 248"
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function GarmentOrnament({ kind, placement, color, view }: { kind: ArtKind; placement?: string; color: string; view: ArtView }) {
  const t = threadFor(color);
  const p = placement ?? (kind === 'tote' ? 'center' : kind === 'crossbody' ? 'flap' : 'center');

  if (kind === 'tshirt') {
    if (p === 'chest' && view === 'front')
      return (
        <g transform="translate(244 178) scale(.3)">
          <Rosette color={t} width={8} stitched />
        </g>
      );
    if (p === 'back' && view === 'back')
      return (
        <g transform="translate(200 250)">
          <g transform="scale(1.05)">
            <Rosette color={t} width={5} />
          </g>
          {[0, 90, 180, 270].map((r) => (
            <g key={r} transform={`rotate(${r}) translate(0 -72) scale(.6)`}>
              <HornPair color={t} width={7} />
            </g>
          ))}
        </g>
      );
    if (p === 'back' && view === 'front')
      return (
        <g transform="translate(200 126) scale(.14)">
          <Rosette color={t} width={10} />
        </g>
      );
    return null;
  }
  if (kind === 'hoodie' && view === 'front')
    return (
      <g transform="translate(152 350) scale(.5)">
        <Band count={3} color={t} width={6} stitched />
      </g>
    );
  if (kind === 'hoodie' && view === 'back')
    return (
      <g transform="translate(200 170) scale(.4)">
        <Rosette color={t} width={7} stitched />
      </g>
    );
  if (kind === 'sweatshirt')
    return view === 'front' ? (
      <g transform="translate(124 206) scale(.475)">
        <Band count={5} color={t} width={6} stitched />
      </g>
    ) : null;
  if (kind === 'tote')
    return (
      <g transform="translate(200 330)">
        <g transform="scale(.95)">
          <Rosette color={t} width={6} />
        </g>
        <circle r="70" fill="none" stroke={t} strokeWidth="2.5" />
      </g>
    );
  if (kind === 'crossbody')
    return (
      <g transform="translate(136 296) scale(.5)">
        <Band count={4} color={t} width={6} stitched />
      </g>
    );
  if (kind === 'scarf')
    return (
      <g>
        <g transform="translate(200 250) scale(.85)">
          <Rosette color={t} width={6} />
        </g>
        {[
          [200, 128, 0],
          [304, 250, 90],
          [200, 372, 180],
          [96, 250, 270],
        ].map(([x, y, r]) => (
          <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) translate(0 22) scale(.5)`}>
            <HornPair color={t} width={8} />
          </g>
        ))}
      </g>
    );
  return null;
}

/* -------------------------------- украшения -------------------------------- */

function Jewelry({ kind, color, view, gid }: { kind: ArtKind; color: string; view: ArtView; gid: string }) {
  const metal = color;
  const engrave = 'rgba(56,37,28,.7)';
  const zoom = view === 'detail';

  if (kind === 'bracelet') {
    const cord = color;
    const plate = '#B89260';
    return (
      <g transform={zoom ? 'translate(-200 -260) scale(2)' : undefined}>
        <ellipse cx="200" cy="278" rx="124" ry="62" fill="none" stroke="rgba(56,37,28,.12)" strokeWidth="18" />
        <ellipse cx="200" cy="264" rx="124" ry="66" fill="none" stroke={cord} strokeWidth="14" />
        <ellipse cx="200" cy="264" rx="124" ry="66" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="14" strokeDasharray="7 7" />
        <ellipse cx="200" cy="264" rx="124" ry="66" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="2" strokeDasharray="1 13" />
        <rect x="186" y="186" width="28" height="22" rx="6" fill={cord} stroke="rgba(0,0,0,.25)" />
        <rect x="160" y="306" width="80" height="48" rx="8" fill={plate} />
        <rect x="160" y="306" width="80" height="48" rx="8" fill={`url(#${gid}-metal)`} />
        <g transform="translate(200 330) scale(.3)">
          <Rosette color={engrave} width={7} />
        </g>
      </g>
    );
  }

  // кулон-тұмар
  return (
    <g transform={zoom ? 'translate(-200 -330) scale(2)' : undefined}>
      <path d="M96 30 Q200 300 304 30" fill="none" stroke="#9C8F80" strokeWidth="2.4" strokeDasharray="5 3" />
      <rect x="164" y="234" width="72" height="22" rx="11" fill={metal} />
      <path d="M156 262 L244 262 L200 360 Z" fill={metal} />
      <path d="M156 262 L244 262 L200 360 Z" fill={`url(#${gid}-metal)`} />
      <rect x="164" y="234" width="72" height="22" rx="11" fill={`url(#${gid}-metal)`} />
      <path d="M170 270 L230 270 L200 337 Z" fill="none" stroke={engrave} strokeWidth="1.5" />
      <g transform="translate(200 291) scale(.21)">
        <Rosette color={engrave} width={8} />
      </g>
    </g>
  );
}

/* ------------------------------ сборка картинки ----------------------------- */

const isJewelry = (k: ArtKind) => k === 'bracelet' || k === 'pendant';

export function ProductArt({ product, color, view = 'front', className }: Props) {
  const gid = useId().replace(/:/g, '');
  const kind = product.art;
  const t = threadFor(color);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label={`${product.name} — иллюстрация`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${gid}-light`} x1="0" x2="1" y1="0" y2="0.3">
          <stop offset="0" stopColor="#fff" stopOpacity=".14" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".12" />
        </linearGradient>
        <linearGradient id={`${gid}-metal`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
        <filter id={`${gid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 .22  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .35 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id={`${gid}-weave`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".55 .08" numOctaves="2" seed="9" />
          <feColorMatrix values="0 0 0 0 .22  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .22 0" />
        </filter>
      </defs>

      {/* фон-«студия» */}
      <rect width={W} height={H} fill="#E9DDCA" />
      <rect width={W} height={H} filter={`url(#${gid}-weave)`} opacity=".6" />

      {isJewelry(kind) ? (
        <Jewelry kind={kind} color={color} view={view} gid={gid} />
      ) : view === 'detail' ? (
        /* крупный план: ткань и вышивка */
        <g>
          <rect width={W} height={H} fill={color} />
          <rect width={W} height={H} filter={`url(#${gid}-grain)`} opacity=".9" />
          <rect width={W} height={H} filter={`url(#${gid}-weave)`} />
          <g transform="translate(200 250) scale(2.2)">
            <Rosette color={t} width={6} stitched stitchColor={luminance(color) > 0.55 ? 'rgba(255,255,255,.3)' : 'rgba(56,37,28,.35)'} />
          </g>
        </g>
      ) : (
        <g>
          <ellipse cx="200" cy="456" rx="150" ry="12" fill="rgba(56,37,28,.10)" />
          <Garment kind={kind} color={color} view={view} gid={gid} />
          <GarmentOrnament kind={kind} placement={product.artPlacement} color={color} view={view} />
        </g>
      )}
    </svg>
  );
}

/** Какие ракурсы доступны для галереи */
export const artViews = (kind: ArtKind): ArtView[] =>
  isJewelry(kind) ? ['front', 'detail'] : kind === 'tote' || kind === 'crossbody' || kind === 'scarf' ? ['front', 'detail'] : ['front', 'back', 'detail'];
