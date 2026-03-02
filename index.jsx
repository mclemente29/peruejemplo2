import { useState, useEffect, useRef, useReducer, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════
   COMUNIDAD RIMANAKUY — Complete Website
   "Andean Heritage Meets Modern Digital"
   ═══════════════════════════════════════════════════════════ */

// ─── Color Palette ───
const C = {
  tierra: "#8B4513",
  terracota: "#C2452D",
  oro: "#D4A017",
  verde: "#2D5016",
  azul: "#1B4F72",
  crema: "#F5F0E8",
  negro: "#1A1A1A",
  blanco: "#FEFCF7",
  terracotaLight: "#d4543f",
  terracotaDark: "#9e3520",
  cremaDark: "#E8E0D0",
};

// ─── Google Fonts injection ───
const FontStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&family=Source+Serif+4:ital,wght@0,300;0,400;0,600;1,400&display=swap');
    
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { 
      font-family: 'Source Serif 4', Georgia, serif; 
      color: ${C.negro}; 
      background: ${C.blanco};
      overflow-x: hidden;
    }
    h1, h2, h3, h4 { font-family: 'Playfair Display', Georgia, serif; }
    nav, button, label, input, select, textarea, th { font-family: 'DM Sans', sans-serif; }
    
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(32px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-40px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes rotateChakana {
      from { transform: rotate(0deg); }
      to { transform: rotate(45deg); }
    }
    
    .animate-on-scroll {
      opacity: 0;
      transform: translateY(32px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .animate-on-scroll.visible {
      opacity: 1;
      transform: translateY(0);
    }
    
    .chakana-hover:hover svg {
      transform: rotate(45deg);
      transition: transform 0.5s ease;
    }
    
    ::selection {
      background: ${C.terracota};
      color: white;
    }
    
    a { color: inherit; text-decoration: none; }
    
    input:focus, textarea:focus, select:focus {
      outline: 2px solid ${C.terracota};
      outline-offset: 2px;
    }
  `}</style>
);

// ─── SVG Components ───
const ChakanaIcon = ({ size = 24, color = C.terracota, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden="true">
    <path d={`M50 0 L60 20 L80 20 L80 40 L100 40 L100 60 L80 60 L80 80 L60 80 L60 100 L40 100 L40 80 L20 80 L20 60 L0 60 L0 40 L20 40 L20 20 L40 20 Z M50 30 L42 30 L42 42 L30 42 L30 58 L42 58 L42 70 L58 70 L58 58 L70 58 L70 42 L58 42 L58 30 Z`} fill={color} />
  </svg>
);

const SunIcon = ({ size = 32, color = C.oro }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="14" fill={color} />
    {[0,45,90,135,180,225,270,315].map((a,i) => (
      <line key={i} x1="32" y1="6" x2="32" y2="14" stroke={color} strokeWidth="3" strokeLinecap="round"
        transform={`rotate(${a} 32 32)`} />
    ))}
  </svg>
);

const MountainIcon = ({ size = 32, color = C.verde }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <polygon points="32,8 58,56 6,56" fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" />
    <polygon points="32,24 46,56 18,56" fill={color} opacity="0.2" />
    <polyline points="22,38 32,26 42,38" fill="none" stroke={color} strokeWidth="2" />
  </svg>
);

const LlamaIcon = ({ size = 32, color = C.tierra }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M20 52 L20 30 L24 16 L28 14 L30 18 L28 24 L30 28 L44 28 L48 24 L48 52" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="26" cy="16" r="1.5" fill={color} />
    <line x1="20" y1="52" x2="16" y2="58" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <line x1="30" y1="52" x2="28" y2="58" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <line x1="40" y1="52" x2="38" y2="58" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <line x1="48" y1="52" x2="50" y2="58" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const BookIcon = ({ size = 28, color = C.azul }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M12 10 C12 10 20 8 32 14 C44 8 52 10 52 10 L52 50 C52 50 44 48 32 54 C20 48 12 50 12 50 Z" fill="none" stroke={color} strokeWidth="2.5" />
    <line x1="32" y1="14" x2="32" y2="54" stroke={color} strokeWidth="2" />
  </svg>
);

const HandsIcon = ({ size = 28, color = C.terracota }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M16 40 C16 40 12 32 16 26 C20 20 28 24 28 24 L28 16 C28 14 30 12 32 12 C34 12 36 14 36 16 L36 24 C36 24 44 20 48 26 C52 32 48 40 48 40" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 40 C16 44 20 52 32 52 C44 52 48 44 48 40" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const BridgeIcon = ({ size = 28, color = C.verde }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M8 44 Q20 20 32 20 Q44 20 56 44" fill="none" stroke={color} strokeWidth="2.5" />
    <line x1="8" y1="44" x2="56" y2="44" stroke={color} strokeWidth="2.5" />
    <line x1="20" y1="44" x2="20" y2="28" stroke={color} strokeWidth="2" />
    <line x1="32" y1="44" x2="32" y2="20" stroke={color} strokeWidth="2" />
    <line x1="44" y1="44" x2="44" y2="28" stroke={color} strokeWidth="2" />
  </svg>
);

const CompassIcon = ({ size = 28, color = C.oro }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="22" fill="none" stroke={color} strokeWidth="2.5" />
    <polygon points="32,14 36,30 32,50 28,30" fill={color} opacity="0.6" />
    <polygon points="32,14 36,30 32,28" fill={color} />
    <circle cx="32" cy="32" r="3" fill={color} />
  </svg>
);

const HeartIcon = ({ size = 28, color = C.terracota }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 52 C20 42 8 34 8 22 C8 14 14 8 22 8 C28 8 32 14 32 14 C32 14 36 8 42 8 C50 8 56 14 56 22 C56 34 44 42 32 52Z" fill="none" stroke={color} strokeWidth="2.5" />
  </svg>
);

const MoonIcon = ({ size = 28, color = C.azul }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M40 10 C28 14 20 26 20 38 C20 50 30 58 42 56 C30 58 16 48 16 34 C16 20 28 10 40 10Z" fill={color} opacity="0.8" />
  </svg>
);

const LeafIcon = ({ size = 28, color = C.verde }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M16 52 C16 52 14 28 32 12 C50 28 48 52 48 52" fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M16 52 Q32 36 32 12" fill="none" stroke={color} strokeWidth="2" />
  </svg>
);

const SpotifyIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381C8.64 5.801 15.6 6.06 20.04 8.7c.5.3.66.9.36 1.38-.3.42-.96.6-1.32.6z"/></svg>
);
const YouTubeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);
const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
);
const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
);

const MenuIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
);
const CloseIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);

// ─── Andean Decorative Separator ───
const AndeanSeparator = ({ color = C.terracota, width = "200px" }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", margin: "24px auto", width }}>
    <div style={{ flex: 1, height: "2px", background: `linear-gradient(to right, transparent, ${color})` }} />
    <ChakanaIcon size={20} color={color} />
    <div style={{ flex: 1, height: "2px", background: `linear-gradient(to left, transparent, ${color})` }} />
  </div>
);

// ─── Andean Step Border (Greca) ───
const AndeanBorder = ({ color = C.terracota, height = 12 }) => {
  const patternId = `greca-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg width="100%" height={height} style={{ display: "block" }} aria-hidden="true">
      <defs>
        <pattern id={patternId} x="0" y="0" width="24" height={height} patternUnits="userSpaceOnUse">
          <path d={`M0 ${height} L0 ${height*0.5} L6 ${height*0.5} L6 ${height*0.25} L12 ${height*0.25} L12 0 L18 0 L18 ${height*0.25} L24 ${height*0.25} L24 ${height*0.5} L24 ${height}`} fill="none" stroke={color} strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${patternId})`} />
    </svg>
  );
};

// ─── Scroll Animation — Module-level Set for permanent tracking ───
// This Set lives outside React, so it persists across page navigation/remounts.
// Once an element animates in, it NEVER re-animates, even if the component 
// unmounts and remounts when switching pages.
const _animatedSet = new Set();
let _animIdCounter = 0;

const AnimatedSection = ({ children, delay = 0, style = {}, className = "" }) => {
  const ref = useRef(null);
  // Stable ID that persists for this component instance's position in the tree
  const animId = useRef(++_animIdCounter).current;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Already animated before? Skip observer entirely.
    if (_animatedSet.has(animId)) {
      el.classList.add("visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          _animatedSet.add(animId);
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animId]);

  // If already shown before, render with visible class immediately (no flash)
  const alreadyShown = _animatedSet.has(animId);
  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${alreadyShown ? "visible" : ""} ${className}`}
      style={{ transitionDelay: alreadyShown ? "0ms" : `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
};

// ─── Data: Initial Posts ───
const INITIAL_POSTS = [
  {
    id: "1",
    title: "Inti Raymi — Festival del Sol y la Luna",
    category: "evento",
    date: "2025-06-21",
    eventDate: "2025-06-21",
    content: "Celebración indígena del Quechua y su cultura. Únete a nosotros para disfrutar de Comida, Danza, Arte y mucho más en este festival ancestral que honra al dios Sol, Inti.\n\nFecha: Sábado 21 de Junio\nHora: 12pm a 8pm\nLugar: 1 Opal St, London SE11 4HZ (Elephant and Castle / Kennington Station)\n\nActividades: Baile, Música, Danza, Arte y más.\n\nCon el apoyo del Consulado General del Perú en Londres.",
    excerpt: "Celebración indígena del Quechua y su cultura. Comida, Danza, Arte y más. Sábado 21 de Junio, 12pm-8pm.",
    imageUrl: "https://images.unsplash.com/photo-1591127233419-5765e0e01ef5?w=800&q=80",
    status: "published",
    createdAt: "2025-05-01T00:00:00Z"
  },
  {
    id: "2",
    title: "Clases de Quechua — Nuevo Trimestre",
    category: "noticia",
    date: "2025-04-15",
    eventDate: "",
    content: "Inscripciones abiertas para las nuevas clases de quechua básico.\n\nInicio: Miércoles 9 de Julio 2025\nHorario: 7:00pm - 8:00pm (hora Londres)\nLugar: 11 Scovell Road, London SE1 1QQ (Elephant and Castle)\nDonación solidaria: £5\nDuración: 4 clases\n\nPara inscribirse escribirnos a: rimanakuy20@gmail.com",
    excerpt: "Inscripciones abiertas para clases de quechua básico. Inicio 9 de Julio, £5 donación solidaria.",
    imageUrl: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=800&q=80",
    status: "published",
    createdAt: "2025-04-01T00:00:00Z"
  },
  {
    id: "3",
    title: "Podcast Rimanakuy — Nuevo Episodio",
    category: "blog",
    date: "2025-03-20",
    eventDate: "",
    content: "Escucha nuestro último episodio sobre tradiciones andinas en Spotify. En este episodio, exploramos las festividades del calendario agrícola andino y su relación con la cosmovisión quechua.",
    excerpt: "Escucha nuestro último episodio sobre tradiciones andinas en Spotify.",
    imageUrl: "",
    status: "published",
    createdAt: "2025-03-15T00:00:00Z"
  },
  {
    id: "4",
    title: "Encuentro Comunitario de Primavera",
    category: "evento",
    date: "2025-05-10",
    eventDate: "2025-05-10",
    content: "Un encuentro especial para celebrar la llegada de la primavera con música, danza y gastronomía andina. Actividades para toda la familia.",
    excerpt: "Celebra la primavera con música, danza y gastronomía andina.",
    imageUrl: "",
    status: "published",
    createdAt: "2025-04-20T00:00:00Z"
  }
];

// ─── Reducer for Posts ───
const postsReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "UPDATE":
      return state.map(p => p.id === action.payload.id ? action.payload : p);
    case "DELETE":
      return state.filter(p => p.id !== action.payload);
    default:
      return state;
  }
};

// ─── Social Links ───
const SOCIALS = [
  { name: "Spotify", url: "https://open.spotify.com/show/0Bii1g36PPSETZw2SaXJgD", Icon: SpotifyIcon },
  { name: "YouTube", url: "https://www.youtube.com/@comunidadrimanakuy8173", Icon: YouTubeIcon },
  { name: "Facebook", url: "https://www.facebook.com/people/Comunidad-Rimanakuy/100069733766715/", Icon: FacebookIcon },
  { name: "Instagram", url: "https://www.instagram.com/comunidadrimanakuy/", Icon: InstagramIcon },
];

// ─── Values Data ───
const VALUES = [
  { quechua: "Ama Llulla", meaning: "No mientas", icon: <SunIcon size={36} color={C.oro} /> },
  { quechua: "Ama Quella", meaning: "No robes", icon: <MountainIcon size={36} color={C.verde} /> },
  { quechua: "Ama Swua", meaning: "No seas flojo", icon: <LlamaIcon size={36} color={C.tierra} /> },
  { quechua: "Ayni", meaning: "Asistencia recíproca", icon: <HandsIcon size={36} color={C.terracota} /> },
  { quechua: "Minka", meaning: "Ayuda de la comunidad", icon: <BridgeIcon size={36} color={C.verde} /> },
  { quechua: "Munayki", meaning: "Avanzando juntos a pesar de ser diferentes", icon: <HeartIcon size={36} color={C.terracota} /> },
  { quechua: "Sumaq Kawsay", meaning: "La buena vida en armonía con la naturaleza", icon: <LeafIcon size={36} color={C.verde} /> },
  { quechua: "Pachamama", meaning: "Respetando la Naturaleza", icon: <MoonIcon size={36} color={C.azul} /> },
];

// ─── Mission Data ───
const MISSIONS = [
  { text: "Promover, difundir y preservar las lenguas ancestrales latinoamericanas como el quechua, aimara, mapuche, nahual, guaraní, chibchas y aguajun entre otras", icon: <BookIcon size={32} color={C.azul} /> },
  { text: "Asistir y ayudar en la alfabetización de las comunidades nativas", icon: <HandsIcon size={32} color={C.terracota} /> },
  { text: "Actuar como punto de referencia y red de apoyo para la integración cultural de quienes hablan una lengua originaria ancestral", icon: <BridgeIcon size={32} color={C.verde} /> },
  { text: "Proporcionar señalización en materia de derechos laborales, inmigración y nacionalidad", icon: <CompassIcon size={32} color={C.oro} /> },
  { text: "Proporcionar solidaridad y ayuda internacional a miembros de comunidades nativas necesitados", icon: <HeartIcon size={32} color={C.terracota} /> },
];

// ─── Library Items ───
const LIBRARY_ITEMS = [
  { title: "Crónica Inca de Guaman Poma (1615)", desc: "Relato de la historia de la región andina y propuestas de reforma del dominio colonial español.", img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80" },
  { title: "Aqupampa", desc: "Lectura de Pablo Landeo Muñoz de un pasaje de su novela en quechua.", img: "" },
  { title: "Teatro Quechua: Yuyachkani", desc: "El Grupo Cultural Yuyachkani celebra 50 años de actuaciones.", img: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&q=80" },
  { title: "Música Andina y Rap en Quechua", desc: "Renata Flores y Liberato Kani llevan el quechua al rap mundial.", img: "" },
  { title: "Flashcards y Recursos Educativos", desc: "Juegos, carteles y materiales educativos sobre quechua e historia peruana.", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80" },
];

// ─── Logo Component ───
const Logo = ({ size = "normal" }) => {
  const fs = size === "small" ? "20px" : "28px";
  const sub = size === "small" ? "8px" : "10px";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
      <ChakanaIcon size={size === "small" ? 28 : 38} color={C.terracota} />
      <div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: fs, color: C.negro, letterSpacing: "2px", lineHeight: 1.1 }}>
          RIMANAKUY
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: sub, color: C.tierra, letterSpacing: "1.5px", textTransform: "uppercase", fontWeight: 500 }}>
          Comunidad Cultural Andina
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// MAIN APP COMPONENT
// ═══════════════════════════════════════════
export default function ComunidadRimanakuy() {
  const [page, setPage] = useState("inicio");
  const [posts, dispatch] = useReducer(postsReducer, INITIAL_POSTS);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState("es");
  const [adminAuth, setAdminAuth] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenu(false);
  }, [page]);

  const navigate = useCallback((p) => {
    setPage(p);
    setSelectedPost(null);
  }, []);

  const publishedPosts = posts.filter(p => p.status === "published");

  // ─── HEADER ───
  const Header = () => {
    const navItems = [
      { key: "inicio", label: "Inicio" },
      { key: "sobre", label: "Sobre Nosotros" },
      { key: "noticias", label: "Noticias y Eventos" },
      { key: "biblioteca", label: "Biblioteca Quechua" },
      { key: "contacto", label: "Contacto" },
    ];

    return (
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? C.crema : "rgba(245,240,232,0.85)",
        backdropFilter: "blur(10px)",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
        transition: "all 0.3s ease",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div onClick={() => navigate("inicio")} style={{ cursor: "pointer" }}>
            <Logo />
          </div>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "28px" }} className="desktop-nav">
            <style>{`
              @media (max-width: 900px) { .desktop-nav { display: none !important; } }
              @media (min-width: 901px) { .mobile-toggle { display: none !important; } }
            `}</style>
            {navItems.map(item => (
              <button key={item.key} onClick={() => navigate(item.key)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500,
                  color: page === item.key ? C.terracota : C.negro,
                  borderBottom: page === item.key ? `2px solid ${C.terracota}` : "2px solid transparent",
                  paddingBottom: "4px", transition: "all 0.3s ease",
                  letterSpacing: "0.5px",
                }}>
                {item.label}
              </button>
            ))}
            {/* Language selector */}
            <div style={{ display: "flex", gap: "6px", marginLeft: "8px", fontSize: "12px", fontFamily: "'DM Sans', sans-serif" }}>
              {["es", "qu", "en"].map(l => (
                <button key={l} onClick={() => setLang(l)}
                  style={{
                    background: lang === l ? C.terracota : "transparent",
                    color: lang === l ? "white" : C.negro,
                    border: `1px solid ${lang === l ? C.terracota : "#ccc"}`,
                    borderRadius: "4px", padding: "2px 8px", cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 600,
                  }}>
                  {l === "es" ? "ES" : l === "qu" ? "QU" : "EN"}
                </button>
              ))}
            </div>
            {/* Social icons */}
            <div style={{ display: "flex", gap: "10px", marginLeft: "4px" }}>
              {SOCIALS.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" title={s.name}
                  style={{ color: C.tierra, opacity: 0.7, transition: "opacity 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = 1}
                  onMouseLeave={e => e.currentTarget.style.opacity = 0.7}>
                  <s.Icon />
                </a>
              ))}
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}
            style={{ background: "none", border: "none", cursor: "pointer", color: C.negro }}>
            {mobileMenu ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenu && (
          <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            background: `linear-gradient(135deg, ${C.crema} 0%, ${C.blanco} 100%)`,
            zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px",
            animation: "fadeIn 0.3s ease",
          }}>
            <button onClick={() => setMobileMenu(false)} style={{ position: "absolute", top: "16px", right: "24px", background: "none", border: "none", cursor: "pointer", color: C.negro }}>
              <CloseIcon />
            </button>
            <ChakanaIcon size={48} color={C.terracota} style={{ opacity: 0.15, position: "absolute", top: "20%", left: "10%" }} />
            <ChakanaIcon size={64} color={C.oro} style={{ opacity: 0.1, position: "absolute", bottom: "15%", right: "8%" }} />
            {navItems.map(item => (
              <button key={item.key} onClick={() => navigate(item.key)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 600,
                  color: page === item.key ? C.terracota : C.negro,
                  transition: "color 0.3s",
                }}>
                {item.label}
              </button>
            ))}
            <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
              {SOCIALS.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: C.tierra }}><s.Icon /></a>
              ))}
            </div>
          </div>
        )}
      </header>
    );
  };

  // ─── HERO ───
  const HeroSection = () => {
    const [offset, setOffset] = useState(0);
    useEffect(() => {
      const handleScroll = () => setOffset(window.scrollY * 0.3);
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
      <section style={{
        position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
      }}>
        {/* BG Image with Parallax */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1600&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
          transform: `translateY(${offset}px)`,
          filter: "brightness(0.55)",
        }} />
        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(26,26,26,0.3) 0%, rgba(139,69,19,0.4) 100%)` }} />

        <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px", maxWidth: "800px" }}>
          <div style={{ animation: "fadeInUp 1s ease 0.2s both" }}>
            <h1 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 7vw, 5rem)",
              fontWeight: 800, color: C.blanco, letterSpacing: "3px", lineHeight: 1.1,
              textShadow: "0 4px 30px rgba(0,0,0,0.3)",
            }}>
              Comunidad Rimanakuy
            </h1>
          </div>
          <div style={{ animation: "fadeInUp 1s ease 0.5s both" }}>
            <AndeanSeparator color="rgba(255,255,255,0.6)" width="240px" />
          </div>
          <div style={{ animation: "fadeInUp 1s ease 0.7s both" }}>
            <p style={{
              fontFamily: "'Source Serif 4', serif", fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              color: "rgba(255,255,255,0.9)", maxWidth: "600px", margin: "0 auto 32px",
              lineHeight: 1.7, fontWeight: 300,
            }}>
              Conservando, promoviendo y disfrutando el idioma quechua y la cultura andina desde 2019
            </p>
          </div>
          <div style={{ animation: "fadeInUp 1s ease 0.9s both", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => navigate("sobre")} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600,
              padding: "14px 32px", background: C.terracota, color: "white",
              border: "none", cursor: "pointer", letterSpacing: "1px",
              transition: "all 0.3s ease",
              clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
            }}
              onMouseEnter={e => e.currentTarget.style.background = C.terracotaDark}
              onMouseLeave={e => e.currentTarget.style.background = C.terracota}>
              Conócenos
            </button>
            <button onClick={() => navigate("noticias")} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600,
              padding: "14px 32px", background: "transparent", color: "white",
              border: "2px solid rgba(255,255,255,0.7)", cursor: "pointer", letterSpacing: "1px",
              transition: "all 0.3s ease",
              clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
              Próximos Eventos
            </button>
          </div>
        </div>
      </section>
    );
  };

  // ─── About Preview (Home) ───
  const AboutPreview = () => (
    <section style={{ background: C.blanco, padding: "80px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "48px", alignItems: "center", flexWrap: "wrap" }}>
        <AnimatedSection style={{ flex: "1 1 400px", minWidth: "280px" }}>
          <div style={{
            position: "relative", borderRadius: "4px", overflow: "hidden",
            aspectRatio: "4/3",
          }}>
            <img src="https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=1200&q=80"
              alt="Evento cultural de la Comunidad Rimanakuy"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              loading="lazy" />
            {/* Decorative left border */}
            <div style={{
              position: "absolute", left: 0, top: "10%", bottom: "10%", width: "6px",
              background: `repeating-linear-gradient(180deg, ${C.terracota} 0px, ${C.terracota} 8px, transparent 8px, transparent 12px, ${C.oro} 12px, ${C.oro} 20px, transparent 20px, transparent 24px)`,
            }} />
          </div>
        </AnimatedSection>
        <AnimatedSection delay={200} style={{ flex: "1 1 400px", minWidth: "280px" }}>
          <div style={{ borderLeft: `4px solid ${C.terracota}`, paddingLeft: "24px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: C.negro, marginBottom: "8px" }}>
              Promoción de la Cultura Andina
            </h2>
            <AndeanSeparator color={C.terracota} width="140px" />
            <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#333", marginBottom: "24px" }}>
              La Asociación Cultural Comunitaria Rimanakuy se formó en 2019 para conservar, promover y disfrutar el idioma quechua y la cultura andina. Hacemos esto de varias maneras: a través de eventos y reuniones culturales, a través de nuestras clases de quechua y a través de nuestra Biblioteca Virtual de Quechua.
            </p>
            <button onClick={() => navigate("sobre")} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600,
              padding: "12px 28px", background: C.terracota, color: "white",
              border: "none", cursor: "pointer", letterSpacing: "0.5px",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => e.currentTarget.style.background = C.terracotaDark}
              onMouseLeave={e => e.currentTarget.style.background = C.terracota}>
              Leer más
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );

  // ─── News Card ───
  const NewsCard = ({ post, index = 0 }) => {
    const [hovered, setHovered] = useState(false);
    const categoryColors = { evento: C.terracota, noticia: C.azul, blog: C.verde };
    const categoryLabels = { evento: "Evento", noticia: "Noticia", blog: "Blog" };
    const placeholderGradient = `linear-gradient(135deg, ${C.crema} 0%, ${C.cremaDark} 50%, ${C.crema} 100%)`;

    return (
      <AnimatedSection delay={index * 150}>
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={() => { setSelectedPost(post); navigate("noticias"); }}
          style={{
            background: C.blanco, overflow: "hidden", cursor: "pointer",
            boxShadow: hovered ? "0 12px 40px rgba(139,69,19,0.15)" : "0 2px 12px rgba(0,0,0,0.06)",
            transform: hovered ? "translateY(-4px)" : "translateY(0)",
            transition: "all 0.3s ease",
          }}>
          <div style={{
            height: "200px",
            background: post.imageUrl ? `url(${post.imageUrl}) center/cover` : placeholderGradient,
            position: "relative",
          }}>
            {!post.imageUrl && (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ChakanaIcon size={48} color={C.terracota} style={{ opacity: 0.2 }} />
              </div>
            )}
            <span style={{
              position: "absolute", top: "12px", left: "12px",
              background: categoryColors[post.category] || C.terracota,
              color: "white", fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
              fontWeight: 600, padding: "4px 12px", letterSpacing: "1px",
              textTransform: "uppercase",
            }}>
              {categoryLabels[post.category] || post.category}
            </span>
          </div>
          <div style={{ padding: "20px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: C.tierra, marginBottom: "8px", fontWeight: 500 }}>
              {new Date(post.date).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", color: C.negro, marginBottom: "8px", lineHeight: 1.3 }}>
              {post.title}
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: 1.6 }}>
              {post.excerpt}
            </p>
          </div>
        </div>
      </AnimatedSection>
    );
  };

  // ─── News Preview (Home) ───
  const NewsPreview = () => {
    const latest = publishedPosts.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    return (
      <section style={{ background: C.crema, padding: "80px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: C.negro }}>
              Noticias y Eventos
            </h2>
            <AndeanSeparator color={C.terracota} width="180px" />
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "28px" }}>
            {latest.map((post, i) => <NewsCard key={post.id} post={post} index={i} />)}
          </div>
          <AnimatedSection delay={500} style={{ textAlign: "center", marginTop: "40px" }}>
            <button onClick={() => navigate("noticias")} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600,
              padding: "12px 32px", background: "transparent", color: C.terracota,
              border: `2px solid ${C.terracota}`, cursor: "pointer", letterSpacing: "0.5px",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = C.terracota; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.terracota; }}>
              Ver todas las noticias
            </button>
          </AnimatedSection>
        </div>
      </section>
    );
  };

  // ─── Library Preview (Home) ───
  const LibraryPreview = () => (
    <section style={{ background: C.blanco, padding: "80px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ display: "flex", gap: "40px", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 300px", minWidth: "250px" }}>
              <div style={{ borderRadius: "4px", overflow: "hidden", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}>
                <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&q=80"
                  alt="Crónica de Guaman Poma" style={{ width: "100%", display: "block" }} loading="lazy" />
              </div>
            </div>
            <div style={{ flex: "2 1 400px", minWidth: "280px" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: C.negro, marginBottom: "8px" }}>
                Biblioteca Virtual Quechua
              </h2>
              <AndeanSeparator color={C.oro} width="160px" />
              <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#333", marginBottom: "24px" }}>
                Explora nuestra colección curada de textos históricos, literatura en quechua, música andina, teatro y recursos educativos. Desde la Crónica de Guaman Poma hasta rap contemporáneo en quechua.
              </p>
              <button onClick={() => navigate("biblioteca")} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600,
                padding: "12px 28px", background: C.azul, color: "white",
                border: "none", cursor: "pointer", letterSpacing: "0.5px",
                transition: "all 0.3s ease",
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                Explorar Biblioteca
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );

  // ─── Contact Section ───
  const ContactSection = ({ standalone = false }) => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
      const e = {};
      if (!form.name.trim()) e.name = "Nombre requerido";
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Email válido requerido";
      if (!form.message.trim()) e.message = "Mensaje requerido";
      return e;
    };

    const handleSubmit = () => {
      const e = validate();
      if (Object.keys(e).length) { setErrors(e); return; }
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    };

    const inputStyle = (field) => ({
      width: "100%", padding: "12px 16px",
      fontFamily: "'Source Serif 4', serif", fontSize: "15px",
      background: "rgba(255,255,255,0.1)", color: "white",
      border: errors[field] ? "1px solid #ff6b6b" : "1px solid rgba(255,255,255,0.25)",
      transition: "border 0.3s ease",
    });

    return (
      <section style={{
        background: `linear-gradient(135deg, ${C.terracotaDark} 0%, ${C.terracota} 50%, ${C.tierra} 100%)`,
        padding: standalone ? "120px 24px 80px" : "80px 24px",
        position: "relative",
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0 }}>
          <AndeanBorder color="rgba(255,255,255,0.2)" height={10} />
        </div>
        <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <AnimatedSection>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: C.blanco, marginBottom: "8px" }}>
              Contacto
            </h2>
            <AndeanSeparator color="rgba(255,255,255,0.5)" width="160px" />
            <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "8px", fontSize: "1rem" }}>
              rimanakuy20@gmail.com
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginBottom: "32px" }}>
              {SOCIALS.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.8)", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "white"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.8)"}>
                  <s.Icon />
                </a>
              ))}
            </div>
          </AnimatedSection>

          {sent ? (
            <AnimatedSection>
              <div style={{ background: "rgba(255,255,255,0.15)", padding: "32px", textAlign: "center" }}>
                <ChakanaIcon size={40} color="white" />
                <p style={{ color: "white", marginTop: "16px", fontFamily: "'Playfair Display', serif", fontSize: "1.2rem" }}>
                  Mensaje enviado. Gracias por contactarnos.
                </p>
              </div>
            </AnimatedSection>
          ) : (
            <AnimatedSection delay={200}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <input type="text" placeholder="Tu nombre" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    style={inputStyle("name")} aria-label="Nombre" />
                  {errors.name && <div style={{ color: "#ffaaaa", fontSize: "12px", textAlign: "left", marginTop: "4px" }}>{errors.name}</div>}
                </div>
                <div>
                  <input type="email" placeholder="Tu email" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={inputStyle("email")} aria-label="Email" />
                  {errors.email && <div style={{ color: "#ffaaaa", fontSize: "12px", textAlign: "left", marginTop: "4px" }}>{errors.email}</div>}
                </div>
                <div>
                  <textarea placeholder="Tu mensaje" rows={5} value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle("message"), resize: "vertical" }} aria-label="Mensaje" />
                  {errors.message && <div style={{ color: "#ffaaaa", fontSize: "12px", textAlign: "left", marginTop: "4px" }}>{errors.message}</div>}
                </div>
                <button onClick={handleSubmit} style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600,
                  padding: "14px 32px", background: "white", color: C.terracota,
                  border: "none", cursor: "pointer", letterSpacing: "0.5px",
                  transition: "all 0.3s ease", alignSelf: "center",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = C.oro; e.currentTarget.style.color = "white"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = C.terracota; }}>
                  Enviar Mensaje
                </button>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    );
  };

  // ─── FOOTER ───
  const Footer = () => (
    <footer style={{ background: C.negro, color: "rgba(255,255,255,0.7)" }}>
      <AndeanBorder color={C.terracota} height={8} />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 24px 32px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", justifyContent: "space-between", marginBottom: "32px" }}>
          <div style={{ flex: "1 1 250px" }}>
            <Logo size="small" />
            <p style={{ fontSize: "0.85rem", lineHeight: 1.7, marginTop: "12px", maxWidth: "280px", color: "rgba(255,255,255,0.5)" }}>
              Conservando, promoviendo y disfrutando el idioma quechua y la cultura andina desde Londres, UK.
            </p>
          </div>
          <div style={{ flex: "1 1 150px" }}>
            <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.9)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
              Navegación
            </h4>
            {["inicio", "sobre", "noticias", "biblioteca", "contacto"].map(k => (
              <div key={k} style={{ marginBottom: "8px" }}>
                <button onClick={() => navigate(k)} style={{
                  background: "none", border: "none", color: "rgba(255,255,255,0.6)",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "13px", cursor: "pointer",
                  transition: "color 0.2s", padding: 0,
                }}
                  onMouseEnter={e => e.currentTarget.style.color = C.oro}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}>
                  {{ inicio: "Inicio", sobre: "Sobre Nosotros", noticias: "Noticias y Eventos", biblioteca: "Biblioteca Quechua", contacto: "Contacto" }[k]}
                </button>
              </div>
            ))}
          </div>
          <div style={{ flex: "1 1 150px" }}>
            <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.9)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>
              Redes Sociales
            </h4>
            <div style={{ display: "flex", gap: "14px" }}>
              {SOCIALS.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                  title={s.name} style={{ color: "rgba(255,255,255,0.6)", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.oro}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}>
                  <s.Icon />
                </a>
              ))}
            </div>
            <p style={{ fontSize: "0.8rem", marginTop: "16px", color: "rgba(255,255,255,0.4)" }}>
              rimanakuy20@gmail.com
            </p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "20px", textAlign: "center", fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" }}>
          <p>Creado por Jose Miranda & Daniela Miranda</p>
          <p style={{ marginTop: "4px" }}>&copy; 2025 Comunidad Rimanakuy. Todos los derechos reservados.</p>
          <button onClick={() => navigate("admin")} style={{
            background: "none", border: "none", color: "rgba(255,255,255,0.15)",
            fontSize: "11px", cursor: "pointer", marginTop: "8px", fontFamily: "'DM Sans', sans-serif",
          }}>Admin</button>
        </div>
      </div>
    </footer>
  );

  // ═══════════════════════════════════════════
  // PAGES
  // ═══════════════════════════════════════════

  // ─── HOME PAGE ───
  const HomePage = () => (
    <>
      <HeroSection />
      <AboutPreview />
      <div><AndeanBorder color={C.terracota} /></div>
      <NewsPreview />
      <LibraryPreview />
      <div><AndeanBorder color={C.oro} /></div>
      <ContactSection />
    </>
  );

  // ─── ABOUT PAGE ───
  const AboutPage = () => (
    <>
      {/* Hero */}
      <section style={{
        position: "relative", height: "50vh", minHeight: "320px",
        backgroundImage: "url('https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?w=1200&q=80')",
        backgroundSize: "cover", backgroundPosition: "center",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(26,26,26,0.5)" }} />
        <h1 style={{
          position: "relative", zIndex: 2,
          fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: C.blanco, textAlign: "center", letterSpacing: "2px",
        }}>
          Sobre Nosotros
        </h1>
      </section>

      {/* Mission */}
      <section style={{ background: C.blanco, padding: "80px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.negro }}>
              Nuestra Misión
            </h2>
            <AndeanSeparator color={C.terracota} width="160px" />
          </AnimatedSection>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {MISSIONS.map((m, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div style={{ display: "flex", gap: "20px", alignItems: "flex-start", padding: "20px", background: i % 2 === 0 ? C.crema : C.blanco, borderRadius: "4px" }}>
                  <div style={{ flexShrink: 0, marginTop: "2px" }}>{m.icon}</div>
                  <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#333" }}>{m.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <AndeanBorder color={C.terracota} />

      {/* Values */}
      <section style={{
        padding: "80px 24px",
        background: `linear-gradient(180deg, ${C.crema} 0%, ${C.blanco} 100%)`,
        position: "relative",
      }}>
        {/* Subtle textile pattern */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: `repeating-linear-gradient(45deg, ${C.terracota} 0px, ${C.terracota} 1px, transparent 1px, transparent 10px)`,
        }} />
        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 2 }}>
          <AnimatedSection style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: C.negro }}>
              Nuestros Valores
            </h2>
            <AndeanSeparator color={C.oro} width="160px" />
          </AnimatedSection>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}>
            {VALUES.map((v, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div style={{
                  background: C.blanco, padding: "28px 20px", textAlign: "center",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                  borderTop: `3px solid ${C.terracota}`,
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "default", height: "100%",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(139,69,19,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; }}>
                  <div style={{ marginBottom: "12px" }}>{v.icon}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: C.terracota, marginBottom: "6px" }}>
                    {v.quechua}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: 1.5, fontStyle: "italic" }}>
                    {v.meaning}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section style={{ background: C.blanco, padding: "60px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <AnimatedSection>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2rem)", color: C.negro, marginBottom: "8px" }}>
              Nuestros Compañeros
            </h2>
            <AndeanSeparator color={C.verde} width="140px" />
            <p style={{ fontSize: "0.95rem", color: "#555", marginBottom: "32px", lineHeight: 1.7 }}>
              Trabajamos en estrecha colaboración con las siguientes organizaciones. Colaboramos con todas las organizaciones que difunden las lenguas ancestrales en el Perú y en el mundo.
            </p>
          </AnimatedSection>
          <div style={{ display: "flex", gap: "32px", justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
            {[
              "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&q=60",
              "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=200&q=60",
              "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=200&q=60",
            ].map((src, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <img src={src} alt={`Partner ${i + 1}`} style={{ height: "80px", objectFit: "contain", filter: "grayscale(20%)", opacity: 0.85, transition: "opacity 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.filter = "grayscale(0%)"; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.filter = "grayscale(20%)"; }}
                  loading="lazy" />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: C.crema, padding: "60px 24px", textAlign: "center" }}>
        <AnimatedSection>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)", color: C.negro, marginBottom: "16px" }}>
            ¿Interesado en trabajar con nosotros?
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#555", marginBottom: "8px" }}>
            Contáctanos en <a href="mailto:rimanakuy20@gmail.com" style={{ color: C.terracota, fontWeight: 600 }}>rimanakuy20@gmail.com</a>
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "16px" }}>
            <a href="https://www.facebook.com/people/Comunidad-Rimanakuy/100069733766715/" target="_blank" rel="noopener noreferrer" style={{ color: C.azul }}><FacebookIcon /></a>
            <a href="https://www.instagram.com/comunidadrimanakuy/" target="_blank" rel="noopener noreferrer" style={{ color: C.terracota }}><InstagramIcon /></a>
          </div>
          <p style={{ fontSize: "0.8rem", color: "#999", marginTop: "24px", fontStyle: "italic" }}>
            Traducciones al quechua generosamente proporcionadas por Mary Loayza
          </p>
        </AnimatedSection>
      </section>
    </>
  );

  // ─── NEWS PAGE ───
  const NewsPage = () => {
    const [filter, setFilter] = useState("all");
    const categories = ["all", "noticia", "evento", "blog"];
    const categoryLabels = { all: "Todos", noticia: "Noticias", evento: "Eventos", blog: "Blog" };

    if (selectedPost) {
      return (
        <div style={{ paddingTop: "80px" }}>
          <section style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 24px" }}>
            <button onClick={() => setSelectedPost(null)} style={{
              background: "none", border: "none", cursor: "pointer", color: C.terracota,
              fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500, marginBottom: "24px",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              ← Volver a noticias
            </button>
            {selectedPost.imageUrl && (
              <img src={selectedPost.imageUrl} alt={selectedPost.title}
                style={{ width: "100%", maxHeight: "400px", objectFit: "cover", marginBottom: "24px" }} />
            )}
            <span style={{
              background: { evento: C.terracota, noticia: C.azul, blog: C.verde }[selectedPost.category],
              color: "white", fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
              fontWeight: 600, padding: "4px 12px", letterSpacing: "1px", textTransform: "uppercase",
            }}>
              {{ evento: "Evento", noticia: "Noticia", blog: "Blog" }[selectedPost.category]}
            </span>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: C.negro, marginTop: "16px", marginBottom: "8px" }}>
              {selectedPost.title}
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: C.tierra, marginBottom: "24px" }}>
              {new Date(selectedPost.date).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
            </p>
            <AndeanSeparator color={C.terracota} width="120px" />
            <div style={{ fontSize: "1.05rem", lineHeight: 1.9, color: "#333", whiteSpace: "pre-line" }}>
              {selectedPost.content}
            </div>
          </section>
        </div>
      );
    }

    const filtered = filter === "all" ? publishedPosts : publishedPosts.filter(p => p.category === filter);

    return (
      <div style={{ paddingTop: "80px" }}>
        <section style={{
          position: "relative", height: "35vh", minHeight: "250px",
          background: `linear-gradient(135deg, ${C.terracota} 0%, ${C.tierra} 100%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.05, backgroundImage: `repeating-linear-gradient(0deg, transparent 0px, transparent 20px, white 20px, white 21px)` }} />
          <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)", color: C.blanco, letterSpacing: "2px" }}>
              Noticias y Eventos
            </h1>
            <AndeanSeparator color="rgba(255,255,255,0.5)" width="180px" />
          </div>
        </section>

        <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}>
          {/* Filters */}
          <div style={{ display: "flex", gap: "12px", marginBottom: "32px", flexWrap: "wrap", justifyContent: "center" }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600,
                padding: "8px 20px", cursor: "pointer", letterSpacing: "0.5px",
                background: filter === c ? C.terracota : "transparent",
                color: filter === c ? "white" : C.negro,
                border: `1px solid ${filter === c ? C.terracota : "#ccc"}`,
                transition: "all 0.2s ease",
              }}>
                {categoryLabels[c]}
              </button>
            ))}
          </div>

          {/* Eventbrite notice */}
          <div style={{
            background: C.crema, padding: "16px 24px", marginBottom: "32px",
            display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap",
            borderLeft: `4px solid ${C.oro}`,
          }}>
            <SunIcon size={24} color={C.oro} />
            <span style={{ fontSize: "0.9rem", color: "#444" }}>
              Todos nuestros tickets de eventos están disponibles en <a href="https://www.eventbrite.com" target="_blank" rel="noopener noreferrer" style={{ color: C.terracota, fontWeight: 600 }}>Eventbrite</a>
            </span>
          </div>

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "28px" }}>
            {filtered.sort((a, b) => new Date(b.date) - new Date(a.date)).map((post, i) => (
              <NewsCard key={post.id} post={post} index={i} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#999" }}>
              <ChakanaIcon size={48} color={C.cremaDark} />
              <p style={{ marginTop: "16px", fontFamily: "'DM Sans', sans-serif" }}>No hay publicaciones en esta categoría.</p>
            </div>
          )}
        </section>
      </div>
    );
  };

  // ─── LIBRARY PAGE ───
  const LibraryPage = () => (
    <div style={{ paddingTop: "80px" }}>
      <section style={{
        position: "relative", height: "35vh", minHeight: "250px",
        background: `linear-gradient(135deg, ${C.azul} 0%, ${C.verde} 100%)`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: `repeating-linear-gradient(45deg, transparent 0px, transparent 15px, white 15px, white 16px)` }} />
        <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3rem)", color: C.blanco, letterSpacing: "2px" }}>
            Biblioteca Virtual Quechua
          </h1>
          <AndeanSeparator color="rgba(255,255,255,0.5)" width="180px" />
        </div>
      </section>

      <section style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 24px" }}>
        <AnimatedSection>
          <div style={{ background: C.crema, padding: "32px", borderLeft: `4px solid ${C.azul}`, marginBottom: "48px" }}>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "#333" }}>
              Nuestra Biblioteca Quechua virtual está alojada en Zotero. Puedes acceder a toda la colección en{" "}
              <a href="https://www.zotero.org/groups/4638272/quechua1/collections/ENJWJBX4" target="_blank" rel="noopener noreferrer" style={{ color: C.azul, fontWeight: 600, textDecoration: "underline" }}>
                nuestra biblioteca en Zotero
              </a>.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={100} style={{ marginBottom: "32px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)", color: C.negro, textAlign: "center" }}>
            Gemas de la Colección
          </h2>
          <AndeanSeparator color={C.oro} width="140px" />
        </AnimatedSection>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {LIBRARY_ITEMS.map((item, i) => (
            <AnimatedSection key={i} delay={i * 120}>
              <div style={{
                display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap",
                background: C.blanco, padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                borderLeft: `3px solid ${[C.terracota, C.oro, C.verde, C.azul, C.tierra][i % 5]}`,
                transition: "box-shadow 0.3s ease",
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.1)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"}>
                {item.img ? (
                  <img src={item.img} alt={item.title} style={{ width: "120px", height: "90px", objectFit: "cover", flexShrink: 0 }} loading="lazy" />
                ) : (
                  <div style={{ width: "120px", height: "90px", flexShrink: 0, background: C.crema, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <BookIcon size={32} color={C.tierra} />
                  </div>
                )}
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: C.negro, marginBottom: "6px" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={600} style={{ marginTop: "48px", textAlign: "center" }}>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>
            ¿Tienes sugerencias para nuestra biblioteca? Escríbenos a{" "}
            <a href="mailto:rimanakuy20@gmail.com" style={{ color: C.terracota, fontWeight: 600 }}>rimanakuy20@gmail.com</a>
          </p>
        </AnimatedSection>
      </section>
    </div>
  );

  // ─── CONTACT PAGE ───
  const ContactPage = () => (
    <div style={{ paddingTop: "80px" }}>
      <ContactSection standalone />
    </div>
  );

  // ═══════════════════════════════════════════
  // ADMIN PANEL
  // ═══════════════════════════════════════════
  const AdminPanel = () => {
    const [loginForm, setLoginForm] = useState({ email: "", password: "" });
    const [loginError, setLoginError] = useState("");
    const [adminPage, setAdminPage] = useState("dashboard");
    const [editingPost, setEditingPost] = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const handleLogin = () => {
      if (loginForm.email === "admin@rimanakuy.org" && loginForm.password === "rimanakuy2024") {
        setAdminAuth(true);
        setLoginError("");
      } else {
        setLoginError("Credenciales incorrectas");
      }
    };

    // Login Screen
    if (!adminAuth) {
      return (
        <div style={{
          paddingTop: "80px", minHeight: "100vh",
          background: `linear-gradient(135deg, ${C.crema} 0%, ${C.blanco} 100%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{ background: "white", padding: "48px 40px", maxWidth: "400px", width: "100%", margin: "0 24px", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}>
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <ChakanaIcon size={40} color={C.terracota} />
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.negro, marginTop: "12px" }}>
                Administración
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#999", marginTop: "4px" }}>
                Panel de gestión de Comunidad Rimanakuy
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <input type="email" placeholder="Email" value={loginForm.email}
                onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                style={{ padding: "12px 16px", border: `1px solid #ddd`, fontFamily: "'DM Sans', sans-serif", fontSize: "14px" }}
                aria-label="Email de administrador" />
              <input type="password" placeholder="Contraseña" value={loginForm.password}
                onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                style={{ padding: "12px 16px", border: `1px solid #ddd`, fontFamily: "'DM Sans', sans-serif", fontSize: "14px" }}
                aria-label="Contraseña" />
              {loginError && <p style={{ color: C.terracota, fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }}>{loginError}</p>}
              <button onClick={handleLogin} style={{
                padding: "12px", background: C.terracota, color: "white",
                border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px", fontWeight: 600, letterSpacing: "0.5px",
              }}>
                Iniciar Sesión
              </button>
            </div>
          </div>
        </div>
      );
    }

    // Post Form
    const PostForm = () => {
      const [form, setForm] = useState(editingPost || {
        id: "", title: "", category: "noticia", date: new Date().toISOString().slice(0, 10),
        eventDate: "", content: "", excerpt: "", imageUrl: "", status: "draft", createdAt: new Date().toISOString(),
      });

      const handleSave = () => {
        if (!form.title.trim()) return alert("El título es requerido");
        if (editingPost) {
          dispatch({ type: "UPDATE", payload: form });
        } else {
          dispatch({ type: "ADD", payload: { ...form, id: Date.now().toString(), createdAt: new Date().toISOString() } });
        }
        setEditingPost(null);
        setAdminPage("posts");
      };

      const fieldStyle = {
        width: "100%", padding: "10px 14px", border: "1px solid #ddd",
        fontFamily: "'DM Sans', sans-serif", fontSize: "14px", marginTop: "6px",
      };

      return (
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.negro, marginBottom: "24px" }}>
            {editingPost ? "Editar Publicación" : "Nueva Publicación"}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "600px" }}>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
              Título
              <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={fieldStyle} />
            </label>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
              Categoría
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={fieldStyle}>
                <option value="noticia">Noticia</option>
                <option value="evento">Evento</option>
                <option value="blog">Blog</option>
              </select>
            </label>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
              Fecha
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={fieldStyle} />
            </label>
            {form.category === "evento" && (
              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
                Fecha del Evento
                <input type="date" value={form.eventDate} onChange={e => setForm({ ...form, eventDate: e.target.value })} style={fieldStyle} />
              </label>
            )}
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
              Extracto / Resumen
              <textarea rows={2} value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} style={{ ...fieldStyle, resize: "vertical" }} />
            </label>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
              Contenido
              <textarea rows={8} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} style={{ ...fieldStyle, resize: "vertical" }} />
            </label>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
              URL de Imagen
              <input type="text" value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} style={fieldStyle} placeholder="https://..." />
            </label>
            <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#555" }}>
              Estado
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} style={fieldStyle}>
                <option value="draft">Borrador</option>
                <option value="published">Publicado</option>
              </select>
            </label>
            <div style={{ display: "flex", gap: "12px" }}>
              <button onClick={handleSave} style={{
                padding: "10px 24px", background: C.terracota, color: "white",
                border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px", fontWeight: 600,
              }}>Guardar</button>
              <button onClick={() => { setEditingPost(null); setAdminPage("posts"); }} style={{
                padding: "10px 24px", background: "#eee", color: "#555",
                border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px", fontWeight: 500,
              }}>Cancelar</button>
            </div>
          </div>
        </div>
      );
    };

    // Dashboard Stats
    const DashboardView = () => {
      const stats = [
        { label: "Total Publicaciones", value: posts.length, color: C.terracota },
        { label: "Noticias", value: posts.filter(p => p.category === "noticia").length, color: C.azul },
        { label: "Eventos", value: posts.filter(p => p.category === "evento").length, color: C.oro },
        { label: "Blog Posts", value: posts.filter(p => p.category === "blog").length, color: C.verde },
      ];
      const latest = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];

      return (
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.negro, marginBottom: "24px" }}>Dashboard</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "32px" }}>
            {stats.map((s, i) => (
              <div key={i} style={{ background: C.blanco, padding: "24px", borderTop: `3px solid ${s.color}`, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#777", marginTop: "4px" }}>{s.label}</div>
              </div>
            ))}
          </div>
          {latest && (
            <div style={{ background: C.crema, padding: "20px", borderLeft: `3px solid ${C.oro}` }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#777" }}>Última publicación:</p>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: C.negro, marginTop: "4px" }}>{latest.title}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#999", marginTop: "4px" }}>
                {new Date(latest.createdAt).toLocaleDateString("es-ES")}
              </p>
            </div>
          )}
        </div>
      );
    };

    // Posts List
    const PostsListView = () => (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: C.negro }}>Publicaciones</h2>
          <button onClick={() => { setEditingPost(null); setAdminPage("form"); }} style={{
            padding: "10px 20px", background: C.terracota, color: "white",
            border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px", fontWeight: 600,
          }}>+ Nueva Publicación</button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}>
            <thead>
              <tr style={{ background: C.crema, textAlign: "left" }}>
                <th style={{ padding: "12px 16px", fontWeight: 600, color: "#555" }}>Título</th>
                <th style={{ padding: "12px 16px", fontWeight: 600, color: "#555" }}>Categoría</th>
                <th style={{ padding: "12px 16px", fontWeight: 600, color: "#555" }}>Fecha</th>
                <th style={{ padding: "12px 16px", fontWeight: 600, color: "#555" }}>Estado</th>
                <th style={{ padding: "12px 16px", fontWeight: 600, color: "#555" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {posts.map(p => (
                <tr key={p.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "12px 16px", fontWeight: 500 }}>{p.title}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      padding: "2px 10px", fontSize: "11px", fontWeight: 600,
                      background: { noticia: `${C.azul}22`, evento: `${C.terracota}22`, blog: `${C.verde}22` }[p.category],
                      color: { noticia: C.azul, evento: C.terracota, blog: C.verde }[p.category],
                      textTransform: "capitalize",
                    }}>{p.category}</span>
                  </td>
                  <td style={{ padding: "12px 16px", color: "#777" }}>{p.date}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      padding: "2px 10px", fontSize: "11px", fontWeight: 600,
                      background: p.status === "published" ? `${C.verde}22` : "#eee",
                      color: p.status === "published" ? C.verde : "#999",
                    }}>
                      {p.status === "published" ? "Publicado" : "Borrador"}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button onClick={() => { setEditingPost(p); setAdminPage("form"); }} style={{
                        padding: "4px 12px", background: C.azul, color: "white",
                        border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 500,
                      }}>Editar</button>
                      {deleteConfirm === p.id ? (
                        <>
                          <button onClick={() => { dispatch({ type: "DELETE", payload: p.id }); setDeleteConfirm(null); }} style={{
                            padding: "4px 12px", background: "#dc3545", color: "white",
                            border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 500,
                          }}>Confirmar</button>
                          <button onClick={() => setDeleteConfirm(null)} style={{
                            padding: "4px 12px", background: "#eee", color: "#555",
                            border: "none", cursor: "pointer", fontSize: "12px",
                          }}>Cancelar</button>
                        </>
                      ) : (
                        <button onClick={() => setDeleteConfirm(p.id)} style={{
                          padding: "4px 12px", background: "#eee", color: "#dc3545",
                          border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 500,
                        }}>Eliminar</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );

    // Admin Layout
    const sidebarItems = [
      { key: "dashboard", label: "Dashboard" },
      { key: "posts", label: "Publicaciones" },
    ];

    return (
      <div style={{ paddingTop: "80px", minHeight: "100vh", background: "#f5f5f5" }}>
        <style>{`
          @media (max-width: 768px) { .admin-sidebar { display: none !important; } .admin-mobile-nav { display: flex !important; } }
          @media (min-width: 769px) { .admin-mobile-nav { display: none !important; } }
        `}</style>
        <div style={{ display: "flex", minHeight: "calc(100vh - 80px)" }}>
          {/* Sidebar */}
          <aside className="admin-sidebar" style={{
            width: "220px", background: C.negro, padding: "24px 0", flexShrink: 0,
          }}>
            <div style={{ padding: "0 20px 24px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
              <ChakanaIcon size={24} color={C.terracota} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.8)", marginLeft: "8px", fontWeight: 600 }}>
                Admin Panel
              </span>
            </div>
            <nav style={{ padding: "16px 0" }}>
              {sidebarItems.map(item => (
                <button key={item.key} onClick={() => { setAdminPage(item.key); setEditingPost(null); }}
                  style={{
                    display: "block", width: "100%", padding: "10px 20px", textAlign: "left",
                    background: adminPage === item.key || (adminPage === "form" && item.key === "posts") ? "rgba(255,255,255,0.08)" : "transparent",
                    color: adminPage === item.key ? C.terracota : "rgba(255,255,255,0.6)",
                    border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px", fontWeight: 500, transition: "all 0.2s",
                    borderLeft: adminPage === item.key ? `3px solid ${C.terracota}` : "3px solid transparent",
                  }}>
                  {item.label}
                </button>
              ))}
            </nav>
            <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: "auto" }}>
              <button onClick={() => { setAdminAuth(false); navigate("inicio"); }} style={{
                background: "none", border: "none", color: "rgba(255,255,255,0.5)",
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px", cursor: "pointer",
              }}>Cerrar Sesión</button>
            </div>
            <div style={{ padding: "8px 20px" }}>
              <button onClick={() => navigate("inicio")} style={{
                background: "none", border: "none", color: "rgba(255,255,255,0.4)",
                fontFamily: "'DM Sans', sans-serif", fontSize: "12px", cursor: "pointer",
              }}>← Volver al sitio</button>
            </div>
          </aside>

          {/* Mobile Nav */}
          <div className="admin-mobile-nav" style={{ display: "none", gap: "8px", padding: "12px", background: "white", position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50, boxShadow: "0 -2px 10px rgba(0,0,0,0.1)", justifyContent: "center" }}>
            {sidebarItems.map(item => (
              <button key={item.key} onClick={() => { setAdminPage(item.key); setEditingPost(null); }}
                style={{
                  padding: "8px 16px", fontSize: "13px",
                  background: adminPage === item.key ? C.terracota : "#eee",
                  color: adminPage === item.key ? "white" : "#555",
                  border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                }}>
                {item.label}
              </button>
            ))}
            <button onClick={() => { setAdminAuth(false); navigate("inicio"); }}
              style={{ padding: "8px 16px", fontSize: "13px", background: "#eee", color: "#999", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
              Salir
            </button>
          </div>

          {/* Main Content */}
          <main style={{ flex: 1, padding: "32px", maxWidth: "100%", overflow: "auto" }}>
            {adminPage === "dashboard" && <DashboardView />}
            {adminPage === "posts" && <PostsListView />}
            {adminPage === "form" && <PostForm />}
          </main>
        </div>
      </div>
    );
  };

  // ═══════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════
  const renderPage = () => {
    switch (page) {
      case "inicio": return <HomePage />;
      case "sobre": return <AboutPage />;
      case "noticias": return <NewsPage />;
      case "biblioteca": return <LibraryPage />;
      case "contacto": return <ContactPage />;
      case "admin": return <AdminPanel />;
      default: return <HomePage />;
    }
  };

  return (
    <div>
      <FontStyle />
      <Header />
      <main>{renderPage()}</main>
      {page !== "admin" && <Footer />}
    </div>
  );
}
