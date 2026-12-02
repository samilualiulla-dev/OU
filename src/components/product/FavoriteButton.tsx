import { useFavorites } from '@/store/FavoritesContext';
import { useToast } from '@/store/ToastContext';
import { Icon } from '@/components/ui/Icon';

export function FavoriteButton({ productId, name, withLabel = false, className = '' }: {
  productId: string;
  name: string;
  withLabel?: boolean;
  className?: string;
}) {
  const { has, toggle } = useFavorites();
  const notify = useToast();
  const active = has(productId);

  return (
    <button
      type="button"
      className={`fav-btn ${active ? 'is-active' : ''} ${className}`}
      aria-pressed={active}
      aria-label={active ? `Убрать «${name}» из избранного` : `Добавить «${name}» в избранное`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const added = toggle(productId);
        notify(
          added
            ? { message: `${name} в избранном`, action: { label: 'Открыть', to: '/favorites' } }
            : { message: `${name} убран из избранного` },
        );
      }}
    >
      <Icon name="heart" filled={active} size={20} />
      {withLabel && <span>{active ? 'В избранном' : 'В избранное'}</span>}
    </button>
  );
}
