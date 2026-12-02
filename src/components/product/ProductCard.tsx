import { Link } from 'react-router-dom';
import type { Product } from '@/types/product';
import { formatPrice } from '@/lib/format';
import { ProductImage } from './ProductImage';
import { FavoriteButton } from './FavoriteButton';

/**
 * Карточка товара. При наведении показывается второй ракурс:
 * второе фото, если оно есть, или крупный план орнамента.
 */
export function ProductCard({ product, eager }: { product: Product; eager?: boolean }) {
  const hasSecond = (product.images?.length ?? 0) > 1 || !product.images?.length;
  const soldOut = product.stock === 0;

  return (
    <article className="card">
      <Link to={`/product/${product.slug}`} className="card__media" aria-label={product.name}>
        <ProductImage product={product} className="card__img" eager={eager} />
        {hasSecond && (
          <ProductImage
            product={product}
            index={1}
            view={product.art === 'tshirt' && product.artPlacement === 'back' ? 'back' : 'detail'}
            className="card__img card__img--alt"
          />
        )}
        {soldOut && <span className="card__badge">Нет в наличии</span>}
      </Link>
      <FavoriteButton productId={product.id} name={product.name} className="card__fav" />
      <div className="card__body">
        <h3 className="card__title">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="card__desc">{product.shortDescription}</p>
        <div className="card__foot">
          <span className="card__price">{formatPrice(product.price)}</span>
          <span className="card__swatches" aria-label={`Цвета: ${product.colors.map((c) => c.name).join(', ')}`}>
            {product.colors.map((c) => (
              <span key={c.id} className="swatch-dot" style={{ background: c.hex }} />
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}
