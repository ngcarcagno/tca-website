import { Navigation } from '@/components/sections/Navigation';
import { Hero } from '@/components/sections/Hero';
import { Formacion } from '@/components/sections/Formacion';
import { Tratamientos } from '@/components/sections/Tratamientos';
import { Equipo } from '@/components/sections/Equipo';
import { BookingContact } from '@/components/sections/BookingContact';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Formacion />
      <Tratamientos />
      <Equipo />
      <BookingContact />
      <Footer />
    </main>
  );
}
