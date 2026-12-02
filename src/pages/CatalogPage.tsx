import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useProducts } from '@/hooks/useProducts';
import { categories } from '@/data/categories';
import { searchProducts } from '@/lib/search';
import { plural } from '@/lib/format';
import { ProductCard } from '@/components/product/ProductCard';
import { Icon } from '@/components/ui/Icon';
import type { CategoryId, Product, ProductColor } from '@/types/product';

const SORTS = {
  new: { label: 'Сначала новые', fn: (a: Product, b: Product) => b.createdAt.localeCompare(a.createdAt) },
  popular: { label: 'Сначала популярные', fn: (a: Product, b: Product) => b.popularity - a.popularity },
  cheap: { label: 'Сначала дешевле', fn: (a: Product, b: Product) => a.price - b.price },
  expensive: { label: 'Сначала дороже', fn: (a: Product, b: Product) => b.price - a.price },
} as const;
type SortKey = keyof typeof SORTS;

const PRICES = [
  { id: 'lt10', label: 'До 10 000 ₸', test: (p: number) => p < 10000 },
  { id: '10-20', label: '10 000 – 20 000 ₸', test: (p: number) => p >= 10000 && p <= 20000 },
  { id: 'gt20', label: 'От 20 000 ₸', test: (p: number) => p > 20000 },
];

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const { products, loading, error } = useProducts();

  const category = (params.get('category') as CategoryId | null) ?? null;
  const q = params.get('q') ?? '';
  const sort = (params.get('sort') as SortKey) in SORTS ? (params.get('sort') as SortKey) : 'new';

  const [price, setPrice] = useState<string | null>(null);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [inStock, setInStock] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCat = categories.find((c) => c.id === category);
  usePageMeta(activeCat ? activeCat.name : 'Все товары', 'Каталог OU: одежда, аксессуары и украшения с казахскими орнаментами.');

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // варианты фильтров собираются из самих товаров — новые размеры и цвета появятся автоматически
  const allSizes = useMemo(
    () =>
      [...new Set(products.flatMap((p) => p.sizes))].sort(
        (a, b) => (SIZE_ORDER.indexOf(a) + 1 || 99) - (SIZE_ORDER.indexOf(b) + 1 || 99),
      ),
    [products],
  );
  const allColors = useMemo(() => {
    const map = new Map<string, ProductColor>();
    products.forEach((p) => p.colors.forEach((c) => map.set(c.id, c)));
    return [...map.values()];
  }, [products]);

  const list = useMemo(() => {
    let res = q ? searchProducts(products, q) : [...products];
    if (category) res = res.filter((p) => p.category === category);
    const priceTest = PRICES.find((x) => x.id === price)?.test;
    if (priceTest) res = res.filter((p) => priceTest(p.price));
    if (sizes.length) res = res.filter((p) => p.sizes.some((s) => sizes.includes(s)));
    if (colors.length) res = res.filter((p) => p.colors.some((c) => colors.includes(c.id)));
    if (inStock) res = res.filter((p) => p.stock > 0);
    return q && sort === 'new' && !params.get('sort') ? res : res.sort(SORTS[sort].fn);
  }, [products, q, category, price, sizes, colors, inStock, sort, params]);

  const extraCount = (price ? 1 : 0) + sizes.length + colors.length + (inStock ? 1 : 0);
  const reset = () => {
    setPrice(null);
    setSizes([]);
    setColors([]);
    setInStock(false);
  };
  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <div className="page catalog">
      <header className="page-head">
        <h1 className="h1">{activeCat ? activeCat.name : 'Все товары'}</h1>
        <p className="page-head__sub">{activeCat ? activeCat.description : 'Найди вещь, которая отражает твой стиль.'}</p>
      </header>

      <div className="catalog__cats" role="tablist" aria-label="Категории">
        <button role="tab" aria-selected={!category} className={!category ? 'is-active' : ''} onClick={() => setParam('category', null)}>
          Все товары
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={category === c.id}
            className={category === c.id ? 'is-active' : ''}
            onClick={() => setParam('category', c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="catalog__bar">
        <button className="btn btn--ghost catalog__filter-toggle" onClick={() => setFiltersOpen(true)} aria-controls="filters">
          <Icon name="filter" size={18} />
          Фильтры{extraCount ? ` (${extraCount})` : ''}
        </button>
        <p className="catalog__count" aria-live="polite">
          {q && <>По запросу «{q}»: </>}
          {list.length} {plural(list.length, 'товар', 'товара', 'товаров')}
          {q && (
            <button className="text-link catalog__clear-q" onClick={() => setParam('q', null)}>
              сбросить поиск
            </button>
          )}
        </p>
        <label className="select">
          <span className="visually-hidden">Сортировка</span>
          <select value={sort} onChange={(e) => setParam('sort', e.target.value)}>
            {Object.entries(SORTS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
          <Icon name="chevronDown" size={16} />
        </label>
      </div>

      <div className="catalog__layout">
        <aside id="filters" className={`filters ${filtersOpen ? 'is-open' : ''}`} aria-label="Фильтры">
          <div className="filters__head">
            <h2>Фильтры</h2>
            <button className="icon-btn" onClick={() => setFiltersOpen(false)} aria-label="Закрыть фильтры">
              <Icon name="close" />
            </button>
          </div>

          <fieldset>
            <legend>Цена</legend>
            {PRICES.map((p) => (
              <label key={p.id} className="check">
                <input type="radio" name="price" checked={price === p.id} onChange={() => setPrice(p.id)} />
                {p.label}
              </label>
            ))}
            {price && (
              <button className="text-link" onClick={() => setPrice(null)}>
                Любая цена
              </button>
            )}
          </fieldset>

          <fieldset>
            <legend>Размер</legend>
            <div className="chips">
              {allSizes.map((s) => (
                <button key={s} type="button" className={`chip ${sizes.includes(s) ? 'is-active' : ''}`} aria-pressed={sizes.includes(s)} onClick={() => setSizes(toggle(sizes, s))}>
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Цвет</legend>
            <div className="chips">
              {allColors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip chip--color ${colors.includes(c.id) ? 'is-active' : ''}`}
                  aria-pressed={colors.includes(c.id)}
                  onClick={() => setColors(toggle(colors, c.id))}
                >
                  <span className="swatch-dot" style={{ background: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Наличие</legend>
            <label className="check">
              <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
              Только в наличии
            </label>
          </fieldset>

          <div className="filters__actions">
            <button className="btn btn--ghost" onClick={reset} disabled={!extraCount}>
              Сбросить
            </button>
            <button className="btn btn--dark filters__apply" onClick={() => setFiltersOpen(false)}>
              Показать {list.length}
            </button>
          </div>
        </aside>
        {filtersOpen && <div className="scrim" onClick={() => setFiltersOpen(false)} />}

        <section className="catalog__grid" aria-label="Товары">
          {loading && <p className="muted">Загружаем каталог…</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && list.length === 0 && (
            <div className="empty">
              <p>Под эти условия ничего не подходит. Уберите часть фильтров, чтобы увидеть больше вещей.</p>
              <button className="btn btn--ghost" onClick={() => { reset(); setParam('q', null); }}>
                Сбросить фильтры
              </button>
            </div>
          )}
          <div className="grid grid--3">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} eager={i < 3} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
