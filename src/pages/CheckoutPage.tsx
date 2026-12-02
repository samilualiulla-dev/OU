import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useCartLines } from '@/hooks/useCartLines';
import { useCart } from '@/store/CartContext';
import { formatPrice, plural } from '@/lib/format';
import { createOrder, deliveryCost, type OrderCustomer } from '@/services/orders';
import { KZ_CITIES, shop } from '@/config/shop';
import { ProductImage } from '@/components/product/ProductImage';

type Errors = Partial<Record<keyof OrderCustomer, string>>;

const PHONE_RE = /^(\+7|8)7\d{9}$/;

function validate(f: OrderCustomer): Errors {
  const e: Errors = {};
  if (f.fullName.trim().split(/\s+/).length < 2) e.fullName = 'Укажите имя и фамилию';
  if (!PHONE_RE.test(f.phone.replace(/[\s()-]/g, ''))) e.phone = 'Номер в формате +7 7XX XXX XX XX';
  if (!f.city.trim()) e.city = 'Укажите город';
  if (f.address.trim().length < 5) e.address = 'Укажите улицу, дом и квартиру';
  return e;
}

export default function CheckoutPage() {
  usePageMeta('Оформление заказа');
  const { lines, subtotal, count } = useCartLines();
  const { clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<OrderCustomer>({ fullName: '', phone: '', city: '', address: '', comment: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const delivery = deliveryCost(subtotal);
  const total = subtotal + (delivery ?? 0);

  if (!lines.length && !sending) return <Navigate to="/cart" replace />;

  const set = (k: keyof OrderCustomer) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setSending(true);
    setSubmitError(null);
    try {
      const res = await createOrder({
        customer: form,
        lines: lines.map((l) => ({
          productId: l.productId,
          name: l.product.name,
          size: l.size,
          color: l.color.name,
          quantity: l.quantity,
          price: l.product.price,
        })),
        subtotal,
        delivery,
        total,
      });
      clear();
      navigate('/order/success', { state: { ...res, total, name: form.fullName.split(' ')[0] } });
    } catch {
      setSending(false);
      setSubmitError('Заказ не отправлен: сервер не ответил. Проверьте подключение и нажмите кнопку ещё раз.');
    }
  };

  const field = (k: keyof OrderCustomer, label: string, props: Record<string, unknown> = {}) => (
    <div className={`field ${errors[k] ? 'has-error' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <input
        id={`f-${k}`}
        value={form[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        {...props}
      />
      {errors[k] && (
        <p id={`e-${k}`} className="field-error">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <div className="page checkout">
      <header className="page-head">
        <h1 className="h1">Оформление заказа</h1>
      </header>

      {shop.demoMode && (
        <div className="notice" role="note">
          <strong>Тестовый режим.</strong> Онлайн-оплата и отправка заказов пока не подключены. Заказ сохранится
          только в этом браузере — деньги не списываются, и магазин его не получит.
        </div>
      )}

      <div className="checkout__layout">
        <form className="checkout__form" onSubmit={submit} noValidate>
          <fieldset>
            <legend>Получатель</legend>
            {field('fullName', 'Имя и фамилия', { autoComplete: 'name' })}
            {field('phone', 'Номер телефона', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+7 7__ ___ __ __' })}
          </fieldset>

          <fieldset>
            <legend>Доставка</legend>
            {field('city', 'Город', { list: 'kz-cities', autoComplete: 'address-level2' })}
            <datalist id="kz-cities">
              {KZ_CITIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
            {field('address', 'Адрес доставки', { autoComplete: 'street-address', placeholder: 'Улица, дом, квартира' })}
            <div className="field">
              <label htmlFor="f-comment">Комментарий к заказу</label>
              <textarea id="f-comment" rows={3} value={form.comment} onChange={set('comment')} placeholder="Например, удобное время звонка" />
            </div>
          </fieldset>

          <fieldset>
            <legend>Оплата</legend>
            <div className="pay-options">
              <label className="pay-option is-disabled">
                <input type="radio" name="pay" disabled />
                <span>
                  Kaspi
                  <small>Будет доступно после подключения платёжного провайдера</small>
                </span>
              </label>
              <label className="pay-option">
                <input type="radio" name="pay" defaultChecked />
                <span>
                  Оплата после подтверждения
                  <small>Менеджер свяжется с вами и согласует способ оплаты</small>
                </span>
              </label>
            </div>
          </fieldset>

          {submitError && <p className="field-error" role="alert">{submitError}</p>}

          <button type="submit" className="btn btn--dark btn--wide" disabled={sending}>
            {sending ? 'Оформляем…' : shop.demoMode ? 'Оформить тестовый заказ' : 'Оформить заказ'}
          </button>
          <p className="muted small">
            Нажимая кнопку, вы соглашаетесь с <Link to="/privacy">политикой конфиденциальности</Link> и{' '}
            <Link to="/delivery">условиями доставки и возврата</Link>.
          </p>
        </form>

        <aside className="summary" aria-label="Состав заказа">
          <h2>
            Ваш заказ, {count} {plural(count, 'товар', 'товара', 'товаров')}
          </h2>
          <ul className="summary__lines">
            {lines.map((l) => (
              <li key={l.key}>
                <span className="summary__thumb">
                  <ProductImage product={l.product} colorHex={l.color.hex} />
                  <span className="summary__qty">{l.quantity}</span>
                </span>
                <span className="summary__name">
                  {l.product.name}
                  <small>
                    {l.color.name}
                    {l.size ? `, ${l.size}` : ''}
                  </small>
                </span>
                <span>{formatPrice(l.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Товары</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Доставка</dt>
              <dd>{delivery == null ? 'Уточнит менеджер' : delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}</dd>
            </div>
            <div className="summary__total">
              <dt>Итого</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
