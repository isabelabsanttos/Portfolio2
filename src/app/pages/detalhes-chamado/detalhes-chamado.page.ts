import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: false,
})
export class DetalhesChamadoPage implements OnInit {

  chamado: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService
  ) {}

  ngOnInit() {
    // Buscar o chamado pelo id passado na rota
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamado(id);
  }

  // Navegar para a tela de atualização de status
  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  // Retorna a cor do badge de acordo com o status
  getCorStatus(status: string): string {
    switch (status) {
      case 'Aberto': return '#ffa502';
      case 'Em atendimento': return '#1e90ff';
      case 'Concluído': return '#2ed573';
      case 'Cancelado': return '#ff4757';
      default: return '#aaa';
    }
  }

  // Retorna a cor do badge de acordo com a prioridade
  getCorPrioridade(prioridade: string): string {
    switch (prioridade) {
      case 'Urgente': return '#ff4757';
      case 'Alta': return '#ffa502';
      case 'Média': return '#1e90ff';
      case 'Baixa': return '#2ed573';
      default: return '#aaa';
    }
  }
}
