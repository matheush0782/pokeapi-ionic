import { Component, ChangeDetectorRef } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { Pokemon } from '../../services/pokemon.model';

@Component({
  selector: 'app-pokemon-aleatorio',
  templateUrl: './pokemon-aleatorio.page.html',
  styleUrls: ['./pokemon-aleatorio.page.scss'],
  standalone: false,
})
export class PokemonAleatorioPage {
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