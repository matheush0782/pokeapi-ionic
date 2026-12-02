import { Component, ChangeDetectorRef } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { Pokemon } from '../../services/pokemon.model';

@Component({
  selector: 'app-outro-pokemon',
  templateUrl: './outro-pokemon.page.html',
  styleUrls: ['./outro-pokemon.page.scss'],
  standalone: false,
})
export class OutroPokemonPage {
  pokemon: Pokemon | null = null;
  isLoading = false;
  error: string | null = null;

  constructor(private pokemonService: PokemonService, private cdr: ChangeDetectorRef) {}

  loadRandomPokemon() {
    this.isLoading = true;
    this.error = null;
    this.pokemon = null;
    
    this.pokemonService.getRandomPokemon().subscribe({
      next: (data) => {
        this.pokemon = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = 'Erro ao conectar com a API. Verifique sua conexão.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
}