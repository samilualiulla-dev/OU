import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta('Страница не найдена');
  return (
    <div className="page narrow empty-page">
      <h1 className="h1">Такой страницы нет</h1>
      <p>Возможно, товар сняли с продажи или ссылка устарела. Загляните в каталог — там всё актуальное.</p>
      <Link to="/catalog" className="btn btn--dark">Открыть каталог</Link>
    </div>
  );
}
