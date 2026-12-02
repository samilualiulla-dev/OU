import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { useProducts } from '@/hooks/useProducts';
import { searchProducts } from '@/lib/search';
import { formatPrice } from '@/lib/format';
import { ProductImage } from '@/components/product/ProductImage';

const SUGGESTIONS = ['футболка', 'худи', 'шоппер', 'браслет', 'қошқар мүйіз'];

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { products } = useProducts();
  const results = useMemo(() => searchProducts(products, q).slice(0, 6), [products, q]);

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="search" role="dialog" aria-modal="true" aria-label="Поиск по магазину" onClick={onClose}>
      <div className="search__panel" onClick={(e) => e.stopPropagation()}>
        <form
          className="search__form"
          onSubmit={(e) => {
            e.preventDefault();
            if (q.trim()) navigate(`/catalog?q=${encodeURIComponent(q.trim())}`);
          }}
        >
          <Icon name="search" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Что вы ищете?"
            aria-label="Поисковый запрос"
            type="search"
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Закрыть поиск">
            <Icon name="close" />
          </button>
        </form>

        {!q.trim() && (
          <div className="search__hints">
            <span>Часто ищут:</span>
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" className="chip" onClick={() => setQ(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {q.trim() && results.length === 0 && (
          <p className="search__empty">По запросу «{q}» ничего не нашлось. Попробуйте другое слово или откройте весь каталог.</p>
        )}

        {results.length > 0 && (
          <ul className="search__results">
            {results.map((p) => (
              <li key={p.id}>
                <Link to={`/product/${p.slug}`}>
                  <span className="search__thumb">
                    <ProductImage product={p} />
                  </span>
                  <span className="search__name">{p.name}</span>
                  <span className="search__price">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {results.length > 0 && (
          <Link className="text-link search__all" to={`/catalog?q=${encodeURIComponent(q.trim())}`}>
            Все результаты в каталоге
          </Link>
        )}
      </div>
    </div>
  );
}
