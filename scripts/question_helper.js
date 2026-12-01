import fs from 'fs';
import path from 'path';

// Helper to build structured, zero-duplicate question arrays with balanced A/B/C/D options
export function buildQuestions(subjectMeta, rawItems) {
  const letters = ['A', 'B', 'C', 'D'];
  return rawItems.map((item, idx) => {
    // Rotate options deterministically so correct answer isn't always A
    const shift = (idx + item.ch * 3) % 4;
    const rotated = [0, 1, 2, 3].map(i => item.opts[(i + shift) % 4]);
    // item.opts[0] is always the correct answer in rawItems
    const correctIndex = (4 - shift) % 4;
    const correctAnswer = letters[correctIndex];

    const chapterObj = subjectMeta.chapters.find(c => c.id === item.ch);
    return {
      id: `${subjectMeta.prefix}_${String(idx + 1).padStart(3, '0')}`,
      subjectId: subjectMeta.id,
      subjectName: subjectMeta.name,
      chapterId: item.ch,
      chapterTitle: chapterObj ? chapterObj.title : `Chương ${item.ch}`,
      topic: chapterObj ? chapterObj.topic : '',
      level: item.lvl,
      status: 'approved',
      question: item.q,
      options: rotated,
      correctAnswer,
      explanation: item.exp,
      reference: subjectMeta.reference
    };
  });
}

export function saveSubjectQuestions(subjectId, questions) {
  const outPath = path.resolve('src/data/questions', `${subjectId}.json`);
  fs.writeFileSync(outPath, JSON.stringify(questions, null, 2), 'utf8');
  console.log(`Saved ${questions.length} unique questions -> ${subjectId}.json`);
}
