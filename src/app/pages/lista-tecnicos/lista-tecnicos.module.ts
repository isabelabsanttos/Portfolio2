import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { ListaTecnicosPage } from './lista-tecnicos.page';

const routes: Routes = [
  { path: '', component: ListaTecnicosPage }
];

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, RouterModule.forChild(routes)],
  declarations: [ListaTecnicosPage]
})
export class ListaTecnicosPageModule {}
