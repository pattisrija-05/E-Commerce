const fs = require('fs');
const path = require('path');

const categories = ["Electronics", "Computers", "Footwear", "Wearables", "Gaming", "Accessories"];

const images = {
  "Electronics": ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800"],
  "Computers": ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&q=80&w=800"],
  "Footwear": ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800"],
  "Wearables": ["https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800"],
  "Gaming": ["https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&q=80&w=800"],
  "Accessories": ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800", "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800"]
};

const productPrefixes = {
  "Electronics": ["Sony", "Samsung", "LG", "Bose", "JBL", "Panasonic", "Philips", "Marshall"],
  "Computers": ["Apple", "Dell", "HP", "Lenovo", "Asus", "Acer", "MSI", "Razer"],
  "Footwear": ["Nike", "Adidas", "Puma", "Reebok", "Vans", "Converse", "New Balance", "Under Armour"],
  "Wearables": ["Apple", "Samsung", "Garmin", "Fitbit", "Fossil", "Amazfit", "Xiaomi", "Boat"],
  "Gaming": ["PlayStation", "Xbox", "Nintendo", "Razer", "Logitech", "Corsair", "SteelSeries", "HyperX"],
  "Accessories": ["Titan", "Ray-Ban", "Fossil", "Casio", "American Tourister", "Wildcraft", "Fastrack", "Daniel Wellington"]
};

const productTypes = {
  "Electronics": ["Wireless Headphones", "Bluetooth Speaker", "4K Smart TV", "Soundbar", "Digital Camera", "True Wireless Earbuds", "Home Theater System"],
  "Computers": ["MacBook Pro", "Inspiron Laptop", "ThinkPad", "Gaming Monitor", "Mechanical Keyboard", "Wireless Mouse", "Desktop PC"],
  "Footwear": ["Running Shoes", "Sneakers", "Walking Shoes", "Sports Shoes", "Casual Shoes", "Training Shoes", "Basketball Shoes"],
  "Wearables": ["Smart Watch", "Fitness Tracker", "GPS Watch", "Hybrid Smartwatch", "Health Band", "Sport Watch"],
  "Gaming": ["Wireless Controller", "Gaming Headset", "Mechanical Keyboard", "Gaming Mouse", "VR Headset", "Gaming Console", "Mousepad"],
  "Accessories": ["Leather Wallet", "Backpack", "Sunglasses", "Analog Watch", "Laptop Bag", "Travel Duffel", "Belt"]
};

let products = [];
let idCounter = 1;

for (const category of categories) {
  for (let i = 0; i < 25; i++) {
    const brand = productPrefixes[category][Math.floor(Math.random() * productPrefixes[category].length)];
    const type = productTypes[category][Math.floor(Math.random() * productTypes[category].length)];
    
    // Generate price in INR (e.g. 500 to 150000 depending on category)
    let minPrice = 1000;
    let maxPrice = 10000;
    if (category === "Computers") { minPrice = 40000; maxPrice = 250000; }
    else if (category === "Electronics") { minPrice = 2000; maxPrice = 80000; }
    else if (category === "Footwear") { minPrice = 1500; maxPrice = 12000; }
    else if (category === "Gaming") { minPrice = 1000; maxPrice = 50000; }
    
    const price = Math.floor(Math.random() * (maxPrice - minPrice + 1) + minPrice);
    
    products.push({
      id: idCounter++,
      name: `${brand} ${type} ${i + 1}`,
      price: price,
      rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
      reviews: Math.floor(Math.random() * 2000) + 10,
      category: category,
      image: images[category][i % 2],
      description: `Premium quality ${type.toLowerCase()} by ${brand}. Features an elegant design, durable build, and top-tier performance for your everyday needs.`,
      featured: i < 2 // First 2 items in each category are featured
    });
  }
}

const mockCategories = categories.map(cat => ({ name: cat, icon: "package" }));

const fileContent = `export const mockProducts = ${JSON.stringify(products, null, 2)};\n\nexport const mockCategories = ${JSON.stringify(mockCategories, null, 2)};\n`;

fs.writeFileSync(path.join(__dirname, 'src', 'data', 'mockData.js'), fileContent);
console.log('Mock data generated successfully!');
