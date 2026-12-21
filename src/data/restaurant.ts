export const RESTAURANT = {
  name: 'The Roof Top Restaurant',
  hindiName: 'द रूफ टॉप रेस्टोरेंट',
  tagline: 'Madhepura’s Signature Open-Air Family Dining',
  city: 'Madhepura, Bihar',
  addressLine1: 'WQHW+G24, Nearby Block',
  addressLine2: 'Madhepura, Bihar 852113',
  plusCode: 'WQHV+CV Madhepura, Bihar',
  phoneDisplay: '090653 16673',
  phoneRaw: '919065316673',
  telHref: 'tel:+919065316673',
  orderOnlineUrl:
    'https://www.google.com/searchviewer/42?cvd=CLw_EicKJeICIjIgEhkiF9LX29IPEQoNL2cvMTFybXNocWpqbRgBOgMI8A0%3D&g2lbs=ALtlIY3SLRicXmqwM7zp0D669bHU9fAAsFwpsV5ts7N8ouSpb-Kc6mqTmTFXpdw6I_U4WSQzyG88&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=x9woa_WBDdGywcsPrIuFSA&ei=x9woa_WBDdGywcsPrIuFSA&fo_s=OA,SOE&opi=79508299&orderType=1&ebb=1&cs=0&foub=mcpp',
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=WQHV%2BCV+Madhepura,+Bihar',
  rating: 3.8,
  reviewCount: 406,
  photoCount: '708+',
  avgCost: '₹500 for two',
  closingTime: '10:30 PM',
  hours: [
    { day: 'Tuesday – Sunday', time: '12:00 PM – 10:30 PM' },
    { day: 'Monday', time: '12:00 PM – 10:00 PM' },
    { day: 'Takeaway & Online Orders', time: 'Open Daily till 10:30 PM' },
  ],
  highlights: [
    'Family Restaurant',
    'LGBTQ+ Friendly',
    'Pure Veg Friendly Kitchen',
    'Open-Air Rooftop Terrace',
  ],
};

export interface SignatureDish {
  id: string;
  name: string;
  hindi: string;
  category: string;
  price: number;
  veg: boolean;
  description: string;
  image: string;
  tag: string;
}

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'paneer-lababdar',
    name: 'Paneer Lababdar',
    hindi: 'पनीर लबाबदार',
    category: 'North Indian Classic',
    price: 295,
    veg: true,
    description:
      'Char-kissed cottage cheese simmered in silky roasted tomato, cashew, and kasuri methi gravy — finished with cream and served hot with garlic naan.',
    image: '/images/signature-paneer.jpg',
    tag: 'House Bestseller',
  },
  {
    id: 'veg-sizzler',
    name: 'Royal Veg Sizzler',
    hindi: 'रॉयल वेज सिज़लर',
    category: 'Sizzlers & Starters',
    price: 340,
    veg: true,
    description:
      'Smoky tandoori paneer tikka, crispy honey chilli potato, charred bell peppers, and herb-butter fries arriving sizzling to your rooftop table.',
    image: '/images/signature-sizzler.jpg',
    tag: 'Crowd Favourite',
  },
  {
    id: 'veg-dum-biryani',
    name: 'Matka Veg Dum Biryani',
    hindi: 'मटका वेज दम बिरयानी',
    category: 'Biryani & Rice',
    price: 260,
    veg: true,
    description:
      'Aged basmati rice slow-steamed in an earthen handi with saffron, crisp birista, paneer cubes, and whole spices. Paired with chilled boondi raita.',
    image: '/images/signature-biryani.jpg',
    tag: 'Chef’s Special',
  },
  {
    id: 'rooftop-mocktails',
    name: 'Evening Mocktail Duo',
    hindi: 'मॉकटेल्स एवं कूलर',
    category: 'Rooftop Bar',
    price: 120,
    veg: true,
    description:
      'Hand-muddled citrus Virgin Mojito and chilled turquoise Blue Lagoon topped with crushed ice and fresh mint — crafted for twilight terrace conversations.',
    image: '/images/signature-mocktails.jpg',
    tag: 'Evening Hit',
  },
];

export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Biryani & Rice'
  | 'Breads & Thali'
  | 'Beverages & Sweets';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  veg: boolean;
  description: string;
  bestseller?: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Biryani & Rice',
  'Breads & Thali',
  'Beverages & Sweets',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'chilli-paneer',
    name: 'Chilli Paneer (Dry / Gravy)',
    category: 'Starters',
    price: 240,
    veg: true,
    description: 'Crispy paneer tossed with bell peppers, spring onion, garlic, and tangy wok sauce.',
    bestseller: true,
  },
  {
    id: 'veg-manchurian',
    name: 'Veg Manchurian (Dry / Gravy)',
    category: 'Starters',
    price: 190,
    veg: true,
    description: 'Golden vegetable dumplings glazed in ginger-garlic soy reduction.',
  },
  {
    id: 'mushroom-chilli',
    name: 'Mushroom Chilli Dry',
    category: 'Starters',
    price: 250,
    veg: true,
    description: 'Button mushrooms wok-fried crisp with cracked black pepper and green chillies.',
  },
  {
    id: 'honey-chilli-potato',
    name: 'Honey Chilli Potato',
    category: 'Starters',
    price: 180,
    veg: true,
    description: 'Crisp potato strips glazed in toasted sesame, chilli flakes, and sweet honey.',
    bestseller: true,
  },
  {
    id: 'baby-corn-crispy',
    name: 'Crispy Baby Corn Pepper Salt',
    category: 'Starters',
    price: 220,
    veg: true,
    description: 'Lightly battered baby corn flash-tossed with garlic and roasted spices.',
  },
  {
    id: 'paneer-tikka-starter',
    name: 'Smoky Paneer Pakoda & Stick',
    category: 'Starters',
    price: 230,
    veg: true,
    description: 'Spiced cottage cheese bites served hot with fresh mint-coriander chutney.',
  },
  {
    id: 'spring-roll',
    name: 'Classic Veg Spring Roll',
    category: 'Starters',
    price: 165,
    veg: true,
    description: 'Crunchy golden rolls filled with julienned vegetables and sweet chilli dip.',
  },
  {
    id: 'white-sauce-pasta',
    name: 'Creamy Alfredo / Red Sauce Pasta',
    category: 'Starters',
    price: 210,
    veg: true,
    description: 'Penne cooked al dente in rich herb-garlic cream or spiced arrabbiata tomato sauce.',
  },

  // Main Course
  {
    id: 'paneer-lababdar-menu',
    name: 'Paneer Lababdar',
    category: 'Main Course',
    price: 295,
    veg: true,
    description: 'Signature velvety cashew-tomato gravy finished with cream and grated paneer.',
    bestseller: true,
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    price: 290,
    veg: true,
    description: 'Soft cottage cheese simmered in rich makhani gravy with butter and cardamom.',
  },
  {
    id: 'paneer-handi',
    name: 'Paneer Handi / Kadhai Paneer',
    category: 'Main Course',
    price: 300,
    veg: true,
    description: 'Slow-cooked with pounded coriander seeds, roasted capsicum, and whole red chillies.',
    bestseller: true,
  },
  {
    id: 'malai-kofta',
    name: 'Royal Malai Kofta',
    category: 'Main Course',
    price: 285,
    veg: true,
    description: 'Melt-in-the-mouth paneer-khoya dumplings nestled in lightly sweet saffron gravy.',
  },
  {
    id: 'matar-paneer',
    name: 'Homestyle Matar Paneer',
    category: 'Main Course',
    price: 260,
    veg: true,
    description: 'Green peas and fresh paneer simmered in classic onion-tomato masala.',
  },
  {
    id: 'dal-makhani',
    name: 'Slow-Simmered Dal Makhani',
    category: 'Main Course',
    price: 230,
    veg: true,
    description: 'Black urad lentils cooked overnight over embers with butter, cream, and ginger.',
    bestseller: true,
  },
  {
    id: 'dal-tadka',
    name: 'Ghee Dal Tadka / Dal Fry',
    category: 'Main Course',
    price: 175,
    veg: true,
    description: 'Yellow lentils tempered with cumin, browned garlic, hing, and red chillies.',
  },
  {
    id: 'chicken-handi',
    name: 'House Chicken Curry / Handi',
    category: 'Main Course',
    price: 340,
    veg: false,
    description: 'Tender chicken slow-braised in aromatic Bihar-meets-North-Indian spiced gravy.',
  },

  // Biryani & Rice
  {
    id: 'veg-dum-biryani-menu',
    name: 'Veg Dum Biryani (With Raita)',
    category: 'Biryani & Rice',
    price: 260,
    veg: true,
    description: 'Fragrant layered basmati rice sealed and steamed with saffron, mint, and whole spices.',
    bestseller: true,
  },
  {
    id: 'paneer-tikka-biryani',
    name: 'Paneer Tikka Biryani',
    category: 'Biryani & Rice',
    price: 295,
    veg: true,
    description: 'Charred paneer tikka layered with spiced biryani rice and fried onions.',
  },
  {
    id: 'kashmiri-pulao',
    name: 'Kashmiri / Matar Pulao',
    category: 'Biryani & Rice',
    price: 220,
    veg: true,
    description: 'Mildly sweet saffron rice studded with roasted cashews, raisins, and green peas.',
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg / Schezwan Fried Rice',
    category: 'Biryani & Rice',
    price: 185,
    veg: true,
    description: 'Smoky wok-tossed basmati rice with crunchy seasonal vegetables and garlic.',
  },
  {
    id: 'veg-hakka-noodles',
    name: 'Veg Hakka / Schezwan Noodles',
    category: 'Biryani & Rice',
    price: 180,
    veg: true,
    description: 'Street-style crisp noodles tossed with peppers, cabbage, and savoury sauces.',
  },
  {
    id: 'jeera-rice',
    name: 'Jeera Rice / Steam Rice',
    category: 'Biryani & Rice',
    price: 140,
    veg: true,
    description: 'Fluffy long-grain basmati rice tempered with crackling whole cumin and ghee.',
  },

  // Breads & Thali
  {
    id: 'mahabhoj-thali',
    name: 'Special Mahabhoj Thali',
    category: 'Breads & Thali',
    price: 360,
    veg: true,
    description:
      'Paneer curry, Dal Makhani, seasonal sabzi, jeera rice, butter naan, raita, papad, salad & sweet.',
    bestseller: true,
  },
  {
    id: 'veg-special-thali',
    name: 'Veg Special Family Thali',
    category: 'Breads & Thali',
    price: 275,
    veg: true,
    description: 'Wholesome weekday & weekend platter with fresh breads, dal, paneer, rice, and raita.',
  },
  {
    id: 'garlic-naan',
    name: 'Butter / Garlic / Cheese Naan',
    category: 'Breads & Thali',
    price: 75,
    veg: true,
    description: 'Hand-stretched tandoor flatbread brushed generously with melted butter and herbs.',
  },
  {
    id: 'paneer-kulcha',
    name: 'Stuffed Paneer / Masala Kulcha',
    category: 'Breads & Thali',
    price: 85,
    veg: true,
    description: 'Soft flaky kulcha packed with spiced cottage cheese and coriander.',
  },
  {
    id: 'lachha-paratha',
    name: 'Lachha Paratha / Missi Roti',
    category: 'Breads & Thali',
    price: 60,
    veg: true,
    description: 'Crisp multi-layered tandoori paratha or rustic gram-flour missi roti.',
  },
  {
    id: 'tandoori-roti',
    name: 'Tandoori Roti (Plain / Butter)',
    category: 'Breads & Thali',
    price: 30,
    veg: true,
    description: 'Freshly blistered whole-wheat bread straight from our clay oven.',
  },

  // Beverages & Sweets
  {
    id: 'virgin-mojito',
    name: 'Virgin Mojito / Blue Lagoon',
    category: 'Beverages & Sweets',
    price: 120,
    veg: true,
    description: 'Refreshing sparkling coolers muddled with fresh mint, lime, and crushed ice.',
    bestseller: true,
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee with Ice Cream',
    category: 'Beverages & Sweets',
    price: 145,
    veg: true,
    description: 'Thick chilled espresso shake crowned with velvety vanilla scoop and chocolate.',
    bestseller: true,
  },
  {
    id: 'kaju-milkshake',
    name: 'Kaju / Chocolate Milkshake',
    category: 'Beverages & Sweets',
    price: 155,
    veg: true,
    description: 'Rich blended milkshakes crafted for families and evening hangouts.',
  },
  {
    id: 'sweet-lassi',
    name: 'Punjabi Lassi / Fresh Lemonade',
    category: 'Beverages & Sweets',
    price: 90,
    veg: true,
    description: 'Cool churned curd lassi or zesty sweet-salt nimbu pani.',
  },
  {
    id: 'gulab-jamun',
    name: 'Warm Gulab Jamun (2 pcs)',
    category: 'Beverages & Sweets',
    price: 95,
    veg: true,
    description: 'Soft golden khoya dumplings soaked in fragrant cardamom-rose syrup.',
    bestseller: true,
  },
  {
    id: 'rasgulla-icecream',
    name: 'Rasgulla / Classic Ice Cream',
    category: 'Beverages & Sweets',
    price: 110,
    veg: true,
    description: 'Vanilla, Chocolate, or Butterscotch scoops to end your rooftop dinner sweetly.',
  },
];

export interface GuestReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  quote: string;
  tag: string;
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'r1',
    author: 'ASF Fabrication',
    role: 'Google Review · Verified Visitor',
    rating: 5,
    date: '2 weeks ago',
    quote:
      'Best restaurant and good environment and best service also best ambiance. Easily our favourite spot to dine in Madhepura.',
    tag: 'Ambiance & Service',
  },
  {
    id: 'r2',
    author: 'Manoj Sah',
    role: 'Local Guide · 53 reviews · 115 photos',
    rating: 4,
    date: 'Local Guide Highlight',
    quote:
      'In a town like Madhepura, bringing restaurant and hospitality services reminiscent of Patna and Delhi is definitely a proud start. Keep growing!',
    tag: 'Town Favourite',
  },
  {
    id: 'r3',
    author: 'Google Dining Summary',
    role: 'Across 406+ Verified Guests',
    rating: 4,
    date: 'Top Review Theme',
    quote:
      'One of the finest dine-in places in the town — warmly praised for family gatherings, rooftop atmosphere, and a rich pure vegetarian menu.',
    tag: 'Pure Veg & Family',
  },
];

export const GALLERY_ITEMS = [
  {
    src: '/images/hero-rooftop.jpg',
    alt: 'Open-air twilight rooftop terrace with Edison lights at The Roof Top Restaurant',
    caption: 'Twilight Terrace Seating',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: '/images/dining-ambiance.jpg',
    alt: 'Warm arched family dining lounge opening out to the terrace',
    caption: 'Family Dining Lounge',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: '/images/royal-thali.jpg',
    alt: 'Special vegetarian brass thali with dal makhani, paneer, rice, and breads',
    caption: 'Special Mahabhoj Thali',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: '/images/signature-sizzler.jpg',
    alt: 'Steaming royal veg sizzler platter with paneer tikka and crispy starters',
    caption: 'Sizzlers from the Kitchen',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: '/images/signature-mocktails.jpg',
    alt: 'Virgin Mojito and Blue Lagoon rooftop mocktails glowing under string lights',
    caption: 'Evening Mocktail Bar',
    span: 'md:col-span-1 md:row-span-1',
  },
];

export const CELEBRATION_OPTIONS = [
  {
    title: 'Birthday & Anniversary Tables',
    desc: 'Warm candle-lit rooftop corners dressed with flowers and curated family platters.',
  },
  {
    title: 'Family Gatherings & Receptions',
    desc: 'Spacious indoor-outdoor seating with custom vegetarian & multi-cuisine thalis.',
  },
  {
    title: 'Friends’ Evenings & Farewell Parties',
    desc: 'Sizzlers, mocktails, noodles, and glowing terrace skies open right until 10:30 PM.',
  },
];
