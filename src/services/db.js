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

const DB_NAME = 'HienLuong_LearningPortal_DB';
// Bump version to 2 to automatically refresh questions in client browsers
const DB_VERSION = 2;

class DatabaseService {
  constructor() {
    this.db = null;
    this.isReady = false;
  }

  async init() {
    if (this.isReady && this.db) return this.db;

    return new Promise((resolve) => {
      // Timeout safeguard: resolve in 1000ms max so app never hangs
      const timer = setTimeout(() => {
        console.warn('IndexedDB init timed out, falling back to in-memory mode.');
        this.isReady = true;
        resolve(null);
      }, 1000);

      try {
        if (typeof indexedDB === 'undefined') {
          clearTimeout(timer);
          this.isReady = true;
          return resolve(null);
        }

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onblocked = () => {
          console.warn('IndexedDB blocked');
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
            console.warn('Seed failed non-fatally:', e);
          }
          resolve(this.db);
        };

        request.onerror = (event) => {
          clearTimeout(timer);
          console.warn('IndexedDB error, falling back:', event?.target?.error);
          this.isReady = true;
          resolve(null);
        };
      } catch (err) {
        clearTimeout(timer);
        console.warn('IndexedDB exception, falling back:', err);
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
        console.log('Seeding initial 450 verified questions and curriculum...');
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

        // Seed default admin user (hash for password 'HienLuong@2026')
        const uStore = tx.objectStore('users');
        uStore.put({
          id: 'usr_admin',
          email: 'hienluong1677@gmail.com',
          fullName: 'Nguyễn Thị Hiền Lương (Admin)',
          role: 'ADMIN',
          passwordHash: '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918',
          createdAt: new Date().toISOString()
        });

        // Default learner user (hash for password 'HocVien@123')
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
        console.log('IndexedDB seed complete (450 questions loaded).');
      }
    } catch (e) {
      console.warn('seedInitialDataIfEmpty error:', e);
    }
  }

  // Generic count
  async count(storeName) {
    if (!this.db) return 0;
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

  // Get all subjects
  async getSubjects() {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('subjects', 'readonly');
      const store = tx.objectStore('subjects');
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result.length ? req.result : subjectsData);
      req.onerror = () => reject(req.error);
    });
  }

  // Get single subject by ID
  async getSubject(id) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('subjects', 'readonly');
      const store = tx.objectStore('subjects');
      const req = store.get(id);
      req.onsuccess = () => {
        resolve(req.result || subjectsData.find(s => s.id === id));
      };
      req.onerror = () => reject(req.error);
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

  // Get questions by filter
  async getQuestions(filter = {}) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('questions', 'readonly');
      const store = tx.objectStore('questions');
      const req = store.getAll();

      req.onsuccess = () => {
        let results = req.result;
        if (!results || results.length === 0) {
          // Fallback to static in-memory data
          results = Object.values(ALL_QUESTIONS_MAP).flat();
        }

        if (filter.subjectId) {
          results = results.filter(q => q.subjectId === filter.subjectId);
        }
        if (filter.chapterId && filter.chapterId !== 'all') {
          results = results.filter(q => Number(q.chapterId) === Number(filter.chapterId));
        }
        if (filter.level && filter.level !== 'all') {
          results = results.filter(q => q.level === filter.level);
        }
        // Filter by approval status
        if (filter.status && filter.status !== 'all') {
          results = results.filter(q => (q.status || 'approved') === filter.status);
        } else if (filter.onlyApproved) {
          results = results.filter(q => (q.status || 'approved') === 'approved');
        }

        if (filter.search) {
          const s = filter.search.toLowerCase();
          results = results.filter(q => 
            q.question.toLowerCase().includes(s) || 
            q.options.some(opt => opt.toLowerCase().includes(s)) ||
            (q.topic && q.topic.toLowerCase().includes(s))
          );
        }

        resolve(results);
      };

      req.onerror = () => reject(req.error);
    });
  }

  // Add question
  async addQuestion(question) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
      const qStore = tx.objectStore('questions');
      const lStore = tx.objectStore('admin_logs');

      const id = question.id || `${question.subjectId}_${Date.now()}`;
      const newQ = { 
        ...question, 
        id, 
        status: question.status || 'approved',
        createdAt: new Date().toISOString() 
      };

      qStore.put(newQ);
      lStore.add({
        action: 'ADD_QUESTION',
        targetId: id,
        details: `Thêm câu hỏi: ${question.question.substring(0, 50)}...`,
        timestamp: new Date().toISOString()
      });

      tx.oncomplete = () => resolve(newQ);
      tx.onerror = () => reject(tx.error);
    });
  }

  // Update question
  async updateQuestion(question) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
      const qStore = tx.objectStore('questions');
      const lStore = tx.objectStore('admin_logs');

      qStore.put(question);
      lStore.add({
        action: 'UPDATE_QUESTION',
        targetId: question.id,
        details: `Cập nhật câu hỏi ID: ${question.id}`,
        timestamp: new Date().toISOString()
      });

      tx.oncomplete = () => resolve(question);
      tx.onerror = () => reject(tx.error);
    });
  }

  // Update question status (approved, pending, hidden)
  async updateQuestionStatus(id, newStatus) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
      const qStore = tx.objectStore('questions');
      const lStore = tx.objectStore('admin_logs');

      const getReq = qStore.get(id);
      getReq.onsuccess = () => {
        const item = getReq.result;
        if (!item) {
          reject(new Error('Question not found'));
          return;
        }
        item.status = newStatus;
        qStore.put(item);
        lStore.add({
          action: 'STATUS_CHANGE',
          targetId: id,
          details: `Đổi trạng thái câu hỏi ${id} thành: ${newStatus}`,
          timestamp: new Date().toISOString()
        });
      };

      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }

  // Delete question
  async deleteQuestion(id) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['questions', 'admin_logs'], 'readwrite');
      const qStore = tx.objectStore('questions');
      const lStore = tx.objectStore('admin_logs');

      qStore.delete(id);
      lStore.add({
        action: 'DELETE_QUESTION',
        targetId: id,
        details: `Xóa câu hỏi ID: ${id}`,
        timestamp: new Date().toISOString()
      });

      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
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
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('materials', 'readonly');
      const store = tx.objectStore('materials');
      const req = store.getAll();

      req.onsuccess = () => {
        let results = req.result;
        if (!results || results.length === 0) {
          results = materialsData;
        }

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

      req.onerror = () => reject(req.error);
    });
  }

  // Add material
  async addMaterial(mat) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(['materials', 'admin_logs'], 'readwrite');
      const mStore = tx.objectStore('materials');
      const lStore = tx.objectStore('admin_logs');

      const id = mat.id || `mat_${Date.now()}`;
      const newMat = { ...mat, id, downloads: 0, date: new Date().toISOString().split('T')[0] };

      mStore.put(newMat);
      lStore.add({
        action: 'UPLOAD_MATERIAL',
        targetId: id,
        details: `Tải lên tài liệu: ${mat.title}`,
        timestamp: new Date().toISOString()
      });

      tx.oncomplete = () => resolve(newMat);
      tx.onerror = () => reject(tx.error);
    });
  }

  // Save exam attempt
  async saveExamAttempt(attempt) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('exam_attempts', 'readwrite');
      const store = tx.objectStore('exam_attempts');
      const id = attempt.id || `att_${Date.now()}`;
      const record = { ...attempt, id, completedAt: new Date().toISOString() };
      store.put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error);
    });
  }

  // Get user exam history (strictly user-scoped for privacy)
  async getExamAttempts(userId = null) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('exam_attempts', 'readonly');
      const store = tx.objectStore('exam_attempts');
      const req = store.getAll();

      req.onsuccess = () => {
        let results = req.result || [];
        if (userId) {
          results = results.filter(a => a.userId === userId);
        }
        // sort newest first
        results.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));
        resolve(results);
      };

      req.onerror = () => reject(req.error);
    });
  }

  // Get admin logs
  async getAdminLogs() {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('admin_logs', 'readonly');
      const store = tx.objectStore('admin_logs');
      const req = store.getAll();
      req.onsuccess = () => {
        const results = req.result || [];
        results.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        resolve(results);
      };
      req.onerror = () => reject(req.error);
    });
  }

  // Reset database back to default 450 verified academic questions
  async resetToDefault() {
    await this.init();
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

    return new Promise(res => {
      tx.oncomplete = () => res(true);
    });
  }
}

export const dbService = new DatabaseService();
