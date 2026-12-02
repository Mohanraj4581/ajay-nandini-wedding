import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock3,
  MapPin, Volume2, VolumeX
} from "lucide-react";

const MAP_URL = "https://share.google/uVGBtnDm0y22zeTzZ";
const WHATSAPP_NUMBER = "916383244153";

/** Add more photo paths here later — the gallery swipe will pick them up automatically. */
const GALLERY_PHOTOS = [
  { src: "/photos/couple-main.jpg", alt: "Ajay and Nandini wedding photograph" },
  { src: "/photos/couple-gallery1.jpg", alt: "Ajay and Nandini smiling together" },
  { src: "/photos/couple-gallery2.jpg", alt: "Ajay and Nandini smiling together" },
  { src: "/photos/couple-gallery3.jpg", alt: "Ajay and Nandini smiling together" }
];

type Language = "ta" | "en";

const copy = {
  en: {
    invite: "OPEN THE INVITATION",
    tap: "A celebration of love, family & togetherness",
    together: "With the blessings of our families",
    request: "Together with our families,",
    inviteText: "we warmly invite you to celebrate the wedding of",
    coupleLine: "Two hearts, one beautiful beginning",
    welcomeTitle: "A warm invitation",
    welcome: "With immense joy and the blessings of our families, we warmly invite you to celebrate the beautiful union of Ajay and Nandini. Your presence, love and blessings will make our special day even more memorable. We look forward to celebrating this precious occasion with you and your family.",
    parentsG: "Dhandapani & Sarasu",
    parentsB: "Kumar & Rajeshwari",
    groomRole: "Beloved Son",
    brideRole: "Beloved Daughter",
    celebrations: "The celebrations",
    reception: "Reception",
    muhurtham: "Muhurtham",
    receptionDate: "Tuesday, 19 January 2027",
    weddingDate: "Wednesday, 20 January 2027",
    receptionTime: "7:30 in the evening",
    weddingTime: "6:30 in the morning",
    countdown: "The celebration begins in",
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
    venue: "Wedding venue",
    venueName: "Sri Muthalamman Thirumana Mandapam",
    address: "Arni–Chetpet Road, Aathangarai Bus Stop (Thellur & Rantham Kootroad), Tamil Nadu",
    directions: "Open directions",
    gallery: "A few lovely moments",
    gallerySub: "A glimpse of our journey",
    seeYou: "We would love to see you",
    seeYouText: "Your presence would mean the world to us. We look forward to celebrating this precious day with you and your family.",
    contact: "Questions? Reach our family on WhatsApp",
    blessings: "Your presence is our greatest gift",
    footer: "With love, the families of Ajay & Nandini",
    mute: "Mute music", unmute: "Unmute music",
    close: "Close invitation", openAgain: "Open invitation",
    calendar: "Add to calendar"
  },
  ta: {
    invite: "அழைப்பிதழைத் திறக்க",
    tap: "அன்பும் உறவும் மகிழ்ச்சியும் நிறைந்த கொண்டாட்டம்",
    together: "இறைவனின் அருளோடும் பெரியோர்களின் ஆசியோடும்",
    request: "எங்கள் குடும்பத்தினருடன் இணைந்து,",
    inviteText: "திருமண விழாவிற்கு தங்களையும் அன்புடன் அழைக்கிறோம்",
    coupleLine: "இரு மனங்கள்… இனிய வாழ்வின் தொடக்கம்",
    welcomeTitle: "அன்பான வரவேற்பு",
    welcome: "எல்லாம் வல்ல இறைவனின் அருளோடும், பெரியோர்களின் ஆசியோடும், அன்பு உறவுகள் மற்றும் நண்பர்களின் வாழ்த்துகளோடும், அஜய் – நந்தினி ஆகிய எங்களின் திருமண விழாவிற்கு தங்களையும் தங்கள் குடும்பத்தினரையும் அன்புடன் வரவேற்று மகிழ்கிறோம். தங்களின் வருகையும், அன்பும், ஆசீர்வாதமும் எங்கள் வாழ்வின் இந்த இனிய நாளை மேலும் சிறப்பாக்கும். தங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை வாழ்த்தி மகிழுமாறு அன்புடன் அழைக்கிறோம்.",
    parentsG: "திரு. தண்டபானி – திருமதி. சரசு அவர்களின்",
    parentsB: "திரு. குமார் – திருமதி. ராஜேஸ்வரி அவர்களின்",
    groomRole: "அன்பு மகன்",
    brideRole: "அன்பு மகள்",
    celebrations: "திருமண நிகழ்வுகள்",
    reception: "வரவேற்பு",
    muhurtham: "திருமாங்கல்யம்",
    receptionDate: "செவ்வாய்க்கிழமை, 19 ஜனவரி 2027",
    weddingDate: "புதன்கிழமை, 20 ஜனவரி 2027",
    receptionTime: "மாலை 7:30 மணி",
    weddingTime: "காலை 6:30 மணி",
    countdown: "இனிய நாளை எதிர்நோக்கி",
    days: "நாட்கள்", hours: "மணி", minutes: "நிமிடங்கள்", seconds: "விநாடிகள்",
    venue: "திருமண மண்டபம்",
    venueName: "ஸ்ரீ முத்தாலம்மன் திருமண மண்டபம்",
    address: "ஆரணி – சேத்துப்பட்டு சாலை, ஆத்தங்கரை பேருந்து நிறுத்தம் (தெள்ளூர் & ராந்தம் கூட்ரோடு), தமிழ்நாடு",
    directions: "வழித்தடத்தைப் பார்க்க",
    gallery: "இனிய நினைவுகள்",
    gallerySub: "எங்கள் பயணத்தின் அழகிய தருணங்கள்",
    seeYou: "தங்களைச் சந்திக்க ஆவலாக இருக்கிறோம்",
    seeYouText: "தங்களின் வருகை எங்களுக்கு மிகுந்த மகிழ்ச்சியைத் தரும். இந்த இனிய நாளை உங்களுடன் கொண்டாட ஆவலாக உள்ளோம்.",
    contact: "கேள்விகளுக்கு குடும்பத்தினரை WhatsApp-ல் தொடர்பு கொள்ளுங்கள்",
    blessings: "தங்களின் வருகையே எங்களுக்கு சிறந்த பரிசு",
    footer: "அன்புடன், அஜய் & நந்தினி குடும்பத்தினர்",
    mute: "ஒலியை அணைக்க", unmute: "ஒலியை இயக்க",
    close: "அழைப்பிதழை மூடு", openAgain: "அழைப்பிதழைத் திற",
    calendar: "நாள்காட்டியில் சேர்க்க"
  }
};

function getInitialLanguage(): Language {
  const lang = new URLSearchParams(window.location.search).get("lang");
  return lang === "ta" ? "ta" : "en";
}

function PhotoGallery({ photos }: { photos: typeof GALLERY_PHOTOS }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const goTo = (next: number) => {
    if (photos.length === 0) return;
    setIndex((next + photos.length) % photos.length);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
    setDragging(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    setDragX(touchDeltaX.current);
  };

  const onTouchEnd = () => {
    const threshold = 50;
    if (touchDeltaX.current <= -threshold) goTo(index + 1);
    else if (touchDeltaX.current >= threshold) goTo(index - 1);
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setDragX(0);
    setDragging(false);
  };

  return (
    <div className="gallery-carousel">
      <div
        className="gallery-viewport"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className={`gallery-track${dragging ? " dragging" : ""}`}
          style={{ transform: `translateX(calc(${-index * 100}% + ${dragX}px))` }}
        >
          {photos.map((photo) => (
            <figure className="gallery-slide" key={photo.src}>
              <img src={photo.src} alt={photo.alt} draggable={false} />
            </figure>
          ))}
        </div>
      </div>

      {photos.length > 1 && (
        <>
          <button className="gallery-nav prev" onClick={() => goTo(index - 1)} aria-label="Previous photo">
            <ChevronLeft size={20} />
          </button>
          <button className="gallery-nav next" onClick={() => goTo(index + 1)} aria-label="Next photo">
            <ChevronRight size={20} />
          </button>
          <div className="gallery-dots" role="tablist" aria-label="Gallery photos">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                className={i === index ? "active" : ""}
                onClick={() => goTo(i)}
                aria-label={`Photo ${i + 1}`}
                aria-selected={i === index}
              />
            ))}
          </div>
          <p className="gallery-hint">← swipe →</p>
        </>
      )}
    </div>
  );
}

function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [opened, setOpened] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [muted, setMuted] = useState(false);
  const [musicEnded, setMusicEnded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());
  }, [lang]);

  useEffect(() => {
    const target = new Date("2027-01-20T06:30:00+05:30").getTime();
    const update = () => setSecondsLeft(Math.max(0, Math.floor((target - Date.now()) / 1000)));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => setMusicEnded(true);
    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
    if (!opened) {
      audio.pause();
      audio.currentTime = 0;
      setMusicEnded(false);
      return;
    }
    if (!muted && !musicEnded && audio.paused) {
      const playPromise = audio.play();
      if (playPromise) playPromise.catch(() => {});
    }
  }, [opened, muted, musicEnded]);

  const openInvitation = () => {
    setOpened(true);
    setMusicEnded(false);
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.muted = false;
    setMuted(false);
    const playPromise = audio.play();
    if (playPromise) playPromise.catch(() => {});
  };

  const toggleMute = () => {
    if (musicEnded) return;
    const next = !muted;
    setMuted(next);
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = next;
    if (!next && opened && !musicEnded && audio.paused) {
      const playPromise = audio.play();
      if (playPromise) playPromise.catch(() => {});
    }
  };

  const countdown = useMemo(() => ({
    days: Math.floor(secondsLeft / 86400),
    hours: Math.floor((secondsLeft % 86400) / 3600),
    minutes: Math.floor((secondsLeft % 3600) / 60),
    seconds: secondsLeft % 60
  }), [secondsLeft]);

  const calendarUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Ajay & Nandini - Muhurtham") +
    "&dates=20270120T010000Z/20270120T030000Z&details=" +
    encodeURIComponent("Wedding of Ajay and Nandini at Sri Muthalamman Thirumana Mandapam.");

  return <main className={lang === "ta" ? "app tamil" : "app"}>
    <audio ref={audioRef} src="/music.mp3" preload="auto" />

    <header className="topbar">
      <a className="brand" href="#top">A <span>♥</span> N</a>
      <div className="top-actions">
        {opened && !musicEnded && (
          <button
            className="music-toggle"
            onClick={toggleMute}
            aria-label={muted ? t.unmute : t.mute}
            title={muted ? t.unmute : t.mute}
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}
        <div className="language-switch" aria-label="Language">
          <button className={lang === "ta" ? "active" : ""} onClick={() => setLang("ta")}>தமிழ்</button>
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>English</button>
        </div>
        <a className="top-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </header>

    {!opened && <section className="opening-screen" id="top">
      <div className="opening-glow" aria-hidden="true" />
      <div className="opening-glow glow-secondary" aria-hidden="true" />
      <div className="petal petal-1" aria-hidden="true">❀</div>
      <div className="petal petal-2" aria-hidden="true">✿</div>
      <div className="petal petal-3" aria-hidden="true">❀</div>
      <div className="petal petal-4" aria-hidden="true">✧</div>
      <div className="petal petal-5" aria-hidden="true">✿</div>
      <div className="opening-ornament ornament-top">❧</div>
      <div className="opening-ornament ornament-top-right">❧</div>
      <div className="opening-card">
        <div className="opening-frame">
          <span className="opening-corner corner-tl" />
          <span className="opening-corner corner-tr" />
          <span className="opening-corner corner-bl" />
          <span className="opening-corner corner-br" />
          <div className="opening-mandala" aria-hidden="true">✦</div>
          <div className="lamp">✺</div>
          <span className="eyebrow opening-fade delay-1">{t.together}</span>
          <div className="opening-flourish opening-fade delay-2" aria-hidden="true">❀ —— ♥ —— ❀</div>
          <h1 className="opening-fade delay-3">அஜய் <i>♥</i> நந்தினி</h1>
          <p className="opening-english opening-fade delay-4">AJAY & NANDINI</p>
          <span className="gold-rule opening-fade delay-5" />
          <p className="opening-date-label opening-fade delay-5">Wedding Celebration</p>
          <strong className="opening-date opening-fade delay-6">20 · 01 · 2027</strong>
          <div className="opening-events opening-fade delay-6">
            <span>Reception 19 Jan</span>
            <i>✦</i>
            <span>Muhurtham 20 Jan</span>
          </div>
          <p className="opening-caption opening-fade delay-7">{t.tap}</p>
        </div>
      </div>
      <button className="primary-button open-button opening-fade delay-8" onClick={openInvitation}>
        {t.invite} <ArrowDown size={16} />
      </button>
      <div className="opening-ornament ornament-bottom">❧</div>
      <div className="opening-ornament ornament-bottom-left">❧</div>
    </section>}

    {opened && <div className="site-content">
      <section className="hero section" id="home">
        <div className="hero-ornament">✧　❀　✧</div>
        <p className="eyebrow">{t.together}</p>
        <p className="hero-intro">{t.request}</p>
        <h1 className="couple-names"><span>அஜய்</span><i>♥</i><span>நந்தினி</span></h1>
        <p className="english-names">AJAY <span>&</span> NANDINI</p>
        <p className="hero-subtitle">{t.inviteText}</p>
        <div className="hero-photo-wrap">
          <div className="photo-corner corner-tl"/><div className="photo-corner corner-br"/>
          <img src="/photos/couple-main.jpg" alt="Ajay and Nandini together" className="hero-photo"/>
        </div>
        <p className="couple-line">{t.coupleLine}</p>
        <div className="scroll-hint"><ChevronDown size={18}/></div>
      </section>

      <section className="welcome section">
        <div className="section-flower">❀</div>
        <p className="eyebrow">A JOYFUL BEGINNING · இனிய தொடக்கம்</p>
        <h2>{t.welcomeTitle}</h2>
        <p className="welcome-text">{t.welcome}</p>
        <div className="family-grid">
          <div>
            <span className="family-parents">{t.parentsG}</span>
            <small>{t.groomRole}</small>
            <strong>Ajay · அஜய்</strong>
          </div>
          <div>
            <span className="family-parents">{t.parentsB}</span>
            <small>{t.brideRole}</small>
            <strong>Nandini · நந்தினி</strong>
          </div>
        </div>
      </section>

      <section className="countdown-section section">
        <p className="eyebrow">SAVE THE DATE</p>
        <h2>{t.countdown}</h2>
        <div className="countdown-grid">
          {[[countdown.days,t.days],[countdown.hours,t.hours],[countdown.minutes,t.minutes],[countdown.seconds,t.seconds]].map(([value,label],i) =>
            <div className="count-box" key={i}><strong>{String(value).padStart(2,"0")}</strong><span>{label}</span></div>
          )}
        </div>
        <p className="count-date">20 · 01 · 2027 <span>✦</span> 6:30 AM</p>
        <a className="calendar-button" href={calendarUrl} target="_blank" rel="noreferrer">
          <CalendarDays size={15} /> {t.calendar}
        </a>
      </section>

      <section className="events section">
        <p className="eyebrow">PLEASE JOIN US</p>
        <h2>{t.celebrations}</h2>
        <div className="event-grid">
          <article className="event-card">
            <div className="event-icon">✿</div><span className="event-label">{t.reception}</span>
            <h3>19</h3><p className="event-month">JANUARY · 2027</p>
            <div className="event-line"/>
            <p>{t.receptionDate}</p><strong><Clock3 size={15}/> {t.receptionTime}</strong>
          </article>
          <article className="event-card featured">
            <div className="event-icon">❀</div><span className="event-label">{t.muhurtham}</span>
            <h3>20</h3><p className="event-month">JANUARY · 2027</p>
            <div className="event-line"/>
            <p>{t.weddingDate}</p><strong><Clock3 size={15}/> {t.weddingTime}</strong>
          </article>
        </div>
      </section>

      <section className="venue section">
        <p className="eyebrow">JOIN US IN CELEBRATION</p>
        <h2>{t.venue}</h2>
        <div className="venue-card">
          <div className="venue-art">⌂</div>
          <h3>{t.venueName}</h3>
          <p>{t.address}</p>
          <a className="primary-button" href={MAP_URL} target="_blank" rel="noreferrer"><MapPin size={16}/> {t.directions}</a>
        </div>
      </section>

      <section className="gallery section">
        <p className="eyebrow">LOVE IN EVERY FRAME</p>
        <h2>{t.gallery}</h2>
        <p className="gallery-sub">{t.gallerySub}</p>
        <PhotoGallery photos={GALLERY_PHOTOS} />
      </section>

      <section className="rsvp section">
        <div className="rsvp-flower">❀</div>
        <h2>{t.seeYou}</h2>
        <p>{t.seeYouText}</p>
        <div className="rsvp-actions">
          <a className="calendar-button solid" href={calendarUrl} target="_blank" rel="noreferrer">
            <CalendarDays size={15} /> {t.calendar}
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-flower">❀</div>
        <h2>அஜய் <span>♥</span> நந்தினி</h2>
        <p>{t.blessings}</p>
        <p className="footer-small">{t.footer}</p>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">{t.contact}</a>
        <small>19 & 20 January 2027 · With love</small>
      </footer>
    </div>}
  </main>;
}

export default App;
