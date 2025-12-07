import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {

  constructor(
    private router: Router,
    private toastr: ToastrService,
    public authService: AuthService // Mantido como 'public' para acesso no template
  ) { }

  ngOnInit(): void {
    // Certifique-se de que a rota 'nav/home' existe e é a desejada após o login
    this.router.navigate(['nav/home']); 
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.toastr.info('Sessão encerrada com sucesso!', 'Logout');
  }

  // Novo método para verificar se o usuário tem o menu completo (TÉCNICO ou ADMIN)
  temMenuCompleto(): boolean {
    // ESTA LÓGICA DEVE SER IMPLEMENTADA NO AUTHSERVICE.
    // Assumimos que o AuthService tem um método para checar múltiplos perfis.
    // Por exemplo: se tem perfil TECNICO ou ADMIN.
    // Enquanto o AuthService não é fornecido, vou usar o isTecnico existente, 
    // mas o ideal é que ele checasse também o ADMIN.
    return this.authService.isTecnico(); 
  }
  
  // Novo método para verificar se o usuário é um CLIENTE
  isCliente(): boolean {
    // ESTA LÓGICA DEVE SER IMPLEMENTADA NO AUTHSERVICE.
    // Por exemplo: checar se o usuário SÓ tem o perfil CLIENTE.
    // Você precisará expor um método semelhante a 'isTecnico()' no AuthService
    // chamado 'isCliente()' que checa o perfil.
    return this.authService.isCliente(); 
  }
}