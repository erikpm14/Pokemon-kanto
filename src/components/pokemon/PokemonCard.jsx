import { memo, useContext } from 'react';
import { Box, Image, VStack, Heading, Text, Button, HStack, Badge, Tooltip } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FavoritesContext } from '@/context/FavoritesContext';
import { CapturedContext } from '@/context/CapturedContext';
import { typeColors } from '@/constants/typeColors';

export const PokemonCard = memo(({ pokemon, showLocked = false }) => {
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const { isCaptured } = useContext(CapturedContext);
  const id = pokemon.id;
  const isFav = isFavorite(id);
  const captured = isCaptured(id);
  const isLocked = showLocked && !captured;
  const primaryType = pokemon.types[0]?.type?.name || 'normal';
  const colors = typeColors[primaryType];

  return (
    <Box
      bg="gray.800"
      borderRadius="xl"
      overflow="hidden"
      transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
      _hover={{
        transform: !isLocked ? 'translateY(-12px)' : 'none',
        shadow: !isLocked ? '0 30px 60px -15px rgba(0, 0, 0, 0.7)' : 'none',
        borderColor: !isLocked ? colors.border : 'gray.700'
      }}
      border="3px solid"
      borderColor={!isLocked ? colors.border : 'gray.700'}
      display="flex"
      flexDirection="column"
      height="100%"
      position="relative"
      opacity={isLocked ? 0.5 : 1}
      pointerEvents={isLocked ? 'none' : 'auto'}
    >
      {/* Brillo superior */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        height="100%"
        background={`linear-gradient(135deg, ${colors.bg}22 0%, transparent 50%)`}
        pointerEvents="none"
        zIndex={1}
      />

      {/* Header con gradiente */}
      <Box
        bg={`linear-gradient(135deg, ${colors.bg} 0%, ${colors.border} 100%)`}
        p={3}
        textAlign="center"
        position="relative"
        zIndex={2}
        boxShadow={`0 4px 12px ${colors.bg}44`}
      >
        <Text
          color="rgba(255,255,255,0.9)"
          fontSize="xs"
          fontWeight="bold"
          textTransform="uppercase"
          letterSpacing="wider"
        >
          #{String(pokemon.id).padStart(4, '0')}
        </Text>
      </Box>

      {/* Imagen */}
      <Box
        bg="gray.900"
        p={6}
        display="flex"
        alignItems="center"
        justifyContent="center"
        minH="180px"
        position="relative"
        _before={{
          content: '""',
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          opacity: 0.3
        }}
        zIndex={2}
      >
        <Image
          src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
          alt={pokemon.name}
          height="160px"
          objectFit="contain"
          filter="drop-shadow(0 6px 12px rgba(0,0,0,0.4))"
          position="relative"
          zIndex={1}
          transition="all 0.3s"
          _groupHover={{ transform: 'scale(1.1)' }}
        />
      </Box>

      {/* Contenido */}
      <VStack align="start" p={4} spacing={3} flex={1} position="relative" zIndex={2}>
        <Heading
          size="md"
          color="white"
          textTransform="capitalize"
          fontWeight="700"
          lineHeight="1.2"
        >
          {pokemon.name}
        </Heading>

        {/* Tipos */}
        <HStack spacing={2} flexWrap="wrap">
          {pokemon.types.map((type) => {
            const tc = typeColors[type.type.name];
            return (
              <Badge
                key={type.type.name}
                bg={tc.bg}
                color={tc.text}
                textTransform="capitalize"
                fontSize="xs"
                fontWeight="700"
                px={2.5}
                py={1}
                borderRadius="full"
                boxShadow={`0 2px 4px ${tc.bg}44`}
              >
                {type.type.name}
              </Badge>
            );
          })}
        </HStack>

        {/* Divider */}
        <Box w="full" h="1px" bg="gray.700" my={2} />

        {/* Stats */}
        <VStack align="start" spacing={1} w="full" fontSize="sm" color="gray.300">
          <HStack justify="space-between" w="full">
            <Text fontWeight="500"> {(pokemon.height / 10).toFixed(1)}m</Text>
            <Text fontWeight="500"> {(pokemon.weight / 10).toFixed(1)}kg</Text>
          </HStack>
        </VStack>

        {/* Botones */}
        <HStack w="full" gap={2} mt="auto">
          <RouterLink to={`/pokemon/${pokemon.id}`} style={{ flex: 1 }}>
            <Button
              colorScheme="blue"
              size="sm"
              w="full"
              fontWeight="600"
              transition="all 0.3s"
              _hover={{ bg: 'blue.600' }}
            >
              Ver
            </Button>
          </RouterLink>
          <Tooltip label={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}>
            <Button
              bg={isFav ? colors.bg : 'gray.700'}
              color={isFav ? colors.text : 'white'}
              size="sm"
              onClick={() => toggleFavorite(pokemon.id, pokemon.name)}
              fontWeight="600"
              transition="all 0.3s"
              _hover={{ transform: 'scale(1.1)' }}
              boxShadow={isFav ? `0 2px 8px ${colors.bg}66` : 'none'}
            >
              {isFav ? '♥' : '♡'}
            </Button>
          </Tooltip>
        </HStack>
      </VStack>
    </Box>
  );
});

PokemonCard.displayName = 'PokemonCard';

