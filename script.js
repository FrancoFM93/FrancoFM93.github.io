const translations = {
  en: {
    meta: { title: "FrancoFM93 | Junior Data Engineer", description: "Portfolio of Franco FernÃ¡ndez Medina, a Junior Data Engineer building reliable data pipelines, data models and analytics systems." },
    a: { skip: "Skip to content", nav: "Primary navigation", language: "Language selector" },
    nav: { work: "WORK", lab: "LAB", soon: "soon", about: "ABOUT" },
    hero: { role: "JUNIOR DATA ENGINEER", location: "Chile | Open to remote and international opportunities.", lead: "I build data pipelines, models and analytics systems.", cta: "SEE MY WORK" },
    about: { label: "ABOUT", p1: "Computer Engineering background.", p2: "Focused on Data Engineering.", p3: "I enjoy building reliable systems that turn raw data into useful information." },
    projects: { kicker: "featured projects", repo: "Repository â†—", more: "More projects and experiments coming..." },
    status: { progress: "IN PROGRESS" },
    job: { title: "Job Market Intelligence Platform", type: "DATA ENGINEERING", desc: "Pipeline that ingests job market API data and loads an dimensional warehouse for analytics.", d1: "Idempotent loading", d2: "Star schema in PostgreSQL", d3: "Dockerized and automatically tested", diagram: "Job market pipeline architecture from API ingestion to PostgreSQL, dimensions, facts and analytics" },
    retail: { type: "ANALYTICS ENGINEERING", desc: "Workflow that turns transactional data into revenue, customer segmentation and business insights.", d1: "Dimensional modeling", d2: "SQL and Pandas for analysis", d3: "Streamlit for exploration", diagram: "Retail dimensional model with customer, product, date and store around sales facts" },
    hazards: { title: "Chile Natural Hazards Intelligence Platform", type: "CLOUD DATA ENGINEERING", desc: "Microsoft Fabric focused platform for processing and analyzing natural hazard data in Chile.", d1: "Lakehouse and Spark exploration", d2: "Streaming ingestion is planned", d3: "Power BI is planned", diagram: "Planned architecture from data sources through Event Hubs and Fabric Lakehouse to Power BI, with Spark transformations", soon: "Repository coming soon", docs: "Docs in progress" },
    learning: { kicker: "currently in the lab", title: "WHAT I'M LEARNING RIGHT NOW", learning: "learning", building: "building", preparing: "preparing", exam: "Exam date", mode: "LEARNING MODE", description: "Notes, roadmaps and resources from what I am currently learning.", cta: "ENTER LAB" },
    stack: { kicker: "technologies I work with", languages: "LANGUAGES", db: "DATA / MODELING", processing: "PROCESSING", cloud: "CLOUD / PLATFORMS", engineering: "ENGINEERING", analytics: "ANALYTICS" },
    software: { title: "SUPPORTING SOFTWARE EXPERIENCE", text: "Experience building web applications, APIs, backend systems and client projects supports my broader engineering perspective." },
    notes: { text: "This lab is always under construction. Thanks for stopping by.", goal: "Build. Learn. Share. Help. Keep shipping. â–®" },
    contact: { title: "CONTACT" }, footer: "Built with HTML, CSS and vanilla JavaScript.",
    moka: { label: "Moka, The Co-Engineer", log1: "taking a break...", log2: "sniffed pipeline", log3: "good data smells nice", home: ["Lab open. I'm Moka."], projects: ["Pipeline inspection in progress..."], about: ["Background check complete."], learning: ["Study session supervised."], stack: ["SQL approved."], contact: ["Maybe send him a message?"] }
  },
  es: {
    meta: { title: "FrancoFM93 | Ingeniero de Datos Junior", description: "Portafolio de Franco FernÃ¡ndez Medina, Ingeniero de Datos Junior que construye pipelines, modelos y sistemas analÃ­ticos confiables." },
    a: { skip: "Saltar al contenido", nav: "NavegaciÃ³n principal", language: "Selector de idioma" },
    nav: { work: "PROYECTOS", lab: "LAB", soon: "pronto", about: "SOBRE MÃ" },
    hero: { role: "INGENIERO DE DATOS JUNIOR", location: "Chile | Disponible para oportunidades remotas e internacionales.", lead: "Construyo pipelines, modelos de datos y sistemas analÃ­ticos.", cta: "VER PROYECTOS" },
    about: { label: "SOBRE MÃ", p1: "FormaciÃ³n en IngenierÃ­a en ComputaciÃ³n.", p2: "Enfocado en IngenierÃ­a de Datos.", p3: "Disfruto construir sistemas confiables que transforman datos crudos en informaciÃ³n Ãºtil." },
    projects: { kicker: "proyectos destacados", repo: "Repositorio â†—", more: "MÃ¡s proyectos y experimentos prÃ³ximamente..." },
    status: { progress: "EN PROGRESO" },
    job: { title: "Plataforma de Inteligencia del Mercado Laboral", type: "INGENIERÃA DE DATOS", desc: "Pipeline que ingiere datos del mercado laboral desde una API y carga un data warehouse dimensional listo para anÃ¡lisis.", d1: "Carga idempotente", d2: "Esquema estrella en PostgreSQL", d3: "Dockerizado y con pruebas automÃ¡ticas", diagram: "Arquitectura desde la API y la ingesta hasta PostgreSQL, dimensiones, hechos y analÃ­tica" },
    retail: { type: "INGENIERÃA ANALÃTICA", desc: "Flujo que transforma datos transaccionales en ingresos, segmentaciÃ³n de clientes e insights de negocio.", d1: "Modelado dimensional", d2: "SQL y Pandas para anÃ¡lisis", d3: "Streamlit para exploraciÃ³n", diagram: "Modelo dimensional retail con cliente, producto, fecha y tienda alrededor de hechos de ventas" },
    hazards: { title: "Plataforma de Inteligencia de Amenazas Naturales de Chile", type: "INGENIERÃA DE DATOS CLOUD", desc: "Plataforma enfocada en Microsoft Fabric para procesar y analizar datos de amenazas naturales en Chile.", d1: "ExploraciÃ³n de Lakehouse y Spark", d2: "La ingesta streaming estÃ¡ planificada", d3: "Power BI estÃ¡ planificado", diagram: "Arquitectura planificada desde fuentes de datos, Event Hubs y Fabric Lakehouse hasta Power BI, con transformaciones Spark", soon: "Repositorio prÃ³ximamente", docs: "DocumentaciÃ³n en progreso" },
    learning: { kicker: "actualmente en el lab", title: "LO QUE ESTOY APRENDIENDO AHORA", learning: "aprendiendo", building: "construyendo", preparing: "preparando", exam: "Fecha del examen", mode: "MODO APRENDIZAJE", description: "Notas, rutas y recursos de lo que estoy aprendiendo actualmente.", cta: "ENTRAR AL LAB" },
    stack: { kicker: "tecnologÃ­as con las que trabajo", languages: "LENGUAJES", db: "DATOS / MODELADO", processing: "PROCESAMIENTO", cloud: "CLOUD / PLATAFORMAS", engineering: "INGENIERÃA", analytics: "ANALÃTICA" },
    software: { title: "EXPERIENCIA COMPLEMENTARIA EN SOFTWARE", text: "La experiencia construyendo aplicaciones web, APIs, sistemas backend y proyectos para clientes complementa mi perspectiva de ingenierÃ­a." },
    notes: { text: "Este laboratorio siempre estÃ¡ en construcciÃ³n. Gracias por visitar.", goal: "Construir. Aprender. Compartir. Ayudar. Seguir avanzando. â–®" },
    contact: { title: "CONTACTO" }, footer: "Construido con HTML, CSS y JavaScript puro.",
    moka: { label: "Moka, La Co-Ingeniera", log1: "tomando un descanso...", log2: "olfateÃ³ el pipeline", log3: "los buenos datos huelen bien", home: ["Laboratorio abierto. Soy Moka."], projects: ["Inspeccionando el pipeline..."], about: ["Antecedentes revisados."], learning: ["SesiÃ³n de estudio supervisada."], stack: ["SQL aprobado."], contact: ["Â¿QuizÃ¡s podrÃ­as escribirle?"] }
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

