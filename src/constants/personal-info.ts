import type { Lang } from '../i18n/ui';

export const PERSONAL_INFO = {
  name: "Jorge Núñez Santiago",
  email: "jorge.nusan@gmail.com",
  githubUrl: "https://github.com/jorgenusan",
  linkedinUrl: "https://linkedin.com/in/jorgenusan",
  photoUrl: "/foto_perfil.jpg",
  cvUrl: {
    en: "/jorge_nunez_santiago_cv_en.pdf",
    es: "/jorge_nunez_santiago_cv_es.pdf"
  }
} as const;

export const PERSONAL_TEXT: Record<Lang, { title: string; description: string }> = {
  en: {
    title: "Senior Product Engineer & AI Engineer at Waizard",
    description: "Hi! I'm Jorge, an AI engineer based in Vigo, Spain.\n\nFor 5+ years I've been taking machine learning and LLM systems to production: LLM chatbots and RAG, AI classification pipelines, real-time computer vision and the cloud backends behind them. I like owning projects end to end, from technical decisions to product conversations.\n\nThis year my focus is agentic AI: designing, building and deploying AI agents and LLM-powered systems that run reliably in production."
  },
  es: {
    title: "Senior Product Engineer & AI Engineer en Waizard",
    description: "¡Hola! Soy Jorge, ingeniero de IA en Vigo.\n\nLlevo más de 5 años llevando a producción sistemas de machine learning y LLMs: chatbots y RAG, pipelines de clasificación con IA, visión por computador en tiempo real y los backends cloud que los sostienen. Me gusta llevar los proyectos de principio a fin, desde las decisiones técnicas hasta las conversaciones de producto.\n\nEste año mi foco es la IA agéntica: diseñar, construir y desplegar agentes de IA y sistemas basados en LLMs que funcionen de forma fiable en producción."
  }
};

export const CONTENT_STRINGS = {
  en: {
    // SEO and meta
    pageTitle: "Jorge Núñez Santiago - AI Engineer | LLMs, RAG & Agentic AI",
    metaDescription: "Jorge Núñez Santiago - Senior Product Engineer & AI Engineer. LLMs, RAG, agentic AI, computer vision and production AI systems.",
    keywords: "AI Engineer, LLM Engineer, Agentic AI, AI Agents, RAG, LangChain, Machine Learning, Computer Vision, MLOps, Python, Jorge Núñez Santiago",

    // Section descriptions
    timelineDescription: "My path through AI, machine learning, computer vision and agentic AI",
    projectsDescription: "Products I build and run outside my day job",
    resumeSectionDescription: "Want to know more about my professional background and experience?",

    // Resume specific
    resumeDescription: "My experience building production AI: LLM chatbots and RAG, AI classification pipelines, real-time computer vision and cloud-native backends.",
    experience: "5+ years in AI & ML development",
    expertise: "Agentic AI, LLMs, Computer Vision, MLOps",

    // Contact
    contactTitle: "Let's Connect",
    contactDescription: "Ready to collaborate? I'd love to hear from you and discuss new opportunities."
  },
  es: {
    pageTitle: "Jorge Núñez Santiago - Ingeniero de IA | LLMs, RAG e IA agéntica",
    metaDescription: "Jorge Núñez Santiago - Senior Product Engineer & AI Engineer. LLMs, RAG, IA agéntica, visión por computador y sistemas de IA en producción.",
    keywords: "Ingeniero de IA, AI Engineer, LLM, IA agéntica, agentes de IA, RAG, LangChain, Machine Learning, Visión por computador, MLOps, Python, Jorge Núñez Santiago",

    timelineDescription: "Mi recorrido por la IA, el machine learning, la visión por computador y la IA agéntica",
    projectsDescription: "Productos que construyo y llevo fuera de mi trabajo",
    resumeSectionDescription: "¿Quieres saber más sobre mi trayectoria y experiencia?",

    resumeDescription: "Mi experiencia construyendo IA en producción: chatbots y RAG, pipelines de clasificación con IA, visión por computador en tiempo real y backends cloud-native.",
    experience: "Más de 5 años en desarrollo de IA y ML",
    expertise: "IA agéntica, LLMs, visión por computador, MLOps",

    contactTitle: "Hablemos",
    contactDescription: "¿Colaboramos? Me encantará hablar contigo y conocer nuevas oportunidades."
  }
} as const satisfies Record<Lang, Record<string, string>>;
