import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { CadastroChamadoPage } from './cadastro-chamado.page';

const routes: Routes = [
  { path: '', component: CadastroChamadoPage }
];

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, RouterModule.forChild(routes)],
  declarations: [CadastroChamadoPage]
})
export class CadastroChamadoPageModule {}
