import cvFile from '../assets/CV_Rakotoarizao_Tiana_Fifaliana.pdf.pdf?url'
import appTextileVideo from '../assets/AppTextile.mp4'
import deliveryVideo from '../assets/AppLivraison.mp4'
import pharmaGestVideo from '../assets/PharmaGest.mp4'

export const cvUrl = cvFile
export const cvFileName = 'CV_Rakotoarizao_Tiana_Fifaliana.pdf'

export type Project = {
  id: string
  name: string
  summary: string
  details: string
  tags: string[]
  github?: string
  accent: string
  video?: string
  previewText?: string
}

export const navItems = [
  { id: 'home', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'stack', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'journey', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
] as const

export const stackGroups = [
  {
    title: 'Front-end',
    note: 'Conception d’interfaces et expériences centrées sur les composants.',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Angular'],
  },
  {
    title: 'Back-end',
    note: 'Logique applicative, API et fondations côté serveur.',
    items: ['Java', 'Spring Boot', 'PHP', 'Laravel', 'Python', 'Django', 'Flask'],
  },
  {
    title: 'Bases de données',
    note: 'Données structurées et raisonnement relationnel.',
    items: ['MySQL', 'Technologies de bases de données relationnelles'],
  },
  {
    title: 'Outils',
    note: 'Environnement de développement quotidien.',
    items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Docker'],
  },
  {
    title: 'Apprentissage automatique & ingénierie des données',
    note: 'Domaines actuellement explorés.',
    items: ['Apprentissage automatique', 'Ingénierie des données'],
  },
  {
    title: 'Cryptographie & motifs de conception',
    note: 'Exploration académique.',
    items: ['Cryptographie', 'Motifs de conception'],
  },
]

export const projects: Project[] = [
  {
    id: 'apptextile',
    name: 'AppTextile',
    summary:
      'Concept d’application lié au textile. Résumé provisoire modifiable — à compléter avec le périmètre et le contexte confirmés.',
    details:
      'Espace provisoire pour les détails du projet AppTextile. Ajoutez ici les objectifs, responsabilités et résultats confirmés sans inventer de fonctionnalités.',
    tags: [],
    accent: 'from-electric/30 via-electric/5 to-transparent',
    video: appTextileVideo,
  },
  {
    id: 'pharmagest',
    name: 'PharmaGest',
    summary:
      'Application de gestion pharmaceutique. Résumé provisoire modifiable en attente des informations confirmées.',
    details:
      'Espace provisoire pour les détails du projet PharmaGest. Documentez les fonctionnalités, le rôle et les choix techniques vérifiés dès qu’ils seront disponibles.',
    tags: [],
    accent: 'from-lilac/14 via-lavender/5 to-transparent',
    video: pharmaGestVideo,
  },
  {
    id: 'delivery-app',
    name: 'Application de livraison',
    summary:
      'Projet d’application de livraison. Résumé provisoire modifiable, à affiner avec des informations validées.',
    details:
      'Espace provisoire pour les détails de l’application de livraison. Remplacez ce texte par les parcours, contributions et résultats confirmés.',
    tags: [],
    accent: 'from-electric/14 via-lavender/5 to-transparent',
    video: deliveryVideo,
  },
  {
    id: 'apprencontre',
    name: 'AppRencontre',
    summary:
      "AppRencontre est un projet d'application dédié aux rencontres en ligne. Il vise à permettre aux utilisateurs de créer leur profil, découvrir d'autres personnes, exprimer leur intérêt et échanger avec les personnes avec lesquelles ils ont une affinité.",
    details:
      "Domaine : Réseau social et rencontres. Technologies : JSP. Objectif : Créer un espace numérique favorisant les rencontres et les échanges entre utilisateurs.",
    tags: ['JSP'],
    accent: 'from-lavender/12 via-electric/5 to-transparent',
    previewText:
      "Domaine : Réseau social et rencontres\nTechnologies : JSP\nObjectif : Créer un espace numérique favorisant les rencontres et les échanges entre utilisateurs.",
  },
  {
    id: 'smartfokontany',
    name: 'SmartFokontany',
    summary:
      "SmartFokontany 2035 est un projet visant à moderniser la gestion administrative des fokontany à Madagascar. La solution facilite les échanges entre les citoyens et l'administration grâce aux signalements, à l'identification numérique par QR code et aux paiements électroniques.",
    details:
      "Domaine : Administration publique et Smart City. Technologies : Node.js, Java/JSP, MySQL. Objectif : Digitaliser les services administratifs et améliorer la communication entre citoyens et responsables locaux.",
    tags: ['Node.js', 'Java/JSP', 'MySQL'],
    accent: 'from-electric/14 via-lavender/5 to-transparent',
    previewText:
      "Domaine : Administration publique et Smart City\nTechnologies : Node.js, Java/JSP, MySQL\nObjectif : Digitaliser les services administratifs et améliorer la communication entre citoyens et responsables locaux.",
  },
  {
    id: 'tantsahaconnect',
    name: 'Tantsaha Connect',
    summary:
      'Tantsaha Connect est une plateforme numérique destinée à accompagner les agriculteurs malgaches dans leurs activités quotidiennes. Elle leur permet d’accéder à des informations agricoles, de consulter un calendrier cultural, de suivre la météo et de recevoir des conseils et alertes pour améliorer leur production.',
    details:
      'Domaine : Agriculture et technologie. Technologies : React, React Native, Node.js, MySQL. Objectif : Faciliter l’accès à l’information agricole et moderniser les pratiques agricoles.',
    tags: ['React', 'React Native', 'Node.js', 'MySQL'],
    accent: 'from-lavender/12 via-electric/5 to-transparent',
    previewText:
      "Domaine : Agriculture et technologie\nTechnologies : React, React Native, Node.js, MySQL\nObjectif : Faciliter l'accès à l'information agricole et moderniser les pratiques agricoles.",
  },
  {
    id: 'reservsalle',
    name: 'ReservSalle',
    summary:
      'ReservSalle est une application web conçue pour faciliter la gestion et la réservation des salles au sein d\'un établissement universitaire. Elle permet de consulter les disponibilités, de réserver des créneaux horaires et de mieux organiser l\'utilisation des espaces.',
    details:
      'Domaine : Éducation et gestion universitaire. Technologies : HTML, CSS, PHP, MySQL. Objectif : Simplifier la réservation des salles et éviter les conflits de planning.',
    tags: ['HTML', 'CSS', 'PHP', 'MySQL'],
    accent: 'from-electric/14 via-lavender/5 to-transparent',
    previewText:
      "Domaine : Éducation et gestion universitaire\nTechnologies : HTML, CSS, PHP, MySQL\nObjectif : Simplifier la réservation des salles et éviter les conflits de planning.",
  },
]



export const journeySteps = [
  {
    level: 'Licence 1',
    period: 'Fondations',
    focus:
      'Bases de l’informatique, Java, PHP, algorithmes et bases de données',
    detail:
      'Acquisition des bases de la logique de programmation, de la pensée structurée et des concepts essentiels de la persistance des données.',
  },
  {
    level: 'Licence 2',
    period: 'Approfondissement',
    focus:
      'Java avancé, Python, réseaux, optimisation d’algorithmes, développement Java/JSP',
    detail:
      'Exploration de systèmes plus complexes, de la résolution de problèmes avec souci des performances et de la conception d’applications en réseau.',
  },
  {
    level: 'Licence 3',
    period: 'Ingénierie',
    focus:
      'Génie logiciel, développement full-stack et mobile, Spring Boot, Laravel, Django/Flask, React, Angular, React Native, Flutter, introduction à l’apprentissage automatique et à l’ingénierie des données',
    detail:
      'Connexion entre architecture, développement produit et explorations émergentes autour des données, dans une pratique d’ingénierie plus large.',
  },
]
