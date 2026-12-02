import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

import { OutroPokemonPage } from './outro-pokemon.page';
import { OutroPokemonPageRoutingModule } from './outro-pokemon-routing.module';

@NgModule({
  declarations: [OutroPokemonPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OutroPokemonPageRoutingModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class OutroPokemonPageModule {}