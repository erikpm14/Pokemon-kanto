import { Box, VStack, HStack, Heading, Text, Image, Button, Grid, Badge, Center, Container, Progress } from '@chakra-ui/react';
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import { pokemonApi } from '@/services/pokemonApi';
import { FavoritesContext } from '@/context/FavoritesContext';
import { CapturedContext } from '@/context/CapturedContext';
import { typeColors } from '@/constants/typeColors';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export const PokemonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const { isCaptured, toggleCaptured } = useContext(CapturedContext);

  useEffect(() => {
    let isMounted = true;

    const loadPokemon = async () => {
      try {
        const data = await pokemonApi.getPokemon(id);
        if (!data) {
          throw new Error('Los datos del Pokémon están vacíos');
        }
        if (isMounted) {
          setPokemon(data);
        }
      } catch (error) {
        console.error('Error cargando detalles:', error.message);
        if (isMounted) {
          setPokemon(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPokemon();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) return (
    <Center minH="100vh" bg="gray.900">
      <LoadingSpinner message="Cargando detalles del Pokémon..." />
    </Center>
  );

  if (!pokemon) return (
    <Center minH="100vh" bg="gray.900">
      <VStack spacing={4}>
        <Text color="white" fontSize="lg" fontWeight="700">Pokémon no encontrado</Text>
        <Button onClick={() => navigate('/catalog')} colorScheme="red">
          Volver al Pokédex
        </Button>
      </VStack>
    </Center>
  );

  const isFav = isFavorite(pokemon.id);
  const primaryType = pokemon.types?.[0]?.type?.name || 'normal';
  const primaryColor = typeColors[primaryType];

  return (
    <Box bg="gray.900" minH="100vh" py={[8, 12]} px={[4, 8]}>
      <Container maxW="6xl">
        <VStack align="start" spacing={8} w="full">
          <Button
            variant="ghost"
            onClick={() => navigate('/catalog')}
            color="gray.300"
            _hover={{ color: 'white', bg: 'gray.800' }}
            fontWeight="600"
          >
            ← Volver al Pokédex
          </Button>

          <Grid templateColumns={['1fr', 'repeat(2, 1fr)']} gap={[6, 12]} w="full">
            <VStack spacing={6} align="start">
              <Box
                bg={`linear-gradient(135deg, ${primaryColor?.bg || '#888'}33 0%, rgba(255,255,255,0.05) 100%)`}
                borderRadius="2xl"
                p={8}
                w="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                minH={["300px", "400px"]}
                border="2px solid"
                borderColor="gray.700"
                position="relative"
                overflow="hidden"
              >
                <Box
                  position="absolute"
                  width="200%"
                  height="200%"
                  background={`radial-gradient(circle, ${primaryColor?.bg || '#888'}22 1px, transparent 1px)`}
                  backgroundSize="30px 30px"
                  opacity={0.5}
                />
                <Image
                  src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
                  alt={pokemon.name}
                  maxH={["280px", "380px"]}
                  objectFit="contain"
                  filter="drop-shadow(0 10px 20px rgba(0,0,0,0.4))"
                  position="relative"
                  zIndex={1}
                />
              </Box>

              <HStack w="full" gap={3}>
                <Button
                  flex={1}
                  colorScheme={isFav ? 'red' : 'gray'}
                  size="lg"
                  fontWeight="700"
                  onClick={() => toggleFavorite(pokemon.id, pokemon.name)}
                  py={6}
                >
                  {isFav ? 'Guardado' : 'Guardar'}
                </Button>
                <Button
                  flex={1}
                  colorScheme={isCaptured(pokemon.id) ? 'green' : 'yellow'}
                  size="lg"
                  fontWeight="700"
                  onClick={() => toggleCaptured(pokemon.id, pokemon.name)}
                  py={6}
                >
                  {isCaptured(pokemon.id) ? 'Capturado' : 'Capturar'}
                </Button>
              </HStack>
            </VStack>

            <VStack align="start" spacing={8} justify="start">
              <VStack align="start" spacing={3} w="full">
                <Text color="gray.400" fontSize="sm" fontWeight="600" textTransform="uppercase" letterSpacing="wider">
                  Pokémon #{String(pokemon.id).padStart(4, '0')}
                </Text>
                <Heading size="3xl" color="white" fontWeight="900" textTransform="capitalize">
                  {pokemon.name}
                </Heading>
              </VStack>

              <VStack align="start" spacing={3} w="full">
                <Text fontWeight="700" color="gray.300" fontSize="sm" textTransform="uppercase">
                  Tipos
                </Text>
                <HStack spacing={3}>
                  {pokemon.types?.map((type) => {
                    const colors = typeColors[type.type.name];
                    return (
                      <Badge
                        key={type.type.name}
                        bg={colors?.bg}
                        color={colors?.text}
                        textTransform="capitalize"
                        fontSize="md"
                        p={3}
                        borderRadius="lg"
                        fontWeight="700"
                      >
                        {type.type.name}
                      </Badge>
                    );
                  })}
                </HStack>
              </VStack>

              <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                <Box bg="gray.800" p={4} borderRadius="xl" border="1px solid" borderColor="gray.700">
                  <Text color="gray.400" fontSize="xs" fontWeight="700" textTransform="uppercase" mb={2}>
                    Altura
                  </Text>
                  <Heading size="lg" color="white" fontWeight="900">
                    {(pokemon.height / 10).toFixed(1)}m
                  </Heading>
                </Box>
                <Box bg="gray.800" p={4} borderRadius="xl" border="1px solid" borderColor="gray.700">
                  <Text color="gray.400" fontSize="xs" fontWeight="700" textTransform="uppercase" mb={2}>
                    Peso
                  </Text>
                  <Heading size="lg" color="white" fontWeight="900">
                    {(pokemon.weight / 10).toFixed(1)}kg
                  </Heading>
                </Box>
              </Grid>

              {pokemon.abilities && pokemon.abilities.length > 0 && (
                <VStack align="start" spacing={3} w="full">
                  <Text fontWeight="700" color="gray.300" fontSize="sm" textTransform="uppercase">
                    Habilidades
                  </Text>
                  <HStack spacing={2} flexWrap="wrap">
                    {pokemon.abilities?.slice(0, 3).map((ability) => (
                      <Badge
                        key={ability.ability.name}
                        colorScheme="purple"
                        textTransform="capitalize"
                        fontSize="sm"
                        p={2}
                      >
                        {ability.ability.name.replace('-', ' ')}
                      </Badge>
                    ))}
                  </HStack>
                </VStack>
              )}
            </VStack>
          </Grid>

          {pokemon.stats && pokemon.stats.length > 0 && (
            <VStack align="start" spacing={6} w="full" bg="gray.800" p={8} borderRadius="2xl" border="1px solid" borderColor="gray.700">
              <Heading size="lg" color="white" fontWeight="900">
                Estadísticas Base
              </Heading>
              <VStack spacing={4} w="full">
                {pokemon.stats?.slice(0, 6).map((stat) => {
                  const maxStat = 150;
                  const percentage = (stat.base_stat / maxStat) * 100;

                  return (
                    <VStack key={stat.stat.name} w="full" align="start" spacing={2}>
                      <HStack justify="space-between" w="full">
                        <Text color="gray.300" textTransform="capitalize" fontWeight="600">
                          {stat.stat.name.replace('-', ' ')}
                        </Text>
                        <Text color="white" fontWeight="700" fontSize="lg">
                          {stat.base_stat}
                        </Text>
                      </HStack>
                      <Progress
                        value={percentage}
                        size="sm"
                        w="full"
                        borderRadius="full"
                        colorScheme={percentage > 100 ? 'red' : percentage > 75 ? 'green' : 'blue'}
                        bg="gray.700"
                      />
                    </VStack>
                  );
                })}
              </VStack>
            </VStack>
          )}
        </VStack>
      </Container>
    </Box>
  );
};
