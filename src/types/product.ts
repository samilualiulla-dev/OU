export type CategoryId = 'clothing' | 'accessories' | 'handmade';

export interface Category {
  id: CategoryId;
  /** Название для навигации и фильтров */
  name: string;
  /** Короткое английское имя, используется как подпись на главной */
  label: string;
  description: string;
}

export interface ProductColor {
  id: string;
  name: string;
  /** Цвет изделия — используется в образце цвета и во временной иллюстрации */
  hex: string;
}

/**
 * Тип временной иллюстрации. Когда появятся настоящие фотографии,
 * заполните `images` — иллюстрация больше не будет показываться.
 */
export type ArtKind =
  | 'tshirt'
  | 'hoodie'
  | 'sweatshirt'
  | 'tote'
  | 'crossbody'
  | 'scarf'
  | 'bracelet'
  | 'pendant';

export interface Ornament {
  /** Название узора, например «Қошқар мүйіз» */
  name: string;
  /**
   * Пояснение о культурном значении. Заполняйте только подтверждённой
   * информацией — если её нет, оставьте поле пустым.
   */
  meaning?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  /** Одна строка для карточки */
  shortDescription: string;
  description: string;
  /** Абзацы блока «О товаре» — дизайн, детали, уход */
  details: string[];
  material: string;
  /** Цена в тенге, целое число */
  price: number;
  /** Размеры. Пустой массив — товар без размера */
  sizes: string[];
  /** Обязателен ли выбор размера (одежда — да, аксессуары — нет) */
  sizeRequired: boolean;
  colors: ProductColor[];
  /** Остаток на складе. 0 — нет в наличии */
  stock: number;
  /** ISO-дата появления, для сортировки «Сначала новые» */
  createdAt: string;
  /** Условный рейтинг популярности, для сортировки */
  popularity: number;
  featured?: boolean;
  ornament?: Ornament;
  /** Пути к настоящим фото: /images/products/<slug>/1.webp. Первое — основное */
  images?: string[];
  art: ArtKind;
  /** Где на временной иллюстрации расположен орнамент */
  artPlacement?: 'chest' | 'back' | 'pocket' | 'band' | 'center';
}
