import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _isLogged = signal(false); // señal reactiva: guarda si el usuario está logueado o no

  // Método para loguearse
  login(username: string, password: string): boolean {
    // ⚠️ Aquí podrías poner validación real o contra una API
    if (username === 'admin' && password === '1234') {
      this._isLogged.set(true);
      localStorage.setItem('isLogged', 'true'); // persistir sesión
      return true;
    }
    return false;
  }

  // Método para cerrar sesión
   logout() {
    this._isLogged.set(false);
    localStorage.removeItem('isLogged'); // 🔹 borra sesión del navegador
  }

  // Saber si el usuario está logueado
  isAuthenticated(): boolean {
    const local = localStorage.getItem('isLogged') === 'true';
    return this._isLogged() || local;
  }
}
