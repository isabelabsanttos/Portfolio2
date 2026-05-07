import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false,
})
export class MenuPage {

  // Opções do menu principal com ícone, título, descrição e rota
  menuItems = [
    { icon: 'add-circle-outline', title: 'Cadastrar Chamado', desc: 'Registrar novo chamado', route: '/cadastro-chamado', color: '#667eea' },
    { icon: 'list-outline', title: 'Lista de Chamados', desc: 'Ver todos os chamados', route: '/lista-chamados', color: '#f093fb' },
    { icon: 'person-add-outline', title: 'Cadastrar Técnico', desc: 'Registrar novo técnico', route: '/cadastro-tecnico', color: '#4facfe' },
    { icon: 'people-outline', title: 'Lista de Técnicos', desc: 'Ver técnicos cadastrados', route: '/lista-tecnicos', color: '#43e97b' },
    { icon: 'bar-chart-outline', title: 'Resumo', desc: 'Resumo dos chamados', route: '/resumo', color: '#fa709a' },
    { icon: 'information-circle-outline', title: 'Sobre', desc: 'Sobre o aplicativo', route: '/sobre', color: '#a18cd1' },
  ];

  constructor(private router: Router) {}

  // Navegar para a rota do item selecionado
  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  // Sair do sistema e voltar ao login
  sair() {
    this.router.navigate(['/login']);
  }
}
