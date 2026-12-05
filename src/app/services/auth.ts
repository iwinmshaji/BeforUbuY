import { Injectable, signal } from '@angular/core';

export interface User {
  name: string;
  email: string;
  password: string;
  city: string;
}

// shortcut: users live in localStorage (demo only, passwords not hashed); swap for a real backend API later.
@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(this.read('bybUser'));

  private read(key: string) {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null');
    } catch {
      return null;
    }
  }

  register(user: User): string {
    const users: User[] = this.read('bybUsers') || [];
    if (users.some((u) => u.email === user.email)) return 'Email already registered';
    users.push(user);
    localStorage.setItem('bybUsers', JSON.stringify(users));
    return '';
  }

  login(email: string, password: string): boolean {
    const users: User[] = this.read('bybUsers') || [];
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) return false;
    localStorage.setItem('bybUser', JSON.stringify(user));
    this.currentUser.set(user);
    return true;
  }

  logout() {
    localStorage.removeItem('bybUser');
    this.currentUser.set(null);
  }
}
