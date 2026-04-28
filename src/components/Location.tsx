import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export function Location() {
  return (
    <section className="relative py-24 px-6 md:px-12 z-10 max-w-7xl mx-auto min-h-screen flex items-center">
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-white">
              Nuestra <span className="text-gradient-lava text-flicker">Ubicación</span>
            </h2>
            <div className="w-12 h-[2px] bg-lava-500"></div>
          </div>
          
          <p className="font-sans text-gray-400 text-lg leading-relaxed max-w-md">
            Encuéntranos en el corazón de Bonao, donde la brasa nunca se apaga y el sabor te espera.
          </p>
          
          <div className="flex items-start gap-4 p-6 card-elegant rounded-2xl group hover:border-lava-600 transition-colors duration-500">
            <div className="p-3 bg-charcoal-900 rounded-full border border-brown-800 text-lava-500 group-hover:scale-110 transition-transform duration-500">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-lg font-serif mb-1">República Dominicana</h3>
              <p className="font-sans text-gray-400">Av. de las Hortensias 49</p>
              <p className="font-sans text-gray-400">Bonao 42000</p>
            </div>
          </div>

          <a 
            href="https://www.google.com/maps/place/StopBBQ/@18.9365861,-70.391922,14z/data=!4m10!1m2!2m1!1sRestaurantes!3m6!1s0x8eafdf19f1bf0e75:0x13c66a65ba5c269b!8m2!3d18.9366278!4d-70.3918545!15sCgxSZXN0YXVyYW50ZXNaDiIMcmVzdGF1cmFudGVzkgEKcmVzdGF1cmFudJoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VSdE1uSXlXbUZCRUFF4AEA-gEECAAQOw!16s%2Fg%2F11dxmk2w_9?entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-lava-600 hover:bg-lava-500 text-white font-sans font-medium uppercase tracking-wider text-sm rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(230,57,0,0.4)]"
          >
            Cómo llegar <Navigation size={16} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl border border-brown-800"
        >
          {/* We'll just show an elegant map placeholder since an iframe map might break styling, but actually an iframe map is better for the user. */}
          <div className="absolute inset-0 bg-charcoal-800">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15124.606774653658!2d-70.391922!3d18.9365861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eafdf19f1bf0e75%3A0x13c66a65ba5c269b!2sStopBBQ!5e0!3m2!1sen!2sus!4v1714152000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) hue-rotate(180deg) contrast(1.2)' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-brown-800 rounded-2xl mix-blend-overlay"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
