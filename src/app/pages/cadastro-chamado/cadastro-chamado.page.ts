import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  standalone: false,
})
export class CadastroChamadoPage implements OnInit {

  // Campos do formulário de chamado
  solicitante: string = '';
  setor: string = '';
  titulo: string = '';
  descricao: string = '';
  prioridade: string = '';
  dataAbertura: string = '';
  tecnico: string = '';
  status: string = 'Aberto';

  // Lista de prioridades disponíveis
  prioridades: string[] = ['Baixa', 'Média', 'Alta', 'Urgente'];

  // Lista de técnicos ativos
  tecnicosAtivos: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    // Carregar técnicos ativos para o select
    this.tecnicosAtivos = this.chamadosService.listarTecnicosAtivos();
    // Preencher a data de abertura com a data atual
    this.dataAbertura = new Date().toISOString().split('T')[0];
  }

  // Método para cadastrar o chamado com validações
  async cadastrar() {
    // Validações obrigatórias conforme especificação
    if (!this.solicitante.trim()) {
      this.mostrarErro('O campo Solicitante é obrigatório.');
      return;
    }
    if (!this.titulo.trim()) {
      this.mostrarErro('O campo Título é obrigatório.');
      return;
    }
    if (!this.descricao.trim()) {
      this.mostrarErro('O campo Descrição é obrigatório.');
      return;
    }
    if (!this.prioridade) {
      this.mostrarErro('Selecione uma Prioridade.');
      return;
    }
    if (!this.tecnico) {
      this.mostrarErro('Selecione um Técnico responsável.');
      return;
    }

    // Criar o objeto do chamado
    const novoChamado = {
      id: this.chamadosService.gerarIdChamado(),
      solicitante: this.solicitante,
      setor: this.setor,
      titulo: this.titulo,
      descricao: this.descricao,
      prioridade: this.prioridade,
      dataAbertura: this.dataAbertura,
      tecnico: this.tecnico,
      status: this.status,
      observacao: ''
    };

    // Adicionar ao array via service
    this.chamadosService.adicionarChamado(novoChamado);

    // Feedback ao usuário
    const toast = await this.toastCtrl.create({
      message: 'Chamado cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    await toast.present();

    // Navegar para a lista de chamados
    this.router.navigate(['/lista-chamados']);
  }

  // Exibir alerta de erro
  async mostrarErro(mensagem: string) {
    const alert = await this.alertCtrl.create({
      header: 'Campo obrigatório',
      message: mensagem,
      buttons: ['OK']
    });
    await alert.present();
  }
}
