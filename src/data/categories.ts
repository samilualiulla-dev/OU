import type { Category, CategoryId } from '@/types/product';

export const categories: Category[] = [
  {
    id: 'clothing',
    name: 'Одежда',
    label: 'Clothing',
    description: 'Футболки, худи и свитшоты из хлопка с вышитыми и напечатанными орнаментами.',
  },
  {
    id: 'accessories',
    name: 'Аксессуары',
    label: 'Accessories',
    description: 'Шопперы, сумки и платки из натуральных тканей.',
  },
  {
    id: 'handmade',
    name: 'Украшения ручной работы',
    label: 'Handmade',
    description: 'Браслеты и кулоны, которые мастера собирают вручную.',
  },
];

export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id)!;
