const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // We will replace specific occurrences
      content = content.replace(/>\$/g, '>₹'); // e.g. >$
      content = content.replace(/\$</g, '₹<'); // just in case
      content = content.replace(/"\$/g, '"₹');
      content = content.replace(/'\$/g, "'₹");
      content = content.replace(/`Pay \$\$\{/g, "`Pay ₹${"); // CheckoutPage button
      content = content.replace(/`\$\$\{/g, "`₹${"); // anywhere else
      content = content.replace(/\$\{product.price/g, '₹{product.price'); // wait, ${ is part of JSX or template.
      // Wait, in JSX: <p>${product.price}</p>
      // The $ is literal. The { is JSX interpolation.
      content = content.replace(/>\$\{/g, '>₹{');
      
      // Let's just fix the files manually since there aren't that many that display price
      // Actually, doing replace(`\$\$\{`, `₹\$\{`) covers string templates like \`\$\${total}\`
      content = content.replace(/ \$\$\{/g, ' ₹${'); 

      // For JSX elements: <p>${product.price}</p> -> <p>₹{product.price}</p>
      // The replace(/>\$\{/g, '>₹{') will handle this! Wait, >${ is two characters.
      content = content.replace(/>\$\{/g, '>₹{');
      content = content.replace(/> \$\{/g, '> ₹{');
      
      // Hardcoded $ in OverviewPage
      content = content.replace(/\$45,231\.89/g, '₹45,231.89');
      content = content.replace(/tickFormatter={\(value\) => `\$\$\{value\}`}/g, 'tickFormatter={(value) => `₹${value}`}');

      // ProductListingPage filters
      if (file === 'ProductListingPage.jsx') {
        content = content.replace(/useState\(3000\)/g, 'useState(250000)');
        content = content.replace(/priceRange\(3000\)/g, 'priceRange(250000)');
        content = content.replace(/max="3000"/g, 'max="250000"');
        content = content.replace(/setPriceRange\(3000\)/g, 'setPriceRange(250000)');
        content = content.replace(/step="50"/g, 'step="1000"');
        content = content.replace(/Max Price: \$\{/g, 'Max Price: ₹{');
      }
      
      fs.writeFileSync(fullPath, content);
    }
  }
}

replaceInDir(path.join(__dirname, 'src'));
console.log('Currency replaced successfully!');
