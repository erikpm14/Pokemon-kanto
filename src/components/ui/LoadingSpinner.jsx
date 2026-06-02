import { Center, Spinner, VStack, Text } from '@chakra-ui/react';

export const LoadingSpinner = ({ message = 'Cargando...' }) => {
  return (
    <Center py={16}>
      <VStack spacing={4}>
        <Spinner size="lg" color="red.500" thickness="4px" />
        <Text color="gray.400">{message}</Text>
      </VStack>
    </Center>
  );
};

