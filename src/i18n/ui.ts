export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** Home page path for each language: English at the root, Spanish under /es/. */
export const HOME_PATH: Record<Lang, string> = {
	en: '/',
	es: '/es/',
};

/** Fixed interface text. Content (bio, experience, projects) lives in constants/ and data/. */
export const UI = {
	en: {
		langName: 'English',
		switchTo: 'Ver en español',
		photoAlt: 'Professional photo',
		resumeButton: 'Resume (PDF)',
		sendEmail: 'Send email',
		visitGithub: 'Visit GitHub profile',
		visitLinkedin: 'Visit LinkedIn profile',
		journeyTitle: 'Professional Journey',
		keyProjects: 'Key projects',
		technologies: 'Technologies',
		resumeTitle: 'Resume',
		resumeCardTitle: 'Professional Resume',
		experience: 'Experience',
		expertise: 'Expertise',
		viewResume: 'View Resume',
		downloadPdf: 'Download PDF',
		otherCvPrefix: 'Also available in',
		otherCvLink: 'Spanish (PDF)',
		projectsTitle: 'Featured Projects',
		topics: 'Topics',
		visit: 'Visit',
		viewOnGithub: 'View on GitHub',
		footer: 'Built with passion and precision.',
		crafted: 'Crafted with',
	},
	es: {
		langName: 'Español',
		switchTo: 'View in English',
		photoAlt: 'Foto profesional',
		resumeButton: 'CV (PDF)',
		sendEmail: 'Enviar email',
		visitGithub: 'Ver perfil de GitHub',
		visitLinkedin: 'Ver perfil de LinkedIn',
		journeyTitle: 'Trayectoria profesional',
		keyProjects: 'Proyectos destacados',
		technologies: 'Tecnologías',
		resumeTitle: 'Currículum',
		resumeCardTitle: 'Currículum profesional',
		experience: 'Experiencia',
		expertise: 'Especialidad',
		viewResume: 'Ver CV',
		downloadPdf: 'Descargar PDF',
		otherCvPrefix: 'También disponible en',
		otherCvLink: 'inglés (PDF)',
		projectsTitle: 'Proyectos',
		topics: 'Temas',
		visit: 'Visitar',
		viewOnGithub: 'Ver en GitHub',
		footer: 'Hecho con pasión y precisión.',
		crafted: 'Creado con',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');
