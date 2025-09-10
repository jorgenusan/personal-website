import type { Project } from '../types';

export const projectsData: Project[] = [
	{
		id: "project-1",
		title: "Cocosuite",
		description: "Collection of tools designed to facilitate the management and manipulation of datasets in COCO format.",
		technologies: ["Python", "Machine learning", "Computer Vision", "Object detection"],
		githubUrl: "https://github.com/jorgenusan/cocosuite"
	},
	{
		id: "project-2", 
		title: "Pydeepcheck",
		description: "pre-commit hook that checks the libraries used in the code and verifies if they appear in the env file, if not, it adds them.",
		technologies: ["Python", "pre-commit", "Conda environment", "pre-commit hook"],
		githubUrl: "https://github.com/jorgenusan/pydepcheck"
	}
];