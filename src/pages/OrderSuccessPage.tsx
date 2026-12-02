import { Link, Navigate, useLocation } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { formatPrice } from '@/lib/format';
import { Logo } from '@/components/brand/Logo';

interface State {
  id: string;
  demo: boolean;
  total: number;
  name: string;
}

export default function OrderSuccessPage() {
  usePageMeta('Заказ оформлен');
  const state = useLocation().state as State | null;
  if (!state) return <Navigate to="/" replace />;

  return (
    <div className="page narrow success">
      <Logo size={72} link={false} />
      <h1 className="h1">{state.demo ? 'Тестовый заказ оформлен' : 'Спасибо, заказ принят'}</h1>
      <p>
        Номер заказа: <strong>{state.id}</strong>
        <br />
        Сумма: {formatPrice(state.total)}
      </p>
      {state.demo ? (
        <p className="notice">
          Это демонстрация: заказ сохранён только в вашем браузере и не передан магазину. Чтобы заказы доходили
          до OU, нужно подключить backend — инструкция в docs/BACKEND.md.
        </p>
      ) : (
        <p>{state.name}, менеджер свяжется с вами, чтобы подтвердить заказ и согласовать оплату и доставку.</p>
      )}
      <Link to="/catalog" className="btn btn--dark">Вернуться в каталог</Link>
    </div>
  );
}
