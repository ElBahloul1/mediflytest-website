// All copy on the site is sourced from the Medi Fly company deck.
// Kept in one place so components stay presentational.

export const company = {
  name: "Medi Fly",
  tagline: "Airlines Expert",
  strapline: "Votre partenaire polyvalent en services aux entreprises",
  president: "Nabil Derraji",
  phones: ["+212 661 119 956", "+212 777 057 331"],
  landlines: ["+212 522 983 706", "+212 522 273 197"],
  email: "derrajinabil@gmail.com",
  offices: [
    {
      city: "Rabat",
      address: "Secteur 19, rue Copernicia, Hay Riad",
    },
    {
      city: "Casablanca",
      address: "18, rue Oumaima Sayah, 3ᵉ étage, bur. 9, Q. Racine",
    },
  ],
};

export type Department = {
  code: string; // IATA-style short code, ties the "Airlines Expert" identity together
  name: string;
  summary: string;
  status: "active" | "soon";
};

export const departments: Department[] = [
  {
    code: "NTY",
    name: "Nettoyage",
    summary:
      "Prestations de nettoyage professionnel pour entreprises, collectivités, industries et particuliers, partout au Maroc.",
    status: "active",
  },
  {
    code: "EVT",
    name: "Événementiel",
    summary:
      "Organisation et accompagnement d'événements d'entreprise, pensés avec la même exigence que nos autres départements.",
    status: "soon",
  },
  {
    code: "AER",
    name: "Aérien",
    summary:
      "Expertise aérienne — le cœur historique de Medi Fly, au service des compagnies et acteurs du secteur.",
    status: "soon",
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  points?: string[];
};

export const cleaningServices: Service[] = [
  {
    id: "industriel",
    title: "Nettoyage Industriel",
    description:
      "Des équipements adaptés à l'environnement industriel pour intervenir en toute sécurité, en suivant un protocole et un cahier des charges précis. La propreté optimise la production et améliore l'environnement de travail.",
    points: [
      "Nettoyage des usines, ateliers, chambres froides",
      "Nettoyage et dégraissage des lignes et ateliers de production, des machines-outils",
    ],
  },
  {
    id: "bureaux",
    title: "Nettoyage de bureaux",
    description:
      "Le nettoyage de bureaux ne se résume pas à un coup de balai. Ce sont des normes d'hygiène, des protocoles stricts et des méthodes précises pour garantir la sécurité sanitaire de vos employés — confiées à des professionnels.",
  },
  {
    id: "facades",
    title: "Nettoyage de façades / vitres extérieures",
    description:
      "La façade de votre bâtiment est le premier aperçu qu'en ont vos clients. Grandes surfaces vitrées ou multitude de fenêtres : nos équipes assurent un rendu impeccable, cumulable avec vos autres prestations.",
  },
  {
    id: "chantier",
    title: "Nettoyage fin de chantier",
    description:
      "Toutes les ressources nécessaires pour un nettoyage après rénovation ou après construction, avec de nombreux types d'opérations.",
    points: [
      "Nettoyage et désinfection des appareils sanitaires, lustrage des robinetteries, traitement des remontées de laitance",
      "Nettoyage des murs et dépoussiérage de toutes les pièces et meubles",
      "Enlèvement des résidus de plâtre, de colle et de peinture",
      "Traitement des sols (parquet, carrelage)",
      "Dégraissage, grattage et lavage des vitres et des rebords",
    ],
  },
  {
    id: "desinfection",
    title: "Désinfection",
    description:
      "Dans le cadre d'un système de management de la qualité, une phase de nettoyage et d'aspiration retire les matières organiques, suivie d'une phase de désinfection à l'aide d'un désinfectant — parfois bactéricide — qui élimine les germes, dans le respect des normes et directives.",
  },
  {
    id: "extraction",
    title: "Nettoyage système d'extraction cuisine",
    description:
      "Le mauvais entretien des hottes, filtres et réseaux d'extraction de buées grasses est une cause récurrente d'incendie dans les restaurants. Un entretien mal réalisé génère aussi fumées et odeurs désagréables dans vos locaux.",
  },
];

export const processSteps = [
  {
    title: "Prise de contact",
    description:
      "Vous nous contactez : un expert Medi Fly se déplace rapidement pour évaluer vos besoins sur place.",
  },
  {
    title: "Devis précis",
    description:
      "Nous vous dressons un devis précis, adapté à votre activité et à vos locaux.",
  },
  {
    title: "Plan de prévention",
    description:
      "À chaque démarrage de contrat, un plan de prévention encadre les risques liés à l'activité et garantit la sécurité de nos équipes, de votre personnel et du public.",
  },
  {
    title: "Exécution & suivi",
    description:
      "Une fois le devis accepté, nos équipes formées sur site exécutent les opérations avec minutie, en contrat ou ponctuellement, dans les délais prévus. Des responsables assurent le contrôle qualité et la bonne exécution du cahier des charges.",
  },
];

export const values = [
  { label: "Écoute", text: "du client" },
  { label: "Qualité", text: "suivi permanent des services d'inspection" },
  { label: "Sélection", text: "et formation spécifique du personnel" },
  {
    label: "Gestion",
    text: "rigoureuse des moyens et des ressources humaines",
  },
  { label: "Rationalisation", text: "des techniques et des méthodes" },
  { label: "Flexibilité", text: "au service de vos besoins" },
];

export const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#a-propos", label: "À propos" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#valeurs", label: "Valeurs" },
  { href: "#contact", label: "Contact" },
];
