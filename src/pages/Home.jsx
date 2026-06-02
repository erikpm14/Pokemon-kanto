import { Box, VStack, HStack, Heading, Text, Button, Grid, Container, Image } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { pokemonApi } from '@/services/pokemonApi';
import { PokemonCard } from '@/components/pokemon/PokemonCard';

export const Home = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const loadFeatured = async () => {
      try {
        const results = await pokemonApi.searchPokemon(6, 0);
        const pokemonDetails = await Promise.all(
          results.map(p => pokemonApi.getPokemon(p.name).catch(() => null))
        );
        const validPokemon = pokemonDetails.filter(p => p);
        if (isMounted) {
          setFeatured(validPokemon);
        }
      } catch (error) {
        console.error('Error cargando Pokémons destacados:', error.message);
      }
    };

    loadFeatured();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Box bg="gray.900">
      {/* Hero Mejorado */}
      <Box
        bg="linear-gradient(135deg, #2d3748 0%, #1a202c 100%)"
        py={[20, 36]}
        px={[4, 8]}
        position="relative"
        overflow="hidden"
        w="100vw"
        ml="calc(-50vw + 50%)"
      >
        {/* Pokéballs decorativas */}
        <Box position="absolute" top={-40} right={-40} width="350px" height="350px" opacity={0.08} zIndex={0}>
          <Image src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokéball" width="100%" height="100%" />
        </Box>
        <Box position="absolute" bottom={-80} left={-80} width="350px" height="350px" opacity={0.08} zIndex={0}>
          <Image src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokéball" width="100%" height="100%" />
        </Box>

        <Container maxW="6xl" position="relative" zIndex={1}>
          <Grid templateColumns={['1fr', 'repeat(2, 1fr)']} gap={[8, 16]} align="center">
            {/* Contenido */}
            <VStack spacing={8} align={['center', 'start']} textAlign={['center', 'left']}>
              <VStack spacing={4} align={['center', 'start']}>
                <Text
                  color="rgba(255,255,255,0.8)"
                  fontWeight="700"
                  fontSize="sm"
                  textTransform="uppercase"
                  letterSpacing="widest"
                >
                  Bienvenido a la
                </Text>
                <Heading size={['2xl', '4xl']} fontWeight="900" color="white" lineHeight="1.1">
                  Pokédex Kanto
                </Heading>
                <Text fontSize={['md', 'lg']} color="rgba(255,255,255,0.95)" maxW="600px" lineHeight="1.8">
                  Explora más de 151 pokémons. Descubre sus estadísticas, habilidades y tipos. ¡Captura todos y conviértete en un verdadero maestro!
                </Text>
              </VStack>

              <HStack gap={4} flexWrap={['wrap', 'nowrap']} justify={['center', 'flex-start']}>
                <RouterLink to="/catalog">
                  <Button
                    bg="white"
                    color="blue.600"
                    size="lg"
                    fontWeight="700"
                    px={8}
                    py={6}
                    _hover={{ bg: 'gray.100', transform: 'translateY(-2px)' }}
                    shadow="lg"
                    transition="all 0.3s"
                  >
                    Explorar Pokédex
                  </Button>
                </RouterLink>
                <RouterLink to="/favorites">
                  <Button
                    bg="yellow.300"
                    color="gray.900"
                    size="lg"
                    fontWeight="700"
                    px={8}
                    py={6}
                    _hover={{ bg: 'yellow.400', transform: 'translateY(-2px)' }}
                    shadow="lg"
                    transition="all 0.3s"
                  >
                    Mis Favoritos
                  </Button>
                </RouterLink>
              </HStack>

              {/* Stats rápidos */}
              <HStack spacing={6} flexWrap="wrap" justify={['center', 'flex-start']} pt={4}>
                <VStack spacing={0} align={['center', 'start']}>
                  <Text color="white" fontWeight="700" fontSize="xl">151+</Text>
                  <Text color="rgba(255,255,255,0.7)" fontSize="xs">Pokémons</Text>
                </VStack>
                <Box w="1px" h="40px" bg="rgba(255,255,255,0.2)" />
                <VStack spacing={0} align={['center', 'start']}>
                  <Text color="white" fontWeight="700" fontSize="xl">18</Text>
                  <Text color="rgba(255,255,255,0.7)" fontSize="xs">Tipos</Text>
                </VStack>
              </HStack>
            </VStack>

            {/* Imagen Pokémon */}
            <Box
              display={['none', 'flex']}
              justify="center"
              align="center"
              minH="450px"
              position="relative"
              _before={{
                content: '""',
                position: 'absolute',
                width: '350px',
                height: '350px',
                background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(40px)'
              }}
            >
              <Image
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
                alt="Pikachu"
                height="380px"
                objectFit="contain"
                filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))"
                position="relative"
                zIndex={1}
                transition="all 0.6s"
                _groupHover={{ transform: 'translateY(-20px)' }}
              />
            </Box>
          </Grid>
        </Container>
      </Box>

      {/* Featured Section Mejorada */}
      <Box py={[20, 28]} px={[4, 8]} bg="gray.900">
        <Container maxW="7xl">
          <VStack align="start" spacing={12}>
            <VStack align="start" spacing={4}>
              <HStack spacing={3}>
                <Box as="img" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokéball" width="24px" height="24px" />
                <Text color="red.400" fontWeight="700" fontSize="sm" textTransform="uppercase" letterSpacing="wider">
                  Destacados
                </Text>
              </HStack>
              <Heading size="2xl" color="white" fontWeight="900">
                Pokémons Populares
              </Heading>
              <Text color="gray.400" fontSize="md">
                Los más buscados y capturados por la comunidad pokémon
              </Text>
            </VStack>

            {featured.length > 0 && (
              <Grid
                templateColumns={['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)']}
                gap={[8, 10, 14]}
                w="full"
              >
                {featured.map((pokemon) => (
                  <Box key={pokemon.id} group>
                    <PokemonCard pokemon={pokemon} />
                  </Box>
                ))}
              </Grid>
            )}

            <RouterLink to="/catalog" style={{ width: '100%' }}>
              <Button
                colorScheme="red"
                variant="outline"
                w="full"
                py={7}
                fontWeight="700"
                fontSize="md"
                borderWidth="2px"
                _hover={{ bg: 'red.500', color: 'white' }}
                transition="all 0.3s"
              >
                Ver los 151+ pokémons disponibles
              </Button>
            </RouterLink>
          </VStack>
        </Container>
      </Box>

      {/* Features Section */}
      <Box bg="gray.800" py={[16, 24]} px={[4, 8]}>
        <Container maxW="7xl">
          <Grid templateColumns={['1fr', 'repeat(3, 1fr)']} gap={[6, 8]}>
            {[
              { title: 'Busca Rápidamente', desc: 'Encuentra cualquier pokémon al instante por nombre o tipo' },
              { title: 'Guarda Favoritos', desc: 'Colecciona y organiza tus pokémons preferidos' },
              { title: 'Estadísticas Completas', desc: 'Consulta datos detallados, habilidades y evoluciones' }
            ].map((feature, i) => (
              <VStack
                key={i}
                spacing={4}
                p={6}
                bg="gray.900"
                borderRadius="xl"
                border="1px solid"
                borderColor="gray.700"
                transition="all 0.3s"
                _hover={{ borderColor: 'red.400', shadow: 'lg', transform: 'translateY(-4px)' }}
              >
                <Heading size="md" color="white" textAlign="center">{feature.title}</Heading>
                <Text color="gray.400" fontSize="sm" textAlign="center">{feature.desc}</Text>
              </VStack>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Final */}
      <Box py={[20, 24]} px={[4, 8]} textAlign="center">
        <Container maxW="2xl">
          <VStack spacing={8}>
            <VStack spacing={4}>
              <Heading size="lg" color="white" fontWeight="900">
                ¿Listo para tu aventura?
              </Heading>
              <Text color="gray.400" fontSize="md">
                Comienza a explorar la Pokédex y captura todos los pokémons
              </Text>
            </VStack>
            <RouterLink to="/catalog">
              <Button
                colorScheme="red"
                size="lg"
                fontWeight="700"
                px={10}
                py={7}
                shadow="lg"
                _hover={{ shadow: 'xl', transform: 'translateY(-2px)' }}
                transition="all 0.3s"
              >
                Comenzar Ahora
              </Button>
            </RouterLink>
          </VStack>
        </Container>
      </Box>
    </Box>
  );
};
