import { Box, Text, VStack, HStack, Container, Link as ChakraLink, Image, Badge } from '@chakra-ui/react';
import logoEP from '@/assets/logo-ep.png';

export const Footer = () => {
  return (
    <Box
      bg="gray.900"
      borderTopWidth="1px"
      borderColor="gray.700"
      w="100vw"
      ml="calc(-50vw + 50%)"
    >
      <Container maxW="7xl">
        <VStack spacing={3} py={6} px={[4, 8]} textAlign="center">
          <Text fontSize="sm" color="gray.500">
            © {new Date().getFullYear()} Pokédex. Todos los derechos reservados.
          </Text>
          <Text fontSize="xs" color="gray.600">
            Desarrollado por Erik Portillo
          </Text>
          <HStack spacing={6} justify="center">
            <ChakraLink
              href="https://github.com/erikportillo"
              target="_blank"
              rel="noopener noreferrer"
              display="flex"
              alignItems="center"
              gap={1}
              color="gray.400"
              _hover={{ color: 'white', transform: 'scale(1.1)' }}
              transition="all 0.3s"
            >
              <Image
                src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/github.svg"
                alt="GitHub"
                width="18px"
                height="18px"
                filter="invert(100%)"
              />
              <Text fontSize="sm">GitHub</Text>
            </ChakraLink>
            <ChakraLink
              href="https://linkedin.com/in/erikportillo"
              target="_blank"
              rel="noopener noreferrer"
              display="flex"
              alignItems="center"
              gap={1}
              color="gray.400"
              _hover={{ color: 'white', transform: 'scale(1.1)' }}
              transition="all 0.3s"
            >
              <Image
                src="https://cdn-icons-png.flaticon.com/512/3536/3536505.png"
                alt="LinkedIn"
                width="20px"
                height="20px"
              />
              <Text fontSize="sm">LinkedIn</Text>
            </ChakraLink>
            <ChakraLink
              href="https://erikportillo.dev"
              target="_blank"
              rel="noopener noreferrer"
              display="flex"
              alignItems="center"
              gap={1}
              color="gray.400"
              _hover={{ color: 'white', transform: 'scale(1.1)' }}
              transition="all 0.3s"
            >
              <Image
                src={logoEP}
                alt="Portfolio"
                width="20px"
                height="20px"
              />
              <Text fontSize="sm">Portfolio</Text>
            </ChakraLink>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
};
