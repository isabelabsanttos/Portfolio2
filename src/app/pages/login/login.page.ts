import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {

  usuario: string = '';
  senha: string = '';

  constructor(
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  // Método para validar e realizar o login
  async login() {
    // Validação: ambos os campos devem estar preenchidos
    if (!this.usuario.trim() || !this.senha.trim()) {
      const alert = await this.alertCtrl.create({
        header: 'Erro',
        message: 'Preencha o usuário e a senha para acessar o sistema.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    // Login aceito (sem verificação de credenciais reais)
    this.router.navigate(['/menu']);
  }
}
