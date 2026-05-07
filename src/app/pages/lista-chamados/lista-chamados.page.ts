import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
  standalone: false,
})
export class ListaChamadosPage implements OnInit {

  chamados: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  // Atualiza a lista ao entrar na página
  ionViewWillEnter() {
    this.chamados = this.chamadosService.listarChamados();
  }

  // Navegar para os detalhes do chamado
  verDetalhes(id: number) {
    this.router.navigate(['/detalhes-chamado', id]);
  }

  // Excluir um chamado com confirmação
  async excluir(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar exclusão',
      message: 'Deseja realmente excluir este chamado?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          handler: async () => {
            this.chamadosService.excluirChamado(id);
            this.chamados = this.chamadosService.listarChamados();
            const toast = await this.toastCtrl.create({
              message: 'Chamado excluído com sucesso.',
              duration: 2000,
              color: 'warning',
              position: 'top'
            });
            await toast.present();
          }
        }
      ]
    });
    await alert.present();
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
}
