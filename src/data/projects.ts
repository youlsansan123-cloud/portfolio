export interface Project {
    id: 'dataflow360' | 'voyaci' | 'klasio' | 'agrosentinel' | 'fixivoire';
    number: string;
    title: string;
    subtitle?: string;
    description: string;
    image: string | null;
    video?: string;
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
        id: 'voyaci',
        number: '02',
        title: "VoyaCI — Plateforme Distribuée de Gestion d'Agences Aériennes",
        subtitle: 'Systèmes Distribués · Java 21 TCP & Next.js 15',
        description:
            "Plateforme distribuée reliant 3 agences aériennes par sockets TCP (Plateau, Cocody, Yamoussoukro) avec passerelle REST Java, interface Web Next.js, gestion de concurrence, tolérance aux pannes et optimisation d'équipages.",
        image: '/images/projects/voyaci.png',
        video: '/videos/demo-voyaci.webm',
        technologies: [
            'Java 21',
            'Sockets TCP',
            'SQLite / JDBC',
            'Next.js 15',
            'React 19',
            'TypeScript',
            'Docker',
        ],
        achievements: [
            "Architecture distribuée 3 nœuds TCP avec relais inter-agences et tolérance aux pannes (mode dégradé)",
            "Verrouillage strict des sièges validé sous charge : 20 requêtes simultanées arbitrées en 27 ms (0 doublon)",
            "Optimiseur combinatoire d'équipages pilotes (contraintes C1–C5 et équité horaire) validé par 25/25 tests d'intégration",
            "Double interface : client lourd Java Swing/Java2D + application Web Next.js 15 déployée sur Vercel",
        ],
        github: 'https://github.com/youlsansan123-cloud/VoyaCI',
        demo: import.meta.env.VITE_VOYACI_URL || 'https://voya-ci-two.vercel.app',
        category: 'Web',
        completion: 100,
    },
    {
        id: 'klasio',
        number: '03',
        title: 'Klasio — Plateforme SaaS Multi-Écoles de Gestion Scolaire',
        subtitle: 'SaaS Multi-Tenant · Laravel 13 & React 19',
        description:
            "Plateforme SaaS multi-tenant tout-en-un permettant aux établissements scolaires de digitaliser la scolarité, les finances (FCFA), la pédagogie, les bulletins PDF et le suivi parents-élèves en temps réel.",
        image: null,
        technologies: ['Laravel 13', 'React 19', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Sanctum', 'DomPDF'],
        achievements: [
            "Architecture multi-tenant strictement isolée (Global Scopes Eloquent, middleware tenant) validée par tests PHPUnit",
            "Gestion complète des rôles et permissions JSON (Super Admin, Direction, Enseignants, Parents, Élèves)",
            "Page vitrine publique dédiée à chaque école (/ecole/:id) et activation sécurisée par codes d’accès parents/élèves",
            "Génération automatique de bulletins & reçus PDF, imports/exports Excel & Word, et Control Tower Super Admin",
            "Interface 100 % responsive (desktop, tablette, mobile) déployée en production sur cPanel",
        ],
        github: null,
        demo: import.meta.env.VITE_KLASIO_URL || 'https://youl.devsphere.ci',
        category: 'Web',
        completion: 100,
    },
    {
        id: 'agrosentinel',
        number: '04',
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
        id: 'fixivoire',
        number: '05',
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
