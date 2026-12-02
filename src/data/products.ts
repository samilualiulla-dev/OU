import type { Product, ProductColor } from '@/types/product';

/**
 * ДЕМО-КАТАЛОГ.
 * Эти позиции созданы для наполнения витрины и проверки функций магазина.
 * Замените их реальным ассортиментом OU (или подключите backend — см. docs/BACKEND.md).
 * Цены, остатки и составы здесь условные.
 */

const C = {
  milk: { id: 'milk', name: 'Молочный', hex: '#EEE5D5' },
  sand: { id: 'sand', name: 'Песочный', hex: '#D6C0A0' },
  taupe: { id: 'taupe', name: 'Серо-коричневый', hex: '#A58B72' },
  brown: { id: 'brown', name: 'Коричневый', hex: '#76513B' },
  chocolate: { id: 'chocolate', name: 'Шоколадный', hex: '#3E2A20' },
  canvas: { id: 'canvas', name: 'Натуральный', hex: '#E2D3B8' },
  silver: { id: 'silver', name: 'Серебристый', hex: '#C9C4BA' },
  gold: { id: 'gold', name: 'Золотистый', hex: '#C9A66B' },
} satisfies Record<string, ProductColor>;

const KOSHKAR = {
  name: 'Қошқар мүйіз',
  meaning:
    'Один из самых узнаваемых казахских орнаментов. Его основа — стилизованный изгиб рогов барана. В традиционной культуре мотив связывают с достатком и благополучием семьи.',
};

const TUMAR = {
  name: 'Тұмар',
  meaning:
    'Тұмар — традиционный треугольный амулет-оберег. Такие подвески носили и мужчины, и женщины, а их форма до сих пор встречается в казахских украшениях.',
};

const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const products: Product[] = [
  {
    id: 'p-001',
    slug: 'futbolka-muiz',
    name: 'Футболка «Мүйіз»',
    category: 'clothing',
    shortDescription: 'Плотный хлопок, вышивка қошқар мүйіз на груди',
    description:
      'Базовая футболка прямого кроя с небольшим вышитым орнаментом слева на груди. Вещь на каждый день, в которой узор заметен вблизи и не спорит с остальным образом.',
    details: [
      'Орнамент вышит гладью нитью на тон темнее ткани, поэтому выглядит спокойно и не теряет форму после стирки.',
      'Плотный трикотаж держит силуэт, а воротник укреплён тесьмой.',
      'Стирка при 30 °C наизнанку, гладить с изнанки.',
    ],
    material: '100% хлопок, кулирная гладь 220 г/м²',
    price: 14900,
    sizes: CLOTHING_SIZES,
    sizeRequired: true,
    colors: [C.milk, C.sand, C.chocolate],
    stock: 24,
    createdAt: '2026-10-20',
    popularity: 96,
    featured: true,
    ornament: KOSHKAR,
    art: 'tshirt',
    artPlacement: 'chest',
  },
  {
    id: 'p-002',
    slug: 'futbolka-ornek-oversize',
    name: 'Футболка «Өрнек» оверсайз',
    category: 'clothing',
    shortDescription: 'Свободный крой, крупный орнамент на спине',
    description:
      'Оверсайз-футболка со спущенным плечом. Спереди — чистая ткань, на спине — крупный орнамент, напечатанный водными красками.',
    details: [
      'Водные краски впитываются в волокно, поэтому принт остаётся мягким и дышит вместе с тканью.',
      'Удлинённая спинка и широкий рукав.',
      'Стирка при 30 °C наизнанку, без отбеливателя.',
    ],
    material: '100% хлопок, пенье 240 г/м²',
    price: 16900,
    sizes: ['S', 'M', 'L', 'XL'],
    sizeRequired: true,
    colors: [C.chocolate, C.milk],
    stock: 12,
    createdAt: '2026-11-12',
    popularity: 88,
    art: 'tshirt',
    artPlacement: 'back',
  },
  {
    id: 'p-003',
    slug: 'hudi-dala',
    name: 'Худи «Дала»',
    category: 'clothing',
    shortDescription: 'Футер с начёсом, орнамент на кармане',
    description:
      'Тёплое худи с двойным капюшоном и карманом-кенгуру. Орнамент вышит по краю кармана — его видно, когда руки свободны.',
    details: [
      'Трёхнитка с мягким начёсом внутри — подходит для прохладной весны и осени.',
      'Плоские шнурки и металлические наконечники в цвет фурнитуры.',
      'Стирка при 30 °C, сушить в расправленном виде.',
    ],
    material: '80% хлопок, 20% полиэстер, футер 330 г/м²',
    price: 29900,
    sizes: CLOTHING_SIZES,
    sizeRequired: true,
    colors: [C.sand, C.taupe, C.chocolate],
    stock: 9,
    createdAt: '2026-11-01',
    popularity: 91,
    featured: true,
    ornament: KOSHKAR,
    art: 'hoodie',
    artPlacement: 'pocket',
  },
  {
    id: 'p-004',
    slug: 'svitshot-arka',
    name: 'Свитшот «Арқа»',
    category: 'clothing',
    shortDescription: 'Классический свитшот с орнаментальной полосой',
    description:
      'Свитшот свободного кроя с орнаментальной полосой поперёк груди. Подходит и под рубашку, и как самостоятельная вещь.',
    details: [
      'Полоса вышита по всей ширине переда, без швов на узоре.',
      'Манжеты и низ из плотной рибаны не растягиваются со временем.',
      'Стирка при 30 °C наизнанку.',
    ],
    material: '100% хлопок, футер 300 г/м²',
    price: 24900,
    sizes: CLOTHING_SIZES,
    sizeRequired: true,
    colors: [C.milk, C.brown],
    stock: 0,
    createdAt: '2026-09-15',
    popularity: 74,
    art: 'sweatshirt',
    artPlacement: 'band',
  },
  {
    id: 'p-005',
    slug: 'shopper-bazar',
    name: 'Шоппер «Базар»',
    category: 'accessories',
    shortDescription: 'Плотный канвас, вмещает ноутбук 14″',
    description:
      'Эко-шоппер из плотного хлопкового канваса с длинными ручками. Орнамент нанесён по центру — сумку можно носить любой стороной.',
    details: [
      'Внутренний карман на молнии для телефона и ключей.',
      'Ручки прошиты крест-накрест — выдерживают до 10 кг.',
      'Ручная стирка в прохладной воде.',
    ],
    material: '100% хлопок, канвас 340 г/м²',
    price: 7900,
    sizes: [],
    sizeRequired: false,
    colors: [C.canvas, C.chocolate],
    stock: 40,
    createdAt: '2026-10-05',
    popularity: 99,
    featured: true,
    ornament: KOSHKAR,
    art: 'tote',
  },
  {
    id: 'p-006',
    slug: 'sumka-keste',
    name: 'Сумка «Кесте»',
    category: 'accessories',
    shortDescription: 'Сумка через плечо с вышитым клапаном',
    description:
      'Компактная сумка через плечо с клапаном на магните. Вышивка по клапану — главная деталь, остальное максимально просто.',
    details: [
      'Регулируемый ремень, подходит для ношения через плечо и на плече.',
      'Подкладка из хлопка, одно основное отделение.',
      'Протирать влажной тканью, не стирать в машине.',
    ],
    material: 'Хлопковый канвас, подкладка — хлопок',
    price: 18900,
    sizes: [],
    sizeRequired: false,
    colors: [C.brown, C.sand],
    stock: 6,
    createdAt: '2026-11-20',
    popularity: 70,
    art: 'crossbody',
  },
  {
    id: 'p-007',
    slug: 'platok-oramal',
    name: 'Платок «Орамал»',
    category: 'accessories',
    shortDescription: 'Хлопок и лён, орнаментальная кайма',
    description:
      'Квадратный платок 70×70 см с орнаментальной каймой. Носится на шее, на голове или повязывается на ручку сумки.',
    details: [
      'Края обработаны вручную — подшиты узким роликом.',
      'Смесь хлопка и льна мягкая, но держит узел.',
      'Ручная стирка, гладить влажным.',
    ],
    material: '55% лён, 45% хлопок',
    price: 9900,
    sizes: [],
    sizeRequired: false,
    colors: [C.milk, C.taupe],
    stock: 15,
    createdAt: '2026-08-28',
    popularity: 63,
    art: 'scarf',
  },
  {
    id: 'p-008',
    slug: 'braslet-orim',
    name: 'Браслет «Өрім»',
    category: 'handmade',
    shortDescription: 'Плетёный шнур, металлическая вставка с орнаментом',
    description:
      'Браслет из вощёного шнура, сплетённого вручную. В центре — небольшая металлическая пластина с орнаментом.',
    details: [
      'Каждый браслет мастер плетёт отдельно, поэтому рисунок плетения немного отличается.',
      'Скользящая застёжка подгоняет длину под запястье от 15 до 21 см.',
      'Снимайте перед душем и бассейном.',
    ],
    material: 'Вощёный полиэфирный шнур, латунь',
    price: 6900,
    sizes: ['S', 'M', 'L'],
    sizeRequired: false,
    colors: [C.brown, C.chocolate],
    stock: 18,
    createdAt: '2026-11-25',
    popularity: 85,
    featured: true,
    ornament: KOSHKAR,
    art: 'bracelet',
  },
  {
    id: 'p-009',
    slug: 'kulon-tumar',
    name: 'Кулон «Тұмар»',
    category: 'handmade',
    shortDescription: 'Треугольный кулон по мотивам традиционного амулета',
    description:
      'Небольшой треугольный кулон на цепочке. Форма повторяет традиционный тұмар, поверхность украшена гравировкой.',
    details: [
      'Гравировку наносят вручную, поэтому каждый кулон уникален.',
      'Цепочка 45 см с удлинителем на 5 см.',
      'Хранить отдельно от других украшений, чтобы не поцарапать.',
    ],
    material: 'Латунь с гальваническим покрытием',
    price: 12900,
    sizes: [],
    sizeRequired: false,
    colors: [C.silver, C.gold],
    stock: 3,
    createdAt: '2026-10-30',
    popularity: 80,
    ornament: TUMAR,
    art: 'pendant',
  },
];
