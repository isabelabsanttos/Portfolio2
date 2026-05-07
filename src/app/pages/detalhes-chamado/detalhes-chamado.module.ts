import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { DetalhesChamadoPage } from './detalhes-chamado.page';

const routes: Routes = [
  { path: '', component: DetalhesChamadoPage }
];

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, RouterModule.forChild(routes)],
  declarations: [DetalhesChamadoPage]
})
export class DetalhesChamadoPageModule {}
