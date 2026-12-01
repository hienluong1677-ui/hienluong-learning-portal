import fs from 'fs';
import path from 'path';

const filesToFix = [
  'src/components/Footer.jsx',
  'src/components/Navbar.jsx',
  'src/data/questions/management-principles.json',
  'src/data/questions/production-and-service.json',
  'src/data/questions.json',
  'src/pages/AdminPage.jsx',
  'src/pages/HomePage.jsx',
  'src/pages/MaterialsPage.jsx',
  'src/pages/SubjectDetailPage.jsx',
  'src/services/auth.js',
  'index.html'
];

filesToFix.forEach(rel => {
  const p = path.resolve(rel);
  if (!fs.existsSync(p)) return;
  let text = fs.readFileSync(p, 'utf8');
  const original = text;
  
  // Replace " & " with " và " (careful with JSX and JSON strings)
  text = text.replaceAll(' & ', ' và ');
  text = text.replaceAll('&amp;', 'và');

  if (text !== original) {
    fs.writeFileSync(p, text, 'utf8');
    console.log(`Replaced ampersands in: ${rel}`);
  }
});
