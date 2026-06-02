import axios from 'axios';

const API_BASE = 'https://pokeapi.co/api/v2';

const axiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export const pokemonApi = {
  async getPokemon(id) {
    try {
      if (!id || id < 1 || id > 151) {
        throw new Error('ID de Pokémon inválido');
      }
      const res = await axiosInstance.get(`/pokemon/${id}`);
      return res.data;
    } catch (error) {
      console.error('Error obteniendo Pokémon:', error.message);
      throw error;
    }
  },

  async searchPokemon(limit = 20, offset = 0) {
    try {
      if (limit < 1 || limit > 151) {
        throw new Error('Límite inválido');
      }
      if (offset < 0) {
        throw new Error('Offset inválido');
      }
      const res = await axiosInstance.get('/pokemon', {
        params: { limit, offset }
      });
      return res.data.results || [];
    } catch (error) {
      console.error('Error buscando Pokémons:', error.message);
      return [];
    }
  }
};
