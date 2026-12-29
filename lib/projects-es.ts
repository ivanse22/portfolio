import type { CaseDecision, CaseImage, CaseMetric, CaseStep, CaseVideo, Project } from "./projects";
import type { Locale } from "./i18n";

type StepTranslation = Partial<Pick<CaseStep, "phase" | "title" | "summary" | "specNote">> & {
  images?: Array<Partial<Pick<CaseImage, "alt" | "caption">> & { placeholder?: { title: string; spec: string } }>;
  videos?: Array<Pick<CaseVideo, "caption">>;
};

type ProjectTranslation = Partial<
  Pick<
    Project,
    | "title"
    | "eyebrow"
    | "subtitle"
    | "clientLabel"
    | "client"
    | "role"
    | "timeline"
    | "tools"
    | "headlineResult"
    | "problem"
    | "context"
  >
> & {
  introImages?: Array<Partial<Pick<CaseImage, "alt" | "caption">> & { placeholder?: { title: string; spec: string } }>;
  introVideos?: Array<Pick<CaseVideo, "caption">>;
  steps?: StepTranslation[];
  decisions?: Array<Partial<CaseDecision>>;
  metrics?: Array<Partial<CaseMetric>>;
};

const PROJECTS_ES: Record<string, ProjectTranslation> = {
  "cj-design-system": {
    title: "CJ Design System & UI Kit",
    subtitle: "De páginas aisladas a una arquitectura atómica multi-equipo con paridad 1:1 entre HubSpot y front-end.",
    role: "Diseñador UI/UX Senior",
    timeline: "8 Meses",
    tools: ["Figma", "Design Tokens", "HubSpot CMS", "Specs React", "Auto-Layout"],
    headlineResult: "Paridad 1:1 entre tokens de Figma y módulos productivos en HubSpot",
    problem:
      "Aunque la Estrategia Creativa definía el alma de la marca, los equipos de ingeniería y marketing sufrían con interfaces fragmentadas entre plantillas de HubSpot CRM y frameworks propios. Publicar una sola landing implicaba ciclos manuales de QA y pérdida de consistencia visual.",
    context:
      "El reto no era estético, sino operativo. Necesitábamos un sistema que hablara el idioma de marca con fluidez mientras se comportaba como código bajo restricciones estrictas de CMS.",
    steps: [
      {
        phase: "Auditoría y Fundamentos",
        title: "El Cambio Atómico",
        summary:
          "Reemplazamos mockups aislados por una base estricta de tokens: paletas semánticas, escalas tipográficas fluidas y una grilla espacial de 8 pt traducida en lógica reutilizable.",
        specNote: "TOKENS: 48 COLOR / 9 TIPO / 11 ESPACIADO",
      },
      {
        phase: "Arquitectura del Sistema",
        title: "Escalabilidad con Variantes y Restricciones",
        summary:
          "Construimos componentes multi-estado en Figma con auto-layout anidado, patrones de slots y matrices estrictas de propiedades para que marketing pudiera armar páginas sin romper las reglas de marca.",
        specNote: "64 COMPONENTES CORE · +240 VARIANTES",
      },
      {
        phase: "Conexión Técnica",
        title: "Alineación entre HubSpot y Frameworks",
        summary:
          "Mapeamos directamente los tokens de Figma con módulos globales de HubSpot y hojas de estilo front-end, eliminando la brecha entre la intención visual y la implementación real.",
        specNote: "PARIDAD 1:1 HUBSPOT CMS ↔ FIGMA",
      },
      {
        phase: "Fuente de Verdad",
        title: "Gobernanza, Specs Do/Don't y Handoff",
        summary:
          "Entregamos una librería de especificaciones anotada con reglas de uso, redlines de espaciado y estados de interacción, permitiendo entregas autónomas entre equipos.",
        specNote: "COBERTURA DOC: 100% MÓDULOS CORE",
      },
    ],
    decisions: [
      {
        title: "Tokens semánticos en lugar de valores hexadecimales crudos",
        rationale: "Marketing necesitaba campañas estacionales sin duplicar ni bifurcar componentes.",
        outcome: "Cambiar tokens de superficie/acento re-estiliza todo un árbol de módulos en minutos.",
      },
      {
        title: "Mapeo de HubSpot guiado por restricciones reales",
        rationale: "Diseñar componentes que ignoran los límites de campos del CMS rompe la entrega a ingeniería.",
        outcome: "Cero componentes rechazados en QA de sprint; la fricción de handoff cayó drásticamente.",
      },
      {
        title: "Redlines embebidos dentro de la documentación",
        rationale: "Las guías en PDF externas quedan desactualizadas la misma semana que se publican.",
        outcome: "Especificaciones vivas dentro de Figma mantuvieron a diseño e ingeniería en la misma versión.",
      },
    ],
    metrics: [
      { value: "1:1", label: "Paridad Figma ↔ HubSpot CMS en módulos core", spec: "SISTEMA DE DISEÑO" },
      { value: "64", label: "Componentes con +240 variantes documentadas", spec: "LIBRERÍA ATÓMICA" },
      { value: "Zero", label: "Brecha de QA por deriva visual en handoff", spec: "ENTREGA" },
    ],
  },

  "mnac-information-architecture": {
    eyebrow: "Brief de Maestría · UOC — Arquitectura de la Información · Matrícula de Honor",
    title: "MNAC — Arquitectura de la Información",
    subtitle:
      "Plataforma educativa mobile-first para estudiantes y docentes de historia del arte: taxonomía en 3 niveles, guía Palau AI y prototipo real en React.",
    clientLabel: "Contexto",
    client: "UOC · Brief Académico",
    role: "Arquitecto de Información y Diseñador UI/UX",
    timeline: "4 Meses",
    tools: ["Card Sorting", "Tree Testing", "Taxonomía", "React + Tailwind", "Figma"],
    headlineResult:
      "Taxonomía en 3 niveles adaptable por rol, guía Palau AI y prototipo vivo en React/Tailwind (Matrícula de Honor)",
    problem:
      "Aunque el MNAC posee una de las colecciones de arte más ricas de Europa —desde murales románicos hasta Modernismo catalán—, su sitio institucional divide el contenido en ocho secciones corporativas, dejando a estudiantes y docentes con fichas técnicas fragmentadas.",
    context:
      "Asignado como brief de diseño por la Universitat Oberta de Catalunya (UOC) en la asignatura Arquitectura de la Información del Máster en Diseño de Interacción y UX (calificado con Matrícula de Honor). El reto pedía estructurar un compañero educativo mobile-first conectado al catálogo oficial del MNAC para estudiantes y profesores de arte, integrando itinerarios temáticos y asistencia en lenguaje natural (Palau AI). Aunque el curso evaluaba estrictamente AI, taxonomía y lógica de navegación, llevé la propuesta más allá hacia una interfaz de alto acabado y un prototipo funcional en React + Tailwind.",
    steps: [
      {
        phase: "Auditoría AI e Inventario Heurístico",
        title: "Mapeando la Complejidad Institucional",
        summary:
          "Auditamos las ocho secciones existentes del MNAC (Visita, Colección, Exposiciones, Fin de Semana, Aprender, Comunidad, El Museo, +MNAC) para detectar cuellos de botella en profundidad y brechas de nomenclatura.",
        specNote: "AUDITORÍA 8 SECCIONES · PROFUNDIDAD: 5 → 3 NIVELES",
      },
      {
        phase: "Card Sorting y Tree Testing",
        title: "Alineación con Modelos Mentales",
        summary:
          "Validamos agrupaciones y taxonomía pedagógica alrededor de los modelos mentales de estudiantes y docentes —reemplazando etiquetas institucionales por exploración intuitiva por periodo, estilo, autor y sala.",
        specNote: "TAXONOMÍA PARA ESTUDIANTES Y DOCENTES",
      },
      {
        phase: "Modelo de Interacción y Wireframing",
        title: "Wayfinding Dual y Palau AI",
        summary:
          "Estructuramos un flujo interactivo de aprendizaje que conecta orientación mobile-first en el museo y rutas temáticas con fichas enriquecidas, transcripciones sincronizadas y preguntas en lenguaje natural (Palau AI).",
        specNote: "WAYFINDING + AI CONVERSACIONAL",
      },
      {
        phase: "Más allá del Brief: Prototipo en Código",
        title: "UI de Alto Acabado y Validación en React + Tailwind",
        summary:
          "Superamos el entregable de wireframes diseñando un sistema visual oscuro de galería y un prototipo funcional en React + Tailwind para validar filtros reales de búsqueda, transcripciones de audio y comportamiento responsive.",
        specNote: "MÁS ALLÁ DEL BRIEF · REACT + TAILWIND CSS",
        videos: [
          { caption: "01 · Entrada Montjuïc y Motion de Apertura" },
          { caption: "02 · Home Hub y Descubrimiento de Colección" },
          { caption: "03 · Menú Lateral Interactivo Multi-Nivel" },
          { caption: "04 · Navegación por Línea de Tiempo Histórica" },
          { caption: "05 · Audioguías y Transcripción en Vivo" },
          { caption: "06 · Detalle de Obra e Interacción Palau AI" },
        ],
      },
    ],
    decisions: [
      {
        title: "Taxonomía educativa conectada al catálogo oficial",
        rationale: "Estudiantes y docentes piensan en periodos históricos, rutas temáticas y preguntas directas, no en departamentos del museo.",
        outcome: "Se unificó exploración, wayfinding por sala y Palau AI conservando enlaces directos a fichas oficiales del MNAC.",
      },
      {
        title: "Llevar un brief de Arquitectura de Información a UI y código vivo",
        rationale: "Aunque el curso solo pedía diagramas de AI, los esquemas estáticos no validan filtrado conversacional ni orientación móvil.",
        outcome: "Se entregó un prototipo funcional en React + Tailwind que validó los flujos reales y obtuvo Matrícula de Honor.",
      },
    ],
    metrics: [
      { value: "Honors", label: "Matrícula de Honor en Arquitectura de la Información (UOC)", spec: "EXCELENCIA ACADÉMICA" },
      { value: "5→3", label: "Niveles de profundidad de navegación simplificados", spec: "ÁRBOL TAXONÓMICO" },
      { value: "React", label: "Prototipo interactivo programado para pruebas de uso", spec: "DOM EN VIVO" },
    ],
  },

  "quadra-fintech-research": {
    eyebrow: "Tesis de Maestría · UOC — Máster en Diseño de Interacción y UX · 2026",
    title: "Quadra — Claridad Financiera Freelance",
    subtitle:
      "Una app móvil financiera que muestra a los freelancers cuánto dinero pueden gastar realmente después de impuestos y seguridad social.",
    clientLabel: "Contexto",
    client: "Tesis de Maestría UOC",
    role: "Investigador UX y Diseñador de Producto",
    timeline: "4 Meses",
    tools: ["Investigación UX", "Card Sorting", "Tree Testing", "Pruebas de Usabilidad", "Figma · Web App"],
    headlineResult:
      "89% de confianza de usuario (SUS adaptado) al convertir ingresos brutos e impuestos en saldo gastable",
    problem:
      "La mayoría de los freelancers no saben cuánto del pago de un cliente es realmente suyo para gastar. Los impuestos y aportes obligatorios están dispersos en portales confusos pensados para contadores, no para trabajadores independientes.",
    context:
      "Desarrollado como mi Tesis de Maestría en la Universitat Oberta de Catalunya (UOC). Diseñé y probé una web app mobile-first para trabajadores independientes en Colombia que transforma cada pago recibido en un número claro: lo que realmente es seguro gastar.",
    introImages: [
      {
        caption: "Resumen conceptual — Transformando ingresos brutos en un único saldo seguro para gastar",
        alt: "El producto en una ecuación: desglose visual interactivo",
      },
      {
        alt: "Pantallas móviles de Quadra: saldo disponible en Home, comparativa anual y desglose de deducciones",
      },
    ],
    introVideos: [
      { caption: "01 · Onboarding e Intro de Marca" },
      { caption: "02 · Home y Saldo Real Disponible" },
      { caption: "03 · Desglose de Ingresos y Deducciones" },
      { caption: "04 · Flujo de Seguridad Social (PILA)" },
      { caption: "05 · Reserva y Proyección de Renta" },
      { caption: "06 · Resumen Anual y Flujo de Caja" },
    ],
    steps: [
      {
        phase: "Descubrimiento e Investigación",
        title: "Entendiendo el Estrés Financiero",
        summary:
          "El estrés principal no era pagar impuestos, sino no saber nunca cuánto del dinero en la cuenta era seguro gastar. Combinando 6 entrevistas y una encuesta a 15 freelancers, mapeamos ciclos de ingreso irregular y ansiedad tributaria en dos personas conductuales (Valentina y Mateo) y un journey completo.",
        specNote: "6 ENTREVISTAS · 15 ENCUESTAS",
        images: [
          {
            caption: "Síntesis de descubrimiento — Puntos de dolor clave antes de entrar a las personas completas",
            alt: "3 hallazgos clave de investigación en Quadra combinando estadísticas y citas reales",
          },
          { caption: "01a · Personas conductuales contrastando flujo variable freelance vs. ingresos fijos" },
          { caption: "01b · Clústeres de afinidad y journey de Valentina señalando picos de ansiedad en pagos y PILA" },
        ],
      },
      {
        phase: "Arquitectura de la Información",
        title: "Organizando Alrededor de Preguntas Reales",
        summary:
          "Los freelancers buscaban naturalmente la seguridad social (PILA) dentro de Ingresos en lugar de un menú tributario separado. Dos card sortings (n=10) y un tree test (n=14) expusieron confusión en los nombres de reserva fiscal, impulsando una reestructuración completa del mapa de sitio antes del diseño UI.",
        specNote: "CARD SORTING (n=10) · TREE TESTING (n=14)",
        images: [
          { caption: "02a · Dendrogramas de card sorting (n=10) mostrando cómo los usuarios agrupan pagos y aportes" },
          { caption: "02b · Heatmaps de primer clic en tree test (n=14) revelando fricción en reservas fiscales" },
          { caption: "02c · Sitemap v1 → v2: jerarquía aplanada de 4 tabs alineada a preguntas cotidianas" },
          { caption: "02d · Flujos principales para consultar saldo gastable real y pagar seguridad social" },
        ],
      },
      {
        phase: "Diseño de Producto y UI",
        title: "Primero un Número Claro",
        summary:
          "Para eliminar el cálculo mental, cada pantalla abre con una cifra: tu disponible real para gastar. Diseñé una web app móvil de alto contraste con vista previa en vivo de deducciones, explicaciones en lenguaje cotidiano dentro del flujo y modo oscuro opcional, dejando la jerga contable bajo demanda.",
        specNote: "WEB APP MÓVIL · LENGUAJE CLARO · MODO OSCURO",
        images: [
          { caption: "03a · Identidad visual de Quadra, paleta semántica lima/oscura y tipografía tabular" },
          { caption: "03b · Interfaz Home v1: saldo disponible real y barra de distribución en primer plano" },
          { caption: "03c · Flujo de registro de pagos con cálculo de deducciones en tiempo real" },
          { caption: "03d · Flujo de onboarding alineando expectativas fiscales y PILA desde el inicio" },
        ],
      },
      {
        phase: "Pruebas de Usabilidad e Iteración",
        title: "Probando, Corrigiendo y Refinando",
        summary:
          "Las pruebas remotas en Maze (n=13) mostraron 100% de éxito al registrar ingresos (6.7/7 de facilidad), pero 0% tomó la ruta esperada para pagar PILA y reportaron densidad en el Home. Esos hallazgos impulsaron la v2: elevar ‘Pagar PILA’ al hero, simplificar la jerarquía y aclarar los textos de reserva.",
        specNote: "PRUEBAS EN MAZE (n=13) · REDISEÑO v1 → v2",
        images: [
          {
            caption: "04a · Resumen visual de las 3 mejoras de mayor impacto v1 → v2",
            alt: "Comparativa anotada v1 vs v2 con 3 pines numerados",
          },
          { caption: "04b · Desempeño de tareas en Maze (n=13) y confianza post-test (89% positivo)" },
          { caption: "04c · Síntesis cualitativa de respuestas abiertas validando claridad financiera" },
        ],
      },
    ],
    decisions: [
      {
        title: "Registro guiado manual vs. conexión bancaria (Open Banking)",
        rationale: "En Colombia, vincular credenciales bancarias personales genera alta desconfianza y fricción regulatoria en el onboarding.",
        outcome: "Se diseñó un registro manual en 2 toques con vista previa instantánea de deducciones, logrando 100% de éxito (6.7/7 de facilidad) sin abandono.",
      },
      {
        title: "PILA dentro de Ingresos vs. módulo tributario separado",
        rationale: "El Card Sorting (n=10) y Tree Testing (n=14) mostraron que los freelancers agrupan la seguridad social con sus pagos, no en menús aislados.",
        outcome: "Se integró el estado de PILA y el CTA directo ‘Pagar PILA’ en el hero del Home y en el desglose de Ingresos.",
      },
      {
        title: "Un único saldo gastable vs. tabla contable completa",
        rationale: "Mostrar bases IBC y topes UVT de entrada abrumaba a perfiles no contables y ocultaba cuánto dinero era realmente seguro gastar.",
        outcome: "Cada pantalla prioriza el disponible neto y deja las fórmulas tributarias bajo demanda (‘Ver desglose’).",
      },
    ],
    metrics: [
      { value: "89%", label: "Se sintió confiado usando la app (nota 5/5, n=13)", spec: "SUS ADAPTADO · CONFIANZA" },
      { value: "6.7/7", label: "Facilidad para registrar ingresos (6.6/7 en PILA)", spec: "FACILIDAD DE TAREA" },
      { value: "100%", label: "Tasa de éxito registrando ingresos (n=13)", spec: "ÉXITO EN MAZE" },
    ],
  },

  "cj-navigation-redesign": {
    title: "Rediseño de Navegación Global CJ",
    subtitle: "Reestructuración de arquitectura de información y sistema de mega-menú responsive para 3 nuevos pilares de negocio.",
    role: "Diseñador UI/UX",
    timeline: "3 Meses",
    tools: ["Arquitectura de Información", "Figma", "Prototipado Interactivo", "Design System"],
    headlineResult: "Mega-menú categórico y drawer móvil escalando en 3 nuevas verticales estratégicas",
    introImages: [
      {
        alt: "Especificación de estados hover del mega-menú y módulo de grilla 2x2",
        caption: "Spec de componentes — Estados default vs. hover y anatomía del Grid Module 2×2",
      },
      {
        alt: "Equipo de CJ colaborando alrededor de un portátil",
        caption: "Alineación transversal entre producto, marca e ingeniería",
      },
    ],
    problem:
      "Con la expansión de CJ hacia 3 nuevos pilares de servicio, la navegación lineal anterior quedó saturada y obsoleta, obligando a los usuarios a adivinar entre enlaces corporativos y flujos de producto.",
    context:
      "Necesitábamos una arquitectura de navegación con alta descubribilidad sin sacrificar claridad visual en desktop y móvil.",
    steps: [
      {
        phase: "El Reto de AI",
        title: "Separar lo Corporativo de la Intención de Uso",
        summary: "Auditamos todo el sitemap y reemplazamos la lista plana por una jerarquía categórica que separa tareas primarias de nodos corporativos.",
        specNote: "REESTRUCTURA DE SITEMAP",
        images: [
          {
            alt: "Diagrama de sitemap categórico en 7 columnas",
            caption: "01 — Auditoría completa del sitemap reorganizada en 7 columnas categóricas",
          },
        ],
      },
      {
        phase: "Sistema Mega-Menú",
        title: "Exploración Visual Guiada",
        summary: "Diseñamos un mega-menú modular en grilla que permite escanear servicios, ecosistemas de aliados y herramientas de un vistazo.",
        specNote: "MEGA-MENÚ MODULAR 12 COLS",
        images: [
          {
            alt: "Especificaciones de medidas y espaciados del mega-menú de dos columnas",
            caption: "02a — Redlines de la tarjeta del mega-menú de 2 columnas (486px, espaciados 31px / 16px)",
          },
          {
            alt: "Estado hover del menú desplegable en desktop sobre el hero",
            caption: "02b — Menú desplegable abierto sobre el hero con jerarquía visual clara",
          },
        ],
      },
      {
        phase: "Lógica de Interacción",
        title: "Comportamiento Sticky Adaptativo",
        summary: "Especificamos un header sticky que adapta su peso visual y contraste al hacer scroll sin obstruir el contenido.",
        specNote: "ESTADOS REACTIVOS AL SCROLL",
        images: [
          {
            alt: "Comportamiento animado de la navegación sticky al hacer scroll en desktop",
            caption: "03a — Navegación sticky adaptativa manteniendo contraste sobre el contenido",
          },
          {
            alt: "Vista animada de las submarcas y pilares de CJ",
            caption: "03b — Exploración guiada de submarcas y pilares dentro de la navegación",
          },
        ],
      },
      {
        phase: "Paridad Móvil",
        title: "Arquitectura de Drawer Jerárquico",
        summary: "Tradujimos el mega-menú desktop a un drawer móvil progresivo manteniendo idéntica jerarquía y escaneabilidad.",
        specNote: "PARIDAD DESKTOP ↔ MÓVIL",
        images: [
          {
            alt: "Acordeón del drawer móvil y redlines de padding en Figma",
            caption: "04a — Estructura en acordeón del drawer móvil y specs de padding (16 / 30 / 30)",
          },
          {
            alt: "iPhone mostrando el drawer móvil de navegación en verde oscuro",
            caption: "04b — Drawer móvil en contexto con el pilar Platform desplegado",
          },
          {
            alt: "Interacción animada del drawer móvil de navegación",
            caption: "04c — Interacción progresiva del drawer móvil entre Partnership y Resources",
          },
        ],
      },
    ],
    decisions: [
      {
        title: "Barra en dos niveles: utilidades + descubrimiento",
        rationale: "Mezclar enlaces de login/soporte con descubrimiento de servicios generaba ruido visual.",
        outcome: "La separación limpia redujo la carga cognitiva inicial al aterrizar.",
      },
      {
        title: "Mega-menú modular limitado a 2 columnas máximo",
        rationale: "Los desplegables con demasiadas columnas saturaban al usuario al comparar los nuevos pilares.",
        outcome: "Limitar la grilla flexible a 2 columnas mantuvo el escaneo rápido e intencional.",
      },
      {
        title: "Paridad 1:1 entre Mega-Menú desktop y Drawer móvil",
        rationale: "En móvil los usuarios necesitaban el mismo acceso a las 3 verticales sin callejones sin salida.",
        outcome: "El drawer progresivo en acordeón preservó la jerarquía completa en pantallas pequeñas.",
      },
    ],
    metrics: [
      { value: "+3", label: "Nuevas verticales integradas sin saturación", spec: "AI ESCALABLE" },
      { value: "100%", label: "Paridad de jerarquía entre mega-menú desktop y móvil", spec: "RESPONSIVE" },
      { value: "3 Meses", label: "De auditoría AI a especificación productiva", spec: "PUBLICADO Q3 2023" },
    ],
  },

  "torre-remote-hiring": {
    title: "Remote Hiring by Torre",
    subtitle: "Sistema visual de alto contraste y experiencia web enfocada en conversión para un bootcamp de talento en LatAm.",
    role: "Diseñador UI / Visual",
    timeline: "3 Meses",
    tools: ["Figma", "Identidad Visual", "UI de Conversión", "Sistema de Landing"],
    headlineResult: "Arquitectura de landing enfocada en conversión e identidad de alto contraste frente a la fatiga de webinars",
    problem:
      "Tras la pandemia, LinkedIn se llenó de webinars genéricos en azul corporativo. Torre necesitaba posicionar su Remote Hiring Bootcamp como una experiencia vibrante e imperdible para líderes de talento en LatAm.",
    context:
      "Trabajamos junto a Product y Marketing Managers para crear un sistema visual distintivo y un flujo de registro enfocado en un único objetivo.",
    steps: [
      {
        phase: "Estrategia Visual",
        title: "Romper el Cliché del Azul Corporativo",
        summary: "Combinamos púrpura eléctrico (#6124DC) con amarillo de alta visibilidad (#FFDD04) y Plus Jakarta Sans, proyectando energía cumpliendo ratios estrictos de contraste.",
        specNote: "CONTRASTE: AAA ALTA VISIBILIDAD",
      },
      {
        phase: "Arquitectura de Conversión",
        title: "Registro Sticky y Prueba Social Progresiva",
        summary: "Mantuvimos el CTA de registro persistente en viewport y secuenciamos credenciales de speakers e insights para resolver objeciones al hacer scroll.",
        specNote: "REGISTRO SIN FRICCIÓN",
      },
    ],
    decisions: [
      {
        title: "Registro persistente en el viewport",
        rationale: "Los usuarios decidían inscribirse a mitad del scroll tras leer los temas de los speakers.",
        outcome: "Cero retroceso de scroll requerido para completar la conversión.",
      },
    ],
    metrics: [
      { value: "LatAm", label: "Despliegue regional para profesionales de talento", spec: "ALCANCE CAMPAÑA" },
      { value: "Sticky", label: "Arquitectura de registro sin retorno de scroll", spec: "UI CONVERSIÓN" },
      { value: "3 Meses", label: "Identidad visual y lanzamiento web de punta a punta", spec: "PUBLICADO" },
    ],
  },
};

export function getLocalizedProject(project: Project, locale: Locale): Project {
  if (locale === "en") return project;
  const tr = PROJECTS_ES[project.slug];
  if (!tr) return project;

  return {
    ...project,
    title: tr.title ?? project.title,
    eyebrow: tr.eyebrow ?? project.eyebrow,
    subtitle: tr.subtitle ?? project.subtitle,
    clientLabel: tr.clientLabel ?? project.clientLabel,
    client: tr.client ?? project.client,
    role: tr.role ?? project.role,
    timeline: tr.timeline ?? project.timeline,
    tools: tr.tools ?? project.tools,
    headlineResult: tr.headlineResult ?? project.headlineResult,
    problem: tr.problem ?? project.problem,
    context: tr.context ?? project.context,
    introImages: project.introImages?.map((img, i) => {
      const imgTr = tr.introImages?.[i];
      if (!imgTr) return img;
      return {
        ...img,
        alt: imgTr.alt ?? img.alt,
        caption: imgTr.caption ?? img.caption,
        placeholder: imgTr.placeholder ?? img.placeholder,
      };
    }),
    introVideos: project.introVideos?.map((v, i) => ({
      ...v,
      caption: tr.introVideos?.[i]?.caption ?? v.caption,
    })),
    steps: project.steps.map((s, i) => {
      const sTr = tr.steps?.[i];
      if (!sTr) return s;
      return {
        ...s,
        phase: sTr.phase ?? s.phase,
        title: sTr.title ?? s.title,
        summary: sTr.summary ?? s.summary,
        specNote: sTr.specNote ?? s.specNote,
        images: s.images?.map((img, j) => {
          const imgTr = sTr.images?.[j];
          if (!imgTr) return img;
          return {
            ...img,
            alt: imgTr.alt ?? img.alt,
            caption: imgTr.caption ?? img.caption,
            placeholder: imgTr.placeholder ?? img.placeholder,
          };
        }),
        videos: s.videos?.map((v, j) => ({
          ...v,
          caption: sTr.videos?.[j]?.caption ?? v.caption,
        })),
      };
    }),
    decisions: project.decisions.map((d, i) => ({
      ...d,
      title: tr.decisions?.[i]?.title ?? d.title,
      rationale: tr.decisions?.[i]?.rationale ?? d.rationale,
      outcome: tr.decisions?.[i]?.outcome ?? d.outcome,
    })),
    metrics: project.metrics.map((m, i) => ({
      ...m,
      value: tr.metrics?.[i]?.value ?? m.value,
      label: tr.metrics?.[i]?.label ?? m.label,
      spec: tr.metrics?.[i]?.spec ?? m.spec,
    })),
  };
}

export function getLocalizedProjects(all: Project[], locale: Locale): Project[] {
  return all.map((p) => getLocalizedProject(p, locale));
}
