const translations = {
  en: {
    meta: { title: "FrancoFM93 | Junior Data Engineer", description: "Portfolio of Franco Fernández Medina, a Junior Data Engineer building reliable data pipelines, data models and analytics systems." },
    a: { skip: "Skip to content", nav: "Primary navigation", language: "Language selector" },
    nav: { work: "WORK", lab: "LAB", soon: "soon", about: "ABOUT" },
    hero: { role: "JUNIOR DATA ENGINEER", location: "Chile | Open to remote and international opportunities.", lead: "I build data pipelines, models and analytics systems.", cta: "SEE MY WORK" },
    about: { label: "ABOUT", p1: "Computer Engineering background.", p2: "Focused on Data Engineering.", p3: "I enjoy building reliable systems that turn raw data into useful information." },
    projects: { kicker: "featured projects", repo: "Repository ↗", more: "More projects and experiments coming..." },
    status: { progress: "IN PROGRESS" },
    job: { title: "Job Market Intelligence Platform", type: "DATA ENGINEERING", desc: "Pipeline that ingests job market API data and loads a dimensional warehouse for analytics.", d1: "Idempotent loading", d2: "Star schema in PostgreSQL", d3: "Dockerized and automatically tested", diagram: "Job market pipeline architecture from API ingestion to PostgreSQL, dimensions, facts and analytics" },
    retail: { type: "ANALYTICS ENGINEERING", desc: "Workflow that turns transactional data into revenue, customer segmentation and business insights.", d1: "Dimensional modeling", d2: "SQL and Pandas for analysis", d3: "Streamlit for exploration", diagram: "Retail dimensional model with customer, product, date and store around sales facts" },
    hazards: { title: "Chile Natural Hazards Platform", type: "DATA ENGINEERING", desc: "I built a Python tool to compare earthquake records from USGS and EMSC. Ingestion into Microsoft Fabric is planned.", d1: "Preserves raw responses for replay", d2: "Checks timestamps, coordinates and magnitudes", d3: "Runs offline with synthetic data", diagram: "USGS and EMSC responses are saved as raw JSON, normalized in Python and summarized in quality reports.", raw: "RAW JSON", report: "QUALITY REPORT", code: "Code ↗", docs: "Docs ↗", codeLabel: "Earthquake project code on GitHub", docsLabel: "Earthquake source profiler docs" },
    cad: {"type":"OPEN SOURCE · SOFTWARE ENGINEERING","desc":"Nextcloud extension for inspecting CAD and laser-cutting files in a lightweight sidebar, built for a real manufacturing workflow.","d1":"DXF, DWG, LXDS and IPT support","d2":"Local parsing and read-only previews","d3":"Docker deployment and automated tests","diagram":"Authenticated WebDAV to format parser and read-only CAD preview","parser":"FORMAT PARSER","preview":"READ-ONLY PREVIEW"},
    learning: { kicker: "currently in the lab", title: "WHAT I'M LEARNING RIGHT NOW", learning: "learning", building: "building", preparing: "preparing", exam: "Scheduled exam date", examDate: "December 30, 2026", mode: "LEARNING MODE", description: "Notes, roadmaps and resources from what I am currently learning.", cta: "ENTER LAB" },
    stack: { kicker: "technologies I work with", languages: "LANGUAGES", db: "DATA / MODELING", processing: "PROCESSING", cloud: "CLOUD / PLATFORMS", engineering: "ENGINEERING", analytics: "ANALYTICS" },
    software: { title: "SUPPORTING SOFTWARE EXPERIENCE", text: "Experience building web applications, APIs, backend systems and client projects supports my broader engineering perspective." },
    notes: { text: "This lab is always under construction. Thanks for stopping by.", goal: "Build. Learn. Share. Help. Keep shipping. ▮" },
    contact: { title: "CONTACT" }, footer: "Built with HTML, CSS and vanilla JavaScript.",
    moka: { label: "Moka, The Co-Engineer", log1: "taking a break...", log2: "sniffed pipeline", log3: "good data smells nice", home: ["Lab open. I'm Moka."], projects: ["Pipeline inspection in progress..."], about: ["Background check complete."], learning: ["Study session supervised."], stack: ["SQL approved."], contact: ["Maybe send him a message?"] }
  },
  es: {
    meta: { title: "FrancoFM93 | Ingeniero de Datos Junior", description: "Portafolio de Franco Fernández Medina, Ingeniero de Datos Junior que construye pipelines, modelos y sistemas analíticos confiables." },
    a: { skip: "Saltar al contenido", nav: "Navegación principal", language: "Selector de idioma" },
    nav: { work: "PROYECTOS", lab: "LAB", soon: "pronto", about: "SOBRE MÍ" },
    hero: { role: "INGENIERO DE DATOS JUNIOR", location: "Chile | Disponible para oportunidades remotas e internacionales.", lead: "Construyo pipelines, modelos de datos y sistemas analíticos.", cta: "VER PROYECTOS" },
    about: { label: "SOBRE MÍ", p1: "Formación en Ingeniería en Computación.", p2: "Enfocado en Ingeniería de Datos.", p3: "Disfruto construir sistemas confiables que transforman datos crudos en información útil." },
    projects: { kicker: "proyectos destacados", repo: "Repositorio ↗", more: "Más proyectos y experimentos próximamente..." },
    status: { progress: "EN PROGRESO" },
    job: { title: "Plataforma de Inteligencia del Mercado Laboral", type: "INGENIERÍA DE DATOS", desc: "Pipeline que ingiere datos del mercado laboral desde una API y carga un data warehouse dimensional listo para análisis.", d1: "Carga idempotente", d2: "Esquema estrella en PostgreSQL", d3: "Dockerizado y con pruebas automáticas", diagram: "Arquitectura desde la API y la ingesta hasta PostgreSQL, dimensiones, hechos y analítica" },
    retail: { type: "INGENIERÍA ANALÍTICA", desc: "Flujo que transforma datos transaccionales en ingresos, segmentación de clientes e insights de negocio.", d1: "Modelado dimensional", d2: "SQL y Pandas para análisis", d3: "Streamlit para exploración", diagram: "Modelo dimensional retail con cliente, producto, fecha y tienda alrededor de hechos de ventas" },
    hazards: { title: "Plataforma de Amenazas Naturales de Chile", type: "INGENIERÍA DE DATOS", desc: "Desarrollé una herramienta en Python para comparar registros sísmicos de USGS y EMSC. La ingesta en Microsoft Fabric está prevista.", d1: "Conserva las respuestas originales para reprocesarlas", d2: "Valida fechas, coordenadas y magnitudes", d3: "Funciona sin conexión con datos sintéticos", diagram: "Las respuestas de USGS y EMSC se guardan en JSON, se normalizan con Python y se resumen en informes de calidad.", raw: "JSON ORIGINAL", report: "INFORME DE CALIDAD", code: "Código ↗", docs: "Guía ↗", codeLabel: "Código del proyecto sísmico en GitHub", docsLabel: "Guía del perfilador de datos sísmicos (en inglés)" },
    cad: {"type":"CÓDIGO ABIERTO · INGENIERÍA DE SOFTWARE","desc":"Extensión de Nextcloud para inspeccionar archivos CAD y de corte láser en un panel lateral ligero, desarrollada para un flujo real de fabricación.","d1":"Compatibilidad DXF, DWG, LXDS e IPT","d2":"Análisis local y vistas de solo lectura","d3":"Despliegue Docker y pruebas automáticas","diagram":"WebDAV autenticado, analizador de formatos y previsualización CAD de solo lectura","parser":"ANALIZADOR","preview":"VISTA DE SOLO LECTURA"},
    learning: { kicker: "actualmente en el lab", title: "LO QUE ESTOY APRENDIENDO AHORA", learning: "aprendiendo", building: "construyendo", preparing: "preparando", exam: "Fecha programada", examDate: "30 de diciembre de 2026", mode: "MODO APRENDIZAJE", description: "Notas, rutas y recursos de lo que estoy aprendiendo actualmente.", cta: "ENTRAR AL LAB" },
    stack: { kicker: "tecnologías con las que trabajo", languages: "LENGUAJES", db: "DATOS / MODELADO", processing: "PROCESAMIENTO", cloud: "CLOUD / PLATAFORMAS", engineering: "INGENIERÍA", analytics: "ANALÍTICA" },
    software: { title: "EXPERIENCIA COMPLEMENTARIA EN SOFTWARE", text: "La experiencia construyendo aplicaciones web, APIs, sistemas backend y proyectos para clientes complementa mi perspectiva de ingeniería." },
    notes: { text: "Este laboratorio siempre está en construcción. Gracias por visitar.", goal: "Construir. Aprender. Compartir. Ayudar. Seguir avanzando. ▮" },
    contact: { title: "CONTACTO" }, footer: "Construido con HTML, CSS y JavaScript puro.",
    moka: { label: "Moka, La Co-Ingeniera", log1: "tomando un descanso...", log2: "olfateó el pipeline", log3: "los buenos datos huelen bien", home: ["Laboratorio abierto. Soy Moka."], projects: ["Inspeccionando el pipeline..."], about: ["Antecedentes revisados."], learning: ["Sesión de estudio supervisada."], stack: ["SQL aprobado."], contact: ["¿Quizás podrías escribirle?"] }
  }
};

const LANGUAGE_KEY = "portfolio-language";
const moka = document.querySelector("#moka");
const mokaMessage = document.querySelector("#moka-message");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let language = "en";
let activeSection = "home";
let messageTimer;

function getTranslation(path) { return path.split(".").reduce((result, part) => result?.[part], translations[language]); }

function setLanguage(nextLanguage) {
  if (!translations[nextLanguage]) return;
  language = nextLanguage;
  document.documentElement.lang = language;
  document.title = translations[language].meta.title;
  document.querySelector('meta[name="description"]').content = translations[language].meta.description;
  document.querySelector('meta[property="og:title"]').content = translations[language].meta.title;
  document.querySelector('meta[property="og:description"]').content = translations[language].meta.description;
  document.querySelectorAll("[data-i18n]").forEach((element) => { const text = getTranslation(element.dataset.i18n); if (typeof text === "string") element.textContent = text; });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => { const text = getTranslation(element.dataset.i18nAria); if (typeof text === "string") element.setAttribute("aria-label", text); });
  document.querySelectorAll("[data-lang]").forEach((button) => { const active = button.dataset.lang === language; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
  mokaMessage.hidden = true;
  localStorage.setItem(LANGUAGE_KEY, language);
}

function setMokaState(state) {
  ["idle", "walk", "sniff", "sit", "sleep", "look", "tail-wag"].forEach((name) => moka.classList.remove(`moka-${name}`));
  moka.classList.add(`moka-${state}`);
  moka.dataset.mokaState = state;
}

function showMokaMessage() {
  const messages = translations[language].moka[activeSection] || translations[language].moka.home;
  clearTimeout(messageTimer);
  mokaMessage.textContent = messages[Math.floor(Math.random() * messages.length)];
  mokaMessage.hidden = false;
  messageTimer = setTimeout(() => { mokaMessage.hidden = true; }, 2300);
}

function initializeMoka() {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    activeSection = visible.target.dataset.moka;
    setMokaState(activeSection === "contact" ? "sit" : "idle");
  }, { rootMargin: "-25% 0px -45%", threshold: [0, 0.2] });
  document.querySelectorAll("[data-moka]").forEach((section) => observer.observe(section));
  moka.addEventListener("click", () => {
    showMokaMessage();
    setMokaState("tail-wag");
    if (!reducedMotion) moka.animate([{ transform: "translateY(0)" }, { transform: "translateY(-4px) rotate(-1deg)" }, { transform: "translateY(0) rotate(1deg)" }], { duration: 360, easing: "ease-out" });
    setTimeout(() => setMokaState("idle"), 400);
  });
}

function initialize() {
  document.querySelector("#year").textContent = new Date().getFullYear();
  const saved = localStorage.getItem(LANGUAGE_KEY);
  setLanguage(translations[saved] ? saved : "en");
  document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
  initializeMoka();
}

initialize();

