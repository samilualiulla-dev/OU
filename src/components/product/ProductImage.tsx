import type { Product } from '@/types/product';
import { ProductArt, type ArtView } from './ProductArt';

interface Props {
  product: Product;
  colorHex?: string;
  /** Индекс фото, если есть настоящие фотографии */
  index?: number;
  /** Ракурс временной иллюстрации */
  view?: ArtView;
  className?: string;
  eager?: boolean;
}

/**
 * Показывает настоящее фото товара, если оно есть в `product.images`,
 * иначе — временную иллюстрацию. Компонент — единственное место,
 * которое нужно знать о замене плейсхолдеров на фото.
 */
export function ProductImage({ product, colorHex, index = 0, view = 'front', className, eager }: Props) {
  const photo = product.images?.[index];
  if (photo) {
    return (
      <img
        src={photo}
        alt={product.name}
        className={className}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        width={800}
        height={1000}
      />
    );
  }
  return <ProductArt product={product} color={colorHex ?? product.colors[0].hex} view={view} className={className} />;
}
