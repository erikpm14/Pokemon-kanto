import { useState, useEffect } from 'react';
import { pokemonApi } from '@/services/pokemonApi';

export const usePokemonList = () => {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadPokemonList = async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await pokemonApi.searchPokemon(151, 0);
        if (!results || results.length === 0) {
          throw new Error('No se pudieron cargar los Pokémons');
        }

        const pokemonDetails = await Promise.all(
          results.map(p =>
            pokemonApi.getPokemon(p.name).catch(() => null)
          )
        );

        const validPokemon = pokemonDetails.filter(p => p !== null);
        if (isMounted) {
          setPokemonList(validPokemon);
        }
      } catch (err) {
        console.error('Error cargando lista de Pokémons:', err.message);
        if (isMounted) {
          setError(err.message);
          setPokemonList([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPokemonList();
    return () => {
      isMounted = false;
    };
  }, []);

  return { pokemonList, loading, error };
};
