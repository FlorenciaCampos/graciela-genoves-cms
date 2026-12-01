
import { useState } from "react";
import "../styles/Contacto.css";
import contactImage from "../assets/contacto.jpg";
import useLanguage from "../context/useLanguage";

function Contacto() {
  const { language } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const texts = {
    es: {
      title: "Contacto",
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
      send: "Enviar",
      sending: "Enviando...",
      imageAlt: "Obra de Graciela Genovés",
      requiredFields: "Por favor, completá todos los campos.",
      invalidEmail: "Ingresá un correo electrónico válido.",
      success: "Tu mensaje fue enviado correctamente. ¡Muchas gracias!",
      error: "No se pudo enviar el mensaje. Por favor, intentá nuevamente.",
    },
    en: {
      title: "Contact",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send",
      sending: "Sending...",
      imageAlt: "Artwork by Graciela Genovés",
      requiredFields: "Please complete all fields.",
      invalidEmail: "Please enter a valid email address.",
      success: "Your message was sent successfully. Thank you!",
      error: "Your message could not be sent. Please try again.",
    },
  };

  const t = texts[language];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setStatus("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSending) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus("requiredFields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setStatus("invalidEmail");
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      return;
    }

    const botcheck = new FormData(event.currentTarget).get("botcheck");

    setIsSending(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name,
            email,
            message,
            subject: "Nuevo mensaje desde la web de Graciela Genovés",
            from_name: "Web Graciela Genovés",
            botcheck: Boolean(botcheck),
          }),
          signal: AbortSignal.timeout(15000),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("No se pudo enviar el mensaje.");
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch {
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="contacto">
      <div className="contacto__background">
        <img
          src={contactImage}
          alt={t.imageAlt}
          className="contacto__image"
        />

        <div className="contacto__form-container">
          <h1>{t.title}</h1>

          <form
            className="contacto__form"
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSending}
          >
            <input
              type="text"
              name="name"
              placeholder={t.name}
              aria-label={t.name}
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              disabled={isSending}
              maxLength={100}
              required
            />

            <input
              type="email"
              name="email"
              placeholder={t.email}
              aria-label={t.email}
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              disabled={isSending}
              maxLength={254}
              required
            />

            <textarea
              name="message"
              placeholder={t.message}
              aria-label={t.message}
              value={formData.message}
              onChange={handleChange}
              rows="5"
              disabled={isSending}
              maxLength={5000}
              required
            />

            {/* PROTECCIÓN BÁSICA CONTRA SPAM */}

            <input
              type="checkbox"
              name="botcheck"
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={isSending}
            >
              {isSending ? t.sending : t.send}
            </button>

            {status && (
              <p
                className={`contacto__status ${
                  status === "success"
                    ? "contacto__status--success"
                    : "contacto__status--error"
                }`}
                role="status"
                aria-live="polite"
              >
                {t[status]}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contacto;
