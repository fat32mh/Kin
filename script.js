/* =====================================================================
   DATOS EDITABLES CENTRALIZADOS
   Modificá únicamente este bloque para actualizar textos, fotos, videos,
   cursos, consultorios y datos de contacto.
   ===================================================================== */
const DATOS_PROFESIONAL = {
  nombre: "Lic. Natalia Hernandez",
  matricula: "MN 00000 · Licenciada en Kinesiología y Fisioterapia",
  whatsappNumero: "5491100000000", // Código de país + área + número, sin + ni espacios
  whatsappMensaje: "Hola! Me gustaría consultar disponibilidad para un turno de kinesiología.",
  email: "lic.hernandeznatalia@gmail.com",
  heroTitulo: "Recuperá tu equilibrio, tu movimiento y tu bienestar",
  heroSubtitulo:
    "Licenciada en Kinesiología y Fisioterapia. Especialista en Rehabilitación Vestibular, Traumatología y Ortopedia, Kinesiología Pediátrica y Obstetricia.",
  bio: "Acompaño a cada paciente con un trato cercano, evaluación detallada y tratamientos basados en evidencia. Combino la práctica clínica con la docencia universitaria en la UBA, priorizando siempre el bienestar integral de niños, adultos y personas gestantes.",
  fotoProfesional:
    "nati.jpeg",
  fotoVestibular:
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80",
  fotosCollage: [
    {
      url: "nati3.jpeg",
      alt: "Sesión de kinesiología personalizada",
      principal: true
    },
    {
      url: "nati2.jpeg",
      alt: "Atención cálida y cercana"
    },
    {
      url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
      alt: "Ejercicios terapéuticos de equilibrio"
    }
  ]
};

const DIFERENCIALES_HERO = [
  {
    icono: "bi-compass",
    titulo: "Rehabilitación Vestibular",
    texto: "Especialidad diferencial enfocada en vértigo, mareos e inestabilidad."
  },
  {
    icono: "bi-mortarboard",
    titulo: "Docencia en la UBA",
    texto: "Jefa de Trabajos Prácticos SQ en la Universidad de Buenos Aires."
  },
  {
    icono: "bi-hospital",
    titulo: "Máster, Posgrado y 2 consultorios",
    texto: "Formación continua y espacios diferenciados para niños y adultos."
  }
];

// Grilla 2x2 SIN íconos ni emojis; usa pills pastel
const ESPECIALIDADES = [
  {
    pill: "Vértigo y equilibrio",
    pillClase: "pill-rose",
    titulo: "Rehabilitación Vestibular",
    descripcion:
      "Evaluación y tratamiento específico para vértigo posicional, mareos crónicos, inestabilidad y recuperación del equilibrio."
  },
  {
    pill: "Niños y adultos",
    pillClase: "pill-blue",
    titulo: "Traumatología y Ortopedia",
    descripcion:
      "Rehabilitación de lesiones musculoesqueléticas, posquirúrgicos, dolor de columna y recuperación funcional personalizada."
  },
  {
    pill: "Motricidad infantil",
    pillClase: "pill-lavender",
    titulo: "Kinesiología Pediátrica",
    descripcion:
      "Acompañamiento kinesiológico especializado para niños con discapacidades motrices, estimulando su autonomía y desarrollo."
  },
  {
    pill: "Embarazo y posparto",
    pillClase: "pill-sage",
    titulo: "Obstetricia y Profilaxis Prenatal",
    descripcion:
      "Preparación corporal integral para el embarazo, prevención de molestias, acompañamiento en el parto y recuperación posparto."
  }
];

const TRAYECTORIA = [
  {
    periodo: "Abr. 2023 – Actualidad",
    titulo: "Jefa de Trabajos Prácticos SQ",
    institucion: "Universidad de Buenos Aires (UBA)"
  },
  {
    periodo: "Formación de Posgrado",
    titulo: "Máster en Obstetricia",
    institucion: "Especialización en profilaxis prenatal y posparto"
  },
  {
    periodo: "Abr. 2020 – Dic. 2022",
    titulo: "Posgrado en Ortopedia y Traumatología, Kinesiología y Fisioterapia",
    institucion: "Universidad de Buenos Aires (UBA)"
  },
  {
    periodo: "2014 – 2015",
    titulo: "Residencia en Traumatología y Medicina Física y Rehabilitación",
    institucion: "Sanatorio Allende"
  },
  {
    periodo: "2009 – 2013",
    titulo: "Licenciatura en Kinesiología y Fisioterapia",
    institucion: "Universidad Nacional de Córdoba (UNC) · Prácticas hospitalarias en el Hospital de Niños de la Santísima Trinidad"
  }
];

const CURSOS_EXTRA = [
  "Actualización en Rehabilitación Vestibular y VPPB (certificación profesional)",
  "Curso de Kinesiología Pediátrica y Neurodesarrollo",
  "Capacitación en Ejercicio Terapéutico en Embarazo y Posparto",
  "Agregá o editá acá más cursos y capacitaciones desde script.js"
];

// Soporta videos de YouTube (tipo: "youtube", url: "https://www.youtube.com/embed/ID")
// o videos locales MP4 (tipo: "mp4", url: "videos/ejercicio1.mp4")
const VIDEOS = [
  {
    titulo: "Ejercicios suaves de estabilidad visual",
    categoria: "Vestibular",
    miniatura: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    tipo: "youtube",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    titulo: "Movilidad y control de equilibrio",
    categoria: "Traumatología",
    miniatura: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80",
    tipo: "youtube",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    titulo: "Respiración y movilidad en el embarazo",
    categoria: "Obstetricia",
    miniatura: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
    tipo: "youtube",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

const CONSULTORIOS = [
  {
    badge: "Consultorio 1",
    pillClase: "pill-lavender",
    claseCard: "clinic-blue",
    titulo: "Kinesiología Pediátrica",
    enfoque: "Enfocado en niños con discapacidades motrices",
    direccion: "Calle Ejemplo 123, Barrio / Ciudad",
    horarios: "Lunes a viernes · Coordinar horario por WhatsApp",
    detalle: "Espacio adaptado y cálido para trabajar motricidad, postura y autonomía en la infancia."
  },
  {
    badge: "Consultorio 2",
    pillClase: "pill-rose",
    claseCard: "clinic-featured",
    titulo: "Traumatología y Rehabilitación Vestibular",
    enfoque: "Niños y adultos · Vértigo, mareos y traumatología",
    direccion: "Avenida Ejemplo 456, Barrio / Ciudad",
    horarios: "Lunes a viernes · Coordinar horario por WhatsApp",
    detalle: "Equipado para evaluación vestibular, tratamiento del equilibrio y rehabilitación traumatológica."
  }
];

/* =====================================================================
   RENDERIZADO DINÁMICO
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const waLink = `https://wa.me/${DATOS_PROFESIONAL.whatsappNumero}?text=${encodeURIComponent(
    DATOS_PROFESIONAL.whatsappMensaje
  )}`;
  const mailLink = `mailto:${DATOS_PROFESIONAL.email}`;

  // Datos generales y enlaces de contacto
  document.getElementById("topbar-matricula").innerHTML = `<i class="bi bi-patch-check-fill me-1"></i> ${DATOS_PROFESIONAL.matricula}`;
  const topbarEmail = document.getElementById("topbar-email");
  topbarEmail.href = mailLink;
  topbarEmail.innerHTML = `<i class="bi bi-envelope me-1"></i> ${DATOS_PROFESIONAL.email}`;

  document.getElementById("topbar-whatsapp").href = waLink;
  document.getElementById("nav-nombre").textContent = DATOS_PROFESIONAL.nombre;
  document.getElementById("nav-btn-turno").href = waLink;
  document.getElementById("hero-titulo").textContent = DATOS_PROFESIONAL.heroTitulo;
  document.getElementById("hero-subtitulo").textContent = DATOS_PROFESIONAL.heroSubtitulo;
  document.getElementById("hero-btn-wa").href = waLink;
  document.getElementById("vestibular-btn-wa").href = waLink;
  document.getElementById("vestibular-img").src = DATOS_PROFESIONAL.fotoVestibular;
  document.getElementById("sobre-mi-img").src = DATOS_PROFESIONAL.fotoProfesional;
  document.getElementById("sobre-mi-nombre").textContent = DATOS_PROFESIONAL.nombre;
  document.getElementById("sobre-mi-bio").textContent = DATOS_PROFESIONAL.bio;
  document.getElementById("contacto-btn-wa").href = waLink;
  document.getElementById("contacto-btn-email").href = mailLink;
  document.getElementById("floating-wa").href = waLink;
  document.getElementById("footer-nombre").textContent = DATOS_PROFESIONAL.nombre;
  document.getElementById("footer-matricula").textContent = DATOS_PROFESIONAL.matricula;
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  // Collage del Hero
  const collageContainer = document.getElementById("hero-collage");
  collageContainer.innerHTML = DATOS_PROFESIONAL.fotosCollage
    .map(
      (foto) => `
      <div class="collage-item ${foto.principal ? "collage-main" : "collage-small"}">
        <img src="${foto.url}" alt="${foto.alt}" loading="lazy" />
      </div>
    `
    )
    .join("");

  // Tarjetas flotantes superpuestas al Hero
  const highlightsContainer = document.getElementById("highlights-container");
  highlightsContainer.innerHTML = DIFERENCIALES_HERO.map(
    (item) => `
    <div class="col-md-4">
      <div class="highlight-card">
        <div class="highlight-icon"><i class="bi ${item.icono}"></i></div>
        <h5 class="h6 fw-bold mb-1">${item.titulo}</h5>
        <p class="small text-muted mb-0">${item.texto}</p>
      </div>
    </div>
  `
  ).join("");

  // Especialidades (Grilla 2x2 sin íconos ni emojis)
  const espContainer = document.getElementById("especialidades-grid");
  espContainer.innerHTML = ESPECIALIDADES.map(
    (esp) => `
    <div class="col-md-6">
      <div class="specialty-card">
        <span class="pill-pastel ${esp.pillClase} mb-3">${esp.pill}</span>
        <h3 class="h4 fw-bold mb-2">${esp.titulo}</h3>
        <p class="text-muted mb-0">${esp.descripcion}</p>
      </div>
    </div>
  `
  ).join("");

  // Línea de tiempo académica
  const timelineContainer = document.getElementById("trayectoria-timeline");
  timelineContainer.innerHTML = TRAYECTORIA.map(
    (t) => `
    <div class="timeline-item">
      <div class="timeline-period mb-1">${t.periodo}</div>
      <h5 class="h6 fw-bold mb-1">${t.titulo}</h5>
      <div class="small text-muted">${t.institucion}</div>
    </div>
  `
  ).join("");

  // Cursos desplegables
  const cursosLista = document.getElementById("cursos-lista");
  cursosLista.innerHTML = CURSOS_EXTRA.map(
    (c) => `<li class="small text-muted"><i class="bi bi-check-circle-fill text-mauve me-2"></i>${c}</li>`
  ).join("");

  // Galería de videos
  const videosGrid = document.getElementById("videos-grid");
  videosGrid.innerHTML = VIDEOS.map(
    (v, index) => `
    <div class="col-md-4">
      <div class="video-card" data-video-index="${index}">
        <div class="video-thumb">
          <img src="${v.miniatura}" alt="${v.titulo}" loading="lazy" />
          <div class="play-btn-overlay">
            <div class="play-circle"><i class="bi bi-play-fill"></i></div>
          </div>
        </div>
        <div class="p-3">
          <span class="pill-pastel pill-blue mb-2">${v.categoria}</span>
          <h5 class="h6 fw-bold mb-0">${v.titulo}</h5>
        </div>
      </div>
    </div>
  `
  ).join("");

  // Modal de Bootstrap para reproducir YouTube o MP4 local
  const videoModalEl = document.getElementById("videoModal");
  const videoModal = new bootstrap.Modal(videoModalEl);
  const videoModalTitle = document.getElementById("videoModalTitle");
  const videoModalContainer = document.getElementById("videoModalContainer");

  videosGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".video-card");
    if (!card) return;
    const video = VIDEOS[Number(card.dataset.videoIndex)];
    videoModalTitle.textContent = video.titulo;

    if (video.tipo === "mp4") {
      videoModalContainer.innerHTML = `
        <video controls autoplay playsinline class="w-100 h-100">
          <source src="${video.url}" type="video/mp4" />
          Tu navegador no soporta video HTML5.
        </video>
      `;
    } else {
      videoModalContainer.innerHTML = `
        <iframe src="${video.url}?autoplay=1" title="${video.titulo}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      `;
    }
    videoModal.show();
  });

  videoModalEl.addEventListener("hidden.bs.modal", () => {
    videoModalContainer.innerHTML = "";
  });

  // Consultorios
  const consultoriosGrid = document.getElementById("consultorios-grid");
  consultoriosGrid.innerHTML = CONSULTORIOS.map(
    (c) => `
    <div class="col-md-6">
      <div class="clinic-card ${c.claseCard}">
        <span class="pill-pastel ${c.pillClase} mb-3">${c.badge}</span>
        <h3 class="h4 fw-bold mb-1">${c.titulo}</h3>
        <p class="fw-semibold text-mauve small mb-3">${c.enfoque}</p>
        <p class="text-muted small mb-3">${c.detalle}</p>
        <div class="d-grid gap-2 small text-muted mb-4">
          <div><i class="bi bi-geo-alt-fill text-clinical me-2"></i>${c.direccion}</div>
          <div><i class="bi bi-clock-fill text-clinical me-2"></i>${c.horarios}</div>
        </div>
        <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-outline-clinical rounded-pill px-4">
          <i class="bi bi-whatsapp me-2"></i> Consultar por este consultorio
        </a>
      </div>
    </div>
  `
  ).join("");
});