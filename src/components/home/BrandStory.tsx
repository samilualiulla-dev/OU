import { Link } from 'react-router-dom';
import { ProductArt } from '@/components/product/ProductArt';

export function BrandStory() {
  return (
    <section className="story" aria-labelledby="story-title">
      <div className="story__media">
        {/* Замените на фото ткани и вышивки крупным планом */}
        <ProductArt product={{ art: 'sweatshirt', name: 'Деталь орнамента' }} color="#76513B" view="detail" />
      </div>
      <div className="story__text">
        <h2 id="story-title" className="h2">Традиции, которые продолжаются</h2>
        <p className="lead">
          Казахский орнамент — это больше, чем декоративный элемент. Это часть нашей истории, культуры и
          идентичности. OU переосмысливает традиционные мотивы, превращая их в современные предметы, которые
          становятся частью повседневной жизни.
        </p>
        <Link to="/about" className="text-link">Подробнее о бренде</Link>
      </div>
    </section>
  );
}
