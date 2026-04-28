/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SparksBackground } from './components/SparksBackground';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Grills } from './components/Grills';
import { Reviews } from './components/Reviews';
import { Hours } from './components/Hours';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AmbientSound } from './components/AmbientSound';

export default function App() {
  return (
    <div className="min-h-screen bg-shifting-charcoal text-gray-100 font-sans selection:bg-lava-500 selection:text-white relative transition-all duration-1000">
      {/* Noise Texture Overlay */}
      <div 
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.02]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }}
      ></div>

      <AmbientSound />
      <SparksBackground />
      
      <main className="relative z-10 flex flex-col gap-24 md:gap-32 pb-24">
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Location />
        <Grills />
        <Reviews />
        <Hours />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
