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
  heroImage?: Partial<Pick<CaseImage, "alt" | "caption">> & { placeholder?: { title: string; spec: string } };
  introImages?: Array<Partial<Pick<CaseImage, "alt" | "caption">> & { placeholder?: { title: string; spec: string } }>;
  introVideos?: Array<Pick<CaseVideo, "caption">>;
  problemImages?: Array<Partial<Pick<CaseImage, "alt" | "caption">> & { placeholder?: { title: string; spec: string } }>;
  steps?: StepTranslation[];
  decisions?: Array<Partial<CaseDecision>>;
  decisionImages?: Array<Partial<Pick<CaseImage, "alt" | "caption">> & { placeholder?: { title: string; spec: string } }>;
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
    subtitle: "Reestructuración de la arquitectura de información de CJ.com y sistema de mega-menú responsive para absorber 3 nuevos pilares de negocio sin saturar la barra superior.",
    role: "Diseñador UI/UX",
    timeline: "3 Meses",
    tools: ["Arquitectura de Información", "Figma", "Prototipado Interactivo", "Design System"],
    headlineResult: "7 dominios de contenido consolidados en 5 rutas principales—escalando 3 nuevas verticales con paridad 1:1 entre desktop y móvil",
    problem:
      "Cuando CJ pasó de una oferta única a 3 nuevos pilares estratégicos de servicio, la navegación lineal anterior colapsó. Enlaces corporativos (Nosotros, Carreras), utilidades (Login, Soporte) y verticales de producto competían al mismo nivel visual—generando desbordes en el header, menús sin salida y cero claridad para compradores con alta intención.",
    context:
      "En un sprint de 3 meses audité el sitemap completo de CJ.com y diseñé un sistema de navegación en dos niveles—equilibrando la descubribilidad de los 3 nuevos pilares con una orientación rápida y predecible en desktop y móvil.",
    steps: [
      {
        phase: "El Reto de AI",
        title: "Destilar una Auditoría de 7 Columnas en 5 Rutas Principales",
        summary:
          "Auditamos cada página actual y entrante en 7 columnas funcionales, separando la intención de compra/producto de los nodos corporativos y de utilidad. Consolidar en 5 ítems principales eliminó la saturación y dio entrada directa a cada nuevo pilar.",
        specNote: "AUDITORÍA 7 COLS → 5 ÍTEMS",
        images: [
          {
            alt: "Blueprint interactivo del menú trazando la auditoría de 7 columnas al header de 2 niveles y drawer móvil",
            caption: "Menu Blueprint — Trazabilidad interactiva de la auditoría legacy al header de 2 niveles y paridad móvil 1:1",
          },
          {
            alt: "Diagrama de sitemap categórico en 7 columnas",
            caption: "Auditoría completa del sitemap en 7 columnas mapeando cada ruta corporativa y de producto",
          },
        ],
      },
      {
        phase: "Sistema Mega-Menú",
        title: "Limitar los Desplegables Modulares a 2 Columnas",
        summary:
          "En lugar de muros de 4 o 5 columnas de enlaces, estructuré el mega-menú sobre una grilla limitada a 2 columnas de contenido (498px)—combinando listas escaneables con descripciones breves y validación de contraste AA/AAA.",
        specNote: "MÁX. 2 COLS · 498PX",
        images: [
          {
            alt: "Especificaciones de estados del mega-menú, tarjetas 221x84px y contraste WCAG AA/AAA",
            caption: "Specs de componentes — Estados default/hover, Grid Module 2×2 y validación de contraste AA/AAA",
          },
          {
            alt: "Mega-menú Platform en 2 columnas abierto sobre página de CJ.com",
            caption: "Platform — Mega-menú modular de 2 columnas sobre header sticky #F4F2EF",
          },
          {
            alt: "Mega-menú Solutions en 2 columnas abierto sobre hero #DBF1FA",
            caption: "Solutions — Desplegable modular sobre el hero #DBF1FA de anunciantes",
          },
          {
            alt: "Mega-menú Partnership en 2 columnas abierto sobre hero de CJ.com",
            caption: "Partnership — Alineación consistente de 498px entre verticales",
          },
        ],
      },
      {
        phase: "Lógica de Interacción",
        title: "Header Sticky Reactivo al Scroll y Separación de Utilidades",
        summary:
          "En páginas largas, el usuario no debe volver arriba para cambiar de pilar o iniciar sesión. Especificamos un header de dos niveles que aísla Login/Soporte en una franja de 23px y pasa de #DBF1FA sobre el hero a #F4F2EF sticky compacto al hacer scroll.",
        specNote: "BARRA 2 NIVELES · STICKY SCROLL",
        images: [
          {
            alt: "Prototipo interactivo de navegación CJ.com con mega-menú desktop, toggle sticky y drawer móvil",
            caption: "Prototipo Interactivo — Prueba el mega-menú en 2 niveles, la transición sticky y el drawer móvil de 375px",
          },
        ],
      },
      {
        phase: "Paridad Móvil",
        title: "Traducir Mega-Menús Hover a un Drawer Progresivo",
        summary:
          "En móvil no podíamos recortar rutas clave. Mapeamos cada grupo del mega-menú desktop 1:1 en un drawer tipo acordeón progresivo—conservando idéntica jerarquía, descripciones de pilares y espaciados 16px/30px en viewports de 375px.",
        specNote: "PARIDAD 1:1 DESKTOP ↔ MÓVIL",
        images: [
          {
            alt: "Redlines de padding del drawer móvil y drawer animado en 375px",
            caption: "Paridad móvil (375px) — Redlines de espaciado en Figma y drawer progresivo en acción",
          },
        ],
      },
    ],
    decisions: [
      {
        title: "Barra en dos niveles (utilidades + descubrimiento) vs. fila única mixta",
        rationale: "Mezclar Login y Soporte junto a las verticales de negocio diluía la conversión principal y saturaba el header de 1440px.",
        outcome: "Aislamos las utilidades en una franja superior delgada, dejando la barra principal exclusiva para las 5 rutas de descubrimiento.",
      },
      {
        title: "Mega-menú de 2 columnas máx. vs. grilla sin límite",
        rationale: "Los desplegables de 4–5 columnas obligan a un escaneo horizontal lento y abruman al comparar 3 pilares nuevos.",
        outcome: "Limitar el contenido a 2 columnas con encabezados claros mantuvo la altura compacta y el escaneo por debajo de 2 segundos.",
      },
      {
        title: "Drawer móvil progresivo 1:1 vs. menú móvil recortado",
        rationale: "Ocultar verticales secundarias en móvil crea callejones sin salida para el tráfico de campañas que llega desde teléfono.",
        outcome: "El drawer en acordeón replicó el árbol completo de AI de desktop sin perder ninguna ruta.",
      },
    ],
    metrics: [
      { value: "+3", label: "Nuevos pilares estratégicos integrados en barra de 5 ítems", spec: "7 COLS → 5 RUTAS" },
      { value: "2 Cols", label: "Límite máximo de columnas evitando saturación del menú", spec: "AI ESCANEABLE" },
      { value: "100%", label: "Paridad de rutas y jerarquía entre desktop y drawer móvil", spec: "375PX ↔ 1440PX" },
    ],
  },

  "torre-remote-hiring": {
    title: "Remote Hiring by Torre",
    eyebrow: "Torre · Branding de Evento y Web Editorial",
    subtitle: "Sistema de marca editorial y landing de un solo CTA para un bootcamp global de contratación remota.",
    role: "Diseñador UI / Visual Senior",
    timeline: "3 Meses",
    tools: ["Figma", "Design Tokens", "UI Editorial", "Arquitectura de Conversión", "Sistema de Marca"],
    headlineResult: "Re-arquitectura editorial pasando de púrpura saturado a un sistema disciplinado con acento #4F1CE8",
    heroImage: {
      alt: "Remote Hiring Bootcamp by Torre — Mockup Hero en Studio Display",
    },
    problem:
      "Tras la pandemia, LinkedIn se saturó de webinars genéricos en azul corporativo—y nuestra primera iteración todo en púrpura seguía compitiendo con la lectura editorial.",
    context:
      "Junto a Product y Marketing Managers posicionamos el bootcamp bilingüe de 3 días (24–26 de julio) como una experiencia formativa de alto nivel—evolucionando hacia un lienzo Warm Cream donde el púrpura de Torre (#4F1CE8) actúa estrictamente como señal de conversión.",
    problemImages: [
      {
        alt: "Comparativa antes y después entre v1 todo púrpura y Versión B editorial Warm Cream con acento Torre Purple",
        caption: "Evolución: v1 todo púrpura (izquierda) → Versión B editorial Warm Cream con disciplina de acento #4F1CE8 (derecha).",
      },
      {
        alt: "Fotografía conceptual de diferenciación de marca y collage editorial",
        placeholder: {
          title: "Diferenciación de Marca · Collage Fotográfico Editorial",
          spec: "1672 × 960 · Fotografía conceptual de silla púrpura y escenas reales de recruiters y candidatos",
        },
      },
    ],
    steps: [
      {
        phase: "Estrategia Visual y Tokens",
        title: "Torre Purple Estrictamente como Señal de Acción",
        summary:
          "Reemplazamos el púrpura de pared a pared por superficies Warm Cream (#F5F0E6) y Charcoal (#181715) con Plus Jakarta Sans. Reservamos el púrpura eléctrico (#4F1CE8 / #3D0DFC) exclusivamente para CTAs primarios, pills activos y lavanda #EFEAFF en 14 variables semánticas.",
        specNote: "14 TOKENS · PLUS JAKARTA SANS · GRILLA 8PT",
        images: [
          {
            alt: "Design System Versión B con 14 variables semánticas de color, escala tipográfica y ritmo 8pt",
            caption: "Fundamentos: 14 variables semánticas de color, escala Plus Jakarta Sans y grilla espacial de 8pt.",
          },
          {
            alt: "Controles interactivos Versión B y módulos reutilizables de página",
            caption: "Controles con estados definidos junto a módulos Track Card, Agenda Row y Metric Bento.",
          },
        ],
      },
      {
        phase: "Arquitectura de Conversión",
        title: "Un Único CTA en Hero e IA Dual-Track",
        summary:
          "Consolidamos tres botones que competían arriba del pliegue en una sola acción ('Save my free seat →'), respaldada por una barra de prueba social en escala de grises (Google, Microsoft, NordVPN, The Guardian) y tarjetas Dual-Track que separan Recruiters y Job Seekers.",
        specNote: "3 CTAS → 1 META · DUAL-TRACK",
        images: [
          {
            alt: "Tarjetas Dual-Track Playbooks separando Recruiters y Candidatos",
            caption: "Tarjetas Dual-Track de igual altura (Recruiters vs. Job Seekers) acompañadas de fotografía editorial.",
          },
          {
            alt: "Bento Grid editorial de valor con tarjetas de resultados en tonos pastel",
            caption: "Bento Grid en tonos pastel traduciendo los aprendizajes del bootcamp en bloques escaneables.",
          },
          {
            alt: "Mockup de estudio en perspectiva Desktop y Mobile",
            placeholder: {
              title: "Mockup en Perspectiva Desktop + Mobile",
              spec: "1672 × 1040 · Composición en ángulo combinando la landing de 1440px con el flujo mobile de 390px",
            },
          },
        ],
      },
      {
        phase: "Agenda Editorial y Speakers",
        title: "Agenda de 3 Días Escaneable y Retratos Cutout",
        summary:
          "Rediseñamos el cronograma denso en una agenda editorial híbrida con tabs por día (Thu 24–Sat 26), sesión en vivo destacada en #4F1CE8 y retratos B&N cutout de speakers sobre bloques pastel.",
        specNote: "3 DÍAS · EN & ES · SISTEMA CUTOUT B&N",
        images: [
          {
            alt: "Agenda editorial interactiva Versión B con cronograma de 3 días y panel de keynote en vivo",
            caption: "Agenda híbrida con tabs por día, filtros por track y foco en la keynote en vivo #4F1CE8.",
          },
          {
            alt: "Grilla de speakers B&N cutout sobre tarjetas pastel editoriales",
            caption: "Retratos cutout B&N unificados sobre bloques pastel editoriales.",
          },
        ],
      },
      {
        phase: "Paridad Mobile y Handoff",
        title: "Mobile-First 390px y Material Autogestionable",
        summary:
          "Llevamos paridad 1:1 de tokens hasta 390px con áreas táctiles de 48px, junto a módulos reutilizables en Figma (Track Card, Agenda Row, Metric Bento) y guías de marca para que marketing produjera 15+ decks de speakers, badges y guías PDF sin fricción.",
        specNote: "PARIDAD 390PX · 15+ DECKS DE SPEAKERS",
        images: [
          {
            alt: "Tira de tres pantallas mobile 390px mostrando Hero, Dual-Track y Agenda",
            caption: "Viewport mobile 390px: captura de registro en hero, tracks apilados y tarjeta de agenda en vivo.",
          },
          {
            alt: "Presentaciones de speakers, badges para LinkedIn y guías PDF del bootcamp",
            placeholder: {
              title: "Colateral del Evento · Decks, Badges y Guías PDF",
              spec: "1672 × 960 · Muestra de 15+ plantillas de slides, credenciales para LinkedIn y workbooks descargables",
            },
          },
        ],
      },
    ],
    decisions: [
      {
        title: "1 único CTA primario en el hero",
        rationale: "Tres botones compitiendo arriba del pliegue diluían la atención y generaban fatiga de decisión.",
        outcome: "Unificamos el hero en un único pill de registro ('Save my free seat →') con metadata clara de fecha y perks.",
      },
      {
        title: "Torre Purple estrictamente como acento (Modo Versión B)",
        rationale: "Los fondos completamente púrpura reducían el confort de lectura en secciones extensas.",
        outcome: "Mantuvimos Warm Cream (#F5F0E6) para legibilidad editorial preservando la identidad de Torre en acciones #4F1CE8.",
      },
      {
        title: "División Dual-Track antes de la agenda",
        rationale: "Recruiters y candidatos necesitaban claridad inmediata sobre su ruta antes de explorar las charlas.",
        outcome: "Ubicamos las tarjetas de Track justo después de la prueba social, eliminando ambigüedad.",
      },
    ],
    decisionImages: [
      {
        alt: "CTA final en Charcoal y Footer elevado en Cream de la Versión B",
        caption: "Tarjeta final de conversión en Charcoal de alto contraste junto a un footer limpio en Cream elevado.",
      },
    ],
    metrics: [
      { value: "2 Rutas", label: "Arquitectura dedicada para Recruiters y Candidatos", spec: "IA DUAL-PATH" },
      { value: "14 Tokens", label: "Variables semánticas en Figma con modo Versión B Purple", spec: "DESIGN SYSTEM" },
      { value: "15+ Decks", label: "Plantillas autogestionables, badges y guías PDF", spec: "HANDOFF MARKETING" },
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
    heroImage: project.heroImage && tr.heroImage
      ? {
          ...project.heroImage,
          alt: tr.heroImage.alt ?? project.heroImage.alt,
          caption: tr.heroImage.caption ?? project.heroImage.caption,
          placeholder: tr.heroImage.placeholder ?? project.heroImage.placeholder,
        }
      : project.heroImage,
    problemImages: project.problemImages?.map((img, i) => {
      const imgTr = tr.problemImages?.[i];
      if (!imgTr) return img;
      return {
        ...img,
        alt: imgTr.alt ?? img.alt,
        caption: imgTr.caption ?? img.caption,
        placeholder: imgTr.placeholder ?? img.placeholder,
      };
    }),
    decisionImages: project.decisionImages?.map((img, i) => {
      const imgTr = tr.decisionImages?.[i];
      if (!imgTr) return img;
      return {
        ...img,
        alt: imgTr.alt ?? img.alt,
        caption: imgTr.caption ?? img.caption,
        placeholder: imgTr.placeholder ?? img.placeholder,
      };
    }),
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
