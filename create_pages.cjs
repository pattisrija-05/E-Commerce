const fs = require('fs');
const path = require('path');

const pages = [
  "src/pages/customer/HomePage.jsx",
  "src/pages/customer/ProductListingPage.jsx",
  "src/pages/customer/ProductDetailsPage.jsx",
  "src/pages/customer/CartPage.jsx",
  "src/pages/customer/CheckoutPage.jsx",
  "src/pages/customer/WishlistPage.jsx",
  "src/pages/customer/ProfilePage.jsx",
  "src/pages/auth/LoginPage.jsx",
  "src/pages/auth/SignupPage.jsx",
  "src/pages/admin/AdminLayout.jsx",
  "src/pages/admin/OverviewPage.jsx",
  "src/pages/admin/ProductsPage.jsx",
  "src/pages/admin/OrdersPage.jsx"
];

pages.forEach(page => {
  const fullPath = path.join(__dirname, page);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const name = path.basename(page, '.jsx');
  const content = `export function ${name}() {\n  return (\n    <div className="p-8">\n      <h1 className="text-2xl font-bold">${name}</h1>\n    </div>\n  );\n}\n`;
  fs.writeFileSync(fullPath, content);
});
console.log('Done!');
