
import { useEffect, useState } from "react";
import useLanguage from "../context/useLanguage";

import obra1 from "../assets/loading/obra-1.jpg";
import obra2 from "../assets/loading/obra-2.jpg";
import obra3 from "../assets/loading/obra-3.jpg";

import "../styles/LoadingScreen.css";

const images = [obra1, obra2, obra3];

const texts = {
  es: {
    artworks: "Cargando obras…",
    exhibitions: "Cargando exposiciones…",
  },
  en: {
    artworks: "Loading artworks…",
    exhibitions: "Loading exhibitions…",
  },
};

function LoadingScreen({ type = "artworks" }) {
  const { language } = useLanguage();

  const [currentIndex, setCurrentIndex] = useState(0);

  const t = texts[language] || texts.es;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(
        (previousIndex) => (previousIndex + 1) % images.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-screen">

      {/* IMÁGENES DE FONDO */}

      <div className="loading-screen__images" aria-hidden="true">
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt=""
            className={`loading-screen__image ${
              index === currentIndex
                ? "loading-screen__image--active"
                : ""
            }`}
          />
        ))}
      </div>

      {/* CONTENIDO DE CARGA */}

      <div
        className="loading-screen__content"
        role="status"
        aria-live="polite"
      >
        <p className="loading-screen__title">
          {t[type]}
        </p>

        <div
          className="loading-screen__dots"
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </div>
      </div>

    </div>
  );
}

export default LoadingScreen;
