/**
 * Catálogo maestro — Tarjetas Febrero · Edición San Valentín 2027.
 * Contiene las 9 experiencias interactivas diferenciadas, temas de color,
 * metadatos comerciales (etiquetas, soporte de fotos, música) y codificación
 * UTF-8 segura en URL para compartir sin necesidad de servidor.
 */
(function (global) {
  const CARD_THEMES = {
    crema: {
      id: "crema",
      name: "Marfil Editorial",
      swatch: "linear-gradient(135deg, #fbf3ec, #d4a373)",
      bgTop: "#fbf4ee",
      bgMid: "#f4e7db",
      bgBottom: "#ead6c5",
      primary: "#c2274b",
      secondary: "#e26a89",
      gold: "#b9893d",
      surface: "rgba(255, 252, 248, 0.9)",
      border: "rgba(170, 52, 82, 0.22)",
      isLight: true
    },
    rosa: {
      id: "rosa",
      name: "Rosa Velour",
      swatch: "linear-gradient(135deg, #c7355c, #f2a4b9)",
      bgTop: "#2c0d19",
      bgMid: "#14060c",
      bgBottom: "#080205",
      primary: "#d63b66",
      secondary: "#f2a4b9",
      gold: "#e2be7e",
      surface: "rgba(38, 13, 24, 0.9)",
      border: "rgba(242, 164, 185, 0.34)",
      isLight: false
    },
    vino: {
      id: "vino",
      name: "Burdeos Gala",
      swatch: "linear-gradient(135deg, #6d1020, #d6b174)",
      bgTop: "#24080d",
      bgMid: "#110306",
      bgBottom: "#060103",
      primary: "#b0263b",
      secondary: "#e48da0",
      gold: "#d8b473",
      surface: "rgba(32, 9, 14, 0.92)",
      border: "rgba(216, 180, 115, 0.35)",
      isLight: false
    },
    esmeralda: {
      id: "esmeralda",
      name: "Bosque Nocturno",
      swatch: "linear-gradient(135deg, #164e40, #d6b174)",
      bgTop: "#0e241e",
      bgMid: "#081411",
      bgBottom: "#030a08",
      primary: "#c9355c",
      secondary: "#7ec4ad",
      gold: "#dfbe7d",
      surface: "rgba(14, 33, 27, 0.9)",
      border: "rgba(223, 190, 125, 0.32)",
      isLight: false
    },
    lavanda: {
      id: "lavanda",
      name: "Amatista",
      swatch: "linear-gradient(135deg, #5e3585, #e6a4c2)",
      bgTop: "#1f1030",
      bgMid: "#0f0719",
      bgBottom: "#06020b",
      primary: "#9e57d5",
      secondary: "#e9a5c7",
      gold: "#e5c882",
      surface: "rgba(28, 14, 42, 0.9)",
      border: "rgba(229, 200, 130, 0.3)",
      isLight: false
    }
  };

  const ROMANTIC_QUOTES = [
    "Si pudiera elegir un lugar seguro, sería a tu lado. Cada día contigo transforma lo cotidiano en nuestro mejor recuerdo.",
    "No hace falta una fecha especial para quererte, pero este 14 de febrero quiero celebrar la suerte de coincidir contigo.",
    "Gracias por ser calma en medio del ruido, risa en los días grises y el motivo más bonito de mis planes futuros.",
    "Entre tantas historias posibles, mi favorita sigue siendo la que escribimos juntos, un detalle a la vez.",
    "Que este 14 de febrero sea solo una excusa más para recordarte cuánto valoras mi vida y cuánto te elijo.",
    "Prometo seguir cuidando nuestra historia con la misma ternura y admiración de nuestro primer día."
  ];

  const CARD_TEMPLATES = [
    {
      id: "biu-te-amo",
      shortName: "biu · TE AMO",
      title: "Disparo «biu» · TE AMO",
      category: "Día de los Enamorados",
      categoryKey: "enamorados",
      badge: "Más interactiva",
      badgeClass: "badge-interactive",
      description: "Personaje doodle dibujado a mano que dispara un corazón «biu», hace estallar 63 corazones y forma TE AMO con un corazón hueco.",
      features: ["Trazo a mano", "63 partículas", "Explosión a TE AMO"],
      supportsPhotos: false,
      maxPhotos: 0,
      defaultMusic: "brisa",
      defaults: {
        to: "Mi Amor",
        from: "Con todo mi cariño",
        headline: "Feliz Aniversario",
        finalWord: "TE AMO",
        shootWord: "biu",
        message: "Cada pequeño corazón forma lo que siento por ti.",
        date: "14 de Febrero, 2027",
        theme: "crema",
        music: "brisa"
      }
    },
    {
      id: "arbol-amor",
      shortName: "Árbol del Amor",
      title: "Árbol del Amor",
      category: "Aniversario / Recuerdos",
      categoryKey: "recuerdos",
      badge: "Favorita",
      badgeClass: "badge-favorite",
      description: "Una semilla que florece en un árbol de corazones y flores, carta con efecto máquina de escribir y contador en tiempo real.",
      features: ["Animación viva", "Contador real", "Pétalos interactivos"],
      supportsPhotos: true,
      maxPhotos: 1,
      defaultMusic: "brisa",
      defaults: {
        to: "El amor de mi vida",
        from: "Siempre contigo",
        headline: "Para el amor de mi vida",
        message: "Si pudiera elegir un lugar seguro, sería a tu lado.\nCuanto más tiempo estoy contigo, más te amo.",
        date: "14 de Febrero, 2027",
        startDate: "2025-12-25",
        theme: "crema",
        music: "brisa"
      }
    },
    {
      id: "carta-san-valentin",
      shortName: "Carta Especial",
      title: "Carta Especial",
      category: "Cartas de Amor",
      categoryKey: "cartas",
      badge: "Más romántica",
      badgeClass: "badge-romantic",
      description: "Sobre de papelería fina con sello de cera dorado que se rompe al tocarlo para desplegar una carta manuscrita.",
      features: ["Sello de cera", "Papel editorial", "Posdata"],
      supportsPhotos: true,
      maxPhotos: 1,
      defaultMusic: "vals",
      defaults: {
        to: "Mi Persona Favorita",
        from: "Con todo mi amor",
        headline: "Una carta para ti",
        message: "Si pudieras ver cómo iluminas mis días, entenderías por qué quise guardar estas palabras aquí. Gracias por tu ternura, tu paciencia y tu compañía.",
        date: "14 de Febrero, 2027",
        postscript: "P.D. Siempre tendrás mi mano y mi mejor abrazo.",
        theme: "vino",
        music: "vals"
      }
    },
    {
      id: "esfera-amor",
      shortName: "Esfera de Amor",
      title: "Esfera de Amor",
      category: "Aniversario / Recuerdos",
      categoryKey: "recuerdos",
      badge: "Experiencia premium",
      badgeClass: "badge-premium",
      description: "Cúpula de cristal con nieve dorada y partículas en movimiento. Al agitarla revela recuerdos y tu mensaje secreto.",
      features: ["Cristal 3D", "Partículas Canvas", "Recuerdos"],
      supportsPhotos: true,
      maxPhotos: 1,
      defaultMusic: "serenata",
      defaults: {
        to: "Mi Cielo",
        from: "Tu Persona Favorita",
        headline: "Nuestro pequeño universo",
        message: "Dentro de esta esfera guardo las escenas que hacen que cada febrero valga la pena: tu sonrisa, tu voz y todo lo que construimos.",
        date: "14 de Febrero, 2027",
        theme: "rosa",
        music: "serenata",
        memories: [
          "El primer día en que hablamos sin mirar el reloj",
          "Esa sonrisa tuya que ilumina cualquier habitación",
          "Nuestra escapada favorita y las fotos improvisadas",
          "Cada abrazo que se siente exactamente como hogar"
        ]
      }
    },
    {
      id: "jardin-rosas",
      shortName: "Jardín de Rosas",
      title: "Jardín de Rosas",
      category: "Día de los Enamorados",
      categoryKey: "enamorados",
      badge: "Experiencia premium",
      badgeClass: "badge-premium",
      description: "Conservatorio botánico nocturno donde tallos, hojas y rosas se despliegan pétalo a pétalo antes de revelar la dedicatoria.",
      features: ["Floración gradual", "Botánica SVG", "Destellos"],
      supportsPhotos: true,
      maxPhotos: 1,
      defaultMusic: "brisa",
      defaults: {
        to: "Mi Alma Bonita",
        from: "Con admiración y amor",
        headline: "Un jardín que no se marchita",
        message: "Cada flor en este ramo digital se abre para recordarte que lo que siento por ti florece con más fuerza en cada estación.",
        date: "14 de Febrero, 2027",
        theme: "esmeralda",
        music: "brisa"
      }
    },
    {
      id: "ser-mi-valentin",
      shortName: "Sé mi Valentín",
      title: "Sé mi Valentín",
      category: "Día de los Enamorados",
      categoryKey: "enamorados",
      badge: "Más interactiva",
      badgeClass: "badge-interactive",
      description: "Invitación lúdica y elegante con pregunta especial, botones interactivos y un pase digital de «Cita Confirmada».",
      features: ["Interacción viral", "Botón dinámico", "Pase final"],
      supportsPhotos: false,
      maxPhotos: 0,
      defaultMusic: "vals",
      defaults: {
        to: "Mi Persona Especial",
        from: "Alguien que te adora",
        headline: "¿Quieres ser mi San Valentín?",
        message: "Prometo una velada inolvidable, conversaciones largas, tu postre favorito y la mejor compañía este 14 de febrero.",
        date: "14 de Febrero, 2027",
        yesReply: "Cita confirmada. Prepárate para una noche muy especial diseñada solo para los dos.",
        theme: "crema",
        music: "vals"
      }
    },
    {
      id: "calendario-14",
      shortName: "Calendario 14",
      title: "Calendario 14",
      category: "Día de los Enamorados",
      categoryKey: "enamorados",
      badge: "Más interactiva",
      badgeClass: "badge-interactive",
      description: "Almanaque editorial de febrero con 14 ventanillas giratorias que descubren razones y mensajes hacia el gran día.",
      features: ["14 ventanillas", "Progreso visual", "Día 14 dorado"],
      supportsPhotos: false,
      maxPhotos: 0,
      defaultMusic: "serenata",
      defaults: {
        to: "Mi Vida",
        from: "Siempre Tuyo/a",
        headline: "14 días para celebrarte",
        message: "Toca cada fecha del calendario para descubrir una razón especial por la que febrero nos pertenece.",
        date: "1 – 14 de Febrero, 2027",
        theme: "vino",
        music: "serenata",
        notes: [
          "Por la serenidad que encuentro cada vez que hablo contigo.",
          "Por tu manera auténtica y luminosa de ver el mundo.",
          "Por cómo conviertes un plan sencillo en un gran recuerdo.",
          "Por escucharme con atención incluso en los días difíciles.",
          "Por cada canción que me recuerda inevitablemente a ti.",
          "Por tu risa sincera que cambia el ánimo de cualquiera.",
          "Por nuestra complicidad y esas bromas solo nuestras.",
          "Por tu apoyo constante en cada proyecto que emprendo.",
          "Por la elegancia y ternura de tus pequeños gestos.",
          "Por inspirarme a cuidar mejor lo que realmente importa.",
          "Por hacer que el tiempo pase distinto a tu lado.",
          "Por todas las metas que aún nos entusiasma cumplir.",
          "Por ser mi persona favorita en cualquier estación.",
          "Feliz 14 de febrero: te elegiría una y mil veces más."
        ]
      }
    },
    {
      id: "polaroid-recuerdos",
      shortName: "Polaroids",
      title: "Polaroids",
      category: "Aniversario / Recuerdos",
      categoryKey: "recuerdos",
      badge: "Favorita",
      badgeClass: "badge-favorite",
      description: "Álbum fotográfico analógico con instantáneas inclinadas, soporte para tus fotos y notas manuscritas al reverso.",
      features: ["Fotos reales", "Giro 3D", "Notas al reverso"],
      supportsPhotos: true,
      maxPhotos: 4,
      defaultMusic: "vals",
      defaults: {
        to: "Mi Compañero/a",
        from: "Con Amor Infinito",
        headline: "Álbum de nuestros momentos",
        message: "Toca cada fotografía para girarla y leer la historia que vive detrás de ese instante.",
        date: "14 de Febrero, 2027",
        theme: "crema",
        music: "vals",
        memories: [
          "Nuestro comienzo — El instante en que todo cobró un brillo nuevo.",
          "Una tarde perfecta — Conversaciones largas que deseé no terminar.",
          "Mi plan favorito — No importa el destino si estás conmigo.",
          "Lo que viene — Todas las fotos que todavía nos falta revelar."
        ]
      }
    },
    {
      id: "cajita-musical",
      shortName: "Cajita Musical",
      title: "Cajita Musical",
      category: "Cartas de Amor",
      categoryKey: "cartas",
      badge: "Experiencia premium",
      badgeClass: "badge-premium",
      description: "Caja de regalo de terciopelo que se abre con su lazo para revelar un disco dorado giratorio y melodía sintetizada.",
      features: ["Caja animada", "3 melodías", "Vinilo dorado"],
      supportsPhotos: false,
      maxPhotos: 0,
      defaultMusic: "vals",
      defaults: {
        to: "Mi Melodía Favorita",
        from: "Quien te piensa siempre",
        headline: "La melodía de nosotros",
        message: "Abre la caja y reproduce nuestra pieza. Contigo, hasta los silencios encuentran su armonía.",
        date: "14 de Febrero, 2027",
        songTitle: "Vals de Febrero",
        theme: "lavanda",
        music: "vals"
      }
    },
    {
      id: "cuponera-amor",
      shortName: "Cuponera",
      title: "Cuponera",
      category: "Amistad / Detalle",
      categoryKey: "amistad",
      badge: "Más interactiva",
      badgeClass: "badge-interactive",
      description: "Talonario boutique con vales dorados perforados que se descubren y sellan uno por uno con confirmación visual.",
      features: ["Vales foil", "Descubrir / Sellar", "Sin vencimiento"],
      supportsPhotos: false,
      maxPhotos: 0,
      defaultMusic: "none",
      defaults: {
        to: "Persona Favorita",
        from: "Con todo mi cariño",
        headline: "Colección de vales especiales",
        message: "Toca cada cupón para revelarlo y márcalo como canjeado cuando quieras disfrutar tu detalle.",
        date: "Edición 2027 · Sin vencimiento",
        theme: "vino",
        music: "none",
        coupons: [
          "Cena especial en tu lugar favorito",
          "Tarde de café y postre artesanal",
          "Noche de película elegida por ti",
          "Escapada sorpresa de fin de semana",
          "Desayuno preparado con detalle",
          "Comodín libre: tú decides el plan"
        ]
      }
    }
  ];

  function escSvg(str) {
    return String(str || "").replace(/[<>&"]/g, "");
  }

  /**
   * Ilustraciones SVG editoriales para miniaturas del catálogo y hero.
   */
  function getCardThumbnailSvg(id) {
    switch (id) {
      case "biu-te-amo":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#FFFCFA"/>
          <!-- Personaje doodle minimalista izquierda -->
          <g transform="translate(24,132) scale(0.58)" fill="none" stroke="#111111" stroke-linecap="round" stroke-linejoin="round">
            <path stroke-width="6" d="M 118,128 C 82,132 50,115 44,82 C 37,46 66,18 106,18 C 148,18 176,45 174,80 C 172,107 154,123 130,127"/>
            <path stroke-width="6" d="M 86,125 C 79,144 74,162 72,188 L 70,224 L 100,224 L 102,202 C 103,198 111,198 112,202 L 114,224 L 146,224 L 143,186 C 141,168 138,154 133,144"/>
            <path stroke-width="5.5" d="M 78,144 C 66,156 62,172 68,185"/>
            <path stroke-width="5.5" d="M 129,129 C 148,126 164,118 178,108 L 204,100 C 209,98 212,105 206,109 L 190,118 L 172,132 C 158,141 146,147 134,149"/>
            <circle cx="94" cy="76" r="6" fill="#111111"/>
            <circle cx="132" cy="76" r="6" fill="#111111"/>
            <path stroke-width="5" d="M 103,88 C 109,98 119,98 125,88"/>
            <path stroke="#FF758F" stroke-width="4" d="M 212,101 C 220,94 224,86 232,78"/>
            <path fill="#FF94AC" stroke="#FF5D80" stroke-width="2" transform="translate(242,64) rotate(14)" d="M 0,10 C -11,1 -19,-7 -16,-15 C -14,-21 -5,-22 0,-15 C 5,-22 14,-21 16,-15 C 19,-7 11,1 0,10 Z"/>
            <text x="212" y="136" fill="#111111" stroke="none" font-family="sans-serif" font-size="28" font-weight="bold">biu</text>
          </g>
          <!-- TE AMO en estilo matriz de corazones -->
          <text x="274" y="182" text-anchor="middle" fill="#E60026" font-family="sans-serif" font-size="40" font-weight="900" letter-spacing="3">TE AMO</text>
          <!-- Contorno corazón hueco -->
          <path d="M274,292 C240,262 216,242 216,220 C216,204 229,194 242,194 C252,194 261,200 274,214 C287,200 296,194 306,194 C319,194 332,204 332,220 C332,242 308,262 274,292 Z"
            fill="none" stroke="#E60026" stroke-width="7" stroke-dasharray="10 8" stroke-linecap="round"/>
          <!-- Detalles rosados flotando -->
          <g fill="#FF758F">
            <circle cx="198" cy="112" r="5"/><circle cx="332" cy="108" r="6"/>
            <circle cx="354" cy="212" r="5"/><circle cx="212" cy="290" r="5"/>
            <circle cx="336" cy="284" r="4.5"/><circle cx="274" cy="128" r="4"/>
          </g>
          <text x="200" y="362" text-anchor="middle" fill="#C93B4B" font-family="Georgia,serif" font-size="16" font-style="italic">Feliz Aniversario</text>
        </svg>`;

      case "arbol-amor":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="aa-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fbf4ee"/>
              <stop offset="100%" stop-color="#ebd8c8"/>
            </linearGradient>
            <linearGradient id="aa-trunk" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0f5c4e"/>
              <stop offset="50%" stop-color="#1e8e78"/>
              <stop offset="100%" stop-color="#0d4e42"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#aa-bg)"/>
          <circle cx="272" cy="172" r="110" fill="rgba(214,68,108,0.08)"/>
          <text x="28" y="102" fill="#4f1628" font-family="Georgia,serif" font-size="18" font-style="italic">Para el amor</text>
          <text x="28" y="124" fill="#4f1628" font-family="Georgia,serif" font-size="18" font-style="italic">de mi vida</text>
          <line x1="28" y1="142" x2="96" y2="142" stroke="#c89d58" stroke-width="1.5"/>
          <rect x="28" y="158" width="112" height="5" rx="2.5" fill="#7a4456" opacity="0.4"/>
          <rect x="28" y="172" width="96" height="5" rx="2.5" fill="#7a4456" opacity="0.32"/>
          <rect x="28" y="186" width="104" height="5" rx="2.5" fill="#7a4456" opacity="0.32"/>
          <rect x="28" y="200" width="76" height="5" rx="2.5" fill="#7a4456" opacity="0.25"/>
          <path d="M256,336 Q262,285 264,238 L276,238 Q278,285 286,336 Z" fill="url(#aa-trunk)"/>
          <path d="M270,256 Q238,220 214,196" stroke="#147361" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          <path d="M270,248 Q302,216 328,188" stroke="#147361" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          <path d="M270,238 Q266,204 256,172" stroke="#147361" stroke-width="3.5" fill="none" stroke-linecap="round"/>
          <g transform="translate(270,164)">
            <path d="M0,78 C-46,42 -96,4 -96,-36 C-96,-72 -66,-92 -38,-92 C-16,-92 -3,-78 0,-64 C3,-78 16,-92 38,-92 C66,-92 96,-72 96,-36 C96,4 46,42 0,78 Z" fill="#e9b2c1" opacity="0.35"/>
            <g>
              <circle cx="-58" cy="-42" r="10" fill="#c72b52"/><circle cx="-30" cy="-64" r="9" fill="#e04c75"/>
              <circle cx="0" cy="-48" r="10" fill="#d8a24a"/><circle cx="30" cy="-66" r="10" fill="#f08ea8"/>
              <circle cx="58" cy="-40" r="10" fill="#c72b52"/><circle cx="68" cy="-8" r="9" fill="#e67e5f"/>
              <circle cx="-72" cy="-6" r="9" fill="#f2a4b9"/><circle cx="-42" cy="-14" r="12" fill="#e04c75"/>
              <circle cx="-10" cy="-18" r="11" fill="#c72b52"/><circle cx="24" cy="-18" r="12" fill="#e5be73"/>
              <circle cx="48" cy="4" r="9" fill="#b32448"/><circle cx="-52" cy="18" r="10" fill="#e5be73"/>
              <circle cx="-22" cy="18" r="12" fill="#f08ea8"/><circle cx="12" cy="20" r="11" fill="#c72b52"/>
              <circle cx="-30" cy="46" r="9" fill="#e04c75"/><circle cx="0" cy="46" r="10" fill="#e67e5f"/>
              <circle cx="24" cy="40" r="8" fill="#f2a4b9"/><circle cx="-4" cy="68" r="8" fill="#c72b52"/>
              <circle cx="-16" cy="-38" r="5" fill="#fff7f0"/><circle cx="36" cy="-34" r="5" fill="#fff7f0"/>
              <circle cx="-6" cy="4" r="4.5" fill="#fff7f0"/><circle cx="22" cy="8" r="4" fill="#fff7f0"/>
            </g>
          </g>
          <circle cx="164" cy="236" r="4.5" fill="#e04c75" opacity="0.8"/>
          <circle cx="122" cy="264" r="3.5" fill="#d8a24a" opacity="0.75"/>
          <text x="28" y="302" fill="#7a3b4e" font-family="sans-serif" font-size="9.5" letter-spacing="1.2">NUESTRA HISTORIA</text>
          <text x="28" y="324" fill="#3a1421" font-family="Georgia,serif" font-size="14" font-weight="bold">365d · 23h · 40m · 04s</text>
          <line x1="22" y1="336" x2="378" y2="336" stroke="#3d242b" stroke-width="2" stroke-linecap="round"/>
        </svg>`;

      case "carta-san-valentin":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="ct-bg" cx="50%" cy="35%" r="75%">
              <stop offset="0%" stop-color="#3a121d"/>
              <stop offset="100%" stop-color="#110508"/>
            </radialGradient>
            <linearGradient id="ct-env" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#6f1728"/>
              <stop offset="100%" stop-color="#420a15"/>
            </linearGradient>
            <linearGradient id="ct-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f2dcad"/>
              <stop offset="100%" stop-color="#b7883f"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#ct-bg)"/>
          <rect x="114" y="64" width="172" height="122" rx="6" fill="#fcf4ec" transform="rotate(-4 200 125)"/>
          <line x1="142" y1="96" x2="246" y2="89" stroke="#9e2a4b" stroke-width="1.5" opacity="0.5"/>
          <line x1="144" y1="112" x2="256" y2="104" stroke="#6c3a48" stroke-width="1.5" opacity="0.35"/>
          <line x1="146" y1="126" x2="232" y2="120" stroke="#6c3a48" stroke-width="1.5" opacity="0.35"/>
          <rect x="58" y="138" width="284" height="186" rx="10" fill="url(#ct-env)" stroke="url(#ct-gold)" stroke-width="1.5"/>
          <polygon points="60,140 200,242 340,140" fill="#59111e" stroke="rgba(214,177,116,0.45)" stroke-width="1"/>
          <polygon points="60,322 200,224 340,322" fill="#3a0912" opacity="0.85"/>
          <circle cx="200" cy="236" r="28" fill="url(#ct-gold)"/>
          <circle cx="200" cy="236" r="21" fill="none" stroke="#6b4214" stroke-width="1" opacity="0.65"/>
          <path d="M200,246 C191,239 186,233 186,227 C186,222 190,219 194,219 C197,219 199,221 200,223 C201,221 203,219 206,219 C210,219 214,222 214,227 C214,233 209,239 200,246 Z" fill="#5a111f"/>
          <text x="200" y="362" text-anchor="middle" fill="#edd6a6" font-family="Georgia,serif" font-size="13" font-style="italic" letter-spacing="1.4">Correo del Corazón</text>
        </svg>`;

      case "esfera-amor":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="eg-bg" cx="50%" cy="32%" r="72%">
              <stop offset="0%" stop-color="#2c1938"/>
              <stop offset="60%" stop-color="#120c1f"/>
              <stop offset="100%" stop-color="#07040d"/>
            </radialGradient>
            <radialGradient id="eg-dome" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>
              <stop offset="55%" stop-color="#e8a4b8" stop-opacity="0.1"/>
              <stop offset="100%" stop-color="#c7355c" stop-opacity="0.28"/>
            </radialGradient>
            <linearGradient id="eg-base" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#3a1c17"/>
              <stop offset="48%" stop-color="#7c4734"/>
              <stop offset="100%" stop-color="#321611"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#eg-bg)"/>
          <circle cx="200" cy="184" r="138" fill="rgba(214,177,116,0.06)"/>
          <path d="M126,282 L274,282 L292,334 Q200,352 108,334 Z" fill="url(#eg-base)"/>
          <rect x="144" y="298" width="112" height="22" rx="4" fill="#d6b174"/>
          <text x="200" y="313" text-anchor="middle" fill="#2c140e" font-family="Georgia,serif" font-size="10.5" font-weight="bold" letter-spacing="1.4">SIEMPRE</text>
          <circle cx="200" cy="184" r="108" fill="url(#eg-dome)" stroke="rgba(245,228,200,0.6)" stroke-width="2"/>
          <ellipse cx="200" cy="258" rx="82" ry="18" fill="rgba(255,244,238,0.88)"/>
          <path d="M200,224 C178,198 156,182 156,160 C156,143 169,132 183,132 C192,132 197,137 200,143 C203,137 208,132 217,132 C231,132 244,143 244,160 C244,182 222,198 200,224 Z" fill="#c7355c"/>
          <path d="M200,211 C184,191 168,179 168,163 C168,151 177,143 187,143 C193,143 197,147 200,151 C203,147 207,143 213,143 C223,143 232,151 232,163 C232,179 216,191 200,211 Z" fill="#f2a4b9" opacity="0.45"/>
          <ellipse cx="152" cy="134" rx="28" ry="10" transform="rotate(-34 152 134)" fill="#ffffff" opacity="0.34"/>
          <g fill="#f0d9a3">
            <circle cx="138" cy="196" r="3"/><circle cx="262" cy="190" r="2.8"/>
            <circle cx="242" cy="128" r="2.4"/><circle cx="164" cy="230" r="2.6"/>
            <circle cx="228" cy="232" r="3"/><circle cx="182" cy="112" r="2"/>
            <circle cx="118" cy="110" r="1.8"/><circle cx="292" cy="122" r="2"/>
          </g>
        </svg>`;

      case "jardin-rosas":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="jr-bg" cx="50%" cy="40%" r="72%">
              <stop offset="0%" stop-color="#1d4437"/>
              <stop offset="68%" stop-color="#0a1914"/>
              <stop offset="100%" stop-color="#040a08"/>
            </radialGradient>
            <radialGradient id="jr-halo" cx="50%" cy="46%" r="48%">
              <stop offset="0%" stop-color="#edd6a6" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#edd6a6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="400" height="400" fill="url(#jr-bg)"/>
          <circle cx="200" cy="184" r="140" fill="url(#jr-halo)"/>
          <g stroke="#2c755c" stroke-width="5" stroke-linecap="round" fill="none">
            <path d="M200,336 Q190,260 148,196"/>
            <path d="M200,336 Q200,250 200,158"/>
            <path d="M200,336 Q214,258 254,196"/>
          </g>
          <ellipse cx="164" cy="272" rx="22" ry="9" transform="rotate(-32 164 272)" fill="#24624d"/>
          <ellipse cx="236" cy="266" rx="22" ry="9" transform="rotate(30 236 266)" fill="#24624d"/>
          <g transform="translate(200,162)">
            <circle r="38" fill="#8e1b37"/><circle r="28" fill="#c7355c"/>
            <circle r="18" fill="#e26a89"/><circle r="8" fill="#f7c8d4"/>
          </g>
          <g transform="translate(144,200)">
            <circle r="28" fill="#7c1630"/><circle r="20" fill="#b82c50"/>
            <circle r="11" fill="#ec93aa"/>
          </g>
          <g transform="translate(256,200)">
            <circle r="28" fill="#7c1630"/><circle r="20" fill="#b82c50"/>
            <circle r="11" fill="#ec93aa"/>
          </g>
          <path d="M168,322 Q200,342 232,322" fill="none" stroke="#d6b174" stroke-width="2"/>
          <text x="200" y="366" text-anchor="middle" fill="#edd6a6" font-family="Georgia,serif" font-size="13" font-style="italic" letter-spacing="1.4">Botánica del Amor</text>
          <circle cx="118" cy="112" r="2.2" fill="#edd6a6"/><circle cx="294" cy="118" r="2.4" fill="#edd6a6"/>
          <circle cx="96" cy="236" r="2" fill="#f2a4b9"/><circle cx="308" cy="232" r="2" fill="#f2a4b9"/>
        </svg>`;

      case "ser-mi-valentin":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sv-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fdf6f3"/>
              <stop offset="100%" stop-color="#f2dce1"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#sv-bg)"/>
          <rect x="34" y="34" width="332" height="332" rx="18" fill="#fffdfc" stroke="#c89d58" stroke-width="1.2"/>
          <rect x="46" y="46" width="308" height="308" rx="12" fill="none" stroke="rgba(199,53,92,0.22)" stroke-width="1"/>
          <path d="M200,148 C178,128 160,114 160,96 C160,82 171,72 183,72 C191,72 197,76 200,82 C203,76 209,72 217,72 C229,72 240,82 240,96 C240,114 222,128 200,148 Z" fill="#c7355c"/>
          <text x="200" y="196" text-anchor="middle" fill="#3a1220" font-family="Georgia,serif" font-size="25" font-style="italic">¿Quieres ser mi</text>
          <text x="200" y="230" text-anchor="middle" fill="#b8244a" font-family="Georgia,serif" font-size="28" font-weight="bold">San Valentín?</text>
          <rect x="78" y="268" width="136" height="46" rx="23" fill="#c7355c"/>
          <text x="146" y="296" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="14" font-weight="bold">Sí, acepto</text>
          <rect x="230" y="274" width="90" height="34" rx="17" fill="#f7ecef" stroke="rgba(120,60,80,0.28)" stroke-width="1"/>
          <text x="275" y="295" text-anchor="middle" fill="#7c4b5b" font-family="sans-serif" font-size="12">No todavía</text>
        </svg>`;

      case "calendario-14":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ca-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2b0d17"/>
              <stop offset="100%" stop-color="#120509"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#ca-bg)"/>
          <text x="200" y="64" text-anchor="middle" fill="#edd6a6" font-family="Georgia,serif" font-size="22" font-style="italic">Febrero · 2027</text>
          <line x1="120" y1="80" x2="280" y2="80" stroke="#d6b174" stroke-width="1" opacity="0.6"/>
          <g font-family="Georgia,serif" font-size="16" text-anchor="middle">
            <rect x="52" y="106" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.92"/><text x="85" y="140" fill="#4f1628">1</text>
            <rect x="128" y="106" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.72"/><text x="161" y="140" fill="#4f1628">2</text>
            <rect x="204" y="106" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.92"/><text x="237" y="140" fill="#4f1628">3</text>
            <rect x="280" y="106" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.72"/><text x="313" y="140" fill="#4f1628">4</text>

            <rect x="52" y="176" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.72"/><text x="85" y="210" fill="#4f1628">5</text>
            <rect x="128" y="176" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.92"/><text x="161" y="210" fill="#4f1628">6</text>
            <rect x="204" y="176" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.72"/><text x="237" y="210" fill="#4f1628">7</text>
            <rect x="280" y="176" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.92"/><text x="313" y="210" fill="#4f1628">8</text>

            <rect x="52" y="246" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.92"/><text x="85" y="280" fill="#4f1628">12</text>
            <rect x="128" y="246" width="66" height="58" rx="8" fill="#fcf4ee" opacity="0.72"/><text x="161" y="280" fill="#4f1628">13</text>
            <rect x="204" y="246" width="142" height="58" rx="10" fill="#c7355c" stroke="#edd6a6" stroke-width="1.8"/>
            <text x="275" y="282" fill="#fff" font-size="20" font-weight="bold">14 · Feb</text>
          </g>
          <text x="200" y="348" text-anchor="middle" fill="#e5c897" font-family="sans-serif" font-size="11" letter-spacing="2">CATORCE RAZONES</text>
        </svg>`;

      case "polaroid-recuerdos":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pl-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f3e9de"/>
              <stop offset="100%" stop-color="#e3d2c1"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#pl-bg)"/>
          <line x1="20" y1="74" x2="380" y2="88" stroke="#8b6b5c" stroke-width="1.5" opacity="0.55"/>
          <g transform="translate(52,88) rotate(-8)">
            <rect width="158" height="202" rx="4" fill="#fffdf9" stroke="rgba(0,0,0,0.08)"/>
            <rect x="12" y="12" width="134" height="136" fill="#d9b6c0"/>
            <circle cx="79" cy="64" r="24" fill="#f7e3d4" opacity="0.7"/>
            <path d="M12,148 Q56,102 104,126 Q130,138 146,118 L146,148 Z" fill="#8f5b6b" opacity="0.55"/>
            <text x="79" y="178" text-anchor="middle" fill="#4f2231" font-family="Georgia,serif" font-style="italic" font-size="13">Nuestro inicio</text>
          </g>
          <g transform="translate(188,108) rotate(8)">
            <rect width="158" height="202" rx="4" fill="#fffdf9" stroke="rgba(0,0,0,0.08)"/>
            <rect x="12" y="12" width="134" height="136" fill="#c7d6d0"/>
            <circle cx="79" cy="58" r="22" fill="#f6e7c6" opacity="0.8"/>
            <path d="M12,148 Q64,98 118,128 L146,114 L146,148 Z" fill="#2e6b58" opacity="0.5"/>
            <text x="79" y="178" text-anchor="middle" fill="#4f2231" font-family="Georgia,serif" font-style="italic" font-size="13">14 · Feb · 27</text>
          </g>
          <rect x="116" y="76" width="38" height="14" transform="rotate(-12 135 83)" fill="#e8cfa0" opacity="0.78"/>
          <rect x="242" y="96" width="38" height="14" transform="rotate(14 261 103)" fill="#e8cfa0" opacity="0.78"/>
        </svg>`;

      case "cajita-musical":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="cm-bg" cx="50%" cy="42%" r="72%">
              <stop offset="0%" stop-color="#32184a"/>
              <stop offset="68%" stop-color="#13081f"/>
              <stop offset="100%" stop-color="#07020c"/>
            </radialGradient>
            <linearGradient id="cm-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f3deb0"/>
              <stop offset="100%" stop-color="#b88a44"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#cm-bg)"/>
          <circle cx="200" cy="176" r="102" fill="#171021" stroke="url(#cm-gold)" stroke-width="2"/>
          <circle cx="200" cy="176" r="82" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
          <circle cx="200" cy="176" r="64" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
          <circle cx="200" cy="176" r="36" fill="url(#cm-gold)"/>
          <circle cx="200" cy="176" r="7" fill="#140821"/>
          <rect x="88" y="266" width="224" height="76" rx="10" fill="#46193f" stroke="url(#cm-gold)" stroke-width="1.5"/>
          <rect x="190" y="266" width="20" height="76" fill="url(#cm-gold)" opacity="0.85"/>
          <text x="200" y="368" text-anchor="middle" fill="#edd6a6" font-family="Georgia,serif" font-size="13" font-style="italic" letter-spacing="1.2">Vals de Febrero</text>
        </svg>`;

      case "cuponera-amor":
        return `
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cp-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#271216"/>
              <stop offset="100%" stop-color="#0f0709"/>
            </linearGradient>
            <linearGradient id="cp-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f5e1b6"/>
              <stop offset="100%" stop-color="#c6984d"/>
            </linearGradient>
          </defs>
          <rect width="400" height="400" fill="url(#cp-bg)"/>
          <g transform="translate(48,90) rotate(-5)">
            <rect width="290" height="106" rx="10" fill="url(#cp-gold)"/>
            <rect x="10" y="10" width="270" height="86" rx="6" fill="none" stroke="#5b3410" stroke-width="1.4" stroke-dasharray="5 4"/>
            <text x="145" y="42" text-anchor="middle" fill="#4a2709" font-family="sans-serif" font-size="10" font-weight="bold" letter-spacing="2">VALE N.º 01</text>
            <text x="145" y="72" text-anchor="middle" fill="#2b1404" font-family="Georgia,serif" font-size="21" font-style="italic">Cena Especial</text>
          </g>
          <g transform="translate(64,210) rotate(5)">
            <rect width="290" height="106" rx="10" fill="#6b162b" stroke="url(#cp-gold)" stroke-width="1.6"/>
            <rect x="10" y="10" width="270" height="86" rx="6" fill="none" stroke="rgba(243,222,176,0.55)" stroke-width="1.4" stroke-dasharray="5 4"/>
            <text x="145" y="42" text-anchor="middle" fill="#edd6a6" font-family="sans-serif" font-size="10" font-weight="bold" letter-spacing="2">VALE N.º 02</text>
            <text x="145" y="72" text-anchor="middle" fill="#fff5f0" font-family="Georgia,serif" font-size="21" font-style="italic">Escapada Sorpresa</text>
          </g>
          <text x="200" y="362" text-anchor="middle" fill="#e5c897" font-family="sans-serif" font-size="10.5" letter-spacing="2">EDICIÓN 2027 · CANJEABLES</text>
        </svg>`;

      default:
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="400" fill="#170b11"/><text x="200" y="210" text-anchor="middle" fill="#edd6a6" font-family="Georgia,serif" font-size="24">${escSvg(id)}</text></svg>`;
    }
  }

  function getTemplateById(id) {
    return CARD_TEMPLATES.find((t) => t.id === id) || CARD_TEMPLATES[0];
  }

  function encodeCardData(payload) {
    try {
      const json = JSON.stringify(payload);
      const bytes = new TextEncoder().encode(json);
      let binary = "";
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (err) {
      console.error("Error al codificar la tarjeta:", err);
      return "";
    }
  }

  function decodeCardData(encoded) {
    if (!encoded) return null;
    try {
      let base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
      while (base64.length % 4) base64 += "=";
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const parsed = JSON.parse(new TextDecoder().decode(bytes));
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (err) {
      console.error("Error al decodificar la tarjeta:", err);
      return null;
    }
  }

  global.CARDS_LIB = {
    CARD_THEMES,
    CARD_TEMPLATES,
    ROMANTIC_QUOTES,
    getTemplateById,
    getCardThumbnailSvg,
    encodeCardData,
    decodeCardData
  };
})(window);
