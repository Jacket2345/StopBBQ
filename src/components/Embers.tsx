import { useEffect, useState } from 'react';

interface EmberProps {
  count?: number;
  className?: string;
}

export function Embers({ count = 15, className = "" }: EmberProps) {
  const [embers, setEmbers] = useState<Array<{ id: number; left: string; size: string; delay: string; duration: string }>>([]);

  useEffect(() => {
    const newEmbers = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 4 + 2}px`,
      delay: `${Math.random() * 3}s`,
      duration: `${Math.random() * 2 + 3}s`,
    }));
    setEmbers(newEmbers);
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none z-10 ${className}`}>
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="absolute bottom-0 animate-ember rounded-full bg-lava-500"
          style={{
            left: ember.left,
            width: ember.size,
            height: ember.size,
            animationDelay: ember.delay,
            animationDuration: ember.duration,
            boxShadow: `0 0 ${parseInt(ember.size) * 2}px ${parseInt(ember.size)}px rgba(255, 69, 0, 0.8)`,
          }}
        />
      ))}
    </div>
  );
}
