import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  // Arrays para armazenar os dados em memória
  chamados: any[] = [];
  tecnicos: any[] = [];

  constructor() {
    // Dados iniciais de técnicos para demonstração
    this.tecnicos = [
      { id: 1, nome: 'Carlos Técnico', especialidade: 'Hardware', contato: 'carlos@email.com', situacao: 'Ativo' },
      { id: 2, nome: 'Ana Souza', especialidade: 'Software', contato: 'ana@email.com', situacao: 'Ativo' },
      { id: 3, nome: 'Pedro Lima', especialidade: 'Rede', contato: 'pedro@email.com', situacao: 'Ativo' }
    ];

    // Dados iniciais de chamados para demonstração
    this.chamados = [
      {
        id: 1,
        solicitante: 'João Silva',
        setor: 'Financeiro',
        titulo: 'Computador não liga',
        descricao: 'O computador do setor financeiro não está ligando.',
        prioridade: 'Alta',
        dataAbertura: '2026-04-30',
        tecnico: 'Carlos Técnico',
        status: 'Aberto',
        observacao: ''
      },
      {
        id: 2,
        solicitante: 'Maria Santos',
        setor: 'RH',
        titulo: 'Impressora com defeito',
        descricao: 'A impressora do RH está imprimindo com manchas.',
        prioridade: 'Média',
        dataAbertura: '2026-05-01',
        tecnico: 'Ana Souza',
        status: 'Em atendimento',
        observacao: 'Aguardando peça de reposição.'
      },
      {
        id: 3,
        solicitante: 'Roberto Costa',
        setor: 'TI',
        titulo: 'Rede instável',
        descricao: 'A rede do setor de TI está caindo frequentemente.',
        prioridade: 'Urgente',
        dataAbertura: '2026-05-02',
        tecnico: 'Pedro Lima',
        status: 'Aberto',
        observacao: ''
      }
    ];
  }

  // Métodos para chamados

  adicionarChamado(chamado: any) {
    this.chamados.push(chamado);
  }

  listarChamados() {
    return this.chamados;
  }

  buscarChamado(id: number) {
    return this.chamados.find(c => c.id === id);
  }

  excluirChamado(id: number) {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  atualizarStatus(id: number, status: string, observacao: string) {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  gerarIdChamado(): number {
    if (this.chamados.length === 0) return 1;
    return Math.max(...this.chamados.map(c => c.id)) + 1;
  }

  // Métodos para técnicos

  adicionarTecnico(tecnico: any) {
    this.tecnicos.push(tecnico);
  }

  listarTecnicos() {
    return this.tecnicos;
  }

  listarTecnicosAtivos() {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  excluirTecnico(id: number) {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  gerarIdTecnico(): number {
    if (this.tecnicos.length === 0) return 1;
    return Math.max(...this.tecnicos.map(t => t.id)) + 1;
  }

  // Métodos para o resumo

  contarPorStatus(status: string): number {
    return this.chamados.filter(c => c.status === status).length;
  }

  contarPorPrioridade(prioridade: string): number {
    return this.chamados.filter(c => c.prioridade === prioridade).length;
  }
}
