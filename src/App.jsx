import { useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import LiveStats from './sections/LiveStats';
import RacePositions from './sections/RacePositions';
import Drivers from './sections/Drivers';
import TrackMap from './sections/TrackMap';
import CarGallery from './sections/CarGallery';
import Legends from './sections/Legends';
import Footer from './sections/Footer';

export default function App() {
  useLenis();

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <LiveStats />
        <RacePositions />
        <Drivers />
        <TrackMap />
        <CarGallery />
        <Legends />
      </main>
      <Footer />
    </>
  );
}
