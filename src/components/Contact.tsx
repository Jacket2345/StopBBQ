import { motion } from 'motion/react';
import { PhoneCall } from 'lucide-react';

export function Contact() {
  return (
    <section className="relative py-32 px-6 md:px-12 z-10 text-center flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="space-y-8"
      >
        <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-6">
          ¿Listo para el <span className="text-gradient-lava text-flicker italic">fuego?</span>
        </h2>
        
        <p className="font-sans text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
          Reserva tu mesa o pide para llevar. La mejor experiencia BBQ de Bonao a una llamada de distancia.
        </p>

        <a 
          href="tel:+18095252361"
          className="group relative inline-flex items-center gap-4 px-10 py-5 bg-charcoal-800 border hover:bg-charcoal-900 border-brown-800 hover:border-lava-500 rounded-full transition-all duration-500 overflow-hidden"
        >
          {/* Hover glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-lava-600/0 via-lava-600/10 to-lava-600/0 opacity-0 group-hover:opacity-100 transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
          
          <div className="p-3 bg-lava-600/10 rounded-full group-hover:bg-lava-600 transition-colors duration-500">
            <PhoneCall size={24} className="text-lava-500 group-hover:text-white transition-colors duration-500" />
          </div>
          
          <div className="flex flex-col text-left">
            <span className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Llámanos</span>
            <span className="font-serif text-2xl text-white group-hover:text-lava-400 transition-colors duration-300">
              +1 809-525-2361
            </span>
          </div>
        </a>
      </motion.div>
    </section>
  );
}
