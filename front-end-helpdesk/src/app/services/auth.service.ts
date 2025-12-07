import { Injectable } from '@angular/core';
import { Credenciais } from '../models/credentials';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../config/api.config';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  jwtService: JwtHelperService = new JwtHelperService();
  
  constructor(private http: HttpClient) { }

  authenticate(creds: Credenciais) {
    return this.http.post(
      `${API_CONFIG.baseUrl}/login`,
      creds,
      {
        observe: 'response',
        responseType: 'text'
      }
    );
  }

  successfulLogin(authToken: string) {
    localStorage.setItem('token', authToken);
  }

  // Retorna o token do localStorage
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Retorna a lista de perfis do usuário decodificada do token
  getRoles(): string[] {
    const token = this.getToken();
    if (!token) {
      return [];
    }
    try {
      const decodedToken = this.jwtService.decodeToken(token);
      
      // Assumimos que o Spring Security usa 'authorities' no payload e o nome do campo de autoridade é 'authority'
      if (decodedToken && decodedToken.authorities) {
        // Mapeia as roles (e.g., ROLE_TECNICO, ROLE_CLIENTE, ROLE_ADMIN)
        return decodedToken.authorities.map((auth: any) => auth.authority);
      }
      return [];
    } catch (e) {
      console.error("Erro ao decodificar token:", e);
      return [];
    }
  }

  // Verifica se o usuário possui o perfil de TÉCNICO
  isTecnico(): boolean {
    const roles = this.getRoles();
    // O Spring Security usa o prefixo "ROLE_" por padrão
    return roles.includes('ROLE_TECNICO');
  }

  // === NOVOS MÉTODOS PARA O MENU CONDICIONAL ===

  // 1. Verifica se é TÉCNICO ou ADMIN (Menu Completo de Gerenciamento)
  isTecnicoOuAdmin(): boolean {
    const roles = this.getRoles();
    return roles.includes('ROLE_TECNICO') || roles.includes('ROLE_ADMIN');
  }

  // 2. Verifica se é CLIENTE (Menu Simplificado)
  isCliente(): boolean {
    const roles = this.getRoles();
    // Para ser considerado "CLIENTE" para fins de menu simplificado, 
    // ele deve ter o perfil de CLIENTE e NÃO ser Técnico ou Admin
    return roles.includes('ROLE_CLIENTE') && !this.isTecnicoOuAdmin();
  }
  
  // ===========================================

  isAuthenticated(): boolean {
    let token = this.getToken();
    if (token != null) {
      return !this.jwtService.isTokenExpired(token);
    }
    return false;
  }

  logout() {
    localStorage.clear();
  }
}