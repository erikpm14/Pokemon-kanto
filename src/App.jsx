import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, VStack } from '@chakra-ui/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { CapturedProvider } from '@/context/CapturedContext';
import { Home } from '@/pages/Home';
import { Catalog } from '@/pages/Catalog';
import { PokemonDetail } from '@/pages/PokemonDetail';
import { Captured } from '@/pages/Captured';
import { Favorites } from '@/pages/Favorites';
import { Contact } from '@/pages/Contact';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <FavoritesProvider>
        <CapturedProvider>
          <VStack minH="100vh" spacing={0}>
            <Header />
            <Box flex={1} w="full">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/pokemon/:id" element={<PokemonDetail />} />
                <Route path="/captured" element={<Captured />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </Box>
            <Footer />
          </VStack>
        </CapturedProvider>
      </FavoritesProvider>
    </Router>
  );
}

