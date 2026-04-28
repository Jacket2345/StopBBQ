import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

export function AmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2; // Volumen suave pero audible
    }
  }, []);

  useEffect(() => {
    // Intentar reproducir cuando el usuario hace clic en cualquier lugar por primera vez
    const handleFirstInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        }).catch(() => {
          // Si falla (por políticas del navegador), no pasa nada, el usuario lo puede encender manual
        });
      }
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, [hasInteracted]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation(); // Evitar que el click encienda y apague a la vez por el listener global
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play().catch(e => console.error("Error al reproducir el audio:", e));
      }
      setIsPlaying(!isPlaying);
      setHasInteracted(true);
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <audio 
        ref={audioRef}
        loop
        preload="auto"
      >
        {/* Sonido de chimenea ambiental */}
        <source src="https://cdn.freesound.org/previews/63/63233_321967-lq.mp3" type="audio/mpeg" />
      </audio>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 1 }}
        onClick={togglePlay}
        className="p-3 bg-charcoal-800/80 backdrop-blur-md border border-brown-800 rounded-full text-lava-500 hover:text-white hover:border-lava-500 transition-all duration-300 shadow-[0_0_15px_rgba(230,57,0,0.2)] group"
        aria-label={isPlaying ? "Silenciar sonido ambiental" : "Reproducir sonido ambiental"}
      >
        {isPlaying ? (
          <Volume2 size={24} className="group-hover:scale-110 transition-transform text-spark-400 drop-shadow-[0_0_5px_rgba(255,215,0,0.8)]" />
        ) : (
          <VolumeX size={24} className="group-hover:scale-110 transition-transform opacity-70" />
        )}
      </motion.button>
    </div>
  );
}
