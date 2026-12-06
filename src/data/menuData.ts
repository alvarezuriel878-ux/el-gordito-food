export type MenuCategory = 'all' | 'burgers' | 'parrilla' | 'papas' | 'bebidas';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  price: number;
  description: string;
  image?: string;
  illustrationType?: 'limonada' | 'cacao' | 'jamaica' | 'salsa';
}

export const BUSINESS_CONFIG = {
  name: 'El Gordito Food',
  tagline: 'Hamburguesas smash, parrilla al carbón y tacos preparados al momento.',
  hours: 'Martes a Domingo · 11:30 AM – 9:30 PM',
  deliveryCost: 60,
  currencySymbol: 'C$',
  whatsappPhone: '50587206347',
  quoteWhatsappPhone: '50587206347',
  quoteDisplayPhone: '8720-6347',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=11.7569,-86.0531',
  heroBannerImage: '/src/assets/images/hero_gordito_spread_1796598252800.jpg',
  profileLogoImage: '/src/assets/images/dish_smash_gordito_1796598253244.jpg',
};

export const MENU_CATEGORIES: {
  id: MenuCategory;
  label: string;
  subtitle: string;
  thumbImage?: string;
}[] = [
  {
    id: 'all',
    label: 'Todo el Menú',
    subtitle: 'Carta completa',
    thumbImage: '/src/assets/images/hero_gordito_spread_1796598252800.jpg',
  },
  {
    id: 'burgers',
    label: 'Hamburguesas',
    subtitle: 'Smash & Crispy',
    thumbImage: '/src/assets/images/dish_smash_gordito_1796598253244.jpg',
  },
  {
    id: 'parrilla',
    label: 'Parrilla & Tacos',
    subtitle: 'Cortes y birria',
    thumbImage: '/src/assets/images/dish_churrasco_nandaime_1796598253708.jpg',
  },
  {
    id: 'papas',
    label: 'Papas & Extras',
    subtitle: 'Para compartir',
    thumbImage: '/src/assets/images/dish_loaded_papas_1796598255016.jpg',
  },
  {
    id: 'bebidas',
    label: 'Bebidas Naturales',
    subtitle: 'Frescos del día',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'smash-gordito',
    name: 'Doble Smash El Gordito',
    category: 'burgers',
    categoryLabel: 'Hamburguesas',
    price: 240,
    description:
      'Doble carne sellada a la plancha, queso cheddar maduro, tocino ahumado, cebolla caramelizada y salsa verde de la casa en pan brioche tostado.',
    image: '/src/assets/images/dish_smash_gordito_1796598253244.jpg',
  },
  {
    id: 'churrasco-nandaime',
    name: 'Churrasco al Carbón',
    category: 'parrilla',
    categoryLabel: 'Parrilla & Tacos',
    price: 320,
    description:
      'Corte de res asado a la parrilla con chimichurri verde fresco, tajadas de plátano maduro, chile jalapeño asado y tortillas de maíz calientes.',
    image: '/src/assets/images/dish_churrasco_nandaime_1796598253708.jpg',
  },
  {
    id: 'tacos-birria',
    name: 'Trío de Tacos de Birria',
    category: 'parrilla',
    categoryLabel: 'Parrilla & Tacos',
    price: 210,
    description:
      'Tres tortillas doradas rellenas de res braseada lentamente y queso fundido, cilantro, cebolla blanca, limón fresco y consomé artesanal.',
    image: '/src/assets/images/dish_tacos_birria_1796598254491.jpg',
  },
  {
    id: 'pollo-crispy',
    name: 'Crispy Chicken & Gajos',
    category: 'burgers',
    categoryLabel: 'Hamburguesas',
    price: 225,
    description:
      'Pechuga crujiente especiada con ensalada fresca de repollo, pepinillos encurtidos y aderezo mostaza-miel ahumado, acompañada de papas en gajo.',
    image: '/src/assets/images/dish_pollo_crispy_1796598254883.jpg',
  },
  {
    id: 'loaded-papas',
    name: 'Papas Cargadas al Humo',
    category: 'papas',
    categoryLabel: 'Papas & Extras',
    price: 185,
    description:
      'Papas doradas con cerdo desmechado ahumado, queso cheddar tibio, cebollín verde fresco y rodajas de jalapeño encurtido.',
    image: '/src/assets/images/dish_loaded_papas_1796598255016.jpg',
  },
  {
    id: 'limonada-hierbabuena',
    name: 'Limonada con Hierbabuena',
    category: 'bebidas',
    categoryLabel: 'Bebidas Naturales',
    price: 65,
    description:
      'Limón recién exprimido, hojas frescas de hierbabuena machacadas, hielo frappé y un toque ligero de azúcar morena.',
    illustrationType: 'limonada',
  },
  {
    id: 'fresco-cacao',
    name: 'Fresco de Cacao Tradicional',
    category: 'bebidas',
    categoryLabel: 'Bebidas Naturales',
    price: 75,
    description:
      'Receta nicaragüense preparada con cacao tostado molido, canela aromática, leche fría y hielo picado.',
    illustrationType: 'cacao',
  },
  {
    id: 'jamaica-jengibre',
    name: 'Té Frío de Jamaica & Jengibre',
    category: 'bebidas',
    categoryLabel: 'Bebidas Naturales',
    price: 65,
    description:
      'Infusión natural de flor de jamaica con jengibre rallado y rodaja de limón verde, sin colorantes artificiales.',
    illustrationType: 'jamaica',
  },
  {
    id: 'extra-chimichurri',
    name: 'Dúo de Salsas de la Casa',
    category: 'papas',
    categoryLabel: 'Papas & Extras',
    price: 45,
    description:
      'Porción doble de nuestro chimichurri verde artesanal y salsa ahumada para acompañar carnes o papas.',
    illustrationType: 'salsa',
  },
];

export function formatCurrency(amount: number): string {
  return `${BUSINESS_CONFIG.currencySymbol} ${amount.toLocaleString('es-NI')}`;
}
