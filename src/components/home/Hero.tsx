import { Link } from 'react-router-dom';
import { products } from '@/data/products';
import { ProductImage } from '@/components/product/ProductImage';

// В hero — футболка «Мүйіз». Когда появится фотосессия, замените
// содержимое .hero__visual на <img src="/images/hero.webp" …>.
const heroProduct = products.find((p) => p.slug === 'futbolka-muiz') ?? products[0];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero__ghost" src="/brand/logo-mark.webp" alt="" aria-hidden="true" />
      <div className="hero__text">
        <h1 id="hero-title" className="hero__title">
          OU — Tradition in&nbsp;Every Detail.
        </h1>
        <p className="hero__lead">
          Казахская культура в современном стиле. Создано с уважением к традициям, предназначено для повседневной
          жизни.
        </p>
        <Link to="/catalog" className="btn btn--dark">
          Смотреть коллекцию
        </Link>
      </div>
      <div className="hero__visual">
        <ProductImage product={heroProduct} colorHex="#3E2A20" className="hero__main" eager />
        <figure className="hero__detail">
          <ProductImage product={heroProduct} colorHex="#EEE5D5" view="detail" />
          <figcaption>Вышивка қошқар мүйіз, гладь</figcaption>
        </figure>
      </div>
    </section>
  );
}
