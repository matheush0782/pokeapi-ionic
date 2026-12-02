import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'pokemon-aleatorio',
    loadChildren: () => import('./pokemon-aleatorio/pokemon-aleatorio.module').then(m => m.PokemonAleatorioPageModule)
  },
  {
    path: 'outro-pokemon',
    loadChildren: () => import('./outro-pokemon/outro-pokemon.module').then(m => m.OutroPokemonPageModule)
  },
  {
    path: '',
    redirectTo: 'pokemon-aleatorio',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }