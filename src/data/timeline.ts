import type { TimelineItem } from '../types';

export const timelineData: TimelineItem[] = [
	{
		id: "waizard",
		title: "Senior Product Engineer & AI Engineer",
		company: "Waizard",
		companyUrl: "https://www.waizard.io/",
		companyLogo: "/companies/waizard.svg",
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
		],
		technologies: ["Agentic AI", "LLM", "RAG", "LangChain", "TTS", "Python", "FastAPI", "Kafka", "PostgreSQL", "Docker", "k8s", "Azure", "GCloud", "AWS", "MLOps"],
		current: true
	},
	{
		id: "antexia",
		title: "Machine Learning Developer",
		company: "Antexia Technologies S.L. (Indra Group)",
		companyUrl: "https://www.indracompany.com/",
		companyLogo: "/companies/logo.png",
		period: "Oct 2023 - Sep 2024",
		description: "Head of Visual Analysis (VA) for a real-time drone detection product: owned technology choices and architecture. Real-time video analytics with NVIDIA DeepStream, multi-camera integration, radar data fusion, automatic target tracking and alarms over Kafka.",
		technologies: ["Computer Vision", "NVIDIA DeepStream", "Video Processing", "Kafka", "Pytorch", "Docker", "MLOps"]
	},
	{
		id: "gradiant",
		title: "Machine Learning Researcher",
		company: "Gradiant",
		companyUrl: "https://gradiant.org/",
		companyLogo: "/companies/Gradiant_logo.png",
		period: "Sep 2021 - Oct 2023",
		description: "Focused on computer vision algorithms, development of detection, classification and segmentation models. Creation of backend and API for model management. Co-owned the internal AI template for training and deploying models, used by ~40 engineers across the area.",
		technologies: ["Deep Learning", "Computer Vision", "Pytorch", "APIs", "Docker", "MLOps"]
	},
	{
		id: "coremain",
		title: "Full Stack Developer",
		company: "Coremain",
		companyUrl: "https://www.coremain.com/",
		companyLogo: "/companies/logo-coremain.png",
		period: "Apr 2021 - Sep 2021",
		description: "Developed web applications using Angular and TypeScript. Created .NET APIs for data management and process automation, building scalable enterprise solutions.",
		technologies: ["Angular", "TypeScript", ".NET", "Web Development", "APIs"]
	}
];