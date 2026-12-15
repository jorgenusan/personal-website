import type { Lang } from '../i18n/ui';
import type { TimelineItem } from '../types';

type JobText = Pick<TimelineItem, 'period' | 'description' | 'highlights'>;
type Job = Omit<TimelineItem, keyof JobText> & { text: Record<Lang, JobText> };

const jobs: Job[] = [
	{
		id: "waizard",
		title: "Senior Product Engineer & AI Engineer",
		company: "Waizard",
		companyUrl: "https://www.waizard.io/",
		companyLogo: "/companies/waizard.svg",
		technologies: ["Agentic AI", "LLM", "RAG", "LangChain", "TTS", "Python", "FastAPI", "Kafka", "PostgreSQL", "Docker", "k8s", "Azure", "GCloud", "AWS", "MLOps"],
		current: true,
		text: {
			en: {
				period: "Sep 2024 - Present",
				description: "Development and implementation of AI and cloud technology products for start-ups and established companies. Specialised in LLMs and AI applications, as well as scalable cloud infrastructures.",
				highlights: [
					{
						title: "Legal billing automation platform (AI & backend)",
						description: "Core backend and AI engineer on a production platform that automates legal billing and deduction appeals, helping enterprise clients stop losing millions of dollars on unappealed deductions. Designed and built its AI classification service: a hybrid pipeline of deterministic rules, embeddings and LLM classification with structured outputs, resolving ~98% of traffic before any model call. Built ingestion pipelines from multiple e-billing platforms feeding 100K+ invoices and 3M+ billing lines, and led onboardings of 70+ client accounts.",
						featured: true
					},
					{
						title: "LLM chatbots & RAG",
						description: "Multiple LLM chatbots and RAG systems for clients with LangChain and vector databases, including an AI assistant for a Saudi healthcare insurance system where customers query their policy, file claims and check covered hospitals and procedures."
					},
					{
						title: "Flycopi (text-to-speech product)",
						description: "Led the project end to end: built the full AI and backend and shaped product direction with the CEO."
					},
					{
						title: "Cloud migration",
						description: "Migrated ~20 services and several databases from Linode and DigitalOcean to Google Cloud for a leading Saudi company, with live customers, zero data loss and a single weekend cutover."
					}
				]
			},
			es: {
				period: "Sept 2024 - Actualidad",
				description: "Desarrollo e implementación de productos de IA y cloud para startups y empresas establecidas. Especializado en LLMs y aplicaciones de IA, así como en infraestructuras cloud escalables.",
				highlights: [
					{
						title: "Plataforma de automatización de facturación legal (IA y backend)",
						description: "Ingeniero backend y de IA principal en una plataforma en producción que automatiza la facturación legal y la apelación de deducciones, para que grandes empresas dejen de perder millones de dólares en deducciones que no se apelaban. Diseñé y construí su servicio de clasificación con IA: un pipeline híbrido de reglas deterministas, embeddings y clasificación con LLM con salidas estructuradas, que resuelve ~98% del tráfico sin llamar al modelo. Pipelines de ingesta desde varias plataformas de e-billing con más de 100K facturas y 3M de líneas de facturación, y onboardings de más de 70 cuentas de clientes.",
						featured: true
					},
					{
						title: "Chatbots con LLMs y RAG",
						description: "Múltiples chatbots con LLMs y sistemas RAG para clientes con LangChain y bases de datos vectoriales, entre ellos un asistente de IA para un sistema de seguros de salud de Arabia Saudí donde los clientes consultan su póliza, abren reclamaciones y ven los hospitales y operaciones cubiertos."
					},
					{
						title: "Flycopi (producto de text-to-speech)",
						description: "Responsable del proyecto de principio a fin: toda la parte de IA y backend, y la dirección de producto junto al CEO."
					},
					{
						title: "Migración cloud",
						description: "Migración de ~20 servicios y varias bases de datos de Linode y DigitalOcean a Google Cloud para una empresa líder de Arabia Saudí, con clientes en activo, sin pérdida de datos y con un único corte de fin de semana."
					}
				]
			}
		}
	},
	{
		id: "antexia",
		title: "Machine Learning Developer",
		company: "Antexia Technologies S.L. (Indra Group)",
		companyUrl: "https://www.indracompany.com/",
		companyLogo: "/companies/logo.png",
		technologies: ["Computer Vision", "NVIDIA DeepStream", "Video Processing", "Kafka", "Pytorch", "Docker", "MLOps"],
		text: {
			en: {
				period: "Oct 2023 - Sep 2024",
				description: "Head of Visual Analysis (VA) for a real-time drone detection product: owned technology choices and architecture. Real-time video analytics with NVIDIA DeepStream, multi-camera integration, radar data fusion, automatic target tracking and alarms over Kafka."
			},
			es: {
				period: "Oct 2023 - Sept 2024",
				description: "Responsable de Análisis Visual (VA) en un producto de detección de drones en tiempo real: decisiones tecnológicas y arquitectura. Analítica de vídeo en tiempo real con NVIDIA DeepStream, integración de múltiples cámaras, fusión con datos de radar, seguimiento automático de objetivos y alarmas sobre Kafka."
			}
		}
	},
	{
		id: "gradiant",
		title: "Machine Learning Researcher",
		company: "Gradiant",
		companyUrl: "https://gradiant.org/",
		companyLogo: "/companies/Gradiant_logo.png",
		technologies: ["Deep Learning", "Computer Vision", "Pytorch", "APIs", "Docker", "MLOps"],
		text: {
			en: {
				period: "Sep 2021 - Oct 2023",
				description: "Focused on computer vision algorithms, development of detection, classification and segmentation models. Creation of backend and API for model management. Co-owned the internal AI template for training and deploying models, used by ~40 engineers across the area."
			},
			es: {
				period: "Sept 2021 - Oct 2023",
				description: "Centrado en algoritmos de visión por computador: modelos de detección, clasificación y segmentación. Desarrollo del backend y la API para la gestión de modelos. Corresponsable de la plantilla interna de IA para entrenar y desplegar modelos, usada por ~40 ingenieros del área."
			}
		}
	},
	{
		id: "coremain",
		title: "Full Stack Developer",
		company: "Coremain",
		companyUrl: "https://www.coremain.com/",
		companyLogo: "/companies/logo-coremain.png",
		technologies: ["Angular", "TypeScript", ".NET", "Web Development", "APIs"],
		text: {
			en: {
				period: "Apr 2021 - Sep 2021",
				description: "Developed web applications using Angular and TypeScript. Created .NET APIs for data management and process automation, building scalable enterprise solutions."
			},
			es: {
				period: "Abr 2021 - Sept 2021",
				description: "Desarrollo de aplicaciones web con Angular y TypeScript. APIs en .NET para la gestión de datos y la automatización de procesos, creando soluciones empresariales escalables."
			}
		}
	}
];

const forLang = (lang: Lang): TimelineItem[] => jobs.map(({ text, ...job }) => ({ ...job, ...text[lang] }));

export const timelineData: Record<Lang, TimelineItem[]> = {
	en: forLang('en'),
	es: forLang('es')
};
