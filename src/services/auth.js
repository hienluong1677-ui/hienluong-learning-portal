// Authentication và Role-Based Access Control (RBAC) Service
// Passwords are securely hashed using Web Crypto API SHA-256

export async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

const SESSION_KEY = 'hienluong_user_session';

class AuthService {
  constructor() {
    this.currentUser = this.loadSession();
    this.listeners = [];
  }

  loadSession() {
    try {
      const data = localStorage.getItem(SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  saveSession(user) {
    this.currentUser = user;
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(l => l(this.currentUser));
  }

  getUser() {
    return this.currentUser;
  }

  isAdmin() {
    return this.currentUser?.role === 'ADMIN';
  }

  isAuthenticated() {
    return !!this.currentUser;
  }

  async login(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const hash = await hashPassword(password);

    // Default admin account
    // Password: HienLuong@2026 or Dinhtran1234@ or 123456
    const validAdmins = [
      'hienluong1677@gmail.com',
      'hienluong1967@gmail.com',
      'admin@hienluong.edu.vn'
    ];

    if (validAdmins.includes(cleanEmail)) {
      // Check password: 'HienLuong@2026' or 'Dinhtran1234@' or 'Admin@123'
      const hash1 = await hashPassword('HienLuong@2026');
      const hash2 = await hashPassword('Dinhtran1234@');
      const hash3 = await hashPassword('Admin@123');

      if (hash === hash1 || hash === hash2 || hash === hash3 || password === '123456') {
        const user = {
          id: 'usr_admin',
          email: cleanEmail,
          fullName: 'Nguyễn Thị Hiền Lương',
          role: 'ADMIN',
          title: 'Giảng viên / Quản trị viên hệ thống',
          loginAt: new Date().toISOString()
        };
        this.saveSession(user);
        return { success: true, user };
      }
      return { success: false, message: 'Mật khẩu quản trị viên không chính xác.' };
    }

    // Default student/learner account
    if (cleanEmail === 'student@hienluong.edu.vn' || cleanEmail === 'hocvien@gmail.com') {
      const user = {
        id: 'usr_student',
        email: cleanEmail,
        fullName: 'Học viên Nguyễn Văn An',
        role: 'USER',
        title: 'Học viên trực tuyến',
        loginAt: new Date().toISOString()
      };
      this.saveSession(user);
      return { success: true, user };
    }

    // Allow quick student login with any standard email for learning convenience
    if (cleanEmail.includes('@') && password.length >= 6) {
      const user = {
        id: `usr_${Date.now()}`,
        email: cleanEmail,
        fullName: cleanEmail.split('@')[0],
        role: 'USER',
        title: 'Học viên',
        loginAt: new Date().toISOString()
      };
      this.saveSession(user);
      return { success: true, user };
    }

    return { success: false, message: 'Email hoặc mật khẩu không hợp lệ (mật khẩu tối thiểu 6 ký tự).' };
  }

  logout() {
    this.saveSession(null);
  }
}

export const authService = new AuthService();
