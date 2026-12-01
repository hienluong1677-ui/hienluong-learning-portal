import fs from 'fs';

const qs = JSON.parse(fs.readFileSync('src/data/questions/microeconomics.json', 'utf8'));
console.log('Count:', qs.length);
const chMap = {};
qs.forEach(q => {
  chMap[q.chapterId] = (chMap[q.chapterId] || 0) + 1;
});
console.log('ChMap:', chMap);
console.log('First 3 questions:', qs.slice(0, 3).map(q => ({ id: q.id, ch: q.chapterId, text: q.question })));
