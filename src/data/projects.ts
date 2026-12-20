export interface Project {
    id: 'dataflow360' | 'agrosentinel' | 'edumanager' | 'fixivoire';
    number: string;
    title: string;
    subtitle?: string;
    description: string;
    image: string | null;
    imagePlaceholder?: string;
    technologies: string[];
    achievements?: string[];
    github: string | null;
    demo: string | null;
    category: 'AI' | 'Web' | 'Mobile' | 'Data';
    completion?: number; // Pourcentage de réalisation
}

export const projects: Project[] = [
    {
        id: 'dataflow360',
        number: '01',
        title: 'DataFlow 360 — Supervision temps réel et analytique des ventes (Architecture Lambda)',
        subtitle: 'Big Data · Architecture Lambda · Docker & Cloud',
        description:
            "Plateforme Big Data d'ingestion temps réel et d'analytique batch basée sur une Architecture Lambda complète (Speed Layer, Batch Layer et Serving Layer), déployable en cluster Docker local et en démo interactive cloud.",
        image: '/images/projects/dataflow360.jpg',
        technologies: [
            'Apache Kafka',
            'Apache Spark',
            'Hadoop HDFS',
            'PostgreSQL',
            'Parquet',
            'Docker',
            'Streamlit',
        ],
        achievements: [
            'Speed Layer : ingestion temps réel des transactions JSON via Apache Kafka et écriture atomique en Parquet (Snappy)',
            'Batch Layer : traitement distribué Apache Spark et stockage Hadoop HDFS pour le nettoyage et les agrégations historiques',
            'Serving Layer : tables analytiques pré-calculées sous PostgreSQL pour une consultation BI instantanée',
            'Orchestration complète par Docker Compose (4 services actifs) et tableau de bord interactif Streamlit',
        ],
        github: 'https://github.com/youlsansan123-cloud/DataFlow360-BigData-Lambda',
        demo: import.meta.env.VITE_DATAFLOW360_URL || 'https://dataflow360-bigdata-lambda-drxxupfxqndnyy9eaqtrhp.streamlit.app/',
        category: 'Data',
        completion: 100,
    },
    {
        id: 'agrosentinel',
        number: '02',
        title: 'AgroSentinel',
        subtitle: 'Projet d’hackathon — VIBEATHON CÔTE D’IVOIRE',
        description:
            "Solution basée sur l’Intelligence Artificielle destinée à détecter les maladies des cultures telles que le cacao, la mangue et la tomate. Projet réalisé en équipe dans le cadre d’un hackathon.",
        image: null,
        technologies: ['Python', 'Machine Learning', 'TensorFlow', 'React Native', 'SQLite'],
        achievements: [
            "Collaboration au sein d’une équipe technique",
            "Implémentation de modèles de Deep Learning",
            "Développement de l’application mobile",
            "Optimisation de la reconnaissance d’images",
        ],
        github: null,
        demo: null,
        category: 'AI',
        completion: 75,
    },
    {
        id: 'edumanager',
        number: '03',
        title: 'EduManager',
        subtitle: 'Plateforme de gestion scolaire',
        description:
            'Une solution conçue pour faciliter la gestion des établissements scolaires, des étudiants, des formations et des inscriptions.',
        image: '/images/projects/edumanager.png',
        imagePlaceholder: 'edumanager-capture.png',
        technologies: ['Laravel', 'React', 'TypeScript', 'MySQL', 'REST API'],
        achievements: [
            "Conception de la base de données",
            "Développement de l’API",
            "Gestion des utilisateurs et des inscriptions",
            "Développement de l’interface Web",
            "Intégration des différents modules",
            "Déploiement de l’application",
        ],
        github: null,
        demo: import.meta.env.VITE_EDUMANAGER_URL || 'https://youl.devsphere.ci/edumanager',
        category: 'Web',
        completion: 100,
    },
    {
        id: 'fixivoire',
        number: '04',
        title: 'FixIvoire',
        subtitle: 'Mise en relation clients-prestataires',
        description:
            'Plateforme de mise en relation entre clients et prestataires de services tels que plomberie, livraison, réparation de téléphones, etc.',
        image: null,
        technologies: ['Laravel', 'MySQL', 'JavaScript', 'TypeScript', 'API REST'],
        achievements: [
            "Architecture du système de mise en relation",
            "Développement du backend Laravel",
            "Gestion des géolocalisations",
        ],
        github: null,
        demo: null,
        category: 'Web',
        completion: 45,
    },
];
