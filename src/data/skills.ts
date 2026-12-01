import {
    Cloud,
    Code2,
    Database,
    GitBranch,
    Layers,
    Network,
    Server,
    type LucideIcon,
} from 'lucide-react';

export interface SkillCategory {
    title: 'Backend' | 'Frontend' | 'Database & Data' | 'Big Data' | 'Cloud & DevOps' | 'Conception';
    description: string;
    icon: LucideIcon;
    technologies: string[];
}

export interface ExpertiseDomain {
    number: string;
    title: 'Prompt Engineering' | 'Software Engineering' | 'Big Data' | 'Cloud Computing' | 'Systems & Databases';
    icon: LucideIcon;
    description: string;
}

export const expertiseDomains: ExpertiseDomain[] = [
    {
        number: '01',
        title: 'Prompt Engineering',
        icon: Database,
        description: 'Concevoir des consignes claires, tester les reponses et ameliorer les usages de l IA.',
    },
    {
        number: '02',
        title: 'Software Engineering',
        icon: Code2,
        description: 'Concevoir des applications maintenables, lisibles et adaptees aux besoins.',
    },
    {
        number: '03',
        title: 'Big Data',
        icon: Layers,
        description: 'Explorer les ecosystemes distribues pour traiter des volumes importants.',
    },
    {
        number: '04',
        title: 'Cloud Computing',
        icon: Cloud,
        description: 'Comprendre le deploiement et l exploitation de solutions modernes.',
    },
    {
        number: '05',
        title: 'Systems & Databases',
        icon: Network,
        description: "Modeliser des systemes d'information et organiser leurs donnees.",
    },
];

export const skillCategories: SkillCategory[] = [
    {
        title: 'Backend',
        description: 'APIs, logique serveur et services applicatifs.',
        icon: Server,
        technologies: ['Python', 'Java', 'PHP', 'Laravel', 'Flask', 'Django', 'API REST'],
    },
    {
        title: 'Frontend',
        description: 'Interfaces React modernes, responsives et maintenables.',
        icon: Code2,
        technologies: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
        title: 'Database & Data',
        description: 'Modelisation, SQL et gestion de donnees relationnelles.',
        icon: Database,
        technologies: ['SQL', 'MySQL', 'PostgreSQL', 'Supabase', 'Modelisation de donnees'],
    },
    {
        title: 'Big Data',
        description: 'Bases des architectures distribuees et flux de donnees.',
        icon: Layers,
        technologies: ['Hadoop', 'Spark', 'Kafka'],
    },
    {
        title: 'Cloud & DevOps',
        description: 'Outils de livraison, versioning et environnements cloud.',
        icon: Cloud,
        technologies: ['AWS', 'Docker', 'Linux', 'Git', 'GitHub', 'CI/CD'],
    },
    {
        title: 'Conception',
        description: "Analyse, architecture et conception de systemes d'information.",
        icon: GitBranch,
        technologies: ['UML', 'MERISE', 'Architecture logicielle', "Systemes d'information"],
    },
];
