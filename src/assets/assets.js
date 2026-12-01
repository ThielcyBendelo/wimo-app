// Chemins des images - fichiers servis depuis le dossier public/
export const projet1 = '/images/projet1.jpg';
export const projet2 = '/images/projet2.png';
export const projet3 = '/images/projet3.jpg';
export const projet4 = '/images/projet4.jpg';
export const projet5 = '/images/projet5.webp';
export const projet6 = '/images/projet6.jpg';
export const predictiveMaintenance = '/images/predictive-maintenance.png';
export const profileImage = '/images/louiscar.jpeg';
export const profile1Image = '/images/louiscar.jpeg';
export const bgImage = '/images/background.jpg';
export const programmationImage = '/images/image.programmation2.jpg';
export const reactLogo = '/images/react.svg';
export const logoImage = '/images/logolouiscar.jpeg';
export const logoImages = '/images/logolouiscar.jpeg';

export const about =
  "Expert en design UX/UI avec une passion pour la création d'expériences utilisateur intuitives et esthétiques. Avec plus de 5 ans d'expérience dans le domaine, j'ai travaillé sur une variété de projets allant des applications mobiles aux plateformes web complexes. Mon approche combine une compréhension approfondie des besoins des utilisateurs avec une expertise technique pour concevoir des interfaces qui sont à la fois fonctionnelles et visuellement attrayantes. Je suis constamment à la recherche de nouvelles tendances en matière de design et de technologies émergentes pour offrir des solutions innovantes à mes clients.";

export const skills = {
  // Conception d'Interface & Design Visuels
  uiDesign: [
    { name: 'Figma Mastery', level: 'Expert' },
    { name: 'Design Systems (Atomes/Molécules)', level: 'Expert' },
    { name: 'Maquettage Haute-Fidélité', level: 'Expert' },
    { name: 'Micro-animations & Prototypes', level: 'Avancé' },
    { name: 'Responsive & Adaptive Design', level: 'Expert' }
  ],

  // Expérience Utilisateur & Stratégie
  uxResearch: [
    { name: 'User Research & Personas', level: 'Expert' },
    { name: 'Architecture de l’information', level: 'Avancé' },
    { name: 'User Flows & Wireframing', level: 'Expert' },
    { name: 'Tests Utilisateurs & Audits UX', level: 'Avancé' },
    { name: 'Accessibilité Web (WCAG)', level: 'Avancé' }
  ],

  // Interaction Tech (Bridge avec les Devs)
  technical: [
    { name: 'Intégration HTML5 / CSS3 (Tailwind)', level: 'Avancé' },
    { name: 'Design Thinking Methodology', level: 'Expert' },
    { name: 'Livrables Developer-Friendly', level: 'Expert' },
    { name: 'Optimisation de performance visuelle', level: 'Avancé' }
  ],

  // Soft Skills & Agence
  management: [
    { name: 'Gestion de projet Agile/Scrum', level: 'Expert' },
    { name: 'Négociation & Client Management', level: 'Avancé' },
    { name: 'Communication Inter-équipes', level: 'Expert' },
    { name: 'Vulgarisation de concepts créatifs', level: 'Expert' }
  ]
};

 

 
  

export const experiences = [
  {
    role: 'Lead UI/UX Designer & Product Strategist',
    company: 'Muamokel Agency',
    year: '2025 - Présent',
    type: 'Full-time',
    description:
      "Direction artistique et conception d'interfaces haute-fidélité. Création de Design Systems scalables et optimisation des parcours utilisateurs (UX) pour des solutions SaaS et e-commerce. Traduction des besoins business en narratifs visuels cohérents et gestion du hand-off technique avec les équipes de développement informatique.",
  },
  {
    role: 'UX Researcher & Interface Specialist',
    company: 'Muamokel Agency',
    year: '2024 - 2025',
    type: 'Full-time',
    description:
      "Audit ergonomique et recherche utilisateur pour minimiser les points de friction. Conception de prototypes interactifs avancés et de wireframes basse-fidélité. Expertise en accessibilité numérique (WCAG) et mise en conformité visuelle pour les infrastructures Cloud et applications métiers critiques.",
  },
  {
    role: 'Infrastructure & System Designer',
    company: 'Mwamokel Agency',
    year: '2023 - 2024',
    type: 'Contract',
    description:
      "Optimisation de l'expérience utilisateur interne par la configuration d'environnements de travail haute performance. Gestion du design de service (Service Design) pour les protocoles de sécurité et maintenance des interfaces d'administration serveurs (Cloud/SaaS).",
  }
];


export const projets = [
  {
    titre: 'Portfolio React',
    description: 'Site personnel pour présenter mes projets et compétences.',
    image: projet1,
    lienDemo: 'https://github.com/ThielcyBendelo',
    lienGithub: 'https://github.com/ThielcyBendelo',
    technologies: ['React', 'Tailwind', 'JavaScript'],
    fonctionnalites: [
      'Design responsive et moderne',
      'Animations fluides avec Framer Motion',
      'Navigation intuitive',
      'Optimisé pour les performances',
    ],
  },
  {
    titre: 'Application Todo',
    description:
      'Gestion de tâches avec React et localStorage pour une productivité optimale.',
    image: projet2,
    lienDemo: 'https://github.com/ThielcyBendelo/todo',
    lienGithub: 'https://github.com/ThielcyBendelo/todo',
    technologies: ['React', 'LocalStorage', 'JavaScript'],
    fonctionnalites: [
      'Ajout et suppression de tâches',
      'Marquage comme terminé',
      'Sauvegarde locale',
      'Interface utilisateur intuitive',
    ],
  },
  {
    titre: 'E-commerce Platform',
    description:
      'Plateforme de commerce électronique moderne et responsive avec gestion complète des produits.',
    image: projet3,
    lienDemo: 'https://github.com/ThielcyBendelo/ecommerce',
    lienGithub: 'https://github.com/ThielcyBendelo/ecommerce',
    technologies: ['React', 'Node.js', 'MongoDB'],
    fonctionnalites: [
      'Catalogue de produits dynamique',
      "Panier d'achat interactif",
      'Gestion des commandes',
      'Système de paiement sécurisé',
    ],
  },
  {
    titre: 'Digital Transformation',
    description:
      'Solution de transformation numérique pour entreprises avec intelligence artificielle intégrée.',
    image: projet4,
    lienDemo: 'https://github.com/ThielcyBendelo/digital-transform',
    lienGithub: 'https://github.com/ThielcyBendelo/digital-transform',
    technologies: ['React', 'Cloud', 'AI'],
    fonctionnalites: [
      'Analyse de données avancée',
      'Tableaux de bord interactifs',
      'Intégration cloud native',
      'Intelligence artificielle',
    ],
  },
  {
    titre: 'Système de Maintenance',
    description:
      'Application de gestion de maintenance préventive avec IoT et surveillance en temps réel.',
    image: predictiveMaintenance,
    lienDemo: 'https://github.com/ThielcyBendelo/maintenance',
    lienGithub: 'https://github.com/ThielcyBendelo/maintenance',
    technologies: ['React', 'Python', 'IoT'],
    fonctionnalites: [
      'Surveillance IoT en temps réel',
      'Maintenance prédictive',
      'Alertes automatiques',
      'Rapports détaillés',
    ],
  },
  {
    titre: 'Formation Tech',
    description:
      "Plateforme d'apprentissage en ligne pour développeurs avec cours interactifs et certifications.",
    image: projet6,
    lienDemo: 'https://github.com/monportfolio/formation',
    lienGithub: 'https://github.com/monportfolio/formation',
    technologies: ['React', 'Express', 'MongoDB'],
    fonctionnalites: [
      'Cours interactifs et vidéos',
      'Système de progression',
      'Certifications en ligne',
      "Communauté d'apprentissage",
    ],
  },
];

export const works = [
  // 'Direction de projet e-commerce multilingue (équipe de 10 développeurs)',
  "Architecture et développement d'API RESTful pour plateforme bancaire",
  'Mise en place de pipeline CI/CD et automatisation des tests',
  "Développement Full Stack de plateforme de gestion d'entreprise (ERP)",
  'Consultation en transformation digitale pour PME',
  // 'Formation et mentorat de développeurs juniors',
];

export const contact = [
  { label: 'Email', link: 'ingebalouiscar@gmail.com' },
  {
    label: 'LinkedIn',
    link: 'https://linkedin.com/in/louiscar-699734222?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  },
  // { label: 'GitHub', link: 'https://github.com/' },
  {
    label: 'Instagram',
    link: 'https://instagram.com/louiscarfernandez?igsh=MjB3ODdzMDI4dGto',
  },
  {
    label: 'Facebook',
    link: 'https://facebook.com/louiscar.fernandez',
  },
  // {
  //   label: 'WhatsApp',
  //   link: 'https://wa.me/',
  // },
];
