const categories = ['All', 'Wearables', 'Gaming', 'Computers', 'Footwear', "Men's Clothing"];

const products = [
  // Wearables
  { id: 'w1', name: 'Apple Watch Series 9', price: 41900, category: 'Wearables', rating: 4.8, reviews: 1560, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
  { id: 'w2', name: 'Samsung Galaxy Watch 6', price: 29999, category: 'Wearables', rating: 4.6, reviews: 940, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80' },
  { id: 'w3', name: 'Garmin Fenix 7 Pro', price: 74990, category: 'Wearables', rating: 4.9, reviews: 420, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80' },
  { id: 'w4', name: 'Fitbit Charge 6', price: 14999, category: 'Wearables', rating: 4.4, reviews: 1200, image: 'https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=500&q=80' },
  { id: 'w5', name: 'Apple Watch Ultra 2', price: 89900, category: 'Wearables', rating: 4.9, reviews: 380, image: 'https://images.unsplash.com/photo-1434493789847-2902a52dda56?w=500&q=80' },
  { id: 'w6', name: 'Amazfit GTR 4', price: 16999, category: 'Wearables', rating: 4.5, reviews: 850, image: 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&q=80' },
  { id: 'w7', name: 'Fossil Gen 6 Smartwatch', price: 23995, category: 'Wearables', rating: 4.3, reviews: 410, image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=500&q=80' },
  { id: 'w8', name: 'Whoop 4.0 Strap', price: 24900, category: 'Wearables', rating: 4.6, reviews: 620, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80' },
  { id: 'w9', name: 'Oura Ring Gen3', price: 29999, category: 'Wearables', rating: 4.7, reviews: 890, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80' },
  { id: 'w10', name: 'Withings ScanWatch 2', price: 32999, category: 'Wearables', rating: 4.5, reviews: 310, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80' },

  // Gaming
  { id: 'g1', name: 'PlayStation 5 Console', price: 54990, category: 'Gaming', rating: 4.9, reviews: 4500, image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&q=80' },
  { id: 'g2', name: 'Xbox Series X', price: 54990, category: 'Gaming', rating: 4.8, reviews: 3800, image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=500&q=80' },
  { id: 'g3', name: 'Razer Huntsman V2', price: 17999, category: 'Gaming', rating: 4.7, reviews: 920, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80' },
  { id: 'g4', name: 'Logitech G Pro X Superlight', price: 13995, category: 'Gaming', rating: 4.9, reviews: 2100, image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&q=80' },
  { id: 'g5', name: 'SteelSeries Arctis Nova Pro', price: 29999, category: 'Gaming', rating: 4.8, reviews: 640, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80' },
  { id: 'g6', name: 'Meta Quest 3 VR Headset', price: 49999, category: 'Gaming', rating: 4.7, reviews: 1150, image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&q=80' },
  { id: 'g7', name: 'Corsair K100 RGB', price: 22999, category: 'Gaming', rating: 4.6, reviews: 480, image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80' },
  { id: 'g8', name: 'HyperX Cloud III Wireless', price: 14990, category: 'Gaming', rating: 4.5, reviews: 890, image: 'https://images.unsplash.com/photo-1599669500515-b3e1f2cc0bfa?w=500&q=80' },
  { id: 'g9', name: 'Secretlab TITAN Evo', price: 44990, category: 'Gaming', rating: 4.9, reviews: 3200, image: 'https://images.unsplash.com/photo-1598550473305-94995d901f5e?w=500&q=80' },
  { id: 'g10', name: 'Elgato Stream Deck MK.2', price: 14999, category: 'Gaming', rating: 4.8, reviews: 1450, image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=500&q=80' },

  // Computers
  { id: 'c1', name: 'Apple MacBook Pro M3', price: 169900, category: 'Computers', rating: 4.9, reviews: 890, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80' },
  { id: 'c2', name: 'Dell XPS 15', price: 184990, category: 'Computers', rating: 4.7, reviews: 620, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80' },
  { id: 'c3', name: 'ASUS ROG Zephyrus G14', price: 154990, category: 'Computers', rating: 4.8, reviews: 450, image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80' },
  { id: 'c4', name: 'LG UltraGear 27" 1440p', price: 34999, category: 'Computers', rating: 4.6, reviews: 1100, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80' },
  { id: 'c5', name: 'Lenovo ThinkPad X1 Carbon', price: 149990, category: 'Computers', rating: 4.8, reviews: 580, image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=500&q=80' },
  { id: 'c6', name: 'Apple Mac Studio M2 Max', price: 199900, category: 'Computers', rating: 4.9, reviews: 240, image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?w=500&q=80' },
  { id: 'c7', name: 'Samsung Odyssey G9 49"', price: 135000, category: 'Computers', rating: 4.7, reviews: 390, image: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=500&q=80' },
  { id: 'c8', name: 'HP Spectre x360', price: 139999, category: 'Computers', rating: 4.6, reviews: 410, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80' },
  { id: 'c9', name: 'Acer Predator Helios 300', price: 119990, category: 'Computers', rating: 4.5, reviews: 850, image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=500&q=80' },
  { id: 'c10', name: 'WD Black SN850X 2TB NVMe', price: 16999, category: 'Computers', rating: 4.9, reviews: 1600, image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=500&q=80' },

  // Footwear
  { id: 'f1', name: 'Nike Air Max 2026', price: 14995, category: 'Footwear', rating: 4.8, reviews: 3120, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80' },
  { id: 'f2', name: 'Adidas Ultraboost Light', price: 18999, category: 'Footwear', rating: 4.7, reviews: 2400, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80' },
  { id: 'f3', name: 'Puma RS-X³ Puzzle', price: 9999, category: 'Footwear', rating: 4.5, reviews: 1100, image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500&q=80' },
  { id: 'f4', name: 'New Balance 990v6', price: 21999, category: 'Footwear', rating: 4.9, reviews: 890, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&q=80' },
  { id: 'f5', name: 'ASICS GEL-Kayano 30', price: 15999, category: 'Footwear', rating: 4.8, reviews: 650, image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&q=80' },
  { id: 'f6', name: 'Converse Chuck 70 Classic', price: 5999, category: 'Footwear', rating: 4.7, reviews: 5400, image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80' },
  { id: 'f7', name: 'Vans Old Skool Pro', price: 6499, category: 'Footwear', rating: 4.6, reviews: 4200, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&q=80' },
  { id: 'f8', name: 'Reebok Nano X3', price: 11999, category: 'Footwear', rating: 4.7, reviews: 890, image: 'https://images.unsplash.com/photo-1584735174965-48c48d4daf27?w=500&q=80' },
  { id: 'f9', name: 'Under Armour HOVR Phantom', price: 13999, category: 'Footwear', rating: 4.5, reviews: 670, image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&q=80' },
  { id: 'f10', name: 'Salomon Speedcross 6', price: 12999, category: 'Footwear', rating: 4.8, reviews: 430, image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500&q=80' },

  // Men's Clothing
  { id: 'm1', name: 'Premium Cotton T-Shirt', price: 999, category: "Men's Clothing", rating: 4.8, reviews: 1500, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80' },
  { id: 'm2', name: 'Slim Fit Denim Jeans', price: 2499, category: "Men's Clothing", rating: 4.6, reviews: 850, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80' },
  { id: 'm3', name: 'Classic Oxford Shirt', price: 1899, category: "Men's Clothing", rating: 4.7, reviews: 620, image: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=500&q=80' },
  { id: 'm4', name: 'Lightweight Windbreaker Jacket', price: 3499, category: "Men's Clothing", rating: 4.5, reviews: 410, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80' },
  { id: 'm5', name: 'Athletic Joggers', price: 1499, category: "Men's Clothing", rating: 4.9, reviews: 2100, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&q=80' },
  { id: 'm6', name: 'Fleece Pullover Hoodie', price: 2199, category: "Men's Clothing", rating: 4.8, reviews: 1240, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80' },
  { id: 'm7', name: 'Chino Shorts', price: 1299, category: "Men's Clothing", rating: 4.4, reviews: 380, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&q=80' },
  { id: 'm8', name: 'Tailored Blazer Suit', price: 5999, category: "Men's Clothing", rating: 4.7, reviews: 290, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80' },
  { id: 'm9', name: 'Thermal Base Layer Set', price: 1799, category: "Men's Clothing", rating: 4.6, reviews: 510, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80' },
  { id: 'm10', name: 'V-Neck Cashmere Sweater', price: 4599, category: "Men's Clothing", rating: 4.9, reviews: 890, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80' }
];
