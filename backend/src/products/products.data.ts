import { Product, StockStatus } from './product.entity';

export const PRODUCTS_DATA: Product[] = [
  // Electronics
  { id: 1, name: 'iPhone 15 Pro', category: 'Electronics', price: 1199, stock_status: StockStatus.IN_STOCK, description: 'Latest Apple flagship smartphone' },
  { id: 2, name: 'Samsung Galaxy S24', category: 'Electronics', price: 999, stock_status: StockStatus.IN_STOCK, description: 'Android powerhouse with AI features' },
  { id: 3, name: 'MacBook Air M3', category: 'Electronics', price: 1299, stock_status: StockStatus.LOW_STOCK, description: 'Ultra-thin laptop with Apple silicon' },
  { id: 4, name: 'Sony WH-1000XM5', category: 'Electronics', price: 349, stock_status: StockStatus.IN_STOCK, description: 'Industry-leading noise cancelling headphones' },
  { id: 5, name: 'iPad Pro 12.9"', category: 'Electronics', price: 1099, stock_status: StockStatus.OUT_OF_STOCK, description: 'Professional tablet with M2 chip' },
  { id: 6, name: 'Dell XPS 15', category: 'Electronics', price: 1799, stock_status: StockStatus.IN_STOCK, description: 'Premium Windows laptop for creators' },
  { id: 7, name: 'AirPods Pro 2nd Gen', category: 'Electronics', price: 249, stock_status: StockStatus.IN_STOCK, description: 'Advanced noise cancelling earbuds' },
  { id: 8, name: 'LG OLED 65"', category: 'Electronics', price: 1599, stock_status: StockStatus.LOW_STOCK, description: '4K OLED Smart TV with webOS' },
  { id: 9, name: 'Nintendo Switch OLED', category: 'Electronics', price: 349, stock_status: StockStatus.IN_STOCK, description: 'Hybrid gaming console' },
  { id: 10, name: 'Logitech MX Master 3', category: 'Electronics', price: 99, stock_status: StockStatus.OUT_OF_STOCK, description: 'Advanced wireless mouse for productivity' },

  // Clothing
  { id: 11, name: 'Nike Air Max 270', category: 'Clothing', price: 150, stock_status: StockStatus.IN_STOCK, description: 'Classic lifestyle sneaker with Max Air cushioning' },
  { id: 12, name: 'Levi\'s 501 Jeans', category: 'Clothing', price: 89, stock_status: StockStatus.IN_STOCK, description: 'Original straight fit denim jeans' },
  { id: 13, name: 'Adidas Ultraboost 23', category: 'Clothing', price: 190, stock_status: StockStatus.LOW_STOCK, description: 'Premium running shoes with Boost technology' },
  { id: 14, name: 'North Face Puffer Jacket', category: 'Clothing', price: 299, stock_status: StockStatus.IN_STOCK, description: 'Warm and water-resistant winter jacket' },
  { id: 15, name: 'Zara Floral Dress', category: 'Clothing', price: 59, stock_status: StockStatus.OUT_OF_STOCK, description: 'Elegant floral print summer dress' },
  { id: 16, name: 'H&M Basic T-Shirt Pack', category: 'Clothing', price: 29, stock_status: StockStatus.IN_STOCK, description: 'Pack of 3 cotton essentials' },
  { id: 17, name: 'Uniqlo Merino Sweater', category: 'Clothing', price: 79, stock_status: StockStatus.IN_STOCK, description: 'Fine merino wool crewneck' },
  { id: 18, name: 'Puma Sports Shorts', category: 'Clothing', price: 45, stock_status: StockStatus.LOW_STOCK, description: 'Lightweight training shorts' },

  // Food
  { id: 19, name: 'Organic Olive Oil 1L', category: 'Food', price: 18, stock_status: StockStatus.IN_STOCK, description: 'Extra virgin cold-pressed olive oil' },
  { id: 20, name: 'Premium Dark Chocolate 72%', category: 'Food', price: 8, stock_status: StockStatus.IN_STOCK, description: 'Belgian single-origin dark chocolate' },
  { id: 21, name: 'Arabica Coffee Beans 500g', category: 'Food', price: 22, stock_status: StockStatus.IN_STOCK, description: 'Specialty grade Colombian arabica' },
  { id: 22, name: 'Himalayan Pink Salt 1kg', category: 'Food', price: 12, stock_status: StockStatus.LOW_STOCK, description: 'Natural unrefined mineral salt' },
  { id: 23, name: 'Raw Honey 500g', category: 'Food', price: 16, stock_status: StockStatus.IN_STOCK, description: 'Pure unfiltered wildflower honey' },
  { id: 24, name: 'Matcha Green Tea Powder', category: 'Food', price: 28, stock_status: StockStatus.OUT_OF_STOCK, description: 'Ceremonial grade Japanese matcha' },
  { id: 25, name: 'Quinoa 1kg', category: 'Food', price: 14, stock_status: StockStatus.IN_STOCK, description: 'Organic white quinoa superfood' },
  { id: 26, name: 'Almond Butter 350g', category: 'Food', price: 11, stock_status: StockStatus.IN_STOCK, description: 'Natural no-added-sugar almond butter' },

  // Books
  { id: 27, name: 'Clean Code - Robert Martin', category: 'Books', price: 45, stock_status: StockStatus.IN_STOCK, description: 'A handbook of agile software craftsmanship' },
  { id: 28, name: 'The Pragmatic Programmer', category: 'Books', price: 49, stock_status: StockStatus.IN_STOCK, description: 'From journeyman to master developer' },
  { id: 29, name: 'Designing Data-Intensive Apps', category: 'Books', price: 59, stock_status: StockStatus.LOW_STOCK, description: 'Big ideas behind reliable, scalable systems' },
  { id: 30, name: 'Atomic Habits', category: 'Books', price: 19, stock_status: StockStatus.IN_STOCK, description: 'Tiny changes, remarkable results' },
  { id: 31, name: 'The Lean Startup', category: 'Books', price: 25, stock_status: StockStatus.IN_STOCK, description: 'How continuous innovation creates success' },
  { id: 32, name: 'Deep Work', category: 'Books', price: 22, stock_status: StockStatus.OUT_OF_STOCK, description: 'Rules for focused success in a distracted world' },

  // Sports
  { id: 33, name: 'Yoga Mat Premium 6mm', category: 'Sports', price: 65, stock_status: StockStatus.IN_STOCK, description: 'Non-slip eco-friendly yoga mat' },
  { id: 34, name: 'Adjustable Dumbbells Set', category: 'Sports', price: 299, stock_status: StockStatus.LOW_STOCK, description: '5-50 lbs adjustable weight set' },
  { id: 35, name: 'Resistance Bands Pack', category: 'Sports', price: 35, stock_status: StockStatus.IN_STOCK, description: '5-level resistance training set' },
  { id: 36, name: 'Jump Rope Speed', category: 'Sports', price: 28, stock_status: StockStatus.IN_STOCK, description: 'Adjustable ball-bearing jump rope' },
  { id: 37, name: 'Foam Roller Deep Tissue', category: 'Sports', price: 45, stock_status: StockStatus.OUT_OF_STOCK, description: 'Firm foam roller for muscle recovery' },

  // Home
  { id: 38, name: 'Dyson V15 Detect', category: 'Home', price: 749, stock_status: StockStatus.IN_STOCK, description: 'Cordless vacuum with laser dust detection' },
  { id: 39, name: 'Instant Pot Duo 7-in-1', category: 'Home', price: 99, stock_status: StockStatus.IN_STOCK, description: 'Electric pressure cooker multi-use' },
  { id: 40, name: 'Nespresso Vertuo Next', category: 'Home', price: 189, stock_status: StockStatus.LOW_STOCK, description: 'Coffee and espresso machine' },
  { id: 41, name: 'KitchenAid Stand Mixer', category: 'Home', price: 449, stock_status: StockStatus.IN_STOCK, description: 'Professional 5-qt tilt-head mixer' },
  { id: 42, name: 'Philips Hue Starter Kit', category: 'Home', price: 129, stock_status: StockStatus.IN_STOCK, description: 'Smart LED lighting with bridge' },
  { id: 43, name: 'Roomba i7+ Robot Vacuum', category: 'Home', price: 599, stock_status: StockStatus.OUT_OF_STOCK, description: 'Self-emptying robot vacuum cleaner' },
  { id: 44, name: 'Air Purifier HEPA H13', category: 'Home', price: 199, stock_status: StockStatus.IN_STOCK, description: 'True HEPA air purification 500 sq ft' },

  // Beauty
  { id: 45, name: 'CeraVe Moisturizing Cream', category: 'Beauty', price: 19, stock_status: StockStatus.IN_STOCK, description: 'Fragrance-free daily moisturizer with ceramides' },
  { id: 46, name: 'Ordinary Niacinamide 10%', category: 'Beauty', price: 12, stock_status: StockStatus.IN_STOCK, description: 'High-strength vitamin and mineral blemish formula' },
  { id: 47, name: 'Dyson Airwrap Complete', category: 'Beauty', price: 599, stock_status: StockStatus.LOW_STOCK, description: 'Multi-styler and dryer without extreme heat' },
  { id: 48, name: 'La Roche-Posay SPF 50+', category: 'Beauty', price: 28, stock_status: StockStatus.IN_STOCK, description: 'Ultra-light daily sunscreen for face' },
  { id: 49, name: 'Foreo LUNA 4 Cleansing', category: 'Beauty', price: 199, stock_status: StockStatus.OUT_OF_STOCK, description: 'Facial cleansing and firming device' },
  { id: 50, name: 'Vitamix Personal Blender', category: 'Beauty', price: 249, stock_status: StockStatus.IN_STOCK, description: 'Smoothie and self-cleaning personal blender' },
];
