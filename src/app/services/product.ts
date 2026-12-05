import { Injectable, signal } from '@angular/core';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  warranty: string;
  prices: { store: string; price: number; discount: number; inStock: boolean }[];
  priceHistory: number[]; // last 6 months, oldest first
  specs: Record<string, string>;
  pros: string[];
  cons: string[];
  reviews: { user: string; rating: number; text: string }[];
}

export interface Alert {
  id: string;
  target: number;
}

const img = (photo: string) => `https://images.unsplash.com/${photo}?w=600&q=70`;

@Injectable({ providedIn: 'root' })
export class ProductService {
  months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  products: Product[] = [
    {
      id: 'iphone-16',
      name: 'iPhone 16 (128 GB)',
      brand: 'Apple',
      category: 'Mobiles',
      image: img('photo-1592750475338-74b7b21085ab'),
      rating: 4.6,
      reviewCount: 12840,
      warranty: '1 year Apple warranty',
      prices: [
        { store: 'Amazon', price: 71999, discount: 10, inStock: true },
        { store: 'Flipkart', price: 70999, discount: 11, inStock: true },
        { store: 'Croma', price: 72990, discount: 8, inStock: true },
        { store: 'Reliance Digital', price: 73499, discount: 8, inStock: false },
      ],
      priceHistory: [79900, 79900, 77999, 74999, 72499, 70999],
      specs: { Display: '6.1" OLED', Chip: 'A18', Camera: '48 MP + 12 MP', Battery: 'Up to 22 hrs video', Storage: '128 GB' },
      pros: ['Excellent cameras', 'Smooth performance', 'Long software support'],
      cons: ['60 Hz display', 'No charger in box'],
      reviews: [
        { user: 'Arjun K', rating: 5, text: 'Camera and battery are superb. Worth it in the sale.' },
        { user: 'Neha S', rating: 4, text: 'Great phone but the price is high at full MRP.' },
      ],
    },
    {
      id: 'galaxy-s24',
      name: 'Samsung Galaxy S24 (256 GB)',
      brand: 'Samsung',
      category: 'Mobiles',
      image: img('photo-1610945265064-0e34e5519bbf'),
      rating: 4.4,
      reviewCount: 8650,
      warranty: '1 year manufacturer warranty',
      prices: [
        { store: 'Amazon', price: 64999, discount: 22, inStock: true },
        { store: 'Flipkart', price: 62999, discount: 25, inStock: true },
        { store: 'Croma', price: 66990, discount: 20, inStock: true },
      ],
      priceHistory: [74999, 72999, 69999, 67999, 64999, 62999],
      specs: { Display: '6.2" AMOLED 120 Hz', Chip: 'Exynos 2400', Camera: '50 MP + 12 MP + 10 MP', Battery: '4000 mAh', Storage: '256 GB' },
      pros: ['120 Hz display', 'Compact and premium', '7 years of updates'],
      cons: ['Average battery', 'Slow charging'],
      reviews: [
        { user: 'Rahul M', rating: 4, text: 'Beautiful screen, battery lasts a day with normal use.' },
        { user: 'Fathima R', rating: 5, text: 'Got it for 63k on Flipkart, amazing deal.' },
      ],
    },
    {
      id: 'macbook-air-m3',
      name: 'MacBook Air M3 13"',
      brand: 'Apple',
      category: 'Laptops',
      image: img('photo-1496181133206-80ce9b88a853'),
      rating: 4.8,
      reviewCount: 5320,
      warranty: '1 year Apple warranty',
      prices: [
        { store: 'Amazon', price: 99990, discount: 13, inStock: true },
        { store: 'Flipkart', price: 101990, discount: 11, inStock: true },
        { store: 'Croma', price: 104900, discount: 8, inStock: true },
      ],
      priceHistory: [114900, 114900, 109990, 104990, 101990, 99990],
      specs: { Display: '13.6" Liquid Retina', Chip: 'Apple M3', RAM: '8 GB', Storage: '256 GB SSD', Battery: 'Up to 18 hrs' },
      pros: ['Silent fanless design', 'Amazing battery', 'Very light'],
      cons: ['Only 8 GB RAM in base', 'Two USB-C ports'],
      reviews: [
        { user: 'Vishnu P', rating: 5, text: 'Best laptop for students and coding.' },
        { user: 'Anu J', rating: 4, text: 'Fantastic, but get 16 GB if you can.' },
      ],
    },
    {
      id: 'hp-victus-15',
      name: 'HP Victus 15 Gaming Laptop',
      brand: 'HP',
      category: 'Laptops',
      image: img('photo-1603302576837-37561b2e2302'),
      rating: 4.2,
      reviewCount: 3410,
      warranty: '1 year onsite warranty',
      prices: [
        { store: 'Amazon', price: 62990, discount: 21, inStock: true },
        { store: 'Flipkart', price: 61490, discount: 23, inStock: true },
        { store: 'Reliance Digital', price: 64999, discount: 18, inStock: true },
      ],
      priceHistory: [66990, 65990, 64990, 63990, 62990, 61490],
      specs: { Display: '15.6" FHD 144 Hz', CPU: 'Intel i5 12th Gen', GPU: 'RTX 3050 6 GB', RAM: '16 GB', Storage: '512 GB SSD' },
      pros: ['Good gaming performance', '144 Hz screen', '16 GB RAM'],
      cons: ['Heavy', 'Average battery life'],
      reviews: [
        { user: 'Sanjay T', rating: 4, text: 'Runs most games on high settings.' },
        { user: 'Akhil B', rating: 4, text: 'Gets warm but fine for the price.' },
      ],
    },
    {
      id: 'sony-wh1000xm5',
      name: 'Sony WH-1000XM5 Headphones',
      brand: 'Sony',
      category: 'Audio',
      image: img('photo-1505740420928-5e560c06d30e'),
      rating: 4.7,
      reviewCount: 9870,
      warranty: '1 year Sony warranty',
      prices: [
        { store: 'Amazon', price: 26990, discount: 23, inStock: true },
        { store: 'Flipkart', price: 27990, discount: 20, inStock: true },
        { store: 'Croma', price: 29990, discount: 14, inStock: true },
      ],
      priceHistory: [29990, 29990, 27990, 26990, 26990, 26990],
      specs: { Type: 'Over-ear, wireless', ANC: 'Industry-leading', Battery: '30 hrs', Charging: 'USB-C fast charge', Weight: '250 g' },
      pros: ['Best-in-class noise cancelling', 'Comfortable', 'Great call quality'],
      cons: ['Does not fold', 'Expensive'],
      reviews: [
        { user: 'Meera L', rating: 5, text: 'Noise cancelling is magic on flights.' },
        { user: 'Joel D', rating: 4, text: 'Great sound, wish the case was smaller.' },
      ],
    },
    {
      id: 'boat-airdopes-141',
      name: 'boAt Airdopes 141 Earbuds',
      brand: 'boAt',
      category: 'Audio',
      image: img('photo-1590658268037-6bf12165a8df'),
      rating: 3.9,
      reviewCount: 45210,
      warranty: '1 year boAt warranty',
      prices: [
        { store: 'Amazon', price: 1099, discount: 73, inStock: true },
        { store: 'Flipkart', price: 1199, discount: 70, inStock: true },
      ],
      priceHistory: [1299, 1199, 999, 1099, 1199, 1099],
      specs: { Type: 'True wireless', Battery: '42 hrs with case', Latency: 'Low-latency mode', 'Water resistance': 'IPX4' },
      pros: ['Very affordable', 'Long battery'],
      cons: ['Average sound', 'Basic mic quality'],
      reviews: [
        { user: 'Ajay N', rating: 4, text: 'Good for the price, battery lasts long.' },
        { user: 'Sneha V', rating: 3, text: 'Mic is not great for calls.' },
      ],
    },
    {
      id: 'apple-watch-s10',
      name: 'Apple Watch Series 10 (GPS)',
      brand: 'Apple',
      category: 'Wearables',
      image: img('photo-1523275335684-37898b6baf30'),
      rating: 4.5,
      reviewCount: 2980,
      warranty: '1 year Apple warranty',
      prices: [
        { store: 'Amazon', price: 44900, discount: 3, inStock: true },
        { store: 'Flipkart', price: 43999, discount: 5, inStock: true },
        { store: 'Croma', price: 46900, discount: 0, inStock: true },
      ],
      priceHistory: [46900, 46900, 46900, 45900, 44900, 43999],
      specs: { Display: 'Always-on Retina', Size: '42 mm', Health: 'ECG, SpO2, sleep', Battery: '18 hrs', 'Water resistance': '50 m' },
      pros: ['Thinnest Apple Watch', 'Great health tracking'],
      cons: ['Daily charging', 'Works only with iPhone'],
      reviews: [
        { user: 'Ann M', rating: 5, text: 'Love the bigger screen and sleep tracking.' },
        { user: 'Kiran G', rating: 4, text: 'Battery could be better.' },
      ],
    },
    {
      id: 'nike-air-max',
      name: 'Nike Air Max Running Shoes',
      brand: 'Nike',
      category: 'Fashion',
      image: img('photo-1542291026-7eec264c27ff'),
      rating: 4.3,
      reviewCount: 6120,
      warranty: '90 days manufacturing defects',
      prices: [
        { store: 'Amazon', price: 7495, discount: 25, inStock: true },
        { store: 'Flipkart', price: 7999, discount: 20, inStock: true },
        { store: 'Myntra', price: 6999, discount: 30, inStock: true },
      ],
      priceHistory: [9995, 9995, 8995, 7995, 7495, 6999],
      specs: { Type: 'Running', Sole: 'Air cushioning', Upper: 'Mesh', Closure: 'Lace-up' },
      pros: ['Very comfortable', 'Stylish'],
      cons: ['Runs slightly small'],
      reviews: [
        { user: 'Hari S', rating: 4, text: 'Comfortable for daily walks. Order a size up.' },
        { user: 'Divya P', rating: 5, text: 'Got it at 30% off on Myntra!' },
      ],
    },
  ];

  categories = [...new Set(this.products.map((p) => p.category))];

  getProduct(id: string) {
    return this.products.find((p) => p.id === id);
  }

  search(term: string, category = 'All') {
    const t = term.toLowerCase().trim();
    return this.products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (p.name.toLowerCase().includes(t) || p.brand.toLowerCase().includes(t) || p.category.toLowerCase().includes(t)),
    );
  }

  best(p: Product) {
    return p.prices.reduce((a, b) => (b.price < a.price ? b : a));
  }

  saving(p: Product) {
    return Math.max(...p.prices.map((s) => s.price)) - this.best(p).price;
  }

  // 0-100: rating is 60%, current best price vs 6-month average is 25%, top discount is 15%
  verdict(p: Product) {
    const avg = p.priceHistory.reduce((a, b) => a + b, 0) / p.priceHistory.length;
    const priceScore = Math.min(Math.max((avg - this.best(p).price) / avg / 0.1, 0), 1);
    const discount = Math.max(...p.prices.map((s) => s.discount));
    const score = Math.round((p.rating / 5) * 60 + priceScore * 25 + Math.min(discount / 30, 1) * 15);
    const label = score >= 75 ? 'Worth Buying' : score >= 60 ? 'Good, Wait for a Deal' : 'Think Twice';
    const color = score >= 75 ? '#34d399' : score >= 60 ? '#fbbf24' : '#f87171';
    return { score, label, color };
  }

  // compare list (max 3), kept in memory
  compareIds = signal<string[]>([]);

  toggleCompare(id: string) {
    this.compareIds.update((ids) =>
      ids.includes(id) ? ids.filter((i) => i !== id) : ids.length < 3 ? [...ids, id] : ids,
    );
  }

  // price alerts, saved in localStorage
  alerts = signal<Alert[]>(this.readAlerts());

  private readAlerts(): Alert[] {
    try {
      return JSON.parse(localStorage.getItem('bybAlerts') || '[]');
    } catch {
      return [];
    }
  }

  setAlert(id: string, target: number) {
    this.alerts.update((list) => [...list.filter((a) => a.id !== id), { id, target }]);
    localStorage.setItem('bybAlerts', JSON.stringify(this.alerts()));
  }

  removeAlert(id: string) {
    this.alerts.update((list) => list.filter((a) => a.id !== id));
    localStorage.setItem('bybAlerts', JSON.stringify(this.alerts()));
  }
}
