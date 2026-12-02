import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useProducts } from '@/hooks/useProducts';
import { categoryById } from '@/data/categories';
import { formatPrice } from '@/lib/format';
import { useCart, MAX_QTY } from '@/store/CartContext';
import { useToast } from '@/store/ToastContext';
import { ProductImage } from '@/components/product/ProductImage';
import { artViews, type ArtView } from '@/components/product/ProductArt';
import { FavoriteButton } from '@/components/product/FavoriteButton';
import { ProductCard } from '@/components/product/ProductCard';
import { QuantityInput } from '@/components/ui/QuantityInput';
import NotFoundPage from './NotFoundPage';

const VIEW_LABEL: Record<ArtView, string> = { front: 'Спереди', back: 'Сзади', detail: 'Деталь' };

export default function ProductPage() {
  const { slug } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((p) => p.slug === slug);

  const [colorId, setColorId] = useState<string>('');
  const [size, setSize] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [shot, setShot] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const { add } = useCart();
  const notify = useToast();

  useEffect(() => {
    if (!product) return;
    setColorId(product.colors[0]?.id ?? '');
    setSize('');
    setQty(1);
    setShot(0);
    setSizeError(false);
  }, [product]);

  usePageMeta(product?.name ?? 'Товар', product?.description);

  const related = useMemo(() => {
    if (!product) return [];
    const same = products.filter((p) => p.id !== product.id && p.category === product.category);
    const other = products.filter((p) => p.id !== product.id && p.category !== product.category);
    return [...same, ...other].slice(0, 4);
  }, [product, products]);

  if (loading) return <div className="page"><p className="muted">Загружаем…</p></div>;
  if (!product) return <NotFoundPage />;

  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const soldOut = product.stock === 0;
  const maxQty = Math.min(MAX_QTY, Math.max(1, product.stock));
  const shots: { index: number; view: ArtView; label: string }[] = product.images?.length
    ? product.images.map((_, i) => ({ index: i, view: 'front' as ArtView, label: `Фото ${i + 1}` }))
    : artViews(product.art).map((v) => ({ index: 0, view: v, label: VIEW_LABEL[v] }));
  const current = shots[Math.min(shot, shots.length - 1)];
  const cat = categoryById(product.category);

  const addToCart = () => {
    if (product.sizeRequired && !size) {
      setSizeError(true);
      document.getElementById('size-group')?.focus();
      return;
    }
    add({ productId: product.id, size: size || undefined, colorId: color.id, quantity: qty });
    notify({
      message: `${product.name}${size ? `, ${size}` : ''} добавлен в корзину`,
      action: { label: 'Перейти в корзину', to: '/cart' },
    });
  };

  return (
    <div className="page product">
      <nav className="crumbs" aria-label="Навигационная цепочка">
        <Link to="/catalog">Каталог</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/catalog?category=${cat.id}`}>{cat.name}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product__layout">
        <div className="gallery">
          <div className="gallery__main">
            <ProductImage
              key={`${current.index}-${current.view}-${color.id}`}
              product={product}
              colorHex={color.hex}
              index={current.index}
              view={current.view}
              className="gallery__img"
              eager
            />
          </div>
          {shots.length > 1 && (
            <div className="gallery__thumbs" role="tablist" aria-label="Ракурсы">
              {shots.map((s, i) => (
                <button
                  key={s.label}
                  role="tab"
                  aria-selected={i === shot}
                  aria-label={s.label}
                  className={i === shot ? 'is-active' : ''}
                  onClick={() => setShot(i)}
                >
                  <ProductImage product={product} colorHex={color.hex} index={s.index} view={s.view} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product__info">
          <h1 className="product__title">{product.name}</h1>
          <p className="product__price">{formatPrice(product.price)}</p>
          <p className="product__desc">{product.description}</p>

          <div className="opt">
            <p className="opt__label">
              Цвет: <span>{color.name}</span>
            </p>
            <div className="opt__swatches" role="radiogroup" aria-label="Цвет">
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  role="radio"
                  aria-checked={c.id === color.id}
                  aria-label={c.name}
                  title={c.name}
                  className={`swatch ${c.id === color.id ? 'is-active' : ''}`}
                  style={{ background: c.hex }}
                  onClick={() => setColorId(c.id)}
                />
              ))}
            </div>
          </div>

          {product.sizes.length > 0 && (
            <div className="opt">
              <p className="opt__label" id="size-label">
                Размер{!product.sizeRequired && <span> — по желанию</span>}
              </p>
              <div
                id="size-group"
                tabIndex={-1}
                className="chips"
                role="radiogroup"
                aria-labelledby="size-label"
                aria-invalid={sizeError}
                aria-describedby={sizeError ? 'size-error' : undefined}
              >
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    role="radio"
                    aria-checked={size === s}
                    className={`chip chip--size ${size === s ? 'is-active' : ''}`}
                    onClick={() => {
                      setSize(size === s && !product.sizeRequired ? '' : s);
                      setSizeError(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p id="size-error" className="field-error">
                  Выберите размер, чтобы добавить товар в корзину.
                </p>
              )}
            </div>
          )}

          <p className={`stock ${soldOut ? 'stock--out' : product.stock <= 5 ? 'stock--low' : ''}`}>
            {soldOut ? 'Нет в наличии' : product.stock <= 5 ? `В наличии: осталось ${product.stock} шт.` : 'В наличии'}
          </p>

          <div className="product__buy">
            <QuantityInput value={qty} onChange={setQty} max={maxQty} />
            <button className="btn btn--dark btn--wide" onClick={addToCart} disabled={soldOut}>
              {soldOut ? 'Нет в наличии' : 'Добавить в корзину'}
            </button>
          </div>
          <FavoriteButton productId={product.id} name={product.name} withLabel className="product__fav" />

          <dl className="specs">
            <div>
              <dt>Материал</dt>
              <dd>{product.material}</dd>
            </div>
            {product.sizes.length > 0 && (
              <div>
                <dt>Размеры</dt>
                <dd>{product.sizes.join(', ')}</dd>
              </div>
            )}
            <div>
              <dt>Цвета</dt>
              <dd>{product.colors.map((c) => c.name).join(', ')}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="about-item" aria-labelledby="about-item-title">
        <h2 id="about-item-title" className="h2">О товаре</h2>
        <div className="about-item__cols">
          <div>
            {product.details.map((d, i) => (
              <p key={i}>{d}</p>
            ))}
          </div>
          {product.ornament && (
            <aside className="ornament-note">
              <h3>Орнамент: {product.ornament.name}</h3>
              {product.ornament.meaning ? (
                <p>{product.ornament.meaning}</p>
              ) : (
                <p className="muted">Мы не приписываем этому узору значений, которые не можем подтвердить источниками.</p>
              )}
            </aside>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related" aria-labelledby="related-title">
          <div className="section__head">
            <h2 id="related-title" className="h2">Вам также может понравиться</h2>
          </div>
          <div className="grid grid--4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
