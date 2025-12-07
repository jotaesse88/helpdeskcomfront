import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

// Componentes Gerais
import { NavComponent } from './component/nav/nav.component';
import { LoginComponent } from './component/login/login.component';
import { HomeComponent } from './component/home/home.component';

// Componentes de Tecnico
import { TecnicoComponent } from './component/tecnico/tecnico.component';
import { TecnicoListComponent } from './component/tecnico/tecnico-list/tecnico-list.component';
import { TecnicoCreateComponent } from './component/tecnico/tecnico-create/tecnico-create.component';
import { TecnicoUpdateComponent } from './component/tecnico/tecnico-update/tecnico-update.component';
import { TecnicoDeleteComponent } from './component/tecnico/tecnico-delete/tecnico-delete.component';

// Componentes de Cliente
import { ClienteComponent } from './component/cliente/cliente.component';
import { ClienteListComponent } from './component/cliente/cliente-list/cliente-list.component';
import { ClienteCreateComponent } from './component/cliente/cliente-create/cliente-create.component';
import { ClienteUpdateComponent } from './component/cliente/cliente-update/cliente-update.component';
import { ClienteDeleteComponent } from './component/cliente/cliente-delete/cliente-delete.component';

// Componentes de Chamado
import { ChamadoListComponent } from './component/chamado/chamado-list/chamado-list.component';
import { ChamadoCreateComponent } from './component/chamado/chamado-create/chamado-create.component';
import { ChamadoUpdateComponent } from './component/chamado/chamado-update/chamado-update.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'nav', component: NavComponent, canActivate: [AuthGuard], children: [
      { path: 'home', component: HomeComponent },

      // ROTAS DE TÉCNICOS
      {
        path: 'tecnicos', component: TecnicoComponent, children: [
          { path: '', component: TecnicoListComponent },
          { path: 'create', component: TecnicoCreateComponent },
          { path: 'update/:id', component: TecnicoUpdateComponent },
          { path: 'delete/:id', component: TecnicoDeleteComponent },
        ]
      },

      // ROTAS DE CLIENTES
      {
        path: 'clientes', component: ClienteComponent, children: [
          { path: '', component: ClienteListComponent },
          { path: 'create', component: ClienteCreateComponent },
          { path: 'update/:id', component: ClienteUpdateComponent },
          { path: 'delete/:id', component: ClienteDeleteComponent },
        ]
      },

      // ROTAS DE CHAMADOS (AGORA COM FLUXO PARA TÉCNICO E CLIENTE)
      
      // Rota para a lista geral (Usada pelo Técnico)
      { path: 'chamados', component: ChamadoListComponent },

      // Rotas do CLIENTE (Abrir Chamado e Histórico de Chamados)
      { path: 'chamados/novo', component: ChamadoCreateComponent }, // Mapeia '/nav/chamados/novo' para o componente de criação
      { path: 'chamados/meus', component: ChamadoListComponent }, // Mapeia '/nav/chamados/meus' para a lista (deve ser filtrada no componente)

      // Rotas de Edição e Leitura (Usadas pelo Técnico e/ou Cliente nos detalhes)
      { path: 'chamados/update/:id', component: ChamadoUpdateComponent },
      { path: 'chamados/read/:id', component: ChamadoUpdateComponent },
      
      // ROTAS ANTERIORES REMOVIDAS/AJUSTADAS:
      // A rota { path: 'chamados/create', component: ChamadoCreateComponent } foi substituída por 'chamados/novo'.
    ]
  },
  
  // Rota padrão
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }