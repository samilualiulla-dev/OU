/**
 * Орнамент в духе логотипа OU: мотив «қошқар мүйіз» — пара завитков,
 * расходящихся от общего основания. Рисуется линией с круглыми концами,
 * поэтому одинаково читается и как вышивка, и как гравировка.
 *
 * Все элементы рисуются в локальных координатах вокруг (0,0) —
 * размещайте их через transform.
 */

/** Один рог от основания стебля. Пара рогов + стебель охватывает x ±31, y 0…−50 */
const HORN =
  'M0 -16.8 C0 -33 5.76 -45.6 15.84 -47.4 C25.92 -49.2 31.68 -40.2 30.24 -31.2 C28.8 -23.1 21.6 -22.2 19.44 -27.6 C18 -32.1 20.88 -35.7 24.48 -33.9';
const STEM = 'M0 0 V-18';

interface StrokeProps {
  color: string;
  width?: number;
  /** Имитация стежков поверх линии — для вышитых изделий */
  stitched?: boolean;
  stitchColor?: string;
}

function Lines({ d, color, width = 7, stitched, stitchColor }: StrokeProps & { d: string[] }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {d.map((p, i) => (
        <path key={i} d={p} stroke={color} strokeWidth={width} />
      ))}
      {stitched &&
        d.map((p, i) => (
          <path
            key={`s${i}`}
            d={p}
            stroke={stitchColor ?? 'rgba(255,255,255,.28)'}
            strokeWidth={width * 0.32}
            strokeDasharray={`${width * 0.5} ${width * 0.55}`}
          />
        ))}
    </g>
  );
}

const mirror = (d: string) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, x, y) => `${-Number(x)} ${y}`);
const PAIR = [STEM, HORN, mirror(HORN)];

/** Пара рогов на стебле, растёт вверх от (0,0). Охват: x ±31, y −50…0 */
export function HornPair(props: StrokeProps) {
  return <Lines d={PAIR} {...props} />;
}

/** Розетка: четыре пары рогов крестом. Охват ±58 */
export function Rosette({ color, width = 6, stitched, stitchColor }: StrokeProps) {
  return (
    <g>
      {[0, 90, 180, 270].map((r) => (
        <g key={r} transform={`rotate(${r}) translate(0 -8)`}>
          <Lines d={PAIR} color={color} width={width} stitched={stitched} stitchColor={stitchColor} />
        </g>
      ))}
      <path d="M0 -9 L9 0 L0 9 L-9 0 Z" fill={color} />
    </g>
  );
}

/**
 * Полоса: пары рогов попеременно вверх и вниз от центральной линии.
 * Шаг — 64 единицы на пару, высота ±50. Начало в (0,0).
 */
export function Band({ count, ...props }: StrokeProps & { count: number }) {
  return (
    <g>
      <path d={`M0 0 H${count * 64}`} stroke={props.color} strokeWidth={(props.width ?? 6) * 0.5} strokeLinecap="round" />
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${32 + i * 64} 0) rotate(${i % 2 ? 180 : 0})`}>
          <Lines d={PAIR} {...props} />
        </g>
      ))}
    </g>
  );
}
