import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // Rota padrão redireciona para o login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  // Tela de Login
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule)
  },
  // Menu Principal
  {
    path: 'menu',
    loadChildren: () => import('./pages/menu/menu.module').then(m => m.MenuPageModule)
  },
  // Cadastro de Chamado
  {
    path: 'cadastro-chamado',
    loadChildren: () => import('./pages/cadastro-chamado/cadastro-chamado.module').then(m => m.CadastroChamadoPageModule)
  },
  // Lista de Chamados
  {
    path: 'lista-chamados',
    loadChildren: () => import('./pages/lista-chamados/lista-chamados.module').then(m => m.ListaChamadosPageModule)
  },
  // Detalhes do Chamado (com parâmetro id)
  {
    path: 'detalhes-chamado/:id',
    loadChildren: () => import('./pages/detalhes-chamado/detalhes-chamado.module').then(m => m.DetalhesChamadoPageModule)
  },
  // Atualizar Status (com parâmetro id)
  {
    path: 'atualizar-status/:id',
    loadChildren: () => import('./pages/atualizar-status/atualizar-status.module').then(m => m.AtualizarStatusPageModule)
  },
  // Cadastro de Técnico
  {
    path: 'cadastro-tecnico',
    loadChildren: () => import('./pages/cadastro-tecnico/cadastro-tecnico.module').then(m => m.CadastroTecnicoPageModule)
  },
  // Lista de Técnicos
  {
    path: 'lista-tecnicos',
    loadChildren: () => import('./pages/lista-tecnicos/lista-tecnicos.module').then(m => m.ListaTecnicosPageModule)
  },
  // Resumo dos Chamados
  {
    path: 'resumo',
    loadChildren: () => import('./pages/resumo/resumo.module').then(m => m.ResumoPageModule)
  },
  // Sobre o Aplicativo
  {
    path: 'sobre',
    loadChildren: () => import('./pages/sobre/sobre.module').then(m => m.SobrePageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
