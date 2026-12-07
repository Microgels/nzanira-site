// Tout le texte du site NZANIRA, repris du document « NZANIRA_Contenu_Site_Web_FR_Final ».
// Modifier ici suffit : la mise en page ne change pas.
// Les listes CHIFFRES et PARTENAIRES sont vides tant que les données ne sont pas confirmées (section 16) :
// une fois remplies, leurs blocs apparaissent tout seuls.

export const NOM = 'NZANIRA'

// 1. Page d'accueil
export const ACCUEIL = {
  surtitre: 'Distribution alimentaire · Burundi',
  titre: 'Connecter les agriculteurs du Burundi',
  titreAccent: 'aux marchés.',
  sousTitre: 'Livrer des produits de qualité aux détaillants.',
  intro: 'NZANIRA relie les agriculteurs, les producteurs alimentaires et les détaillants urbains grâce à un réseau technologique de distribution alimentaire et de logistique.',
  paragraphes: [
    'Nous facilitons l’accès des agriculteurs à des marchés fiables et permettons aux détaillants de s’approvisionner en produits agricoles de qualité de manière efficace et pratique.',
    'En connectant directement la production à la demande, NZANIRA contribue à améliorer l’efficacité de la chaîne d’approvisionnement alimentaire, à réduire les pertes après récolte et à rendre les produits alimentaires de qualité plus accessibles aux consommateurs urbains.',
  ],
  approcheTitre: 'Notre approche associe',
  approche: ['Technologie', 'Approvisionnement', 'Agrégation', 'Gestion de la qualité', 'Transport', 'Livraison du dernier kilomètre'],
}

// 2. Notre mission
export const MISSION = {
  titre: 'Notre mission',
  texte: 'Bâtir une chaîne d’approvisionnement alimentaire plus efficace, transparente et fiable au Burundi.',
  engagementsTitre: 'Nous nous engageons à :',
  engagements: [
    'connecter les agriculteurs à des marchés fiables ;',
    'aider les détaillants à accéder à des produits de qualité à des prix justes et transparents ;',
    'améliorer la circulation des produits agricoles des exploitations vers les marchés urbains ;',
    'réduire les pertes inutiles dans la chaîne d’approvisionnement ;',
    'créer des opportunités pour les agriculteurs et les autres acteurs de l’écosystème alimentaire ;',
    'contribuer à un marché agricole plus structuré et durable.',
  ],
}

// 3. Comment fonctionne NZANIRA
export const FONCTIONNEMENT = {
  titre: 'Comment fonctionne NZANIRA',
  intro: 'NZANIRA exploite une plateforme à deux versants qui met en relation l’offre des agriculteurs et des producteurs alimentaires avec la demande des détaillants.',
  etapes: [
    { acteur: 'Agriculteurs', texte: 'Les agriculteurs et producteurs s’inscrivent auprès de NZANIRA.' },
    { acteur: 'NZANIRA', texte: 'NZANIRA évalue la source, les produits et la capacité d’approvisionnement.' },
    { acteur: 'Détaillants', texte: 'Les détaillants communiquent ou passent commande pour les produits dont ils ont besoin.' },
    { acteur: 'NZANIRA', texte: 'NZANIRA coordonne l’approvisionnement, la collecte, la pesée et les contrôles de qualité.' },
    { acteur: 'NZANIRA', texte: 'Les produits sont transportés, manipulés et préparés en vue de la distribution.' },
    { acteur: 'Détaillants', texte: 'Les commandes sont livrées aux détaillants participants.' },
  ],
  conclusion: 'Ce modèle réduit les intermédiaires inutiles et permet d’établir un lien plus clair entre les producteurs et le marché.',
}

// 4. Pour les agriculteurs
export const AGRICULTEURS = {
  titre: 'Pour les agriculteurs',
  intro: 'NZANIRA offre aux agriculteurs un accès plus direct au marché.',
  avantagesTitre: 'Les avantages peuvent inclure :',
  avantages: [
    'Un accès fiable aux acheteurs',
    'Une tarification transparente et clairement communiquée',
    'Une collecte pratique des produits',
    'Des reçus et des registres de transaction',
    'Des informations agronomiques et des conseils agricoles',
    'Un accès potentiel au financement et aux intrants agricoles par l’intermédiaire de partenaires',
    'Une dépendance réduite aux intermédiaires informels',
  ],
  objectif: 'Notre objectif est de permettre aux agriculteurs de se concentrer sur la production et le développement de leur activité, pendant que NZANIRA relie leur production à la demande du marché.',
}

// 5. Inscription des agriculteurs
export const INSCRIPTION = {
  titre: 'Inscription des agriculteurs',
  intro: 'Les agriculteurs souhaitant rejoindre NZANIRA peuvent fournir :',
  champs: ['Nom complet', 'Numéro de téléphone', 'Localisation', 'Superficie de l’exploitation ou du terrain', 'Principaux produits cultivés'],
}

// 6. Pour les détaillants / vendeurs
export const DETAILLANTS = {
  titre: 'Pour les détaillants / vendeurs',
  intro: 'NZANIRA aide les détaillants à s’approvisionner en produits agricoles frais sans avoir à se déplacer sur plusieurs marchés pour trouver des fournisseurs.',
  avantagesTitre: 'Les avantages pour les détaillants peuvent inclure :',
  avantages: [
    'Accès à des produits de qualité',
    'Une tarification compétitive et transparente',
    'Une commande pratique',
    'Une livraison au lieu de résidence du détaillant, selon la zone de service',
    'La traçabilité des produits et des contrôles de sécurité alimentaire renforcés',
    'Un accès potentiel au financement par l’intermédiaire d’institutions partenaires',
  ],
}

// 7. Nos produits — catalogue final, disponibilité et couverture à confirmer avant publication.
export const PRODUITS = {
  titre: 'Nos produits',
  intro: 'Notre gamme de lancement porte sur des produits frais tels que :',
  frais: ['Bananes', 'Pommes de terre', 'Oignons', 'Tomates', 'Choux', 'Mangues', 'Pastèques'],
  plusTard: 'À un stade ultérieur, NZANIRA prévoit d’envisager des produits alimentaires transformés tels que le riz, la farine de maïs, l’huile de cuisson, le lait, le jus, le sucre et les collations.',
  note: 'La disponibilité des produits varie selon la saison et la zone de service.',
}

// 8. Notre réseau logistique
export const LOGISTIQUE = {
  titre: 'Notre réseau logistique',
  intro: 'NZANIRA combine l’approvisionnement, la collecte, la manutention, le transport et la livraison pour acheminer les produits agricoles des producteurs vers les détaillants urbains.',
  objectifsTitre: 'Ce modèle est conçu pour :',
  objectifs: [
    'raccourcir la chaîne d’approvisionnement',
    'améliorer la manutention des produits',
    'coordonner la collecte et la distribution',
    'réduire les pertes évitables après récolte',
    'améliorer l’accès à des produits frais et de qualité garantie',
  ],
  infrastructures: 'Lorsqu’elles sont opérationnellement disponibles, NZANIRA peut utiliser des centres de collecte, des installations de stockage et de conditionnement, des véhicules et d’autres infrastructures logistiques pour soutenir la distribution.',
}

// 9. Sécurité et qualité alimentaires
export const QUALITE = {
  titre: 'Sécurité et qualité alimentaires',
  intro: 'La qualité et la sécurité alimentaire sont au cœur des activités de NZANIRA.',
  texte: 'Nous veillons à maintenir des normes appropriées tout au long de l’approvisionnement, de la collecte, du transport, de la manutention, du stockage et de la livraison.',
  approcheTitre: 'Notre approche comprend :',
  approche: [
    'Des contrôles de qualité aux étapes pertinentes de la chaîne d’approvisionnement',
    'Des pratiques appropriées de manutention et de stockage',
    'La traçabilité des produits lorsque les systèmes le permettent',
    'La formation du personnel à la sécurité alimentaire et à la gestion de la qualité',
    'L’examen continu et l’amélioration des procédures',
    'L’engagement avec les autorités et partenaires concernés',
  ],
}

// 10. De la ferme au détaillant — exemple : les bananes
export const BANANES = {
  titre: 'De la ferme au détaillant',
  sousTitre: 'Exemple : les bananes',
  intro: 'Les bananes illustrent la manière dont NZANIRA peut gérer le parcours des produits frais, de la ferme au détaillant.',
  etapes: [
    ['Récolte', 'Les bananes sont récoltées à un stade de maturité approprié et manipulées avec soin afin de limiter les dommages physiques.'],
    ['Collecte et pesée', 'Les produits sont collectés et pesés afin d’enregistrer les quantités et de garantir des transactions transparentes.'],
    ['Triage et calibrage', 'Les bananes sont inspectées et triées selon des critères de qualité et de taille.'],
    ['Manutention et mûrissement', 'Lorsque cela est applicable, les bananes sont stockées et gérées dans des conditions appropriées afin de favoriser un mûrissement contrôlé.'],
    ['Préparation des commandes', 'Une fois prêtes, les bananes sont préparées selon les commandes des détaillants.'],
    ['Livraison', 'Les produits sont transportés et livrés aux détaillants participants.'],
  ],
  note: 'Les procédures exactes de manutention, de mûrissement, de stockage et de livraison dépendront des installations opérationnelles et du modèle logistique final de NZANIRA.',
}

// 11. Notre impact
export const IMPACT = {
  titre: 'Notre impact',
  intro: 'NZANIRA vise à contribuer à un marché agricole plus efficace au Burundi en améliorant le lien entre producteurs et détaillants.',
  listeTitre: 'L’impact recherché comprend :',
  liste: [
    'Un accès au marché renforcé pour les agriculteurs',
    'Une plus grande transparence dans les transactions',
    'Une efficacité améliorée de la distribution alimentaire',
    'Une réduction des pertes après récolte',
    'Un meilleur accès des détaillants urbains à des produits de qualité',
    'Des opportunités d’emploi et de création de valeur tout au long de la chaîne d’approvisionnement alimentaire',
  ],
}

// Chiffres d'impact : à remplir uniquement avec des données vérifiées, ex. { valeur: '…', libelle: '…' }.
export const CHIFFRES = []

// 12. Partenariats
export const PARTENARIATS = {
  titre: 'Partenariats',
  intro: 'NZANIRA s’efforce de nouer des partenariats qui renforcent l’écosystème agricole et de distribution alimentaire.',
  domainesTitre: 'Les domaines de partenariat potentiels comprennent :',
  domaines: [
    'La vulgarisation agricole et l’appui aux agriculteurs',
    'L’accès aux intrants agricoles',
    'Les services financiers et le crédit',
    'Les services de mobile money et de paiement numérique',
    'La logistique et le transport',
    'La sécurité alimentaire et l’assurance qualité',
    'La technologie',
    'Le développement de marché',
  ],
}

// Partenaires confirmés : à remplir une fois les accords signés, ex. { nom: '…', logo: '/img/partenaires/….svg' }.
export const PARTENAIRES = []

// 13. À propos de NZANIRA
export const APROPOS = {
  titre: 'À propos de NZANIRA',
  annee: '2024',
  paragraphes: [
    'NZANIRA est une entreprise burundaise de distribution alimentaire et de logistique interentreprises (B2B).',
    'Fondée en 2024, l’entreprise utilise la technologie, l’agrégation de marché et la logistique pour relier les producteurs agricoles aux détaillants urbains.',
    'Notre modèle rassemble agriculteurs, producteurs alimentaires, détaillants et opérations logistiques afin de rendre la circulation des produits agricoles plus efficace, transparente et fiable.',
    'En reliant l’offre à la demande du marché, NZANIRA cherche à renforcer l’accès au marché pour les agriculteurs tout en aidant les détaillants à obtenir des produits de qualité de manière pratique.',
  ],
}

// 14. Pourquoi NZANIRA ?
export const POURQUOI = {
  titre: 'Pourquoi NZANIRA ?',
  publics: [
    ['Pour les agriculteurs', 'Un accès plus direct au marché, des transactions transparentes et des opportunités de développement de leur activité.'],
    ['Pour les détaillants', 'Un accès pratique à des produits de qualité, un approvisionnement compétitif et des solutions de livraison.'],
    ['Pour les consommateurs', 'Une chaîne d’approvisionnement renforcée conçue pour améliorer l’accès à une alimentation sûre et de qualité.'],
    ['Pour le Burundi', 'Un marché agricole plus structuré, une efficacité de distribution améliorée et des opportunités de création de valeur et d’emploi.'],
  ],
}


// Versions courtes affichées sur la page (repères visuels). Les textes complets ci-dessus restent la référence.
export const COURT = {
  mission: ['Marchés fiables', 'Prix justes', 'Flux ferme → ville', 'Moins de pertes', 'Opportunités', 'Marché durable'],
  etapes: [
    ['Inscription', 'Agriculteurs'],
    ['Évaluation', 'NZANIRA'],
    ['Commande', 'Détaillants'],
    ['Collecte, pesée, qualité', 'NZANIRA'],
    ['Préparation', 'NZANIRA'],
    ['Livraison', 'Détaillants'],
  ],
  agriculteurs: ['Acheteurs fiables', 'Prix transparents', 'Collecte pratique', 'Reçus de transaction', 'Conseils agricoles', 'Financement et intrants via partenaires', 'Moins d’intermédiaires'],
  detaillants: ['Produits de qualité', 'Prix compétitifs', 'Commande pratique', 'Livraison selon la zone', 'Traçabilité', 'Financement via partenaires'],
  logistique: ['Chaîne plus courte', 'Meilleure manutention', 'Collecte coordonnée', 'Moins de pertes', 'Produits frais'],
  qualite: ['Contrôles qualité', 'Manutention et stockage', 'Traçabilité', 'Personnel formé', 'Amélioration continue', 'Autorités et partenaires'],
  impact: ['Accès au marché', 'Transparence', 'Distribution efficace', 'Moins de pertes', 'Qualité en ville', 'Emplois et valeur'],
  partenariats: ['Vulgarisation agricole', 'Intrants', 'Finance et crédit', 'Mobile money', 'Logistique', 'Qualité alimentaire', 'Technologie', 'Marché'],
  pourquoi: [
    ['Agriculteurs', 'Accès direct au marché'],
    ['Détaillants', 'Qualité livrée'],
    ['Consommateurs', 'Alimentation plus sûre'],
    ['Burundi', 'Marché structuré, emplois'],
  ],
}

// 15. Appels à l'action — chaque bouton ouvre le formulaire avec le bon motif.
export const ACTIONS = [
  { label: 'S’inscrire comme agriculteur', profil: 'agriculteur' },
  { label: 'S’inscrire comme détaillant', profil: 'detaillant' },
  { label: 'Passer une commande', profil: 'commande' },
  { label: 'Devenir partenaire', profil: 'partenaire' },
  { label: 'Contacter NZANIRA', profil: 'contact' },
]

// Motifs du formulaire (section 5 et appels à l'action).
export const PROFILS = [
  { cle: 'agriculteur', label: 'Agriculteur' },
  { cle: 'detaillant', label: 'Détaillant' },
  { cle: 'commande', label: 'Commande' },
  { cle: 'partenaire', label: 'Partenaire' },
  { cle: 'contact', label: 'Contact' },
]

// Ouvre le formulaire sur un motif, depuis n'importe quel bouton de la page.
export const choisirProfil = (profil) => window.dispatchEvent(new CustomEvent('profil', { detail: profil }))
