import fs from 'fs';
import path from 'path';

function search(dir) {
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== 'node_modules' && f !== '.git' && f !== 'dist') search(full);
    } else if (f.endsWith('.jsx') || f.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      const lines = content.split('\n');
      lines.forEach((line, idx) => {
        if (line.includes('1.500') || line.includes('1500') || line.includes('300 câu') || line.includes('300 / 300')) {
          console.log(`${full}:${idx + 1}: ${line.trim()}`);
        }
      });
    }
  });
}

search('src');
