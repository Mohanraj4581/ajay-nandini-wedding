import { useEffect, useMemo, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowDown, CalendarDays, Check, ChevronDown, Clock3, Flower2,
  Heart, MapPin, Music2, Pause, Play, Volume2, VolumeX, X
} from "lucide-react";

const MAP_URL = "https://share.google/uVGBtnDm0y22zeTzZ";
const WHATSAPP_NUMBER = "916383241153";
const YOUTUBE_ID = "av0hTNoElCw";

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
    groom: "Son of",
    bride: "Daughter of",
    parentsG: "Dhandapani & Sarasu",
    parentsB: "Moorthi & Kanaga",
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
    scan: "Scan for location",
    gallery: "A few lovely moments",
    gallerySub: "A glimpse of our journey",
    rsvpTitle: "Will you join us?",
    rsvpText: "Your presence would mean the world to us. Please let us know if you can join the celebration.",
    rsvpButton: "Confirm on WhatsApp",
    contact: "Questions? Reach our family on WhatsApp",
    blessings: "Your presence is our greatest gift",
    footer: "With love, the families of Ajay & Nandini",
    music: "Wedding music",
    musicHint: "Tap play to listen to our selected wedding BGM",
    play: "Play music", pause: "Pause music", mute: "Mute", unmute: "Unmute",
    close: "Close invitation", openAgain: "Open invitation",
    calendar: "Add to calendar"
  },
  ta: {
    invite: "அழைப்பிதழைத் திறக்க",
    tap: "அன்பும் உறவும் மகிழ்ச்சியும் நிறைந்த கொண்டாட்டம்",
    together: "இறைவனின் அருளோடும் பெரியோர்களின் ஆசியோடும்",
    request: "எங்கள் குடும்பத்தினருடன் இணைந்து,",
    inviteText: "அஜய் – நந்தினி திருமண விழாவிற்கு தங்களையும் அன்புடன் அழைக்கிறோம்",
    coupleLine: "இரு மனங்கள்… இனிய வாழ்வின் தொடக்கம்",
    welcomeTitle: "அன்பான வரவேற்பு",
    welcome: "எல்லாம் வல்ல இறைவனின் அருளோடும், பெரியோர்களின் ஆசியோடும், அன்பு உறவுகள் மற்றும் நண்பர்களின் வாழ்த்துகளோடும், அஜய் – நந்தினி ஆகிய எங்களின் திருமண விழாவிற்கு தங்களையும் தங்கள் குடும்பத்தினரையும் அன்புடன் வரவேற்று மகிழ்கிறோம். தங்களின் வருகையும், அன்பும், ஆசீர்வாதமும் எங்கள் வாழ்வின் இந்த இனிய நாளை மேலும் சிறப்பாக்கும். தங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை வாழ்த்தி மகிழுமாறு அன்புடன் அழைக்கிறோம்.",
    groom: "திரு. தண்டபாணி – திருமதி. சரசு அவர்களின்",
    bride: "திரு. மூர்த்தி – திருமதி. கனகா அவர்களின்",
    parentsG: "அன்பு மகன்",
    parentsB: "அன்பு மகள்",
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
    address: "ஆரணி – சேத்துப்பட்டு சாலை, ஆத்தங்கரை பேருந்து நிறுத்தம் (தெல்லூர் & ராந்தம் கூட்ரோடு), தமிழ்நாடு",
    directions: "வழித்தடத்தைப் பார்க்க",
    scan: "இடத்திற்கான QR குறியீடு",
    gallery: "இனிய நினைவுகள்",
    gallerySub: "எங்கள் பயணத்தின் அழகிய தருணங்கள்",
    rsvpTitle: "தங்களின் வருகையை உறுதி செய்யுங்கள்",
    rsvpText: "தங்களின் வருகை எங்களுக்கு மிகுந்த மகிழ்ச்சியைத் தரும். விழாவில் கலந்து கொள்ள முடியுமா என்பதைத் தெரியப்படுத்துங்கள்.",
    rsvpButton: "WhatsApp மூலம் உறுதி செய்ய",
    contact: "கேள்விகளுக்கு குடும்பத்தினரை WhatsApp-ல் தொடர்பு கொள்ளுங்கள்",
    blessings: "தங்களின் வருகையே எங்களுக்கு சிறந்த பரிசு",
    footer: "அன்புடன், அஜய் & நந்தினி குடும்பத்தினர்",
    music: "திருமண இசை",
    musicHint: "நாங்கள் தேர்ந்தெடுத்த திருமண இசையைக் கேட்க Play-ஐ அழுத்துங்கள்",
    play: "இசையை இயக்க", pause: "இசையை நிறுத்த", mute: "ஒலியை அணைக்க", unmute: "ஒலியை இயக்க",
    close: "அழைப்பிதழை மூடு", openAgain: "அழைப்பிதழைத் திற",
    calendar: "நாள்காட்டியில் சேர்க்க"
  }
};

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function getInitialLanguage(): Language {
  const lang = new URLSearchParams(window.location.search).get("lang");
  return lang === "ta" ? "ta" : "en";
}

function MusicPlayer({ t }: { t: typeof copy.en }) {
  const playerRef = useRef<any>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const create = () => {
      if (cancelled || !window.YT || !hostRef.current || playerRef.current) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        height: "158", width: "280", videoId: YOUTUBE_ID,
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 1 },
        events: {
          onReady: () => { if (!cancelled) setReady(true); },
          onStateChange: (event: any) => setPlaying(event.data === 1)
        }
      });
    };
    if (window.YT?.Player) create();
    else {
      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existing) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
      }
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { previous?.(); create(); };
    }
    return () => { cancelled = true; playerRef.current?.destroy?.(); playerRef.current = null; };
  }, []);

  const togglePlay = () => {
    if (!ready) return;
    if (playing) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  };
  const toggleMute = () => {
    if (!ready) return;
    if (muted) playerRef.current.unMute();
    else playerRef.current.mute();
    setMuted(!muted);
  };

  return <div className="music-card">
    <div className="music-copy">
      <span className="eyebrow"><Music2 size={14}/> {t.music}</span>
      <p>{t.musicHint}</p>
      <div className="music-actions">
        <button className="small-action" onClick={togglePlay} disabled={!ready} aria-label={playing ? t.pause : t.play}>
          {playing ? <Pause size={16}/> : <Play size={16}/>} {playing ? t.pause : t.play}
        </button>
        <button className="icon-action" onClick={toggleMute} disabled={!ready} aria-label={muted ? t.unmute : t.mute}>
          {muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}
        </button>
      </div>
    </div>
    <div className="youtube-frame"><div ref={hostRef}/></div>
  </div>;
}

function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [opened, setOpened] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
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

  const countdown = useMemo(() => ({
    days: Math.floor(secondsLeft / 86400),
    hours: Math.floor((secondsLeft % 86400) / 3600),
    minutes: Math.floor((secondsLeft % 3600) / 60),
    seconds: secondsLeft % 60
  }), [secondsLeft]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lang === "ta"
      ? "வணக்கம்! அஜய் - நந்தினி திருமண விழாவில் கலந்து கொள்வதை உறுதி செய்கிறேன். வாழ்த்துகள்!"
      : "Hello! I would like to confirm my attendance for Ajay & Nandini's wedding. Best wishes!"
  )}`;

  const calendarUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Ajay & Nandini - Muhurtham") +
    "&dates=20270120T010000Z/20270120T030000Z&details=" +
    encodeURIComponent("Wedding of Ajay and Nandini at Sri Muthalamman Thirumana Mandapam.");

  return <main className={lang === "ta" ? "app tamil" : "app"}>
    <header className="topbar">
      <a className="brand" href="#top">A <span>♥</span> N</a>
      <div className="top-actions">
        <div className="language-switch" aria-label="Language">
          <button className={lang === "ta" ? "active" : ""} onClick={() => setLang("ta")}>தமிழ்</button>
          <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>English</button>
        </div>
        <a className="top-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </header>

    {!opened && <section className="opening-screen" id="top">
      <div className="opening-ornament ornament-top">❧</div>
      <div className="lamp">✺</div>
      <div className="envelope">
        <div className="envelope-flap"/>
        <div className="seal">A <span>♥</span> N</div>
        <div className="envelope-label">
          <span className="eyebrow">{t.together}</span>
          <h1>அஜய் <i>♥</i> நந்தினி</h1>
          <p>AJAY & NANDINI</p>
          <span className="gold-rule"/>
          <strong>20 · 01 · 2027</strong>
        </div>
      </div>
      <p className="opening-caption">{t.tap}</p>
      <button className="primary-button" onClick={() => setOpened(true)}>{t.invite} <ArrowDown size={16}/></button>
      <div className="opening-ornament ornament-bottom">❧</div>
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
          <div><span>{t.groom}</span><strong>Ajay · அஜய்</strong><small>{t.parentsG}</small></div>
          <div><span>{t.bride}</span><strong>Nandini · நந்தினி</strong><small>{t.parentsB}</small></div>
        </div>
        <div className="family-names"><span>Dhandapani & Sarasu</span><b>♥</b><span>Moorthi & Kanaga</span></div>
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
          <div className="qr-wrap"><QRCodeSVG value={MAP_URL} size={148} bgColor="#fffdf8" fgColor="#392a21" level="H" includeMargin/><span>{t.scan}</span></div>
        </div>
      </section>

      <section className="gallery section">
        <p className="eyebrow">LOVE IN EVERY FRAME</p>
        <h2>{t.gallery}</h2>
        <p className="gallery-sub">{t.gallerySub}</p>
        <div className="gallery-grid">
          <button onClick={() => setGalleryOpen(true)} className="gallery-image main-gallery"><img src="/photos/couple-main.jpg" alt="Ajay and Nandini wedding photograph"/><span>✧</span></button>
          <button onClick={() => setGalleryOpen(true)} className="gallery-image"><img src="/photos/couple-gallery.jpg" alt="Ajay and Nandini smiling together"/><span>✧</span></button>
        </div>
        {galleryOpen && <div className="lightbox" onClick={() => setGalleryOpen(false)} role="presentation">
          <button className="lightbox-close" onClick={() => setGalleryOpen(false)} aria-label="Close"><X/></button>
          <img src="/photos/couple-main.jpg" alt="Ajay and Nandini"/>
        </div>}
      </section>

      <section className="music-section section">
        <p className="eyebrow">A LITTLE MUSIC, A LOT OF LOVE</p>
        <h2>{t.music}</h2>
        <MusicPlayer t={t}/>
      </section>

      <section className="rsvp section">
        <div className="rsvp-flower">❀</div>
        <p className="eyebrow">WE WOULD LOVE TO SEE YOU</p>
        <h2>{t.rsvpTitle}</h2>
        <p>{t.rsvpText}</p>
        <a className="primary-button" href={whatsappUrl} target="_blank" rel="noreferrer">{t.rsvpButton} <Heart size={16}/></a>
	<a
	  className="calendar-link"
	  href={calendarUrl}
	  target="_blank"
	  rel="noreferrer"
	>
	  <CalendarDays size={15} /> {t.calendar}
	</a>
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
