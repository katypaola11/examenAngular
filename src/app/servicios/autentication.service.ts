import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AutenticacionService {

  private readonly USER_KEY = 'user';

  private usuarioValido = {
    usuario: 'admin',
    password: '1234'
  };

  constructor() {}

  login(usuario: string, password: string): boolean {
    if (
      usuario === this.usuarioValido.usuario &&
      password === this.usuarioValido.password
    ) {
      localStorage.setItem(this.USER_KEY, usuario);
      return true;
    }
    return false;
  }

  sesionIniciada(): boolean {
    return localStorage.getItem(this.USER_KEY) !== null;
  }

  logout(): void {
    localStorage.removeItem(this.USER_KEY);
  }

  getUsuario(): string | null {
    return localStorage.getItem(this.USER_KEY);
  }
}
