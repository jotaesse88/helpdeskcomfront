import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HTTP_INTERCEPTORS // Importante para configurar o provider
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  /**
   * Intercepta a requisição e anexa o token JWT se ele existir no localStorage.
   */
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      // 1. Pega o token do localStorage
      let token = localStorage.getItem('token');

      // 2. Se o token existir, clona a requisição e adiciona o header de autorização
      if (token) {
          const cloneReq =
              request.clone({ 
                  // Adiciona o header 'Authorization' com o formato 'Bearer token'
                  headers: request.headers.set('Authorization', `Bearer ${token}`) 
              });
          
          // 3. Continua a requisição com o token anexado
          return next.handle(cloneReq);
      } else {
          // 4. Se não houver token, continua a requisição original
          return next.handle(request);
      }
  }

}

/**
 * Provider a ser adicionado no AppModule para registrar o interceptor.
 */
export const AuthInterceptorProvider = [
    {
        provide: HTTP_INTERCEPTORS,
        useClass: AuthInterceptor,
        multi: true // Permite múltiplos interceptors
    }
]