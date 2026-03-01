
import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Saffron Paneer Tikka',
    description: 'Artisan cottage cheese cubes marinated for 24 hours in saffron-infused Greek yogurt, hand-ground yellow chilies, and cold-pressed mustard oil.',
    price: 14.99,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    isSignature: true
  },
  {
    id: '2',
    name: 'Malabar Prawn Roast',
    description: 'Giant Tiger prawns tossed in a reduction of caramelized shallots, fresh curry leaves, and stone-ground Malabar black pepper.',
    price: 18.50,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isSpicy: true,
    isSignature: true
  },
  {
    id: '3',
    name: 'Lucknowi Galouti Kebab',
    description: 'Melt-in-mouth minced lamb patties infused with 160 secret spices, smoked with clove and ghee. Served with saffron paratha.',
    price: 16.99,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isSpicy: false,
    isSignature: true
  },
  {
    id: '4',
    name: 'Old Delhi Butter Chicken',
    description: 'Tandoor-charred chicken thigh simmered in a velvety sauce of vine-ripened tomatoes, cashew paste, and dried fenugreek leaves.',
    price: 19.99,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isSpicy: false,
    isSignature: true
  },
  {
    id: '5',
    name: 'Dal Makhani Bukhara',
    description: 'Premium black urad lentils slow-cooked for 18 hours on a wood-fire tandoor, finished with white butter and full-fat cream.',
    price: 15.50,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false
  },
  {
    id: '6',
    name: 'Nizam’s Mutton Biryani',
    description: 'Aged basmati rice and tender lamb shank pieces cooked ‘Dum’ style with saffron, fried onions, and kewra water.',
    price: 24.50,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    isVeg: false,
    isSpicy: true,
    isSignature: true
  },
  {
    id: '7',
    name: 'Gulab Jamun Cheesecake',
    description: 'A fusion of hot, syrup-soaked milk dumplings embedded within a silky cream cheese base with a cardamom biscuit crust.',
    price: 10.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false,
    isSignature: true
  },
  {
    id: '8',
    name: 'Royal Kesari Phirni',
    description: 'Ground rice pudding slow-cooked with whole milk, saffron, and almonds. Served in traditional clay pots.',
    price: 8.50,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false
  },
  {
    id: '9',
    name: 'Mango Cardamom Lassi',
    description: 'Fresh Alphonso mangoes blended with artisanal probiotic yogurt and a hint of green cardamom powder.',
    price: 6.50,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=800&q=80',
    isVeg: true,
    isSpicy: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    rating: 5,
    comment: 'The Butter Chicken is hands down the best I have ever had. The smokiness from the tandoor is incredible.',
    date: '2024-03-15'
  },
  {
    id: 't2',
    name: 'Raj Malhotra',
    rating: 5,
    comment: 'Authentic flavors that remind me of home. The Galouti Kebabs actually melt in your mouth.',
    date: '2024-03-10'
  },
  {
    id: 't3',
    name: 'Elena Gilbert',
    rating: 4,
    comment: 'Lovely spot for a family dinner. The Saffron Paneer Tikka was exceptional and very unique.',
    date: '2024-03-05'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
];
