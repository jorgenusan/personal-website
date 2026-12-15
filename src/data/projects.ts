import type { Lang } from '../i18n/ui';
import type { Project } from '../types';

const rolda = {
	id: "rolda",
	title: "Rolda",
	technologies: ["SaaS", "B2B", "Web App", "iOS", "Android", "GDPR"],
	websiteUrl: "https://www.rolda.es/",
	imageUrl: "/projects/rolda.png",
	featured: true
};

export const projectsData: Record<Lang, Project[]> = {
	en: [
		{
			...rolda,
			role: "Co-owner",
			description: "SaaS for employee time tracking and attendance for Spanish SMEs. Teams clock in from the web, iOS and Android apps or a shared kiosk tablet, and the business gets the working-hours record required by Spanish labour law, plus absence and holiday management, hours analytics and multi-company accounts for accounting firms."
		}
	],
	es: [
		{
			...rolda,
			role: "Copropietario",
			description: "SaaS de control horario y fichaje para pymes en España. Los equipos fichan desde la web, las apps de iOS y Android o una tablet en modo kiosco, y la empresa tiene el registro de jornada que exige la ley, además de gestión de ausencias y vacaciones, analítica de horas y cuentas multiempresa para gestorías."
		}
	]
};
