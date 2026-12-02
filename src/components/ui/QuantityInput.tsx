import { Icon } from './Icon';

interface Props {
  value: number;
  onChange: (n: number) => void;
  max?: number;
  label?: string;
}

export function QuantityInput({ value, onChange, max = 20, label = 'Количество' }: Props) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Уменьшить">
        <Icon name="minus" size={16} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        aria-label={label}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10);
          if (!Number.isNaN(n)) onChange(Math.max(1, Math.min(max, n)));
        }}
      />
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Увеличить">
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
