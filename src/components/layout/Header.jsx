import { Box, Flex, Button, useDisclosure, VStack, HStack, Drawer, DrawerBody, DrawerOverlay, DrawerContent } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { useContext } from 'react';
import { FavoritesContext } from '@/context/FavoritesContext';
import { CapturedContext } from '@/context/CapturedContext';

export const Header = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { favorites } = useContext(FavoritesContext);
  const { captured } = useContext(CapturedContext);

  const navLinks = [
    { label: 'Inicio', href: '/' },
    { label: 'Pokédex', href: '/catalog' },
    { label: 'Capturados', href: '/captured', badge: captured.length },
    { label: 'Favoritos', href: '/favorites', badge: favorites.length },
    { label: 'Contacto', href: '/contact' },
  ];

  return (
    <>
      <Box
        bg="linear-gradient(135deg, #1a202c 0%, #2d3748 100%)"
        borderBottomWidth="2px"
        borderColor="gray.700"
        position="sticky"
        top="0"
        zIndex="100"
        shadow="md"
        w="100vw"
        ml="calc(-50vw + 50%)"
      >
        <Flex h="20" align="center" justify="space-between" px={[4, 8]} maxW="100%" mx="auto">
          {/* Logo */}
          <RouterLink to="/">
            <Flex align="center" gap={3} _hover={{ opacity: 0.8 }} transition="all 0.3s">
              <Box as="img" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokball" width="40px" height="40px" />
              <Box fontWeight="900" fontSize={["md", "lg"]} color="white" display={['none', 'block']}>
                Pokédex
              </Box>
            </Flex>
          </RouterLink>

          {/* Desktop Nav */}
          <HStack spacing={1} display={['none', 'flex']}>
            {navLinks.map((link) => (
              <RouterLink key={link.href} to={link.href}>
                <Button
                  variant="ghost"
                  color="gray.300"
                  fontWeight="600"
                  _hover={{ color: 'white', bg: 'gray.700' }}
                  transition="all 0.3s"
                  fontSize="sm"
                >
                  <HStack spacing={2}>
                    <Box>{link.label}</Box>
                    {link.badge > 0 && (
                      <Box
                        bg="red.500"
                        color="white"
                        px={2}
                        py={0.5}
                        borderRadius="full"
                        fontSize="xs"
                        fontWeight="700"
                        ml={1}
                      >
                        {link.badge}
                      </Box>
                    )}
                  </HStack>
                </Button>
              </RouterLink>
            ))}
          </HStack>

          {/* Mobile Menu Button */}
          <Button
            display={['flex', 'none']}
            onClick={onOpen}
            variant="ghost"
            color="gray.300"
            fontSize="xl"
            _hover={{ color: 'white', bg: 'gray.700' }}
          >
            
          </Button>
        </Flex>
      </Box>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent bg="gray.900">
          <Button
            position="absolute"
            top={4}
            right={4}
            variant="ghost"
            color="gray.300"
            onClick={onClose}
            fontSize="xl"
            _hover={{ color: 'white' }}
          >
            
          </Button>
          <DrawerBody pt={16}>
            <VStack spacing={4} align="stretch">
              {navLinks.map((link) => (
                <RouterLink key={link.href} to={link.href} onClick={onClose}>
                  <Box
                    color="gray.300"
                    _hover={{ color: 'white', pl: 2 }}
                    py={3}
                    px={4}
                    borderRadius="lg"
                    transition="all 0.3s"
                    fontWeight="600"
                    display="flex"
                    alignItems="center"
                    gap={3}
                  >
                    <Box flex={1}>{link.label}</Box>
                    {link.badge > 0 && (
                      <Box
                        bg="red.500"
                        color="white"
                        px={2}
                        py={0.5}
                        borderRadius="full"
                        fontSize="xs"
                        fontWeight="700"
                      >
                        {link.badge}
                      </Box>
                    )}
                  </Box>
                </RouterLink>
              ))}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};

