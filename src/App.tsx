import Box from '@mui/material/Box';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import GallerySection from './components/GallerySection';
import AmenitiesSection from './components/AmenitiesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
      <Navbar />
      <Box component="main">
        <HeroSection />
        <StorySection />
        <GallerySection />
        <AmenitiesSection />
        <ContactSection />
      </Box>
      <Footer />
      <MobileActionBar />
    </Box>
  );
}
