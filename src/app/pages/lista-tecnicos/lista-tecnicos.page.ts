import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false,
})
export class ListaTecnicosPage implements OnInit {

  tecnicos: any[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  // Atualiza a lista ao entrar na página
  ionViewWillEnter() {
    this.tecnicos = this.chamadosService.listarTecnicos();
  }

  // Excluir técnico com confirmação
  async excluir(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar exclusão',
      message: 'Deseja realmente excluir este técnico?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          handler: async () => {
            this.chamadosService.excluirTecnico(id);
            this.tecnicos = this.chamadosService.listarTecnicos();
            const toast = await this.toastCtrl.create({
              message: 'Técnico excluído com sucesso.',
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
}
