import { Component, OnInit } from '@angular/core';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false,
})
export class ResumoPage implements OnInit {

  // Totais por status
  totalAbertos: number = 0;
  totalEmAtendimento: number = 0;
  totalConcluidos: number = 0;
  totalCancelados: number = 0;

  // Totais por prioridade
  totalBaixa: number = 0;
  totalMedia: number = 0;
  totalAlta: number = 0;
  totalUrgente: number = 0;

  // Total geral
  totalChamados: number = 0;
  totalTecnicos: number = 0;

  constructor(private chamadosService: ChamadosService) {}

  ngOnInit() {}

  // Atualiza os totais ao entrar na página
  ionViewWillEnter() {
    this.totalChamados = this.chamadosService.listarChamados().length;
    this.totalTecnicos = this.chamadosService.listarTecnicos().length;

    // Contadores por status
    this.totalAbertos = this.chamadosService.contarPorStatus('Aberto');
    this.totalEmAtendimento = this.chamadosService.contarPorStatus('Em atendimento');
    this.totalConcluidos = this.chamadosService.contarPorStatus('Concluído');
    this.totalCancelados = this.chamadosService.contarPorStatus('Cancelado');

    // Contadores por prioridade
    this.totalBaixa = this.chamadosService.contarPorPrioridade('Baixa');
    this.totalMedia = this.chamadosService.contarPorPrioridade('Média');
    this.totalAlta = this.chamadosService.contarPorPrioridade('Alta');
    this.totalUrgente = this.chamadosService.contarPorPrioridade('Urgente');
  }
}
