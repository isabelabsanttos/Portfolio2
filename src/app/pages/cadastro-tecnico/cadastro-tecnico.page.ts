import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: false,
})
export class CadastroTecnicoPage {

  // Campos do formulário de técnico
  nome: string = '';
  especialidade: string = '';
  contato: string = '';
  situacao: string = 'Ativo';

  // Lista de especialidades conforme especificação
  especialidades: string[] = ['Hardware', 'Software', 'Rede', 'Impressora', 'Sistema interno', 'Outros'];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  // Método para cadastrar o técnico com validações
  async cadastrar() {
    // Validações obrigatórias conforme especificação
    if (!this.nome.trim()) {
      this.mostrarErro('O campo Nome é obrigatório.');
      return;
    }
    if (!this.especialidade) {
      this.mostrarErro('Selecione uma Especialidade.');
      return;
    }
    if (!this.contato.trim()) {
      this.mostrarErro('O campo Contato é obrigatório.');
      return;
    }

    // Criar o objeto do técnico
    const novoTecnico = {
      id: this.chamadosService.gerarIdTecnico(),
      nome: this.nome,
      especialidade: this.especialidade,
      contato: this.contato,
      situacao: this.situacao
    };

    // Adicionar ao array via service
    this.chamadosService.adicionarTecnico(novoTecnico);

    // Feedback ao usuário
    const toast = await this.toastCtrl.create({
      message: 'Técnico cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    await toast.present();

    // Navegar para a lista de técnicos
    this.router.navigate(['/lista-tecnicos']);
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
