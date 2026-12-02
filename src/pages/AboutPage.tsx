import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ProductArt } from '@/components/product/ProductArt';
import { Rosette } from '@/components/brand/Ornament';
import { Logo } from '@/components/brand/Logo';

export default function AboutPage() {
  usePageMeta('О бренде', 'История и философия OU (Өрнек Арт): казахский орнамент в современной повседневной одежде.');

  return (
    <div className="about">
      <header className="about__intro">
        <div className="about__intro-text">
          <h1 className="h1">О бренде</h1>
          <p className="lead">
            Өрнек в переводе с казахского — «узор». OU появился из простой мысли: орнамент, который веками украшал
            юрты, ковры и одежду, может так же естественно жить на футболке, сумке или браслете.
          </p>
        </div>
        <Logo type="full" size={220} link={false} className="about__logo" />
      </header>

      <section className="about__row">
        <div className="about__media">
          {/* Замените на фото мастерской или процесса вышивки */}
          <ProductArt product={{ art: 'tshirt', name: 'Вышивка на ткани' }} color="#EEE5D5" view="detail" />
        </div>
        <div className="about__text">
          <h2 className="h2">Почему орнамент</h2>
          <p>
            Казахский орнамент — это язык, на котором говорили мастера: в изгибах линий и сочетаниях форм отражались
            природа, быт и представления о мире. Мы хотим, чтобы этот язык звучал не только в музеях и на праздниках,
            но и в обычный вторник.
          </p>
          <p>
            Когда мы используем узор с известным значением — например, қошқар мүйіз, — мы рассказываем о нём. Если
            значение не подтверждено источниками, мы его не придумываем.
          </p>
        </div>
      </section>

      <section className="about__quote" aria-label="Принцип бренда">
        <svg viewBox="-64 -64 128 128" className="about__quote-orn" aria-hidden="true">
          <Rosette color="#A58B72" width={5} />
        </svg>
        <p>Традиция — не музейный экспонат. Это то, что мы носим каждый день.</p>
      </section>

      <section className="about__row about__row--rev">
        <div className="about__media">
          <ProductArt product={{ art: 'tote', name: 'Шоппер OU' }} color="#E2D3B8" />
        </div>
        <div className="about__text">
          <h2 className="h2">Традиция и современность</h2>
          <p>
            Мы не копируем исторические изделия. Мы берём узор, упрощаем его до ясной линии и помещаем туда, где он
            выглядит уместно: небольшая вышивка на груди, полоса на свитшоте, гравировка на кулоне. Орнамент —
            акцент, а не фон.
          </p>
          <h2 className="h2">Материалы и дизайн</h2>
          <p>
            Мы выбираем плотный хлопок, лён и канвас — ткани, которые хорошо держат форму и становятся только лучше с
            годами. Украшения мастера собирают вручную, поэтому каждое немного отличается от другого.
          </p>
        </div>
      </section>

      <section className="about__future">
        <h2 className="h2">Куда мы идём</h2>
        <p className="lead">
          Мы хотим, чтобы вещь с казахским орнаментом была выбором по вкусу, а не только по поводу. Дальше —
          больше ручной работы, коллаборации с мастерами из разных регионов Казахстана и коллекции, в которых
          каждый узор рассказывает свою историю.
        </p>
        <Link to="/catalog" className="btn btn--dark">Смотреть коллекцию</Link>
      </section>
    </div>
  );
}
