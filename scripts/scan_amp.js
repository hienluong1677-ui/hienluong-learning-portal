import fs from 'fs';
import path from 'path';

function scan(dir) {
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist') scan(full);
    } else if (file.endsWith('.jsx') || file.endsWith('.js') || file.endsWith('.json') || file.endsWith('.html')) {
      const text = fs.readFileSync(full, 'utf8');
      if (text.includes(' & ') || text.includes('&amp;')) {
        console.log('Ampersand found in: ' + full);
      }
    }
  });
}

scan('src');
console.log('Scan completed.');
