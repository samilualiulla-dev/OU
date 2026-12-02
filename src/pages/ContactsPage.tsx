import { usePageMeta } from '@/hooks/usePageMeta';
import { shop } from '@/config/shop';

export default function ContactsPage() {
  usePageMeta('Контакты', 'Как связаться с OU (Өрнек Арт).');
  const c = shop.contacts;
  return (
    <div className="page narrow prose-page">
      <h1 className="h1">Контакты</h1>
      <p className="lead">
        Проще всего написать нам в Instagram или TikTok — там же мы показываем новые вещи раньше, чем они появляются
        на сайте.
      </p>
      <dl className="contacts">
        <div>
          <dt>Instagram</dt>
          <dd><a href={c.instagram} target="_blank" rel="noreferrer">Написать в Direct</a></dd>
        </div>
        <div>
          <dt>TikTok</dt>
          <dd><a href={c.tiktok} target="_blank" rel="noreferrer">Смотреть видео</a></dd>
        </div>
        {c.phone && (
          <div>
            <dt>Телефон</dt>
            <dd><a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a></dd>
          </div>
        )}
        {c.email && (
          <div>
            <dt>Почта</dt>
            <dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
          </div>
        )}
        <div>
          <dt>Где мы</dt>
          <dd>{c.city}</dd>
        </div>
      </dl>
    </div>
  );
}
