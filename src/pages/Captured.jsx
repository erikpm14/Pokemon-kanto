import { Box, VStack, Heading, Text, Container, Grid } from '@chakra-ui/react';
import { useContext } from 'react';
import { CapturedContext } from '@/context/CapturedContext';
import { PokemonCard } from '@/components/pokemon/PokemonCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { usePokemonList } from '@/hooks/usePokemonList';

export const Captured = () => {
  const { captured } = useContext(CapturedContext);
  const { pokemonList, loading } = usePokemonList();

  if (loading) {
    return (
      <Box bg="gray.900" minH="100vh" display="flex" alignItems="center" justifyContent="center">
        <LoadingSpinner message="Cargando colección..." />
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
                Mi Colección
              </Text>
              <Heading size={['xl', '2xl']} color="white" fontWeight="900">
                Pokémons Capturados
              </Heading>
            </Box>
            <Text color="gray.400" fontSize={["sm", "md"]}>
              {captured.length} de {pokemonList.length} pokémon{pokemonList.length !== 1 ? 's' : ''} capturado{captured.length !== 1 ? 's' : ''}
            </Text>
          </VStack>

          {/* Contenido */}
          {pokemonList.length > 0 && (
            <>
              {/* Capturados */}
              {captured.length > 0 && (
                <VStack align="start" spacing={6} w="full">
                  <VStack align="start" spacing={3}>
                    <Text color="green.400" fontWeight="700" fontSize="sm" textTransform="uppercase" letterSpacing="wider">
                      Capturados
                    </Text>
                    <Text color="gray.400" fontSize="sm">
                      {captured.length} pokémon{captured.length !== 1 ? 's' : ''}
                    </Text>
                  </VStack>
                  <Grid
                    templateColumns={['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)', 'repeat(5, 1fr)']}
                    gap={[4, 5, 6]}
                    w="full"
                  >
                    {pokemonList
                      .filter(p => captured.some(c => c.id === p.id))
                      .map((pokemon) => (
                        <Box key={pokemon.id} group>
                          <PokemonCard pokemon={pokemon} />
                        </Box>
                      ))}
                  </Grid>
                </VStack>
              )}

              {/* No Capturados */}
              {pokemonList.filter(p => !captured.some(c => c.id === p.id)).length > 0 && (
                <VStack align="start" spacing={6} w="full">
                  <VStack align="start" spacing={3}>
                    <Text color="gray.500" fontWeight="700" fontSize="sm" textTransform="uppercase" letterSpacing="wider">
                      Por Capturar
                    </Text>
                    <Text color="gray.400" fontSize="sm">
                      {pokemonList.length - captured.length} pokémon{pokemonList.length - captured.length !== 1 ? 's' : ''}
                    </Text>
                  </VStack>
                  <Grid
                    templateColumns={['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)', 'repeat(5, 1fr)']}
                    gap={[4, 5, 6]}
                    w="full"
                  >
                    {pokemonList
                      .filter(p => !captured.some(c => c.id === p.id))
                      .map((pokemon) => (
                        <Box key={pokemon.id} group>
                          <PokemonCard pokemon={pokemon} showLocked={true} />
                        </Box>
                      ))}
                  </Grid>
                </VStack>
              )}
            </>
          )}
        </VStack>
      </Container>
    </Box>
  );
};
