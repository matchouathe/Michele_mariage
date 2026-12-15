
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ChevronDown, Sparkles, Flower2, Leaf, MapPin ,Play, Pause } from "lucide-react";

import "./App.css";
import Invitation from "./components/Invitation";

function getCountdown() {
  const difference = new Date("2027-03-06T00:00:00") - new Date();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);
  const [language, setLanguage] = useState("FR");
  const [activeSection, setActiveSection] = useState("home");
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  const [attendance, setAttendance] = useState("yes");
  const [guestName, setGuestName] = useState("");
  const [guestMessage, setGuestMessage] = useState("");
  const [activeMessage, setActiveMessage] = useState(0);

  const toggleMusic = async () => {
  const audio = audioRef.current;

  if (!audio) return;

  if (audio.paused) {
    try {
      await audio.play();
      setIsMusicPlaying(true);
    } catch (error) {
      console.error("Impossible de reprendre la musique :", error);
      setIsMusicPlaying(false);
    }
  } else {
    audio.pause();
    setIsMusicPlaying(false);
  }
};

  const [guestMessages, setGuestMessages] = useState([
    {
      id: 1,
      name: "Jhislaine Matchouathe",
      date: "5 Decembre 2026",
      message:
        "Tant d'émotions de vous voir vous dire « oui » pour la vie. Que votre foyer soit rempli de paix, de tendresse et de fous rires.",
    },
    {
      id: 2,
      name: "Maman",
      date: "13 Decembre 2026",
      message:
        "Je vous souhaite d'être heureux, de connaître tous les bonheurs du monde et que tout ce en quoi vous vous projetez soit couronné de succès. Je vous souhaite beaucoup d'enfants, avec les premiers qui seront des triplés 🥰❤️. Beaucoup d'argent, d'amour, de santé, de prospérité et de longévité.",
    },
    {
      id: 3,
      name: "Leandra Naelle",
      date: "6 Decembre 2026",
      message:
        "Que la vie à deux soit aussi belle que ce grand jour, faite de projets partagés, de soutien et de douce complicité❤️. ",
    },
  ]);

  useEffect(() => {
  if (guestMessages.length <= 1) return;

  const messageTimer = setInterval(() => {
    setActiveMessage((current) => (current + 1) % guestMessages.length);
  }, 7000);

  return () => clearInterval(messageTimer);
}, [guestMessages.length]);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

useEffect(() => {
  if (!isOpened) return;

  const sectionIds = [
    "home",
    "invitation",
    "story",
    "details",
    "rsvp",
    "memories",
    "guest-photos",
  ];

  const updateActiveSection = () => {
    const marker = 120;
    let currentSection = "home";

    for (const id of sectionIds) {
      const section = document.getElementById(id);

      if (section) {
        const rect = section.getBoundingClientRect();

        if (rect.top <= marker) {
          currentSection = id;
        }
      }
    }

    setActiveSection(currentSection);
  };

  window.addEventListener("scroll", updateActiveSection, {
    passive: true,
  });

  window.addEventListener("resize", updateActiveSection);

  updateActiveSection();

  return () => {
    window.removeEventListener("scroll", updateActiveSection);
    window.removeEventListener("resize", updateActiveSection);
  };
}, [isOpened]);


const programEvents = [
  {
    id: 1,
    time: "10:00",
    subtitle: "À la mairie",
    title: "Cérémonie civile",
    description: "Le premier grand oui, un instant précieux qui marquera le début officiel de leur union.",
    location: "Mairie de Nkolbisson, Yaoundé, Cameroun",
    image: "/images/program-civil.jpg",
  },
  {
    id: 2,
    time: "15:00",
    subtitle: "À l'église",
    title: "Cérémonie religieuse",
    description: "Un moment de foi, de bénédiction et d'émotion pour célébrer leur amour devant Dieu et leurs proches.",
    location: "Paroisse EEC de Biyem-Assi, Yaoundé, Cameroun",
    image: "/images/program-religious.jpg",
  },
  {
    id: 3,
    time: "19:00",
    subtitle: "Musique, danse et joie",
    title: "Réception & soirée",
    description: "Une soirée de célébration, de partage, de musique et de danse, entourés de tous ceux qui leur sont chers.",
    location: "Salle des fêtes de l'EEC Biyem-Assi, Yaoundé, Cameroun",
    image: "/images/program-party.jpg",
  },
];


const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1744459451038-573a5d5ecbc9?auto=format&fit=crop&w=1200&q=85",
    alt: "Les mariés pendant la cérémonie",
    size: "large",
  },
  {
    url: "https://images.unsplash.com/photo-1760066645940-1ae27adbd676?auto=format&fit=crop&w=900&q=85",
    alt: "Un moment de réception",
    size: "",
  },
  {
    url: "https://images.unsplash.com/photo-1770135005596-e2de4de3c583?auto=format&fit=crop&w=900&q=85",
    alt: "Une danse des mariés",
    size: "",
  },
  {
    url: "https://images.unsplash.com/photo-1762319981487-58b0ad96e2a2?auto=format&fit=crop&w=900&q=85",
    alt: "Les mariés à la réception",
    size: "",
  },
  {
    url: "https://images.unsplash.com/photo-1756267236010-45c19888555d?auto=format&fit=crop&w=900&q=85",
    alt: "Les mariés entourés de leurs invités",
    size: "tall",
  },
  {
    url: "https://images.unsplash.com/photo-1764010343159-33fb60faf4cf?auto=format&fit=crop&w=900&q=85",
    alt: "Les mariés et leur bouquet",
    size: "",
  },
];



  return (
      <>
    <audio
      ref={audioRef}
      src="/images/m1.mp3"
      loop
      preload="auto"
    />
  <AnimatePresence mode="wait">
    {!isOpened ? (
      <motion.main
        className="garden-gate"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/images/wedding-gate.png"
          alt="Invitation de mariage de Michele et Aubin"
          className="gate-artwork"
        />

        <button
          className="gate-hotspot"
          aria-label="Ouvrir l'invitation de Michele et Aubin"
          title="Ouvrir l'invitation"
          onClick={async () => {
          setIsOpened(true);

          try {
            await audioRef.current.play();
            setIsMusicPlaying(true);
          } catch (error) {
            console.error("Impossible de démarrer la musique :", error);
            setIsMusicPlaying(false);
          }
        }}
        />
           </motion.main>
    ) : (
        <motion.div
          key="website"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <main className="wedding-home">
           
            <header className="site-header">
              <a
                className="brand"
                href="#home"
                onClick={() => setActiveSection("home")}
              >
                M<span>&</span>A
              </a>

              
            <nav className="main-nav">
              {[
                { id: "home", fr: "Accueil", en: "Home" },
                { id: "invitation", fr: "L'invitation", en: "Invitation" },
                { id: "story", fr: "Notre histoire", en: "Our story" },
                { id: "details", fr: "Le mariage", en: "The wedding" },
                { id: "rsvp", fr: "Confirmation", en: "RSVP" },
                { id: "memories", fr: "Livre d'or", en: "Guestbook" },
                { id: "guest-photos", fr: "Galerie", en: "Gallery" },
                            ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "active" : ""}
                  aria-current={activeSection === item.id ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();

                    const section = document.getElementById(item.id);

                    if (section) {
                      setActiveSection(item.id);
                      window.history.replaceState(null, "", `#${item.id}`);

                      section.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }}
                >
                  {language === "FR" ? item.fr : item.en}
                </a>
              ))}
            </nav>


              <div className="header-right">
                <a className="header-date" href="#details">
                  06.03.2027
                </a>

                <div className="language-switch">
                  <button
                    type="button"
                    className={language === "FR" ? "active" : ""}
                    onClick={() => setLanguage("FR")}
                  >
                    FR
                  </button>

                  <span>|</span>

                  <button
                    type="button"
                    className={language === "EN" ? "active" : ""}
                    onClick={() => setLanguage("EN")}
                  >
                    EN
                  </button>
                </div>
              </div>
            </header>

            
            <section className="hero" id="home">
              <div className="hero-content">

                <motion.div
                  className="eyebrow"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 2 }}
                >
                  <Sparkles size={15} />
                  <span>
                    {language === "FR"
                      ? "UNE HISTOIRE, UNE PROMESSE, UN POUR TOUJOURS"
                      : "ONE STORY, ONE PROMISE, FOREVER"}
                  </span>
                  <Sparkles size={15} />
                </motion.div>

                <motion.div
                  className="monogram"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 2.3 }}
                >
                  M <span>&</span> A
                </motion.div>

                <motion.p
                  className="hero-intro"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 2.6 }}
                >
                 {language === "FR" ? "CÉLÉBRONS L'AMOUR" : "CELEBRATING LOVE"}
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, delay: 2.9 }}
                >
                  Michèle<span className="ampersand">&</span>Aubin
                </motion.h1>

                <motion.p
                  className="hero-subtitle"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 3.3 }}
                >
                 <p className="hero-subtitle">
                    {language === "FR"
                      ? "Deux cœurs, une promesse, une éternité."
                      : "Two hearts, one promise, an eternity."}
                  </p>
                </motion.p>

                <motion.div
                  className="gold-line"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 3.6 }}
                >
                  <span />
                  <Heart size={17} />
                  <span />
                </motion.div>

                <motion.p
                  className="wedding-date"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 3.9 }}
                >
                  <div className="hero-date">
                    {language === "FR"
                      ? "SAMEDI 06 MARS 2027"
                      : "SATURDAY, MARCH 6, 2027"}
                  </div>
                </motion.p>

                <motion.div
                  className="countdown"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 4.2 }}
                >
                  {Object.entries(countdown).map(([key, value], index) => (
                    <div className="countdown-item" key={key}>
                      <strong>{String(value).padStart(2, "0")}</strong>
                      {(language === "FR"
                        ? ["Jours", "Heures", "Minutes", "Secondes"]
                        : ["Days", "Hours", "Minutes", "Seconds"]
                      ).map((label, index) => (
                        <div className="countdown-item" key={label}>
                          {/* Conserve ici ton affichage actuel du nombre */}
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  className="hero-actions"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 4.6 }}
                >
                  <a href="#details" className="discover-button">
                    {language === "FR" ? "Découvrir le programme" : "Discover the program"}
                    <ChevronDown size={17} />
                  </a>

                  <a href="#rsvp" className="rsvp-button">
                    {language === "FR" ? "Confirmer ma présence" : "RSVP"}
                    <Heart size={16} />
                  </a>
                </motion.div>

              </div>

              <div className="hero-bottom">
                <span>{language === "FR" ? "UNE CÉLÉBRATION DE L'AMOUR" : "A CELEBRATION OF LOVE"}</span>
                <span>{language === "FR" ? "AVEC AMOUR, M & A" : "WITH LOVE, M & A"}</span>
              </div>
            </section>
            
            <Invitation language={language} />

                      
            <section className="story-section" id="story">
              <div className="story-layout">

                <div className="story-copy">
                  <span className="section-eyebrow">
                    {language === "FR" ? "NOTRE HISTOIRE" : "OUR STORY"}
                  </span>

                  <h2>
                    {language === "FR" ? (
                      <>Deux cœurs, <em>une île, une promesse.</em></>
                    ) : (
                      <>Two hearts, <em>one island, one promise.</em></>
                    )}
                  </h2>

                  <p>
                    {language === "FR"
                      ? "C'est sur une île baignée de lumière, au cœur de l'océan Indien, que nos chemins se sont croisés. L'Île Maurice nous a offert bien plus qu'un magnifique voyage : elle nous a offert une rencontre, des émotions inattendues et le début d'une belle histoire."
                      : "On an island bathed in light, in the heart of the Indian Ocean, our paths crossed. Mauritius gave us much more than a beautiful journey: it gave us a meeting, unexpected emotions and the beginning of a beautiful story."}
                  </p>

                  <p>
                    {language === "FR"
                      ? "Au fil des instants partagés, une évidence s'est dessinée. C'est ici que nous avons choisi de rêver ensemble et de faire de notre amour une promesse pour la vie."
                      : "As we shared precious moments, one thing became clear. It was here that we chose to dream together and turn our love into a promise for life."}
                  </p>

                  <div className="story-location">
                    <span>⌖</span>
                    <div>
                      <strong>ÎLE MAURICE</strong>
                      <small>
                        {language === "FR"
                          ? "LÀ OÙ TOUT A COMMENCÉ"
                          : "WHERE IT ALL BEGAN"}
                      </small>
                    </div>
                  </div>

                  <div className="story-signature">
                    {language === "FR"
                      ? "Le plus beau chapitre reste à écrire, et nous sommes heureux de le partager avec vous."
                      : "The most beautiful chapter is still to be written, and we are happy to share it with you."}
                    <span>♥</span>
                  </div>
                </div>

                <div className="story-media">
                  <div className="story-media-main">
                    <img
                      src="/images/mauritius-couple-main.jpg"
                      alt="Paysage paradisiaque de l'île Maurice"
                    />
                  </div>

                  <div className="story-media-secondary">
                    <img
                      src="/images/mauritius-couple-secondary.jpg"
                      alt="Plage romantique de l'île Maurice"
                    />
                  </div>

                  <span className="story-media-caption">
                    MAURITIUS · OUR BEGINNING
                  </span>
                </div>

              </div>
            </section>
           
            <section className="details-section" id="details">
              <div className="program-header">
                <span className="section-eyebrow">SAVE THE DATE</span>

                <h2>
                  {language === "FR"
                    ? <>Le programme <em>du grand jour.</em></>
                    : <>The wedding <em>programme.</em></>}
                </h2>

                <p className="program-date">
                  {language === "FR"
                    ? "Samedi 6 mars 2027 · Yaoundé"
                    : "Saturday, 6 March 2027 · Yaoundé"}
                </p>         
              <div className="program-dresscode">
                <div className="dresscode-swatches" aria-label="Vert sauge, vert profond et vert forêt">
                  <span className="dresscode-swatch sage" />
                  <span className="dresscode-swatch deep" />
                  <span className="dresscode-swatch forest" />
                </div>

                <div className="dresscode-label">
                  <span>DRESS CODE</span>
                  <strong>
                    {language === "FR" ? "Les nuances de vert" : "Shades of green"}
                  </strong>
                </div>
              </div>


                <p className="program-intro">
                  {language === "FR"
                    ? "Trois célébrations, une histoire d'amour et des souvenirs à créer ensemble."
                    : "Three celebrations, one love story and memories to create together."}
                </p>
              </div>

              <div className="program-events">
                {programEvents.map((event) => (
                  <article className="program-event" key={event.id}>
                  <div className="program-event-date">
                    <strong>06</strong>
                    <span>SATURDAY</span>
                    <em>{language === "FR" ? "Mars 2027" : "March 2027"}</em>
                  </div>

                  <div className="program-event-image">
                    <img src={event.image} alt={event.title} />
                    <span className="program-event-number">
                      {String(event.id).padStart(2, "0")}
                    </span>
                  </div>

                    <div className="program-event-content">
                      <span className="program-event-time">{event.time}</span>

                      <span className="program-event-subtitle">
                        {event.subtitle}
                      </span>

                      <h3>{event.title}</h3>

                      <p>{event.description}</p>

                      <div className="program-event-location">
                        <MapPin size={19} strokeWidth={1.7} />
                        <span>{event.location}</span>
                      </div>

                      <a
                        className="program-map-link"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MapPin size={16} />
                        {language === "FR" ? "Voir la carte" : "View map"}
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <div className="program-closing">
                <span>♥</span>
                <p>
                  {language === "FR"
                    ? "Nous avons hâte de partager cette journée exceptionnelle avec vous."
                    : "We cannot wait to share this wonderful day with you."}
                </p>
                <strong>Michèle & Aubin</strong>
              </div>
            </section>
 
            <section className="rsvp-section" id="rsvp">
              <div className="rsvp-card">
                <span className="rsvp-card-flower">✧</span>
                <span className="section-eyebrow">KINDLY REPLY</span>

                <h2>
                  {language === "FR"
                    ? <>Serez-vous <em>des nôtres ?</em></>
                    : <>Will you <em>join us?</em></>}
                </h2>

                <p>
                  {language === "FR"
                    ? "Votre présence rendra cette journée encore plus belle. Nous avons hâte de la partager avec vous."
                    : "Your presence will make this day even more beautiful. We cannot wait to share it with you."}
                </p>

                <span className="rsvp-deadline">
                  {language === "FR"
                    ? "MERCI DE CONFIRMER VOTRE PRÉSENCE"
                    : "KINDLY REPLY"}
                </span>

                <button
                  className="rsvp-open-button"
                  onClick={() => setIsRsvpOpen(true)}
                >
                  {language === "FR" ? "Confirmer ma présence" : "Confirm my attendance"}
                  <span>♥</span>
                </button>

                <span className="rsvp-card-signature">Michèle & Aubin</span>
              </div>
            </section>

            {isRsvpOpen && (
              <div
                className="rsvp-modal-overlay"
                onClick={() => setIsRsvpOpen(false)}
              >
                <div
                  className="rsvp-modal"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="rsvp-modal-close"
                    onClick={() => setIsRsvpOpen(false)}
                    aria-label="Fermer"
                  >
                    ×
                  </button>

                  <div className="rsvp-modal-photo">
                    <img
                      src="/images/couple-rsvp.jpg"
                      alt="Michèle et Aubin"
                    />
                    <span>Michèle & Aubin</span>
                  </div>

                  <div className="rsvp-modal-content">
                    <span className="section-eyebrow">KINDLY REPLY</span>

                    <h2>
                      {language === "FR"
                        ? <>Serez-vous <em>des nôtres ?</em></>
                        : <>Will you <em>join us?</em></>}
                    </h2>

                    <p className="rsvp-modal-intro">
                      {language === "FR"
                        ? "Votre présence nous est précieuse. Merci de nous répondre avant le 20 novembre 2026."
                        : "Your presence means so much to us. Kindly reply before 20 November 2026."}
                    </p>

                    <form
                      className="rsvp-modal-form"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <label className="rsvp-input-group">
                        <span>{language === "FR" ? "NOM COMPLET" : "FULL NAME"}</span>
                        <input
                          type="text"
                          placeholder={language === "FR" ? "Votre nom et prénom" : "Your full name"}
                          required
                        />
                      </label>

                      <div className="rsvp-modal-field">
                        <span>{language === "FR" ? "VOTRE RÉPONSE" : "YOUR RESPONSE"}</span>

                        <label className="rsvp-choice">
                          <input
                            type="radio"
                            name="attendance"
                            value="yes"
                            checked={attendance === "yes"}
                            onChange={() => setAttendance("yes")}
                            required
                          />
                          {language === "FR"
                            ? "Avec joie, je serai présent(e)"
                            : "Joyfully, I'll be there"}
                        </label>

                        <label className="rsvp-choice">
                          <input
                            type="radio"
                            name="attendance"
                            value="no"
                            checked={attendance === "no"}
                            onChange={() => setAttendance("no")}
                          />
                          {language === "FR"
                            ? "Désolé(e), je ne pourrai pas venir"
                            : "Sadly, I can't come"}
                        </label>
                      </div>

                      {attendance === "yes" && (
                        <div className="rsvp-modal-field">
                          <span>
                            {language === "FR"
                              ? "LE 6 MARS, VOUS ASSISTEREZ À…"
                              : "ON 6 MARCH, YOU WILL ATTEND…"}
                          </span>

                          {[
                            language === "FR" ? "Cérémonie civile" : "Civil ceremony",
                            language === "FR" ? "Cérémonie religieuse" : "Church ceremony",
                            language === "FR" ? "Réception & soirée" : "Reception & party"
                          ].map((event, index) => (
                            <label className="rsvp-choice" key={index}>
                              <input
                                type="checkbox"
                                name="events"
                                value={index + 1}
                              />
                              {event} · {language === "FR" ? "6 mars" : "6 March"}
                            </label>
                          ))}
                        </div>
                      )}

                      <div className="rsvp-guest-limit">
                        <span>{language === "FR" ? "NOMBRE DE PERSONNES" : "NUMBER OF GUESTS"}</span>
                        <p>
                          {language === "FR"
                            ? "Votre invitation est valable pour 1 personne."
                            : "Your invitation is for 1 person."}
                        </p>
                      </div>

                      <button type="submit" className="rsvp-submit">
                        {language === "FR" ? "Envoyer ma réponse" : "Send RSVP"}
                        <span>♥</span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            <section className="guestbook-section" id="memories">
              <div className="guestbook-header">
                <span className="section-eyebrow">
                  {language === "FR" ? "QUELQUES MOTS" : "A FEW WORDS"}
                </span>

                <h2>
                  {language === "FR" ? <>Livre <em>d'or</em></> : <>Guest<em>book</em></>}
                </h2>

                <p>
                  {language === "FR"
                    ? "Laissez-nous quelques mots à garder pour toujours."
                    : "Leave us something to keep forever."}
                </p>
              </div>

            <div className="guestbook-layout">

              {/* FORMULAIRE À GAUCHE */}
              <div className="guestbook-form-card">
                <span className="guestbook-decoration">✧</span>

                <h3>
                  {language === "FR" ? "Laissez votre empreinte" : "Leave your mark"}
                </h3>

                <p className="guestbook-form-intro">
                  {language === "FR"
                    ? "Quelques mots du cœur deviendront un souvenir précieux."
                    : "A few heartfelt words will become a memory we treasure."}
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();

                    if (!guestName.trim() || !guestMessage.trim()) return;

                    const newMessage = {
                      id: Date.now(),
                      name: guestName.trim(),
                      message: guestMessage.trim(),
                      date: new Date().toLocaleDateString(
                        language === "FR" ? "fr-FR" : "en-GB",
                        { day: "numeric", month: "long", year: "numeric" }
                      ),
                    };

                    setGuestMessages((current) => [...current, newMessage]);
                    setActiveMessage(guestMessages.length);
                    setGuestName("");
                    setGuestMessage("");
                  }}
                >
                  <label>
                    {language === "FR" ? "VOTRE NOM" : "YOUR NAME"}
                    <input
                      type="text"
                      placeholder={language === "FR" ? "Votre nom" : "Your name"}
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                    />
                  </label>

                  <label>
                    {language === "FR" ? "VOTRE MESSAGE" : "YOUR MESSAGE"}
                    <textarea
                      placeholder={
                        language === "FR"
                          ? "Écrivez quelques mots du cœur..."
                          : "Write something from the heart..."
                      }
                      value={guestMessage}
                      onChange={(e) => setGuestMessage(e.target.value)}
                      rows="5"
                      required
                    />
                  </label>

                  <button type="submit" className="guestbook-submit">
                    {language === "FR" ? "Signer le livre d'or" : "Sign the guestbook"}
                    <span>♥</span>
                  </button>
                </form>
              </div>

              {/* MESSAGES À DROITE */}
              <div className="guestbook-messages-card">
                <span className="guestbook-quote-mark">“</span>

                <span className="guestbook-message-label">
                  {language === "FR"
                    ? "LES MOTS DE NOS PROCHES"
                    : "WORDS FROM OUR LOVED ONES"}
                </span>

                <div className="guestbook-message-display">
                  <AnimatePresence mode="wait">
                    <motion.article
                      key={guestMessages[activeMessage].id}
                      className="guestbook-message"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.1, ease: "easeInOut" }}
                    >
                      <p>{guestMessages[activeMessage].message}</p>

                      <div className="guestbook-message-author">
                        <span />
                        <strong>{guestMessages[activeMessage].name}</strong>
                        <small>{guestMessages[activeMessage].date}</small>
                      </div>
                    </motion.article>
                  </AnimatePresence>
                </div>

                <div className="guestbook-message-counter">
                  <span>
                    {String(activeMessage + 1).padStart(2, "0")}
                  </span>
                  <i />
                  <span>
                    {String(guestMessages.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

            </div>
          </section>

          {/* GALERIE PHOTOS DES INVITÉS */}
          <section className="guest-photos-section" id="guest-photos">
            <div className="guest-photos-header">
              <span className="section-eyebrow">
                {language === "FR" ? "À TRAVERS VOS YEUX" : "THROUGH YOUR EYES"}
              </span>

              <h2>
                {language === "FR" ? "Photos des " : "Guest "}
                <em>{language === "FR" ? "invités" : "photos"}</em>
              </h2>

              <p>
                {language === "FR"
                  ? "Chaque invité découvre cette journée à sa manière. Partagez vos plus beaux instants avec nous et utilisez "
                  : "Every guest sees the day from a different seat. Share yours, and tag "}
                <strong>#DELMA2026</strong>.
              </p>
            </div>

            {/* CADRE DE PARTAGE */}
            <div className="guest-photos-share-frame">

              {/* QR CODE À GAUCHE */}
              <div className="guest-photos-qr">
                <div className="guest-photos-qr-image">
                  {/* Le véritable QR code sera inséré ici */}
                  <span>
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https%3A%2F%2Fdelma2026.love"
                      alt="QR Code de test"
                    />
                  </span>
                </div>

                <div className="guest-photos-qr-text">
                  <span className="guest-photos-kicker">
                    {language === "FR" ? "01 — SCANNEZ" : "01 — SCAN"}
                  </span>

                  <h3>
                    {language === "FR" ? "Scannez et partagez" : "Scan and share"}
                  </h3>

                  <p>
                    {language === "FR"
                      ? "Scannez ce code avec l'appareil photo de votre téléphone, puis ajoutez vos photos. Elles apparaîtront dans la galerie pour tous."
                      : "Point your phone camera at the code, then add your pictures. They will appear in the gallery for everyone."}
                  </p>
                </div>
              </div>

              <div className="guest-photos-divider" />

              {/* UPLOAD À DROITE */}
              <div className="guest-photos-upload">
                <span className="guest-photos-kicker">
                  {language === "FR" ? "02 — PARTAGEZ" : "02 — SHARE"}
                </span>

                <h3>
                  {language === "FR" ? (
                    <>Vos instants, <em>nos souvenirs.</em></>
                  ) : (
                    <>Your moments, <em>our memories.</em></>
                  )}
                </h3>

                <p>
                  {language === "FR"
                    ? "Vous avez immortalisé un joli moment ? Partagez vos photos avec Michèle & Aubin."
                    : "Captured a beautiful moment? Share your photos with Michèle & Aubin."}
                </p>

                <label className="guest-photos-file">
                  <input type="file" accept="image/*" multiple />
                  <span>
                    {language === "FR" ? "Choisir des photos" : "Choose photos"}
                  </span>
                </label>

                <button type="button" className="guest-photos-submit">
                  {language === "FR" ? "Envoyer" : "Upload"} <span>↑</span>
                </button>
              </div>
            </div>

            
            {/* GALERIE */}
            <div className="guest-gallery">
              <div className="guest-gallery-heading">
                <div>
                  <span className="section-eyebrow">
                    {language === "FR" ? "L'ALBUM DU MARIAGE" : "THE WEDDING ALBUM"}
                  </span>

                  <h3>
                    {language === "FR" ? (
                      <>Nos souvenirs <em>partagés</em></>
                    ) : (
                      <>Our shared <em>memories</em></>
                    )}
                  </h3>
                </div>

                <span className="guest-gallery-count">
                  {language === "FR" ? "NOS INSTANTS ♡" : "OUR MOMENTS ♡"}
                </span>
              </div>

              
              <div className="guest-gallery-grid">
                {galleryImages.map((photo, index) => (
                  <div
                    className={`guest-gallery-item ${photo.size ? `guest-gallery-${photo.size}` : ""}`}
                    key={`${photo.url}-${index}`}
                    onClick={() => setSelectedPhoto(index)}
                  >
                    <img src={photo.url} alt={photo.alt} loading="lazy" />
                    <span className="guest-gallery-zoom">＋</span>
                  </div>
                ))}
              </div>


              <AnimatePresence>
                {selectedPhoto !== null && (
                  <motion.div
                    className="gallery-lightbox"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedPhoto(null)}
                  >
                    <button
                      className="gallery-lightbox-close"
                      onClick={() => setSelectedPhoto(null)}
                      aria-label="Fermer"
                    >
                      ×
                    </button>

                    <button
                      className="gallery-lightbox-arrow gallery-lightbox-prev"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPhoto(
                          (selectedPhoto - 1 + galleryImages.length) % galleryImages.length
                        );
                      }}
                    >
                      ‹
                    </button>

                    <motion.div
                      className="gallery-lightbox-content"
                      initial={{ scale: 0.92, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.92 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <img
                        src={galleryImages[selectedPhoto].url}
                        alt={galleryImages[selectedPhoto].alt}
                      />

                      <div className="gallery-lightbox-footer">
                        <span>
                          {galleryImages[selectedPhoto].alt}
                        </span>

                        <a
                          href={galleryImages[selectedPhoto].url}
                          download
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {language === "FR" ? "Télécharger ↓" : "Download ↓"}
                        </a>
                      </div>
                    </motion.div>

                    <button
                      className="gallery-lightbox-arrow gallery-lightbox-next"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPhoto((selectedPhoto + 1) % galleryImages.length);
                      }}
                    >
                      ›
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>


            </div>


            
          </section>




          <footer className="wedding-footer">
            <div className="footer-monogram">M <span>&</span> A</div>
            <p>Une histoire d'amour. Un jour inoubliable. Pour toujours.</p>
            <span>© 2027 — Michèle & Aubin</span>
          </footer>
          </main>
          <button
            type="button"
            className="music-toggle"
            onClick={toggleMusic}
            aria-label={isMusicPlaying ? "Mettre la musique en pause" : "Reprendre la musique"}
            title={isMusicPlaying ? "Mettre en pause" : "Reprendre la musique"}
          >
            {isMusicPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
        </motion.div>
      )}
       </AnimatePresence>
  </>
);
}

export default App;
