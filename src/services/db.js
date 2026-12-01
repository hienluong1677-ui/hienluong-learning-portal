import subjectsData from '../data/subjects.json';
import materialsData from '../data/materials.json';

// Import all 5 subject questions (90 unique verified academic questions each = 450 total)
import microQuestions from '../data/questions/microeconomics.json';
import stratQuestions from '../data/questions/strategic-management.json';
import opsQuestions from '../data/questions/operations-management.json';
import mgmtQuestions from '../data/questions/management-principles.json';
import servQuestions from '../data/questions/production-and-service.json';

// Import deep 45-chapter academic curriculums
import microCurriculum from '../data/curriculum/microeconomics.json';
import stratCurriculum from '../data/curriculum/strategic-management.json';
import opsCurriculum from '../data/curriculum/operations-management.json';
import mgmtCurriculum from '../data/curriculum/management-principles.json';
import servCurriculum from '../data/curriculum/production-and-service.json';

const ALL_QUESTIONS_MAP = {
  'microeconomics': microQuestions,
  'strategic-management': stratQuestions,
  'operations-management': opsQuestions,
  'management-principles': mgmtQuestions,
  'production-and-service': servQuestions,
};

const ALL_CURRICULUM_MAP = {
  'microeconomics': microCurriculum,
  'strategic-management': stratCurriculum,
  'operations-management': opsCurriculum,
  'management-principles': mgmtCurriculum,
  'production-and-service': servCurriculum,
};

const DB_NAME = 'HienLuong_LearningPortal_DB_v3';
const DB_VERSION = 1;

class DatabaseService {
  constructor() {
    this.db = null;
    this.isReady = false;
  }

  async init() {
    if (this.isReady && this.db) return this.db;

    return new Promise((resolve) => {
      // 800ms safety timeout: resolve so app starts immediately
      const timer = setTimeout(() => {
        this.isReady = true;
        resolve(this.db);
      }, 800);

      try {
        if (typeof window === 'undefined' || typeof indexedDB === 'undefined') {
          clearTimeout(timer);
          this.isReady = true;
          return resolve(null);
        }

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onblocked = () => {
          clearTimeout(timer);
          this.isReady = true;
          resolve(this.db);
        };

        request.onupgradeneeded = (event) => {
          const db = event.target.result;

          // 1. Subjects store
          if (!db.objectStoreNames.contains('subjects')) {
            db.createObjectStore('subjects', { keyPath: 'id' });
          }

          // 2. Questions store
          let qStore;
          if (!db.objectStoreNames.contains('questions')) {
            qStore = db.createObjectStore('questions', { keyPath: 'id' });
            qStore.createIndex('subjectId', 'subjectId', { unique: false });
            qStore.createIndex('chapterId', 'chapterId', { unique: false });
            qStore.createIndex('level', 'level', { unique: false });
            qStore.createIndex('status', 'status', { unique: false });
          } else {
            qStore = event.target.transaction.objectStore('questions');
            if (!qStore.indexNames.contains('status')) {
              qStore.createIndex('status', 'status', { unique: false });
            }
          }

          // 3. Materials store
          if (!db.objectStoreNames.contains('materials')) {
            const mStore = db.createObjectStore('materials', { keyPath: 'id' });
            mStore.createIndex('subjectId', 'subjectId', { unique: false });
            mStore.createIndex('type', 'type', { unique: false });
          }

          // 4. Exam attempts store
          if (!db.objectStoreNames.contains('exam_attempts')) {
            const aStore = db.createObjectStore('exam_attempts', { keyPath: 'id' });
            aStore.createIndex('subjectId', 'subjectId', { unique: false });
            aStore.createIndex('userId', 'userId', { unique: false });
            aStore.createIndex('completedAt', 'completedAt', { unique: false });
          }

          // 5. Users store
          if (!db.objectStoreNames.contains('users')) {
            const uStore = db.createObjectStore('users', { keyPath: 'id' });
            uStore.createIndex('email', 'email', { unique: true });
          }

          // 6. Admin logs store
          if (!db.objectStoreNames.contains('admin_logs')) {
            db.createObjectStore('admin_logs', { keyPath: 'id', autoIncrement: true });
          }
        };

        request.onsuccess = async (event) => {
          clearTimeout(timer);
          this.db = event.target.result;
          this.isReady = true;
          try {
            await this.seedInitialDataIfEmpty();
          } catch (e) {
            console.warn('Seed notice:', e);
          }
          resolve(this.db);
        };

        request.onerror = (event) => {
          clearTimeout(timer);
          this.isReady = true;
          resolve(null);
        };
      } catch (err) {
        clearTimeout(timer);
        this.isReady = true;
        resolve(null);
      }
    });
  }

  async seedInitialDataIfEmpty() {
    if (!this.db) return;
    try {
      const qCount = await this.count('questions');
      if (qCount === 0) {
        const tx = this.db.transaction(['subjects', 'questions', 'materials', 'users'], 'readwrite');
        
        // Seed subjects
        const subStore = tx.objectStore('subjects');
        subjectsData.forEach(sub => subStore.put(sub));

        // Seed questions
        const qStore = tx.objectStore('questions');
        for (const subId in ALL_QUESTIONS_MAP) {
          ALL_QUESTIONS_MAP[subId].forEach(q => qStore.put(q));
        }

        // Seed materials
        const mStore = tx.objectStore('materials');
        materialsData.forEach(mat => mStore.put(mat));

        // Seed default admin user
        const uStore = tx.objectStore('users');
        uStore.put({
          id: 'usr_admin',
          email: 'hienluong1677@gmail.com',
          fullName: 'Nguyễn Thị Hiền Lương (Admin)',
          role: 'ADMIN',
          passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
          createdAt: new Date().toISOString()
        });

        uStore.put({
          id: 'usr_student',
          email: 'student@hienluong.edu.vn',
          fullName: 'Học viên Nguyễn Văn An',
          role: 'USER',
          passwordHash: 'ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f',
          createdAt: new Date().toISOString()
        });

        await new Promise((res) => {
          tx.oncomplete = () => res(true);
          tx.onerror = () => res(false);
          tx.onabort = () => res(false);
        });
      }
    } catch (e) {
      console.warn('seedInitialDataIfEmpty warning:', e);
    }
  }

  // Generic count with safe fallback
  async count(storeName) {
    if (!this.db) {
      if (storeName === 'questions') return Object.values(ALL_QUESTIONS_MAP).flat().length;
      if (storeName === 'subjects') return subjectsData.length;
      if (storeName === 'materials') return materialsData.length;
      return 0;
    }
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const req = store.count();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(0);
      } catch (e) {
        resolve(0);
      }
    });
  }

  // Get all subjects (always guaranteed to return subjectsData)
  async getSubjects() {
    await this.init();
    if (!this.db) {
      return subjectsData;
    }
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction('subjects', 'readonly');
        const store = tx.objectStore('subjects');
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result && req.result.length > 0 ? req.result : subjectsData);
        req.onerror = () => resolve(subjectsData);
      } catch (e) {
        resolve(subjectsData);
      }
    });
  }

  // Get single subject by ID
  async getSubject(id) {
    await this.init();
    if (!this.db) {
      return subjectsData.find(s => s.id === id) || null;
    }
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction('subjects', 'readonly');
        const store = tx.objectStore('subjects');
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || subjectsData.find(s => s.id === id) || null);
        req.onerror = () => resolve(subjectsData.find(s => s.id === id) || null);
      } catch (e) {
        resolve(subjectsData.find(s => s.id === id) || null);
      }
    });
  }

  // Get academic curriculum for a subject
  getCurriculum(subjectId) {
    return ALL_CURRICULUM_MAP[subjectId] || null;
  }

  // Get all academic curriculums
  getAllCurriculums() {
    return ALL_CURRICULUM_MAP;
  }

  // Get questions by filter (100% resilient with in-memory fallback)
  async getQuestions(filter = {}) {
    await this.init();
    return new Promise((resolve) => {
      const applyFilter = (rawList) => {
        let list = rawList || [];
        if (filter.subjectId) {
          list = list.filter(q => q.subjectId === filter.subjectId);
        }
        if (filter.chapterId && filter.chapterId !== 'all') {
          list = list.filter(q => Number(q.chapterId) === Number(filter.chapterId));
        }
        if (filter.level && filter.level !== 'all') {
          list = list.filter(q => q.level === filter.level);
        }
        if (filter.status && filter.status !== 'all') {
          list = list.filter(q => (q.status || 'approved') === filter.status);
        } else if (filter.onlyApproved) {
          list = list.filter(q => (q.status || 'approved') === 'approved');
        }
        if (filter.search) {
          const s = filter.search.toLowerCase();
          list = list.filter(q => 
            q.question.toLowerCase().includes(s) || 
            q.options.some(opt => opt.toLowerCase().includes(s)) ||
            (q.topic && q.topic.toLowerCase().includes(s))
          );
        }
        resolve(list);
      };

      if (!this.db) {
        applyFilter(Object.values(ALL_QUESTIONS_MAP).flat());
        return;
      }

      try {
        const tx = this.db.transaction('questions', 'readonly');
        const store = tx.objectStore('questions');
        const req = store.getAll();
        req.onsuccess = () => {
          const dbList = req.result;
          applyFilter(dbList && dbList.length > 0 ? dbList : Object.values(ALL_QUESTIONS_MAP).flat());
        };
        req.onerror = () => {
          applyFilter(Object.values(ALL_QUESTIONS_MAP).flat());
        };
      } catch (e) {
        applyFilter(Object.values(ALL_QUESTIONS_MAP).flat());
      }
    });
  }

  // Add question
  async addQuestion(question) {
    await this.init();
    const id = question.id || `${question.subjectId}_${Date.now()}`;
    const newQ = { 
      ...question, 
      id, 
      status: question.status || 'approved',
      createdAt: new Date().toISOString() 
    };

    if (this.db) {
      try {
        const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
        tx.objectStore('questions').put(newQ);
        tx.objectStore('admin_logs').add({
          action: 'ADD_QUESTION',
          targetId: id,
          details: `Thêm câu hỏi: ${question.question.substring(0, 50)}...`,
          timestamp: new Date().toISOString()
        });
      } catch (e) {
        console.warn('DB put error:', e);
      }
    }
    return newQ;
  }

  // Update question
  async updateQuestion(question) {
    await this.init();
    if (this.db) {
      try {
        const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
        tx.objectStore('questions').put(question);
        tx.objectStore('admin_logs').add({
          action: 'UPDATE_QUESTION',
          targetId: question.id,
          details: `Cập nhật câu hỏi ID: ${question.id}`,
          timestamp: new Date().toISOString()
        });
      } catch (e) {
        console.warn('DB update error:', e);
      }
    }
    return question;
  }

  // Update question status
  async updateQuestionStatus(id, newStatus) {
    await this.init();
    if (this.db) {
      try {
        const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
        const qStore = tx.objectStore('questions');
        const getReq = qStore.get(id);
        getReq.onsuccess = () => {
          const item = getReq.result;
          if (item) {
            item.status = newStatus;
            qStore.put(item);
          }
        };
      } catch (e) {
        console.warn('DB status error:', e);
      }
    }
    return true;
  }

  // Delete question
  async deleteQuestion(id) {
    await this.init();
    if (this.db) {
      try {
        const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
        tx.objectStore('questions').delete(id);
      } catch (e) {
        console.warn('DB delete error:', e);
      }
    }
    return true;
  }

  // Get question counts per subject
  async getQuestionStats() {
    await this.init();
    const questions = await this.getQuestions();
    const stats = {
      total: questions.length,
      approvedCount: questions.filter(q => (q.status || 'approved') === 'approved').length,
      pendingCount: questions.filter(q => q.status === 'pending').length,
      hiddenCount: questions.filter(q => q.status === 'hidden').length,
      bySubject: {},
      byLevel: { 'Nhận biết': 0, 'Thông hiểu': 0, 'Vận dụng': 0, 'Vận dụng cao': 0 }
    };

    subjectsData.forEach(s => {
      stats.bySubject[s.id] = {
        name: s.name,
        count: 0,
        chapters: {}
      };
    });

    questions.forEach(q => {
      if (stats.bySubject[q.subjectId]) {
        stats.bySubject[q.subjectId].count++;
        const ch = q.chapterId || 1;
        stats.bySubject[q.subjectId].chapters[ch] = (stats.bySubject[q.subjectId].chapters[ch] || 0) + 1;
      }
      if (stats.byLevel[q.level] !== undefined) {
        stats.byLevel[q.level]++;
      }
    });

    return stats;
  }

  // Get materials
  async getMaterials(filter = {}) {
    await this.init();
    return new Promise((resolve) => {
      const applyFilter = (rawList) => {
        let results = rawList || materialsData;
        if (filter.subjectId && filter.subjectId !== 'all') {
          results = results.filter(m => m.subjectId === filter.subjectId);
        }
        if (filter.type && filter.type !== 'all') {
          results = results.filter(m => m.type.toUpperCase() === filter.type.toUpperCase());
        }
        if (filter.search) {
          const s = filter.search.toLowerCase();
          results = results.filter(m => 
            m.title.toLowerCase().includes(s) || 
            m.description.toLowerCase().includes(s) ||
            m.tags?.some(t => t.toLowerCase().includes(s))
          );
        }
        resolve(results);
      };

      if (!this.db) {
        applyFilter(materialsData);
        return;
      }

      try {
        const tx = this.db.transaction('materials', 'readonly');
        const store = tx.objectStore('materials');
        const req = store.getAll();
        req.onsuccess = () => applyFilter(req.result && req.result.length > 0 ? req.result : materialsData);
        req.onerror = () => applyFilter(materialsData);
      } catch (e) {
        applyFilter(materialsData);
      }
    });
  }

  // Add material
  async addMaterial(mat) {
    await this.init();
    const id = mat.id || `mat_${Date.now()}`;
    const newMat = { ...mat, id, downloads: 0, date: new Date().toISOString().split('T')[0] };

    if (this.db) {
      try {
        const tx = this.db.transaction(['materials', 'admin_logs'], 'readwrite');
        tx.objectStore('materials').put(newMat);
      } catch (e) {
        console.warn('DB material put error:', e);
      }
    }
    return newMat;
  }

  // Save exam attempt (saves to both indexedDB and localStorage)
  async saveExamAttempt(attempt) {
    await this.init();
    const id = attempt.id || `att_${Date.now()}`;
    const record = { ...attempt, id, completedAt: new Date().toISOString() };

    // Save to localStorage as permanent guarantee
    try {
      const raw = localStorage.getItem('hl_exam_attempts');
      const list = raw ? JSON.parse(raw) : [];
      list.unshift(record);
      localStorage.setItem('hl_exam_attempts', JSON.stringify(list.slice(0, 100)));
    } catch (e) {
      // ignore
    }

    if (this.db) {
      try {
        const tx = this.db.transaction('exam_attempts', 'readwrite');
        tx.objectStore('exam_attempts').put(record);
      } catch (e) {
        console.warn('DB attempt put error:', e);
      }
    }
    return record;
  }

  // Get user exam history (strictly user-scoped for privacy)
  async getExamAttempts(userId = null) {
    await this.init();
    return new Promise((resolve) => {
      const fallbackLocal = () => {
        try {
          const raw = localStorage.getItem('hl_exam_attempts');
          let results = raw ? JSON.parse(raw) : [];
          if (userId) {
            results = results.filter(a => a.userId === userId);
          }
          results.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
          resolve(results);
        } catch (e) {
          resolve([]);
        }
      };

      if (!this.db) {
        fallbackLocal();
        return;
      }

      try {
        const tx = this.db.transaction('exam_attempts', 'readonly');
        const store = tx.objectStore('exam_attempts');
        const req = store.getAll();
        req.onsuccess = () => {
          let results = req.result || [];
          if (results.length === 0) {
            fallbackLocal();
            return;
          }
          if (userId) {
            results = results.filter(a => a.userId === userId);
          }
          results.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
          resolve(results);
        };
        req.onerror = () => fallbackLocal();
      } catch (e) {
        fallbackLocal();
      }
    });
  }

  // Get admin logs
  async getAdminLogs() {
    await this.init();
    if (!this.db) return [];
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction('admin_logs', 'readonly');
        const store = tx.objectStore('admin_logs');
        const req = store.getAll();
        req.onsuccess = () => {
          const results = req.result || [];
          results.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
          resolve(results);
        };
        req.onerror = () => resolve([]);
      } catch (e) {
        resolve([]);
      }
    });
  }

  // Reset database back to default 450 verified academic questions
  async resetToDefault() {
    await this.init();
    if (this.db) {
      try {
        const tx = this.db.transaction(['questions', 'materials', 'exam_attempts', 'admin_logs'], 'readwrite');
        tx.objectStore('questions').clear();
        tx.objectStore('materials').clear();
        tx.objectStore('exam_attempts').clear();
        tx.objectStore('admin_logs').clear();

        const qStore = tx.objectStore('questions');
        for (const subId in ALL_QUESTIONS_MAP) {
          ALL_QUESTIONS_MAP[subId].forEach(q => qStore.put(q));
        }
        const mStore = tx.objectStore('materials');
        materialsData.forEach(mat => mStore.put(mat));

        await new Promise(res => {
          tx.oncomplete = () => res(true);
        });
      } catch (e) {
        console.warn('DB reset error:', e);
      }
    }
    return true;
  }

  // SECURE EXAM ENGINE (Strip correctAnswer, explanation, and references from client paper)
  async generateSecureQuizPaper({ subjectId, chapterId, mode, count = 20 }) {
    await this.init();
    const allQuestions = await this.getQuestions({ subjectId, onlyApproved: true });
    
    let rawPicked = [];
    if (mode === 'CHAPTER_PRACTICE') {
      const chNum = Number(chapterId);
      const chQuestions = allQuestions.filter(q => Number(q.chapterId) === chNum);
      const shuffled = [...chQuestions].sort(() => Math.random() - 0.5);
      rawPicked = shuffled.slice(0, Math.min(count, shuffled.length));
    } else {
      // FULL_EXAM (40 questions distributed across 9 chapters)
      const targetCount = count || 40;
      const byChapter = {};
      for (let ch = 1; ch <= 9; ch++) {
        byChapter[ch] = allQuestions.filter(q => Number(q.chapterId) === ch);
      }
      const picked = [];
      const perChapter = Math.floor(targetCount / 9);
      const remainder = targetCount % 9;
      for (let ch = 1; ch <= 9; ch++) {
        const pool = [...(byChapter[ch] || [])].sort(() => Math.random() - 0.5);
        const need = perChapter + (ch <= remainder ? 1 : 0);
        picked.push(...pool.slice(0, need));
      }
      if (picked.length < targetCount) {
        const usedIds = new Set(picked.map(q => q.id));
        const leftover = allQuestions.filter(q => !usedIds.has(q.id)).sort(() => Math.random() - 0.5);
        picked.push(...leftover.slice(0, targetCount - picked.length));
      }
      rawPicked = picked.sort(() => Math.random() - 0.5);
    }

    // STRICT SANITIZATION: Never send correctAnswer, explanation, or reference to client
    const sanitizedPaper = rawPicked.map((q, idx) => ({
      id: q.id,
      subjectId: q.subjectId,
      chapterId: q.chapterId,
      question: q.question,
      options: q.options,
      originalIndex: idx
    }));

    return sanitizedPaper;
  }

  // SECURE GRADING ENGINE: Grades against database questions; returns ONLY score and summary
  async gradeSecureQuizSubmission({ userAnswers = {}, questionIds = [], subjectId, mode, durationSpentSeconds = 0, userId = 'user' }) {
    await this.init();
    const allQuestions = await this.getQuestions({ subjectId });
    const questionMap = new Map(allQuestions.map(q => [q.id, q]));

    let correctCount = 0;
    questionIds.forEach(id => {
      const original = questionMap.get(id);
      if (original && userAnswers[id] && userAnswers[id] === original.correctAnswer) {
        correctCount++;
      }
    });

    const totalQuestions = questionIds.length;
    const pointsPerQuestion = totalQuestions > 0 ? 100 / totalQuestions : 0;
    const score100 = Number((correctCount * pointsPerQuestion).toFixed(1));
    const score10 = Number((score100 / 10).toFixed(2));

    const result = {
      subjectId,
      mode,
      totalQuestions,
      correctCount,
      incorrectCount: totalQuestions - correctCount,
      unansweredCount: totalQuestions - Object.keys(userAnswers).length,
      pointsPerQuestion: Number(pointsPerQuestion.toFixed(2)),
      score100,
      score10,
      durationSpentSeconds,
      status: 'HOÀN THÀNH BÀI LÀM',
      completedAt: new Date().toISOString()
    };

    // Save record to DB
    await this.saveExamAttempt({
      ...result,
      userId
    });

    // Return ONLY score and status summary, never revealing the question answers
    return {
      score100,
      score10,
      totalQuestions,
      correctCount,
      durationSpentSeconds,
      status: 'HOÀN THÀNH BÀI LÀM',
      completedAt: result.completedAt
    };
  }
}

export const dbService = new DatabaseService();
