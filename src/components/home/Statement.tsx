import { Logo } from '@/components/brand/Logo';

export function Statement() {
  return (
    <section className="statement" aria-label="Девиз бренда">
      <Logo variant="light" size={64} link={false} className="statement__mark" />
      <blockquote>
        <p lang="kk" className="statement__kk">
          Өткеннен шабыт.
          <br />
          Болашаққа бағыт.
        </p>
        <p className="statement__ru">Вдохновение из прошлого. Направление в будущее.</p>
      </blockquote>
    </section>
  );
}
