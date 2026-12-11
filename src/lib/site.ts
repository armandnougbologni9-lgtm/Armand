/**
 * Configuration centrale du site.
 *
 * ================================================================
 *  À MODIFIER : remplis simplement ce bloc avec TES informations.
 *  Le nom et le prénom se mettent à jour partout (logo, titres,
 *  page À propos, mentions légales…).
 * ================================================================
 */
const PRENOM = "Armand";
const NOM = "NougBOLOGNI";
const EMAIL = "emarmand3@gmail.com";
const TELEPHONE = "0190144700"; // tel qu'affiché sur le site
const WHATSAPP = "2290190144700"; // même numéro, format international sans « + » ni espaces
const VILLE = "Abomey-Calavi, Bénin";
// Ta photo : PNG détouré avec fond transparent, à mettre dans public/images/
const PHOTO = "/images/ma-photo2-crop.png";
const RESEAUX = {
  facebook: "https://www.facebook.com/share/1EtmDk4HTj/",
  instagram: "https://www.instagram.com/",
  linkedin: "https://www.linkedin.com/",
};
/* ================================================================ */

export const site = {
  // Logo texte personnalisé
  brand: { start: PRENOM, end: "N." },
  fullName: `${PRENOM} ${NOM}`,
  firstName: PRENOM,
  role: "Créateur de site web & Analyste en Gestion",
  location: VILLE,
  url: "https://www.exemple.com", // adresse du site une fois en ligne

  title: "Solutions web d'exception + un suivi de projet incomparable",
  description:
    "Je crée votre site ou application de A à Z et vous donne accès à votre propre espace client — suivi en temps réel, contrat en ligne, corrections en un clic.",
  mission: "Transformer vos idées en solutions digitales (sites, applications) qui convertissent.",

  email: EMAIL,
  phone: TELEPHONE,
  whatsapp: WHATSAPP,
  whatsappMessage: "Bonjour, j'ai un projet à discuter.",

  socials: RESEAUX,
  // Profil sur une plateforme freelance (ComeUp, Malt, Fiverr…). Laisser `href` vide pour masquer.
  marketplace: { label: "Mon profil ComeUp", href: "" },

  // Chiffres affichés dans le hero et la bande de statistiques — À REMPLACER par tes vrais chiffres
  stats: { projects: 4, years: 1, clients: 0 },

  photos: { desktop: PHOTO, mobile: PHOTO },

  // Texte de la page « À propos » — À REMPLACER par ton histoire
  about: [
    "Mon parcours se construit autour de deux univers complémentaires : la gestion et la technologie.",
    "Titulaire d'une Licence en Contrôle, Audit et Comptabilité de Gestion, j'ai développé une compréhension des mécanismes organisationnels, financiers et administratifs des entreprises. Mon intérêt pour les technologies m'a progressivement conduit vers la création de sites web et la conception de solutions numériques.",
    "Aujourd'hui, je mets cette double approche au service de projets concrets : digitalisation des activités, développement d'applications web et amélioration des processus de gestion.",
  ],

  copyrightYear: 2026,
} as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
] as const;

export const footerLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const brandName = `${site.brand.start} ${site.brand.end}`;
