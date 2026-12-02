import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, timeout } from 'rxjs';
import { Pokemon } from './pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private readonly API_URL = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  private getRandomId(): number {
    return Math.floor(Math.random() * 100) + 1;
  }

  private convertToKg(weightInHg: number): number {
    return weightInHg / 10;
  }

  getRandomPokemon(): Observable<Pokemon> {
    const randomId = this.getRandomId();
    return this.getPokemonById(randomId);
  }

  getPokemonById(id: number): Observable<Pokemon> {
    return this.http.get<{ name: string; weight: number; sprites: { front_default: string | null } }>(`${this.API_URL}/${id}`).pipe(
      timeout(10000),
      map(response => ({
        id: id,
        name: response.name.charAt(0).toUpperCase() + response.name.slice(1),
        weight: this.convertToKg(response.weight),
        sprites: {
          front_default: response.sprites.front_default,
          back_default: response.sprites.front_default
        }
      }))
    );
  }
}