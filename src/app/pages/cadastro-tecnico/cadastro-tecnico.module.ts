import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { CadastroTecnicoPage } from './cadastro-tecnico.page';

const routes: Routes = [
  { path: '', component: CadastroTecnicoPage }
];

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, RouterModule.forChild(routes)],
  declarations: [CadastroTecnicoPage]
})
export class CadastroTecnicoPageModule {}
