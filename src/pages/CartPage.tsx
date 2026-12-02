import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useCartLines } from '@/hooks/useCartLines';
import { useCart } from '@/store/CartContext';
import { useToast } from '@/store/ToastContext';
import { formatPrice, plural } from '@/lib/format';
import { deliveryCost } from '@/services/orders';
import { ProductImage } from '@/components/product/ProductImage';
import { QuantityInput } from '@/components/ui/QuantityInput';
import { Icon } from '@/components/ui/Icon';

export default function CartPage() {
  usePageMeta('Корзина');
  const { lines, subtotal, count } = useCartLines();
  const { remove, setQuantity, changeVariant } = useCart();
  const notify = useToast();
  const delivery = deliveryCost(subtotal);

  if (!lines.length) {
    return (
      <div className="page narrow empty-page">
        <h1 className="h1">Корзина пуста</h1>
        <p>Добавьте вещи из каталога — корзина сохранится, даже если вы закроете вкладку.</p>
        <Link to="/catalog" className="btn btn--dark">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className="page cart">
      <header className="page-head">
        <h1 className="h1">Корзина</h1>
        <p className="page-head__sub">
          {count} {plural(count, 'товар', 'товара', 'товаров')}
        </p>
      </header>

      <div className="cart__layout">
        <ul className="cart__lines">
          {lines.map((l) => (
            <li key={l.key} className="line">
              <Link to={`/product/${l.product.slug}`} className="line__img">
                <ProductImage product={l.product} colorHex={l.color.hex} />
              </Link>
              <div className="line__main">
                <div className="line__top">
                  <Link to={`/product/${l.product.slug}`} className="line__name">{l.product.name}</Link>
                  <span className="line__total">{formatPrice(l.lineTotal)}</span>
                </div>
                <p className="line__unit">{formatPrice(l.product.price)} за шт.</p>

                <div className="line__opts">
                  {l.product.colors.length > 1 && (
                    <label className="select select--sm">
                      <span className="visually-hidden">Цвет</span>
                      <select value={l.colorId} onChange={(e) => changeVariant(l.key, { colorId: e.target.value })}>
                        {l.product.colors.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                      <Icon name="chevronDown" size={14} />
                    </label>
                  )}
                  {l.product.colors.length === 1 && <span className="line__fixed">{l.color.name}</span>}
                  {l.product.sizes.length > 0 && (
                    <label className="select select--sm">
                      <span className="visually-hidden">Размер</span>
                      <select
                        value={l.size ?? ''}
                        onChange={(e) => changeVariant(l.key, { size: e.target.value || undefined })}
                      >
                        {!l.product.sizeRequired && <option value="">Без размера</option>}
                        {l.product.sizes.map((s) => (
                          <option key={s} value={s}>Размер {s}</option>
                        ))}
                      </select>
                      <Icon name="chevronDown" size={14} />
                    </label>
                  )}
                </div>

                <div className="line__bottom">
                  <QuantityInput value={l.quantity} onChange={(n) => setQuantity(l.key, n)} max={Math.min(20, Math.max(1, l.product.stock))} />
                  <button
                    className="line__remove"
                    onClick={() => {
                      remove(l.key);
                      notify({ message: `${l.product.name} удалён из корзины` });
                    }}
                  >
                    <Icon name="trash" size={18} />
                    Удалить
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="summary" aria-label="Итог заказа">
          <h2>Итого</h2>
          <dl>
            <div>
              <dt>Товары</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Доставка</dt>
              <dd>{delivery == null ? 'После подтверждения' : delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}</dd>
            </div>
            <div className="summary__total">
              <dt>К оплате</dt>
              <dd>{formatPrice(subtotal + (delivery ?? 0))}</dd>
            </div>
          </dl>
          <Link to="/checkout" className="btn btn--dark btn--wide">Оформить заказ</Link>
          <Link to="/catalog" className="text-link">Продолжить покупки</Link>
        </aside>
      </div>
    </div>
  );
}
