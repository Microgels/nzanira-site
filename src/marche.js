// Contenu de la plateforme de mise en relation agriculteurs / acheteurs.

export const APP = {
  nom: 'Femmes & Tech', // TODO : nom de l'application
}

export const LIENS = [
  { href: '#comment', label: 'Comment ça marche' },
  { href: '#vendre', label: 'Vendre' },
  { href: '#acheter', label: 'Acheter' },
  { href: '#questions', label: 'Questions' },
]

export const CATEGORIES = ['Céréales', 'Légumineuses', 'Légumes', 'Fruits', 'Tubercules', 'Café & thé', 'Élevage', 'Produits laitiers']

export const QUESTIONS = [
  { q: 'Combien coûte l’inscription ?', r: 'L’inscription est gratuite pour les agriculteurs comme pour les acheteurs.' },
  { q: 'Qui fixe le prix ?', r: 'L’agriculteur affiche son prix dans l’annonce. Le prix final et la livraison se décident ensemble, directement entre vous.' },
  { q: 'Je n’ai pas de smartphone, puis-je vendre ?', r: 'Oui. Un numéro de téléphone suffit pour être contacté. Un proche ou votre coopérative peut publier l’annonce pour vous.' },
  { q: 'Les coopératives peuvent-elles s’inscrire ?', r: 'Oui. Une coopérative ou un groupement peut publier les récoltes de tous ses membres sous un même profil.' },
  { q: 'Comment se passent le paiement et la livraison ?', r: 'Vous les organisez librement avec l’autre partie : paiement en main propre ou mobile money, retrait au champ ou livraison.' },
]

// Choisir le profil dans le formulaire depuis n'importe quel bouton de la page.
export const choisirProfil = (profil) => window.dispatchEvent(new CustomEvent('profil', { detail: profil }))
