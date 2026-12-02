import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

import { PokemonAleatorioPage } from './pokemon-aleatorio.page';
import { PokemonAleatorioPageRoutingModule } from './pokemon-aleatorio-routing.module';

@NgModule({
  declarations: [PokemonAleatorioPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PokemonAleatorioPageRoutingModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class PokemonAleatorioPageModule {}