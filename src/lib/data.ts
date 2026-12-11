import {
  AppWindow,
  CircleQuestionMark,
  Clock,
  LayoutDashboard,
  Lightbulb,
  ShoppingBag,
  Store,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------
   Catégories (une couleur par catégorie, utilisée par les filtres)
   ------------------------------------------------------------------ */
export const categories = {
  "site-vitrine": { label: "Site vitrine", color: "#3B82F6" },
  "e-commerce": { label: "E-commerce", color: "#10B981" },
  "application-web": { label: "Application web", color: "#8B5CF6" },
  "landing-page": { label: "Landing page", color: "#F59E0B" },
  lms: { label: "LMS", color: "#EC4899" },
  formation: { label: "Formation", color: "#14B8A6" },
  maintenance: { label: "Maintenance", color: "#64748B" },
  design: { label: "Design", color: "#E8531E" },
} as const;

export type CategoryKey = keyof typeof categories;

/* ------------------------------------------------------------------
   Services
   ------------------------------------------------------------------ */
export type Service = {
  slug: string;
  title: string;
  category: CategoryKey;
  icon: LucideIcon;
  description: string;
  features: string[];
  price: string;
};

export const services: Service[] = [
  {
    slug: "site-vitrine",
    title: "Création de sites web vitrines",
    category: "site-vitrine",
    icon: Store,
    description: "Construire une présence professionnelle sur Internet avec un site clair, adapté aux mobiles et orienté vers vos objectifs.",
    features: ["Présentation professionnelle", "Design sur mesure", "Optimisé mobile & SEO"],
    price: "Sur devis",
  },
  {
    slug: "boutique-en-ligne",
    title: "Développement de boutiques en ligne",
    category: "e-commerce",
    icon: ShoppingBag,
    description: "Créer une boutique numérique avec catalogue, commandes et gestion des produits.",
    features: ["Catalogue de produits", "Gestion des commandes", "Administration des produits"],
    price: "Sur devis",
  },
  {
    slug: "application-web",
    title: "Applications web de gestion",
    category: "application-web",
    icon: AppWindow,
    description: "Concevoir des applications adaptées aux besoins d'organisation : tableaux de bord, utilisateurs et suivi des activités.",
    features: ["Tableaux de bord", "Gestion des utilisateurs", "Suivi des activités"],
    price: "Sur devis",
  },
  {
    slug: "digitalisation-processus",
    title: "Digitalisation des processus",
    category: "application-web",
    icon: LayoutDashboard,
    description: "Transformer des opérations manuelles en solutions numériques plus simples et mieux organisées.",
    features: ["Analyse des besoins", "Automatisation des opérations", "Suivi des activités"],
    price: "Sur devis",
  },
  {
    slug: "gestion-bases-donnees",
    title: "Gestion de bases de données",
    category: "application-web",
    icon: Wrench,
    description: "Organiser, structurer et exploiter vos données pour faciliter le suivi de vos activités.",
    features: ["Organisation des données", "Structuration", "Exploitation des informations"],
    price: "Sur devis",
  },
  {
    slug: "accompagnement-numerique",
    title: "Accompagnement numérique",
    category: "application-web",
    icon: Lightbulb,
    description: "Identifier vos besoins numériques et proposer des solutions adaptées à votre organisation.",
    features: ["Identification des besoins", "Conseil sur les solutions", "Plan d'accompagnement"],
    price: "Sur devis",
  },
];

/* ------------------------------------------------------------------
   Projets (portfolio). `cover` est une capture réelle dans /public/projects.
   ------------------------------------------------------------------ */
export type Project = {
  slug: string;
  title: string;
  client: string;
  category: CategoryKey;
  description: string;
  tags: string[];
  url?: string;
  cover?: string;
};

export const projects: Project[] = [
  {
    slug: "elegance-mode",
    title: "ÉLÉGANCE MODE",
    client: "Marque de vêtements",
    category: "site-vitrine",
    description: "Site vitrine élégant présentant l'univers, les collections et la galerie d'une marque de vêtements.",
    tags: ["Site vitrine", "Design responsive", "Identité visuelle"],
    url: "https://elegance-mode-prqdou3m2-armandnougbologni9-lgtm.vercel.app",
  },
  {
    slug: "girl-and-the-goat",
    title: "GIRL & THE GOAT",
    client: "Restaurant",
    category: "site-vitrine",
    description: "Site vitrine éditorial pour un restaurant, avec présentation, menu, galerie, brunch et informations de réservation.",
    tags: ["Restaurant", "Site vitrine", "Expérience utilisateur"],
    url: "https://girlandthegoat-qr4l5qz8i-armandnougbologni9-lgtm.vercel.app",
  },
  {
    slug: "velrix",
    title: "VELRIX",
    client: "Boutique numérique",
    category: "e-commerce",
    description: "Boutique numérique avec une identité visuelle noire et dorée.",
    tags: ["E-commerce", "Interface utilisateur"],
    url: "https://boutique.velrixhub.com",
  },
  {
    slug: "eden-conduite",
    title: "EDEN CONDUITE",
    client: "Auto-école",
    category: "application-web",
    description: "Plateforme de gestion et de présentation d'une auto-école, avec inscription et suivi des candidats.",
    tags: ["Création de site web", "Gestion administrative"],
    url: "https://edeconduite.netlify.app",
  },
  {
    slug: "solution-de-gestion-commerciale",
    title: "Solution de gestion commerciale",
    client: "Commerçants",
    category: "application-web",
    description: "Logiciel destiné aux commerçants pour améliorer le suivi des activités et la gestion commerciale.",
    tags: ["SaaS", "Gestion", "Intelligence commerciale"],
  },
  {
    slug: "armand-store",
    title: "ARMAND STORE",
    client: "Boutique en ligne",
    category: "e-commerce",
    description: "Projet de boutique en ligne avec architecture front-end, backend et base de données.",
    tags: ["PHP", "Base de données", "E-commerce"],
    url: "https://armandstore.netlify.app",
  },
];

/* ------------------------------------------------------------------
   Témoignages — ajoute ici de VRAIS avis clients.
   Tant que la liste est vide, la section est masquée sur l'accueil.
   ------------------------------------------------------------------ */
export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------------------
   Technologies (icônes : https://simpleicons.org)
   ------------------------------------------------------------------ */
export const technologies = [
  { name: "WordPress / Elementor", icon: "wordpress", color: "2EA0D6" },
  { name: "Next.js / React", icon: "react", color: "61DAFB" },
  { name: "Supabase", icon: "supabase", color: "3ECF8E" },
  { name: "Claude Code / IA", icon: "claude", color: "D97757" },
  { name: "Vercel", icon: "vercel", color: "000000" },
  { name: "GitHub", icon: "github", color: "181717" },
] as const;

export function techIconUrl(icon: string, color: string) {
  return `https://cdn.simpleicons.org/${icon}/${color}`;
}

/* ------------------------------------------------------------------
   FAQ
   ------------------------------------------------------------------ */
export const faqs: { icon: LucideIcon; question: string; answer: string }[] = [
  {
    icon: Wallet,
    question: "Combien coûte la création d'un site web ?",
    answer:
      "Chaque projet est unique : le prix dépend du nombre de pages, des fonctionnalités (paiement, réservation, espace membre…) et du niveau de personnalisation. Après un premier échange gratuit, je vous envoie un devis clair et détaillé, sans frais cachés.",
  },
  {
    icon: Clock,
    question: "Combien de temps faut-il pour créer un site ?",
    answer:
      "Comptez en moyenne 1 à 2 semaines pour une landing page, 2 à 4 semaines pour un site vitrine et 4 à 8 semaines pour une boutique ou une application. Vous suivez chaque étape en temps réel depuis votre espace client.",
  },
  {
    icon: LayoutDashboard,
    question: "Est-ce que je pourrai modifier mon site moi-même ?",
    answer:
      "Oui. Je vous livre un site facile à administrer et je vous forme à son utilisation : textes, images, articles, produits. Et si vous préférez déléguer, je propose aussi une formule de maintenance.",
  },
  {
    icon: Lightbulb,
    question: "Je n'ai pas d'idée précise. Pouvez-vous m'aider ?",
    answer:
      "Bien sûr ! C'est même le cas le plus fréquent. Lors de notre premier échange, nous clarifions ensemble vos objectifs, votre cible et le contenu nécessaire. Je vous propose ensuite une structure et une maquette avant tout développement.",
  },
  {
    icon: CircleQuestionMark,
    question: "Comment se passe le paiement ?",
    answer:
      "Le projet démarre après signature du contrat en ligne et versement d'un acompte. Le solde est réglé à la livraison. Les paiements sont possibles par Mobile Money, virement ou carte.",
  },
];
