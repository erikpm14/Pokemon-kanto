import { Box, VStack, Heading, Text, Button, Input, Textarea, FormControl, FormLabel, FormErrorMessage, useToast, Container } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

export const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const toast = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast({
        title: 'Éxito',
        description: 'Tu mensaje ha sido recibido. ¡Gracias por contactarnos!',
        status: 'success',
        duration: 5000,
        isClosable: true,
        position: 'top',
      });
      reset();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Ocurrió un error al enviar el formulario.',
        status: 'error',
        duration: 5000,
        isClosable: true,
        position: 'top',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box bg="gray.900" minH="100vh" py={[8, 12]} px={[4, 8]}>
      <Container maxW="2xl">
        <VStack align="start" spacing={10}>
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
                Contacto
              </Text>
              <Heading size="2xl" color="white" fontWeight="900">
                Ponte en Contacto
              </Heading>
            </Box>
            <Text color="gray.400" fontSize="md">
              Cuéntanos sobre tu experiencia con la Pokédex o envíanos tus sugerencias y feedback.
            </Text>
          </VStack>

          {/* Form */}
          <Box
            w="full"
            as="form"
            onSubmit={handleSubmit(onSubmit)}
            bg="gray.800"
            p={8}
            borderRadius="2xl"
            border="1px solid"
            borderColor="gray.700"
          >
            <VStack spacing={6}>
              <FormControl isInvalid={!!errors.name}>
                <FormLabel fontWeight="700" color="white">
                  Nombre Completo
                </FormLabel>
                <Input
                  placeholder="Tu nombre"
                  {...register('name', { required: 'El nombre es requerido' })}
                  bg="gray.900"
                  borderColor="gray.700"
                  borderWidth="2px"
                  color="white"
                  _focus={{ borderColor: 'red.400' }}
                  _placeholder={{ color: 'gray.500' }}
                  py={6}
                  fontSize="md"
                  fontWeight="500"
                />
                <FormErrorMessage color="red.400">{errors.name?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.email}>
                <FormLabel fontWeight="700" color="white">
                  Email
                </FormLabel>
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  {...register('email', {
                    required: 'El email es requerido',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Email inválido'
                    }
                  })}
                  bg="gray.900"
                  borderColor="gray.700"
                  borderWidth="2px"
                  color="white"
                  _focus={{ borderColor: 'red.400' }}
                  _placeholder={{ color: 'gray.500' }}
                  py={6}
                  fontSize="md"
                  fontWeight="500"
                />
                <FormErrorMessage color="red.400">{errors.email?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.phone}>
                <FormLabel fontWeight="700" color="white">
                  Teléfono
                </FormLabel>
                <Input
                  placeholder="+34 666 666 666"
                  {...register('phone', {
                    required: 'El teléfono es requerido',
                    pattern: {
                      value: /^[\d\s+\-()]{7,20}$/,
                      message: 'Teléfono inválido'
                    }
                  })}
                  bg="gray.900"
                  borderColor="gray.700"
                  borderWidth="2px"
                  color="white"
                  _focus={{ borderColor: 'red.400' }}
                  _placeholder={{ color: 'gray.500' }}
                  py={6}
                  fontSize="md"
                  fontWeight="500"
                />
                <FormErrorMessage color="red.400">{errors.phone?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.pokemon}>
                <FormLabel fontWeight="700" color="white">
                  ¿Cuál es tu pokémon favorito?
                </FormLabel>
                <Input
                  placeholder="Nombre del pokémon"
                  {...register('pokemon', { required: 'Indica tu pokémon favorito' })}
                  bg="gray.900"
                  borderColor="gray.700"
                  borderWidth="2px"
                  color="white"
                  _focus={{ borderColor: 'red.400' }}
                  _placeholder={{ color: 'gray.500' }}
                  py={6}
                  fontSize="md"
                  fontWeight="500"
                />
                <FormErrorMessage color="red.400">{errors.pokemon?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.message}>
                <FormLabel fontWeight="700" color="white">
                  Mensaje
                </FormLabel>
                <Textarea
                  placeholder="Cuéntanos más sobre ti y tu experiencia..."
                  rows={5}
                  {...register('message', {
                    required: 'El mensaje es requerido',
                    minLength: {
                      value: 10,
                      message: 'El mensaje debe tener al menos 10 caracteres'
                    },
                    maxLength: {
                      value: 1000,
                      message: 'El mensaje no puede exceder 1000 caracteres'
                    }
                  })}
                  bg="gray.900"
                  borderColor="gray.700"
                  borderWidth="2px"
                  color="white"
                  _focus={{ borderColor: 'red.400' }}
                  _placeholder={{ color: 'gray.500' }}
                  fontSize="md"
                  fontWeight="500"
                  resize="vertical"
                />
                <FormErrorMessage color="red.400">{errors.message?.message}</FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                colorScheme="red"
                size="lg"
                w="full"
                isLoading={isSubmitting}
                fontWeight="700"
                py={6}
                fontSize="md"
                shadow="lg"
              >
                Enviar Mensaje
              </Button>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};
