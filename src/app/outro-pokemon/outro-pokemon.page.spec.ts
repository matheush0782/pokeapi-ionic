import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';
import { PokemonService } from '../../services/pokemon.service';
import { of } from 'rxjs';
import { OutroPokemonPage } from './outro-pokemon.page';

describe('OutroPokemonPage', () => {
  let component: OutroPokemonPage;
  let fixture: ComponentFixture<OutroPokemonPage>;
  let pokemonService: jasmine.SpyObj<PokemonService>;

  beforeEach(waitForAsync(() => {
    const pokemonServiceSpy = jasmine.createSpyObj('PokemonService', ['getRandomPokemon']);
    pokemonServiceSpy.getRandomPokemon.and.return_value(of({
      id: 25,
      name: 'Pikachu',
      weight: 60,
      height: 4,
      types: [{ type: { name: 'electric' } }],
      sprites: { front_default: 'https://pokeapi.co/pokemon/25.png', back_default: null }
    }));

    TestBed.configureTestingModule({
      declarations: [OutroPokemonPage],
      imports: [IonicModule.forRoot()],
      providers: [
        { provide: PokemonService, useValue: pokemonServiceSpy }
      ]
    }).compileComponents();

    pokemonService = TestBed.inject(PokemonService) as jasmine.SpyObj<PokemonService>;
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OutroPokemonPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load a random pokemon on init', () => {
    expect(component.isLoading).toBeFalse();
    expect(component.pokemon).toEqual(jasmine.objectContaining({
      id: 25,
      name: 'Pikachu',
      weight: 60
    }));
  });

  it('should have correct initial states', () => {
    expect(component.pokemon).toBeDefined();
    expect(component.isLoading).toBeFalse();
    expect(component.error).toBeNull();
  });
});