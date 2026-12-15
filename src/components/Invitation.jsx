
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart,ChevronLeft, ChevronRight, Printer, Mail, Sparkles,} from "lucide-react";
import "./Invitation.css";


const translations = {
  FR: {
    open: "OUVRIR MON INVITATION",
    hint: "Un doux souvenir vous attend à l’intérieur",
    previous: "Précédent",
    next: "Suivant",
    print: "Imprimer / Enregistrer en PDF",
    reply: "Confirmer ma présence",
    close: "Remettre dans l’enveloppe",
    invitationTitle: "Nous avons le bonheur de vous inviter",
    invitationText:
      "À partager avec nous l’un des plus beaux jours de notre vie.",
    program: "Le programme",
    ceremony: "La cérémonie",
    reception: "La réception",
    celebration: "La célébration",
    rsvp: "Votre présence serait notre plus beau cadeau."
  },
  EN: {
    open: "OPEN MY INVITATION",
    hint: "A beautiful memory awaits you inside",
    previous: "Previous",
    next: "Next",
    print: "Print / Save as PDF",
    reply: "RSVP",
    close: "Put back in the envelope",
    invitationTitle: "We are delighted to invite you",
    invitationText:
      "To share one of the most beautiful days of our lives with us.",
    program: "The programme",
    ceremony: "The ceremony",
    reception: "The reception",
    celebration: "The celebration",
    rsvp: "Your presence would be our greatest gift."
  }
};



const getSpreads = (t, language) => [
  {
    left: (
      <div className="invite-cover">
        <div className="art-deco-frame">
          <div className="invite-monogram">M<span>&</span>A</div>
          <span className="invite-overline">THE WEDDING OF</span>
          <h2>Michele</h2>
          <span className="invite-ampersand">&</span>
          <h2>Aubin</h2>
          <div className="invite-ribbon">
            {language === "FR" ? "06 MARS 2027" : "MARCH 06, 2027"}
          </div>
          <p className="invite-location">
            {language === "FR" ? "Une célébration de l'amour" : "A celebration of love"}
          </p>
        </div>
      </div>
    ),
    right: (
      <div className="invite-inner">
        <div className="art-deco-frame">
          <span className="invite-overline">
            {language === "FR" ? "AVEC LEURS FAMILLES" : "TOGETHER WITH THEIR FAMILIES"}
          </span>
          <h3>{t.invitationTitle}</h3>
          <p className="invite-copy">{t.invitationText}</p>
          <h2>Michele</h2>
          <span className="invite-ampersand">&</span>
          <h2>Aubin</h2>
          <div className="invite-ornament">◆</div>
          <p className="invite-copy">
            {language === "FR" ? "Le samedi 6 mars 2027" : "Saturday, March 6, 2027"}
          </p>
          <p className="invite-copy invite-emphasis">
            {language === "FR"
              ? "Votre présence rendra ce jour encore plus précieux."
              : "Your presence will make this day even more special."}
          </p>
        </div>
      </div>
    ),
  },
  {
    left: (
      <div className="invite-inner">
        <div className="art-deco-frame">
          <span className="invite-overline">
            {language === "FR" ? "LE GRAND JOUR" : "THE BIG DAY"}
          </span>
          <h2 className="invite-page-title">{t.program}</h2>
          <div className="invite-ornament">◆</div>
          <div className="program-line">
            <span>01</span>
            <div>
              <strong>{t.ceremony}</strong>
              <small>{language === "FR" ? "Horaire et lieu à confirmer" : "Time and venue to be confirmed"}</small>
            </div>
          </div>
          <div className="program-line">
            <span>02</span>
            <div>
              <strong>{t.reception}</strong>
              <small>{language === "FR" ? "Horaire et lieu à confirmer" : "Time and venue to be confirmed"}</small>
            </div>
          </div>
          <div className="program-line">
            <span>03</span>
            <div>
              <strong>{t.celebration}</strong>
              <small>{language === "FR" ? "Horaire et lieu à confirmer" : "Time and venue to be confirmed"}</small>
            </div>
          </div>
        </div>
      </div>
    ),
    right: (
      <div className="invite-inner invite-rsvp-page">
        <div className="art-deco-frame">
          <span className="invite-overline">
            {language === "FR" ? "NOUS ESPÉRONS VOUS VOIR" : "WE HOPE TO SEE YOU"}
          </span>
          <Heart size={30} strokeWidth={1} />
          <h2 className="invite-page-title">
            {language === "FR" ? <>Faites partie<br />de notre bonheur</> : <>Be part of<br />our happiness</>}
          </h2>
          <p className="invite-copy">
            {language === "FR"
              ? "Votre réponse nous aidera à préparer cette journée avec soin."
              : "Your reply will help us prepare this special day with care."}
          </p>
          <div className="invite-ornament">◆</div>
          <a className="invite-reply" href="#rsvp">
            {t.reply.toUpperCase()}
            <ChevronRight size={15} />
          </a>
          <p className="invite-small-note">
            Michele & Aubin · 06.03.2027
          </p>
        </div>
      </div>
    ),
  },
];


function InvitationPage({ children }) {
  return (
    <motion.div
      className="invite-page"
      initial={{ opacity: 0, rotateY: 8, x: 25 }}
      animate={{ opacity: 1, rotateY: 0, x: 0 }}
      exit={{ opacity: 0, rotateY: -8, x: -25 }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function Invitation({ language = "FR" })  {
  const [isOpen, setIsOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const t = translations[language] || translations.FR;
  const spreads = getSpreads(t, language);

  const nextSpread = () => {
    setSpreadIndex((current) => Math.min(current + 1, spreads.length - 1));
  };

  const previousSpread = () => {
    setSpreadIndex((current) => Math.max(current - 1, 0));
  };

  const closeInvitation = () => {
    setIsOpen(false);
    setSpreadIndex(0);
  };

  return (
    <section className="invitation-section" id="invitation">
      
        <div className="invitation-intro">
        <span>
            {language === "FR"
            ? "UNE INVITATION TOUTE PARTICULIÈRE"
            : "A VERY SPECIAL INVITATION"}
        </span>

        <h2>
            {language === "FR" ? (
            <>Un jour précieux, <em>à partager.</em></>
            ) : (
            <>A precious day, <em>to share.</em></>
            )}
        </h2>

        <p>
            {language === "FR"
            ? "Nous avons une belle nouvelle à vous confier..."
            : "We have wonderful news to share with you..."}
        </p>
        </div>


      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            className="envelope-scene"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.7 }}
          >
            <div className="envelope">
              <div className="envelope-back" />
              <div className="envelope-flap" />
              <div className="envelope-front" />
              <div className="envelope-seal">
                <span>M<span>&</span>A</span>
              </div>
            </div>

            <p className="envelope-hint">
              <Sparkles size={14} />
              {t.hint}
            </p>

            <button
              className="open-invitation-button"
              onClick={() => setIsOpen(true)}
            >
              {t.open}
              <Mail size={16} />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="booklet"
            className="invitation-booklet"
            initial={{ opacity: 0, y: 45, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="booklet-spread">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`left-${spreadIndex}`}
                  className="booklet-page"
                >
                  <InvitationPage>
                    {spreads[spreadIndex].left}
                  </InvitationPage>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`right-${spreadIndex}`}
                  className="booklet-page"
                >
                  <InvitationPage>
                    {spreads[spreadIndex].right}
                  </InvitationPage>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="booklet-navigation">
              <button
                onClick={previousSpread}
                disabled={spreadIndex === 0}
              >
                <ChevronLeft size={16} />
                {t.previous}
              </button>

              <div className="booklet-dots">
                {spreads.map((_, index) => (
                  <button
                    key={index}
                    className={spreadIndex === index ? "active" : ""}
                    onClick={() => setSpreadIndex(index)}
                    aria-label={`Afficher le livret ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSpread}
                disabled={spreadIndex === spreads.length - 1}
              >
                	{t.next}
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="booklet-actions">
              <button onClick={() => window.print()}>
                <Printer size={16} />
                	{t.print}
              </button>
              <a href="#rsvp">
                {t.reply}
                <Heart size={15} />
              </a>
            </div>

            <button className="close-booklet" onClick={closeInvitation}>
              {t.close}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
