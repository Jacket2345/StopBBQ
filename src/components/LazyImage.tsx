import { useState, useRef, useEffect } from 'react';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {}

export function LazyImage({ className = "", ...props }: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current) {
      if (imgRef.current.complete && imgRef.current.naturalHeight !== 0) {
        setIsLoaded(true);
      }
    }
  }, []);

  return (
    <img
      ref={imgRef}
      {...props}
      loading="lazy"
      onLoad={(e) => {
        setIsLoaded(true);
        if (props.onLoad) props.onLoad(e);
      }}
      onError={(e) => {
        setIsLoaded(true); // Evitar que se quede borrosa si falla la carga
        if (props.onError) props.onError(e);
      }}
      className={`${className} ${isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'}`}
    />
  );
}
