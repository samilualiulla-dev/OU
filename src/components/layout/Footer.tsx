import { Link } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';
import { shop } from '@/config/shop';

export function Footer() {
  const { contacts } = shop;
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo variant="light" type="full" size={112} />
          <p>
            Өрнек Арт — казахстанский бренд одежды, аксессуаров и украшений. Мы переносим национальный орнамент
            в вещи на каждый день.
          </p>
        </div>

        <nav className="footer__col" aria-label="Разделы">
          <h2>Магазин</h2>
          <Link to="/">Главная</Link>
          <Link to="/about">О бренде</Link>
          <Link to="/contacts">Контакты</Link>
          <Link to="/favorites">Избранное</Link>
        </nav>

        <nav className="footer__col" aria-label="Каталог">
          <h2>Каталог</h2>
          <Link to="/catalog?category=clothing">Одежда</Link>
          <Link to="/catalog?category=accessories">Аксессуары</Link>
          <Link to="/catalog?category=handmade">Украшения ручной работы</Link>
          <Link to="/catalog">Все товары</Link>
        </nav>

        <div className="footer__col">
          <h2>Связь</h2>
          {contacts.phone && <a href={`tel:${contacts.phone.replace(/\s/g, '')}`}>{contacts.phone}</a>}
          {contacts.email && <a href={`mailto:${contacts.email}`}>{contacts.email}</a>}
          <a href={contacts.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={contacts.tiktok} target="_blank" rel="noreferrer">TikTok</a>
          <span className="footer__muted">{contacts.city}</span>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} OU — Өрнек Арт</span>
        <Link to="/privacy">Политика конфиденциальности</Link>
        <Link to="/delivery">Доставка и возврат</Link>
      </div>
    </footer>
  );
}
