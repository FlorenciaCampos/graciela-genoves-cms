
import "../styles/Bio.css";
import useLanguage from "../context/useLanguage";
import sobreMi from "../assets/sobreMi.jpg";

const biography = {
  es: [
    "Graciela Genovés (La Plata, Buenos Aires, Argentina, 1962) es pintora y docente de pintura. Vive en Buenos Aires. Su trabajo se centra en dar color y forma a percepciones-sensaciones provenientes del mundo que la rodea.",

    "Estudió en la Facultad de Artes de la Universidad Nacional de La Plata, egresando como Profesora y Licenciada en Artes —orientación Pintura—, así como en el taller particular del maestro Osvaldo Attila.",

    "Trabaja principalmente con óleo y acuarela. Sus temas son escenas urbanas, interiores, paisajes y figuras que forman parte de su entorno, de su barrio, de su casa, de gente cercana. Su método de trabajo se basa en la memoria, que le aporta imágenes que se desarrollan a medida que las pinta.",

    "Su color es intenso, saturado, expresivo; su espacio es postcubista y su forma es relativamente plana.",

    "El aspecto abstracto de la pintura es muy importante en su trabajo, sin llegar a perder totalmente la figuración.",

    "Realizó numerosas muestras individuales en su país, como en el Museo Emilio Pettoruti, La Plata, Buenos Aires (2019); en Galería Zurbarán, Buenos Aires (2000, 2001, 2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2021 y 2023); y en Cassa Lepage, Buenos Aires (2024). En el exterior expuso en Besharat Gallery, Atlanta, EEUU (2008 y 2012).",

    "También participó en muestras colectivas, como en el Centro Cultural Recoleta (1999, 2000), Museo Carnacini (2018), entre otras.",

    "Entre sus principales premios se encuentran la Mención del Jurado del Salón Manuel Belgrano (2016), la Mención del Salón Banco Ciudad (2017) y el Primer Premio del Salón Bicentenario Concordia (2021).",
  ],

  en: [
    "Graciela Genovés (La Plata, Buenos Aires, Argentina, 1962) is a painter and painting teacher. She lives in Buenos Aires. Her work focuses on giving color and form to perceptions and sensations arising from the world around her.",

    "She studied at the Faculty of Arts of the National University of La Plata, graduating with degrees in Fine Arts and Art Education, specializing in painting. She also studied in the private studio of master painter Osvaldo Attila.",

    "She works primarily in oil and watercolor. Her subjects include urban scenes, interiors, landscapes, and figures drawn from her surroundings, neighborhood, home, and people close to her. Her working method is based on memory, which provides images that develop as she paints.",

    "Her colors are intense, saturated, and expressive; her pictorial space is post-Cubist and her forms are relatively flat.",

    "The abstract aspect of painting is very important in her work, without completely abandoning figuration.",

    "She has held numerous solo exhibitions in Argentina, including at the Emilio Pettoruti Museum in La Plata, Buenos Aires (2019); Galería Zurbarán, Buenos Aires (2000, 2001, 2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2021, and 2023); and Cassa Lepage, Buenos Aires (2024). Internationally, she exhibited at Besharat Gallery, Atlanta, USA (2008 and 2012).",

    "She has also participated in group exhibitions, including at Centro Cultural Recoleta (1999, 2000) and Museo Carnacini (2018), among others.",

    "Her major awards include the Jury's Honorable Mention at the Manuel Belgrano Salon (2016), a Mention at the Banco Ciudad Salon (2017), and First Prize at the Bicentenario Concordia Salon (2021).",
  ],
};

/* ======================================
   DOCUMENTOS Y BLOG
====================================== */

const documents = {
  es: [
    {
      id: "cv",
      title: "CV",
      paragraphs: [
        "Profesora y Licenciada en Artes Plásticas —orientación Pintura—, egresada de la Facultad de Artes de la Universidad Nacional de La Plata. Completó su formación en el taller particular del maestro Osvaldo Attila.",

        "Desde 1993 participa en exposiciones individuales y colectivas en galerías, museos e instituciones culturales de Argentina y del exterior. Su trayectoria incluye también la docencia, la participación en salones y diversas publicaciones sobre su obra.",
      ],
      href: "/cv-graciela-genoves.pdf",
      linkText: "Descargar CV completo (PDF)",
      download: true,
    },

    {
      id: "statement",
      title: "Statement",
      paragraphs: [
        "Soy una pintora que vive y trabaja en la Ciudad de Buenos Aires. Mi trabajo está basado en mirar a mi alrededor desde lo más inmediato, como mi taller o mi jardín, hasta las calles de mi barrio y de mi ciudad.",

        "Trabajo en gran parte a partir de la memoria, de retazos capturados de mi alrededor a partir de dibujos rápidos, acuarelas, acordes de colores que se empecinan en permanecer en mi retina. Luego viene el trabajo de la pintura, durante el cual intento reconstruir lo visto, lo percibido, lo recordado.",
      ],
      href: "/Statement-graciela-genoves.pdf",
      linkText: "Descargar Statement completo (PDF)",
      download: true,
    },

    {
      id: "writings",
      title: "Escritos",
      subtitle: "El color y yo",
      paragraphs: [
        "Siempre tuve una fuerte conexión con el color; veo colores al oír sonidos o al sentir emociones y concibo la vida como un chorro de luz y color en movimiento en el que estoy inmersa.",

        "A los 20 años encontré la pintura, ese mundo fascinante, ese amor permanente.",
      ],
      href: "/El%20color%20y%20yo-graciela-genoves.pdf",
      linkText: "Descargar texto completo (PDF)",
      download: true,
    },

    {
      id: "blog",
      title: "Blog",
      subtitle: "Pura pintura pura",
      paragraphs: [
        "Un espacio para seguir explorando el universo pictórico de Graciela Genovés a través de su blog personal.",
      ],
      href: "https://purapinturapura.blogspot.com/",
      linkText: "Visitar blog",
      download: false,
    },
  ],

  en: [
    {
      id: "cv",
      title: "CV",
      paragraphs: [
        "She holds degrees in Fine Arts and Art Education, specializing in painting, from the Faculty of Arts of the National University of La Plata. She continued her training in the private studio of master painter Osvaldo Attila.",

        "Since 1993, she has participated in solo and group exhibitions in galleries, museums, and cultural institutions in Argentina and abroad. Her career also includes teaching, participation in art salons, and various publications about her work.",
      ],
      href: "/cv-graciela-genoves.pdf",
      linkText: "Download full CV (PDF, Spanish)",
      download: true,
    },

    {
      id: "statement",
      title: "Statement",
      paragraphs: [
        "I am a painter who lives and works in Buenos Aires. My work is based on looking at my surroundings, from the most immediate places, such as my studio or garden, to the streets of my neighborhood and city.",

        "I work largely from memory, from fragments of my surroundings captured through quick drawings, watercolors, and color harmonies that persist in my vision. Then comes the work of painting, through which I try to reconstruct what I have seen, perceived, and remembered.",
      ],
      href: "/Statement-graciela-genoves.pdf",
      linkText: "Download full Statement (PDF, Spanish)",
      download: true,
    },

    {
      id: "writings",
      title: "Writings",
      subtitle: "Color and I",
      paragraphs: [
        "I have always had a strong connection with color. I see colors when I hear sounds or experience emotions, and I conceive of life as a stream of moving light and color in which I am immersed.",

        "At the age of twenty, I discovered painting, that fascinating world, that enduring love.",
      ],
      href: "/El%20color%20y%20yo-graciela-genoves.pdf",
      linkText: "Download full text (PDF, Spanish)",
      download: true,
    },

    {
      id: "blog",
      title: "Blog",
      subtitle: "Pura pintura pura",
      paragraphs: [
        "A space to further explore the pictorial world of Graciela Genovés through her personal blog.",
      ],
      href: "https://purapinturapura.blogspot.com/",
      linkText: "Visit blog",
      download: false,
    },
  ],
};

function Bio() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  const paragraphs = biography[isEnglish ? "en" : "es"];
  const artistDocuments = documents[isEnglish ? "en" : "es"];

  const introduction = paragraphs.slice(0, 5);
  const trajectory = paragraphs.slice(5);

  return (
    <section className="bio">
      <div className="bio__content">

        {/* ENCABEZADO */}

        <h1 className="bio__title">
          {isEnglish ? "About me" : "Sobre mí"}
        </h1>

        <div className="bio__line" />

        {/* PRIMERA PARTE: FOTO Y PRESENTACIÓN */}

        <div className="bio__body">

          <div className="bio__image-container">
            <img
              src={sobreMi}
              alt={
                isEnglish
                  ? "Portrait of Graciela Genovés"
                  : "Retrato de Graciela Genovés"
              }
              className="bio__image"
            />
          </div>

          <div className="bio__text bio__introduction">
            <h2 className="bio__subtitle">
              Graciela Genovés
            </h2>

            {introduction.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

        </div>

        {/* SEGUNDA PARTE: TRAYECTORIA */}

        <div className="bio__trajectory">
          <h2 className="bio__trajectory-title">
            {isEnglish ? "Trajectory" : "Trayectoria"}
          </h2>

          <div className="bio__text bio__trajectory-text">
            {trajectory.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* TERCERA PARTE: DOCUMENTOS Y BLOG */}

        <div className="bio__resources">

          {artistDocuments.map((document) => (
            <section
              className="bio__resource"
              key={document.id}
            >
              <h2 className="bio__resource-title">
                {document.title}
              </h2>

              {document.subtitle && (
                <h3 className="bio__resource-subtitle">
                  {document.subtitle}
                </h3>
              )}

              <div className="bio__text bio__resource-text">
                {document.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <a
                href={document.href}
                download={document.download ? true : undefined}
                target={document.download ? undefined : "_blank"}
                rel={
                  document.download
                    ? undefined
                    : "noopener noreferrer"
                }
                className="bio__document"
              >
                {document.linkText}

                <span
                  className="bio__document-icon"
                  aria-hidden="true"
                >
                  {document.download ? "↓" : "↗"}
                </span>
              </a>

            </section>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Bio;
