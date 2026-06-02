import { Box, VStack, Heading, Text, Input, Select, Button, Grid, HStack, Container } from '@chakra-ui/react';
import { useMemo, useState, useEffect } from 'react';
import { PokemonCard } from '@/components/pokemon/PokemonCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { usePokemonList } from '@/hooks/usePokemonList';
import { TYPE_TRANSLATIONS } from '@/constants/typeTranslations';

export const Catalog = () => {
  const { pokemonList, loading } = usePokemonList();
  const [types, setTypes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [sortBy, setSortBy] = useState('id');

  useEffect(() => {
    if (pokemonList.length > 0) {
      const usedTypes = new Set();
      pokemonList.forEach(p => {
        p.types?.forEach(t => {
          usedTypes.add(t.type.name);
        });
      });
      const filteredTypes = Array.from(usedTypes).map(name => ({ name }));
      setTypes(filteredTypes.sort((a, b) => a.name.localeCompare(b.name)));
    }
  }, [pokemonList]);

  const filteredPokemon = useMemo(() => {
    let filtered = pokemonList.filter((pokemon) => {
      const matchesSearch = pokemon.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = !selectedType ||
        pokemon.types.some(t => t.type.name === selectedType);
      return matchesSearch && matchesType;
    });

    if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'id') {
      filtered.sort((a, b) => a.id - b.id);
    }

    return filtered;
  }, [searchQuery, selectedType, pokemonList, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedType('');
    setSortBy('id');
  };

  return (
    <Box bg="gray.900" minH="100vh" py={[8, 12]} px={[4, 8]}>
      <Container maxW="7xl">
        <VStack align="start" spacing={8}>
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
                Región de Kanto
              </Text>
              <Heading size={['xl', '2xl']} color="white" fontWeight="900">
                Explora los 151 Pokémons
              </Heading>
            </Box>
            <Text color="gray.400" fontSize={["sm", "md"]}>
              Busca, filtra y ordena los Pokémons de la generación original
            </Text>
          </VStack>

          {loading ? (
            <Box w="full" display="flex" justifyContent="center" alignItems="center" minH="500px">
              <LoadingSpinner message="Cargando pokémons..." />
            </Box>
          ) : (
            <>
              {/* Filtros */}
              <VStack w="full" spacing={4} align="stretch">
                <HStack
                  w="full"
                  spacing={3}
                  flexWrap={['wrap', 'nowrap']}
                  align={['stretch', 'center']}
                >
                  <Input
                    placeholder="Buscar por nombre..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    bg="gray.800"
                    color="white"
                    borderColor="gray.700"
                    borderWidth="2px"
                    _placeholder={{ color: 'gray.500' }}
                    _focus={{ borderColor: 'red.400' }}
                    fontSize={["sm", "md"]}
                    py={6}
                    fontWeight="500"
                    flex={['1 0 100%', 1]}
                  />
                  <Button
                    colorScheme="red"
                    variant="outline"
                    onClick={handleReset}
                    fontWeight="600"
                    py={6}
                    flex={['1 0 100%', 'auto']}
                  >
                    Limpiar Filtros
                  </Button>
                </HStack>

                <HStack
                  w="full"
                  spacing={3}
                  flexWrap={['wrap', 'nowrap']}
                  align={['stretch', 'center']}
                >
                  <Select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    bg="gray.800"
                    color="white"
                    borderColor="gray.700"
                    borderWidth="2px"
                    _focus={{ borderColor: 'red.400' }}
                    fontSize={["sm", "md"]}
                    py={6}
                    fontWeight="500"
                    flex={['1 0 100%', 1]}
                  >
                    <option value="">Todos los Tipos</option>
                    {types.map((type) => (
                      <option key={type.name} value={type.name}>
                        {TYPE_TRANSLATIONS[type.name] || type.name.charAt(0).toUpperCase() + type.name.slice(1)}
                      </option>
                    ))}
                  </Select>

                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    bg="gray.800"
                    color="white"
                    borderColor="gray.700"
                    borderWidth="2px"
                    _focus={{ borderColor: 'red.400' }}
                    fontSize={["sm", "md"]}
                    py={6}
                    fontWeight="500"
                    flex={['1 0 100%', '0 1 200px']}
                  >
                    <option value="id">Por Número</option>
                    <option value="name">Por Nombre</option>
                  </Select>
                </HStack>
              </VStack>

              {/* Resultados */}
              <Text color="gray.400" fontSize="sm" fontWeight="600">
                {filteredPokemon.length} Pokémon{filteredPokemon.length !== 1 ? 's' : ''} encontrado{filteredPokemon.length !== 1 ? 's' : ''}
                {selectedType && ` • Tipo: ${TYPE_TRANSLATIONS[selectedType] || selectedType}`}
              </Text>

              {/* Grid */}
              {filteredPokemon.length > 0 ? (
                <Grid
                  templateColumns={['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)', 'repeat(5, 1fr)']}
                  gap={[4, 5, 6]}
                  w="full"
                >
                  {filteredPokemon.map((pokemon) => (
                    <PokemonCard key={pokemon.id} pokemon={pokemon} />
                  ))}
                </Grid>
              ) : (
                <Box textAlign="center" py={12} w="full">
                  <Text fontSize="lg" color="gray.400">
                    No se encontraron Pokémons que coincidan con tus filtros
                  </Text>
                </Box>
              )}
            </>
          )}
        </VStack>
      </Container>
    </Box>
  );
};
