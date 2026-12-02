import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';
import { Icon } from '@/components/ui/Icon';
import { useCart } from '@/store/CartContext';
import { useFavorites } from '@/store/FavoritesContext';
import { SearchOverlay } from './SearchOverlay';

export const NAV = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О бренде' },
  { to: '/contacts', label: 'Контакты' },
];

export function Header() {
  const { pathname } = useLocation();
  const { count } = useCart();
  const { ids } = useFavorites();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const overHero = pathname === '/' && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? 'hidden' : '';
  }, [menuOpen, searchOpen]);

  return (
    <>
      <header className={`header ${overHero ? 'header--clear' : ''}`}>
        <div className="header__inner">
          <button
            className="icon-btn header__burger"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>

          <div className="header__logo">
            <Logo size={46} />
          </div>

          <nav className="header__nav" aria-label="Основная навигация">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end}>
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            <button className="icon-btn" aria-label="Поиск" onClick={() => setSearchOpen(true)}>
              <Icon name="search" />
            </button>
            <Link to="/favorites" className="icon-btn header__fav" aria-label={`Избранное, товаров: ${ids.length}`}>
              <Icon name="heart" />
              {ids.length > 0 && <span className="badge">{ids.length}</span>}
            </Link>
            <Link to="/cart" className="icon-btn" aria-label={`Корзина, товаров: ${count}`}>
              <Icon name="bag" />
              {count > 0 && <span className="badge">{count}</span>}
            </Link>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} hidden={!menuOpen}>
        <nav aria-label="Мобильная навигация">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end}>
              {n.label}
            </NavLink>
          ))}
          <NavLink to="/favorites">Избранное</NavLink>
        </nav>
        <div className="mobile-menu__cats">
          <Link to="/catalog?category=clothing">Одежда</Link>
          <Link to="/catalog?category=accessories">Аксессуары</Link>
          <Link to="/catalog?category=handmade">Украшения ручной работы</Link>
        </div>
      </div>

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}
