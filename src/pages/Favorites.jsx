import { Box, VStack, Heading, Text, Button, Center, Container, Grid } from '@chakra-ui/react';
import { useContext, useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { FavoritesContext } from '@/context/FavoritesContext';
import { pokemonApi } from '@/services/pokemonApi';
import { PokemonCard } from '@/components/pokemon/PokemonCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(favorites.length > 0);

  useEffect(() => {
    const loadFavorites = async () => {
      if (favorites.length === 0) {
        setPokemonList([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const pokemon = await Promise.all(
          favorites.map(fav =>
            pokemonApi.getPokemon(fav.id)
              .then(data => data)
              .catch(err => {
                console.error(`Error loading pokemon ${fav.id}:`, err);
                return null;
              })
          )
        );
        setPokemonList(pokemon.filter(p => p !== null));
      } catch (error) {
        console.error('Error loading favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, [favorites]);

  if (loading) {
    return (
      <Box bg="gray.900" minH="100vh" display="flex" alignItems="center" justifyContent="center">
        <LoadingSpinner message="Cargando favoritos..." />
      </Box>
    );
  }

  return (
    <Box bg="gray.900" minH="100vh" py={[8, 12]} px={[4, 8]}>
      <Container maxW="7xl">
        <VStack align="start" spacing={8} w="full">
          {/* Header */}
          <VStack align="start" spacing={4}>
            <Box>
              <Text
                color="red.500"
                fontWeight="700"
                fontSize="sm"
                textTransform="uppercase"
                letterSpacing="wider"
                mb={2}
              >
                Mis Favoritos
              </Text>
              <Heading size={['xl', '2xl']} color="white" fontWeight="900">
                Pokémons Guardados
              </Heading>
            </Box>
            <Text color="gray.400" fontSize={["sm", "md"]}>
              {favorites.length} pokémon{favorites.length !== 1 ? 's' : ''} en tu colección
            </Text>
          </VStack>

          {/* Contenido */}
          {favorites.length === 0 ? (
            <Center w="full" py={20}>
              <VStack spacing={6} textAlign="center">
                <VStack spacing={3}>
                  <Text color="gray.300" fontSize="lg" fontWeight="600">
                    No tienes pokémons guardados aún
                  </Text>
                  <Text color="gray.400" fontSize="sm" maxW="400px">
                    Explora el Pokédex y añade tus pokémons favoritos para verlos aquí
                  </Text>
                </VStack>
                <RouterLink to="/catalog">
                  <Button colorScheme="red" size="lg" fontWeight="700" py={6}>
                    Explorar Pokédex
                  </Button>
                </RouterLink>
              </VStack>
            </Center>
          ) : (
            <Grid
              templateColumns={['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)', 'repeat(5, 1fr)']}
              gap={[4, 5, 6]}
              w="full"
            >
              {pokemonList.map((pokemon) => (
                <Box key={pokemon.id} group>
                  <PokemonCard pokemon={pokemon} />
                </Box>
              ))}
            </Grid>
          )}
        </VStack>
      </Container>
    </Box>
  );
};
