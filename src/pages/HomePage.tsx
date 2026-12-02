import { usePageMeta } from '@/hooks/usePageMeta';
import { Hero } from '@/components/home/Hero';
import { Featured } from '@/components/home/Featured';
import { BrandStory } from '@/components/home/BrandStory';
import { Categories } from '@/components/home/Categories';
import { Statement } from '@/components/home/Statement';

export default function HomePage() {
  usePageMeta(null, 'OU (Өрнек Арт) — одежда, аксессуары и украшения ручной работы с казахскими орнаментами.');
  return (
    <>
      <Hero />
      <Featured />
      <BrandStory />
      <Categories />
      <Statement />
    </>
  );
}
