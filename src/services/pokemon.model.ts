/**
 * Modelo de dados para Pokemon
 */
export interface Pokemon {
  id: number;
  name: string;
  weight: number;
  height?: number;
  types?: Array<{
    type: {
      name: string;
    };
  }>;
  sprites: {
    front_default: string | null;
    back_default: string | null;
  };
}

/**
 * Interface para a resposta da API PokéAPI
 */
export interface PokemonResponse {
  id: number;
  name: string;
  weight: number;
  height: number;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  sprites: {
    front_default: string | null;
  };
}