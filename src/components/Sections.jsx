import {
  ACCUEIL, ACTIONS, AGRICULTEURS, APROPOS, BANANES, CHIFFRES, COURT, DETAILLANTS, FONCTIONNEMENT, IMPACT, LOGISTIQUE,
  MISSION, NOM, PARTENAIRES, PARTENARIATS, POURQUOI, PRODUITS, QUALITE, choisirProfil,
} from '../contenu'

// Sections 1 à 15 du document NZANIRA, dans l'ordre, cadrées sur nile.ag comme le hero :
// Nunito pour les titres (sarcelle #054b54, 48 px gras), Roboto Flex léger pour le texte, orange #f64928,
// intros centrées avec une ligne orange et la vague, photos aux coins arrondis de 20 px,
// sections grises claires #ebf2f3 en alternance, avantages avec une icône dans un cercle.

const N = "font-['Nunito',system-ui,sans-serif]"
const ANNEE = new Date().getFullYear()
const CONTENU = 'mx-auto max-w-[1290px] px-4 sm:px-[75px] xl:px-0'

const Vague = ({ centre }) => (
  <svg viewBox="0 0 100 30" aria-hidden="true" className={`mt-4 w-[72px] ${centre ? 'mx-auto' : ''}`}>
    <path d="M4 20c14-14 26-14 46-2s32 10 46-4" fill="none" stroke="#f64928" strokeWidth="9" strokeLinecap="round" />
  </svg>
)

const Surtitre = ({ children }) => <p className={`${N} text-base font-bold text-[#f66f50] sm:text-lg`}>{children}</p>

const Titre = ({ children, taille = 'grand', className = '' }) => (
  <h2 className={`${N} text-balance font-bold leading-[1.25] text-[#054b54] ${taille === 'grand' ? 'text-[30px] sm:text-[44px] lg:text-[48px]' : 'text-[26px] sm:text-[32px]'} ${className}`}>{children}</h2>
)

const Texte = ({ children, className = '' }) => <p className={`text-base leading-[1.6] text-[#4b5f63] ${className}`}>{children}</p>

// Intro centrée, comme « Fresh produce marketplace / The most efficient way… » chez Nile.
const Intro = ({ surtitre, titre, texte, vague, children }) => (
  <div className="mx-auto max-w-[760px] text-center">
    {surtitre && <Surtitre>{surtitre}</Surtitre>}
    <Titre className={surtitre ? 'mt-2' : ''}>{titre}</Titre>
    {vague && <Vague centre />}
    {texte && <Texte className="mx-auto mt-5 max-w-[620px]">{texte}</Texte>}
    {children}
  </div>
)

const Bouton = ({ profil, href = '#inscription', children, couleur = 'sarcelle' }) => (
  <a
    href={href}
    onClick={profil ? () => choisirProfil(profil) : undefined}
    className={`${N} inline-block rounded-[60px] px-6 py-2 text-base font-bold leading-6 text-white transition active:translate-y-px ${couleur === 'orange' ? 'bg-[#f64928] hover:bg-[#e03d1d]' : 'bg-[#054b54] hover:bg-[#043b42]'}`}
  >
    {children}
  </a>
)

// Petites icônes au trait, dans un cercle (les puces des listes d'avantages de Nile).
const ICONES = {
  marche: 'M4 9h16l-1 11H5L4 9Zm4 0V7a4 4 0 0 1 8 0v2',
  prix: 'M20 12 12 20l-8-8V4h8l8 8ZM8.5 8.5h.01',
  route: 'M3 17h2l3-10h8l3 10h2M8 17h8M12 7v3m0 3v1',
  pertes: 'M12 3v12m0 0-4-4m4 4 4-4M5 21h14',
  graine: 'M12 21V11m0 0c0-4 3-6 7-6 0 4-3 6-7 6Zm0 3c0-3-2.5-5-6-5 0 3 2.5 5 6 5Z',
  durable: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4',
  camion: 'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01',
  recu: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6',
  conseil: 'M4 5h16v11H9l-5 4V5Zm5 5h6',
  banque: 'M3 10 12 4l9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18',
  chaine: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  qualite: 'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4',
  loupe: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
  stock: 'M3 8l9-5 9 5v8l-9 5-9-5V8Zm0 0 9 5 9-5M12 13v8',
  equipe: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0 0-5M21 20a5 5 0 0 0-4-4.9',
  amelioration: 'M4 18 10 12l4 4 6-8M15 8h5v5',
  poignee: 'M3 12l4-4 4 2 3-3 7 5-6 6-4-2-3 2-5-6Z',
  maison: 'M3 11.5 12 4l9 7.5V20H3v-8.5Z',
  pays: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
}

const Icone = ({ nom }) => (
  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#054b54]/15 bg-[#e4f3f4] text-[#054b54]">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONES[nom]} />
    </svg>
  </span>
)

// Un avantage : icône, titre court en gras, une phrase du document en dessous.
const Avantage = ({ icone, titre, texte, droite }) => (
  <li className={`flex items-start gap-4 ${droite ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
    <Icone nom={icone} />
    <div>
      <p className={`${N} text-base font-bold text-[#054b54]`}>{titre}</p>
      {texte && <Texte className="mt-1 text-[15px]">{texte}</Texte>}
    </div>
  </li>
)

const Photo = ({ src, petit, alt, className = '' }) => (
  <picture>
    {petit && <source media="(max-width: 899px)" srcSet={petit} />}
    <img src={src} alt={alt} loading="lazy" decoding="async" className={`w-full rounded-[20px] object-cover ${className}`} />
  </picture>
)

// 1. Page d'accueil : la grande photo à cheval sur la bande sarcelle, puis l'intro centrée.
export function Accueil() {
  return (
    <section id="accueil" className="bg-white pb-20 sm:pb-[75px]">
      <div className="bg-[linear-gradient(180deg,#054b54_0_50%,#fff_50%)] px-4 sm:px-[75px]">
        <Photo src="/img/nz/hero.webp" petit="/img/nz/hero-960.webp" alt="Un agriculteur porte un régime de bananes sur les collines du Burundi, des caisses prêtes pour la collecte." className="mx-auto aspect-[16/9] max-w-[1290px] sm:aspect-[5/2]" />
      </div>
      <div className={`${CONTENU} mt-14 sm:mt-[75px]`}>
        <Intro surtitre="Distribution alimentaire B2B" titre={ACCUEIL.sousTitre} texte={ACCUEIL.paragraphes[0]}>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Bouton href="#fonctionnement">Comment ça marche</Bouton>
            <Bouton profil="agriculteur" couleur="orange">S’inscrire</Bouton>
          </div>
        </Intro>
      </div>
    </section>
  )
}

// 2. Notre mission : les engagements en deux colonnes, alignés de part et d'autre comme chez Nile.
const ICONES_MISSION = ['marche', 'prix', 'route', 'pertes', 'graine', 'durable']

export function Mission() {
  return (
    <section id="mission" className="bg-white pb-20 sm:pb-[75px]">
      <div className={CONTENU}>
      <div className="rounded-[20px] bg-[#fafafa] px-6 py-14 sm:px-14 sm:py-16">
        <Intro surtitre={MISSION.titre} titre={MISSION.texte} />
        <ul className="mt-12 grid gap-x-16 gap-y-8 sm:grid-cols-2">
          {MISSION.engagements.map((e, i) => (
            <Avantage key={e} icone={ICONES_MISSION[i]} titre={COURT.mission[i]} texte={e.charAt(0).toUpperCase() + e.slice(1).replace(/ ;$|\.$/, '.')} droite={i % 2 === 1} />
          ))}
        </ul>
      </div>
      </div>
    </section>
  )
}

// 3. Comment fonctionne NZANIRA : section grise, titre centré et vague, six étapes en photo.
const PHOTOS_ETAPES = ['agricultrice', 'pesee', 'detaillant', 'tri', 'camion-960', 'livraison'].map((n) => `/img/nz/${n}.webp`)

export function Fonctionnement() {
  return (
    <section id="fonctionnement" className="bg-[#ebf2f3] py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <Intro titre={FONCTIONNEMENT.titre} texte={FONCTIONNEMENT.intro} vague />
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FONCTIONNEMENT.etapes.map((e, i) => (
            <li key={e.texte}>
              <img src={PHOTOS_ETAPES[i]} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
              <div className="mt-5 flex items-center gap-3">
                <span className={`${N} grid size-8 shrink-0 place-items-center rounded-full bg-[#f64928] text-sm font-bold text-white`}>{i + 1}</span>
                <p className={`${N} text-[22px] font-semibold leading-tight text-[#054b54]`}>{COURT.etapes[i][0]}</p>
              </div>
              <Texte className="mt-2 text-[15px]">{e.texte}</Texte>
            </li>
          ))}
        </ol>
        <Texte className="mx-auto mt-14 max-w-[620px] text-center">{FONCTIONNEMENT.conclusion}</Texte>
      </div>
    </section>
  )
}

// 4. Pour les agriculteurs / 6. Pour les détaillants : le panneau de Nile, photo d'un côté, avantages de l'autre.
function Public({ id, fond, surtitre, titre, intro, points, textes, icones, image, alt, inverse, actions }) {
  return (
    <section id={id} className={`${fond} py-20 sm:py-[75px]`}>
      <div className={CONTENU}>
      <div className="grid items-center gap-10 rounded-[20px] bg-white p-4 shadow-[0_4px_24px_rgba(5,75,84,.06)] sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:p-10">
        <img src={image} alt={alt} loading="lazy" decoding="async" className={`aspect-[4/3] w-full rounded-[20px] object-cover lg:aspect-[4/5] ${inverse ? 'lg:order-last' : ''}`} />
        <div className="px-2 pb-4 sm:px-0 sm:pb-0">
          <Surtitre>{surtitre}</Surtitre>
          <Titre taille="moyen" className="mt-2">{titre}</Titre>
          <Texte className="mt-4">{intro}</Texte>
          <ul className="mt-8 grid gap-5">
            {points.map((p, i) => <Avantage key={p} icone={icones[i]} titre={p} texte={textes[i]} />)}
          </ul>
          <div className="mt-9 flex flex-wrap gap-4">{actions}</div>
        </div>
      </div>
      </div>
    </section>
  )
}

export const Agriculteurs = () => (
  <Public
    id="agriculteurs"
    fond="bg-white"
    surtitre={AGRICULTEURS.titre}
    titre="Vendez votre production à des acheteurs fiables"
    intro={AGRICULTEURS.intro}
    points={COURT.agriculteurs}
    textes={AGRICULTEURS.avantages}
    icones={['marche', 'prix', 'camion', 'recu', 'conseil', 'banque', 'chaine']}
    image="/img/nz/agricultrice.webp"
    alt="Une agricultrice dans son champ, une caisse de tomates et de choux dans les bras."
    actions={<Bouton profil="agriculteur" couleur="orange">S’inscrire comme agriculteur</Bouton>}
  />
)

export const Detaillants = () => (
  <Public
    id="detaillants"
    fond="bg-[#ebf2f3]"
    surtitre={DETAILLANTS.titre}
    titre="Des produits frais, sans courir les marchés"
    intro={DETAILLANTS.intro}
    points={COURT.detaillants}
    textes={DETAILLANTS.avantages}
    icones={['qualite', 'prix', 'marche', 'camion', 'loupe', 'banque']}
    image="/img/nz/detaillant.webp"
    alt="Un commerçant dans son épicerie de Bujumbura, entouré de caisses de produits frais."
    inverse
    actions={
      <>
        <Bouton profil="detaillant">S’inscrire comme détaillant</Bouton>
        <Bouton profil="commande" couleur="orange">Passer une commande</Bouton>
      </>
    }
  />
)

// 7. Nos produits : les catégories en cercles, comme « Home to a wide range of inputs categories ».
const IMAGES_PRODUITS = ['bananes', 'pommes-de-terre', 'oignons', 'tomates', 'choux', 'mangues', 'pasteques']

export function Produits() {
  return (
    <section id="produits" className="bg-white py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <Intro surtitre="Gamme de lancement" titre={PRODUITS.titre} texte={PRODUITS.intro.replace(' :', '.')} />
        <ul className="mt-12 grid grid-cols-3 justify-items-center gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
          {PRODUITS.frais.map((c, i) => (
            <li key={c} className="text-center">
              <img src={`/img/nz/p-${IMAGES_PRODUITS[i]}.webp`} alt="" loading="lazy" decoding="async" className="mx-auto size-[88px] rounded-full border-4 border-white object-cover shadow-[0_2px_12px_rgba(5,75,84,.12)] sm:size-[120px]" />
              <p className={`${N} mt-3 text-sm font-semibold text-[#054b54] sm:text-base`}>{c}</p>
            </li>
          ))}
        </ul>
        <Texte className="mx-auto mt-12 max-w-[620px] text-center text-[15px]">{PRODUITS.note} {PRODUITS.plusTard}</Texte>
      </div>
    </section>
  )
}

// 8. Notre réseau logistique : section grise, rangées alternées texte et image (« Direct deliveries / Cross-dock hubs »).
export function Logistique() {
  const rangees = [
    { titre: 'Collecte et pesée', texte: 'Les produits sont collectés et pesés afin d’enregistrer les quantités et de garantir des transactions transparentes.', image: '/img/nz/pesee.webp', alt: 'Un agent pèse un régime de bananes dans un centre de collecte et enregistre le poids sur une tablette.' },
    { titre: 'Transport et livraison', texte: LOGISTIQUE.infrastructures, image: '/img/nz/camion-960.webp', alt: 'Un camion chargé de caisses de produits frais sur une route en terre rouge, entre les collines.' },
  ]
  return (
    <section id="logistique" className="bg-[#ebf2f3] py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <Intro titre={LOGISTIQUE.titre} texte={LOGISTIQUE.intro} vague />
        <div className="mt-14 grid gap-14">
          {rangees.map((r, i) => (
            <div key={r.titre} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
              <img src={r.image} alt={r.alt} loading="lazy" decoding="async" className={`aspect-[16/10] w-full rounded-[20px] object-cover ${i % 2 ? '' : 'lg:order-last'}`} />
              <div>
                <h3 className={`${N} text-[28px] font-semibold text-[#054b54]`}>{r.titre}</h3>
                <Texte className="mt-3 max-w-[480px]">{r.texte}</Texte>
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {LOGISTIQUE.objectifs.map((o, i) => (
            <Avantage key={o} icone={['route', 'stock', 'chaine', 'pertes', 'graine'][i]} titre={COURT.logistique[i]} texte={o.charAt(0).toUpperCase() + o.slice(1) + '.'} />
          ))}
        </ul>
      </div>
    </section>
  )
}

// 9. Sécurité et qualité alimentaires : la photo, puis l'approche en deux colonnes alignées de part et d'autre.
const ICONES_QUALITE = ['qualite', 'stock', 'loupe', 'equipe', 'amelioration', 'poignee']

export function Qualite() {
  return (
    <section id="qualite" className="bg-white py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <Intro surtitre="Sécurité alimentaire" titre={QUALITE.intro} texte={QUALITE.texte} />
        <img src="/img/nz/tri.webp" alt="Des mains trient des tomates par calibre dans des caisses en bois." loading="lazy" decoding="async" className="mx-auto mt-12 aspect-[16/9] w-full max-w-[860px] rounded-[20px] object-cover sm:aspect-[21/9]" />
        <ul className="mx-auto mt-12 grid max-w-[1080px] gap-x-16 gap-y-8 sm:grid-cols-2">
          {QUALITE.approche.map((a, i) => (
            <Avantage key={a} icone={ICONES_QUALITE[i]} titre={COURT.qualite[i]} texte={a + '.'} droite={i % 2 === 1} />
          ))}
        </ul>
      </div>
    </section>
  )
}

// 10. De la ferme au détaillant : la banane mûrit d'étape en étape, du vert au jaune.
const MATURITE = ['#3f7d3a', '#6a9a35', '#9cb432', '#c9c92c', '#e8d523', '#f9e000']

export function Bananes() {
  return (
    <section id="parcours" className="bg-[#fafafa] py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <Intro surtitre={BANANES.sousTitre} titre={BANANES.titre} texte={BANANES.intro} />
        <ol className="relative mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          <span aria-hidden="true" className="absolute top-[19px] right-[8%] left-[8%] hidden h-1 rounded-full bg-[linear-gradient(90deg,#3f7d3a,#f9e000)] lg:block" />
          {BANANES.etapes.map(([t, d], i) => (
            <li key={t} className="relative">
              <span aria-hidden="true" className="relative block size-10 rounded-full border-4 border-[#fafafa]" style={{ background: MATURITE[i] }} />
              <p className={`${N} mt-4 text-lg font-bold leading-tight text-[#054b54]`}>{t}</p>
              <Texte className="mt-2 text-sm">{d}</Texte>
            </li>
          ))}
        </ol>
        <Texte className="mx-auto mt-12 max-w-[700px] text-center text-sm">{BANANES.note}</Texte>
      </div>
    </section>
  )
}

// 11. Notre impact, comme la rangée de chiffres orange de Nile. Les chiffres n'apparaissent que s'ils sont confirmés.
export function Impact() {
  return (
    <section id="impact" className="bg-white py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <div className="mx-auto max-w-[620px] text-center">
          <Titre taille="moyen">{IMPACT.titre}</Titre>
          <Texte className="mt-4">{IMPACT.intro}</Texte>
        </div>
        {CHIFFRES.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {CHIFFRES.map((c) => (
              <div key={c.libelle}>
                <dd className={`${N} text-[48px] font-normal leading-none text-[#f64928]`}>{c.valeur}</dd>
                <dt className="mt-3 text-sm text-[#4b5f63]">{c.libelle}</dt>
              </div>
            ))}
          </dl>
        )}
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {IMPACT.liste.map((l, i) => (
            <li key={l} className="border-t-2 border-[#f64928] pt-5">
              <p className={`${N} text-[26px] font-semibold leading-tight text-[#f64928]`}>{COURT.impact[i]}</p>
              <Texte className="mt-2 text-[15px]">{l}.</Texte>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// 12. Partenariats : la rangée « Our partners » de Nile ; les logos apparaissent une fois les accords confirmés.
export function Partenariats() {
  return (
    <section id="partenariats" className="bg-[#ebf2f3] py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <Intro titre={PARTENARIATS.titre} texte={PARTENARIATS.intro} vague>
          <div className="mt-8">
            <Bouton profil="partenaire" couleur="orange">Devenir partenaire</Bouton>
          </div>
        </Intro>
        {PARTENAIRES.length > 0 && (
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
            {PARTENAIRES.map((p) => (
              <li key={p.nom}>{p.logo ? <img src={p.logo} alt={p.nom} className="h-10 w-auto" /> : <span className={`${N} text-xl font-bold text-[#054b54]`}>{p.nom}</span>}</li>
            ))}
          </ul>
        )}
        <p className={`${N} mt-12 text-center text-sm font-semibold text-[#30525c]`}>{PARTENARIATS.domainesTitre}</p>
        <ul className="mx-auto mt-6 grid max-w-[1080px] gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {PARTENARIATS.domaines.map((d) => (
            <li key={d} className="rounded-[20px] bg-white px-5 py-4 text-center text-[15px] leading-snug text-[#30525c]">{d}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// 13. À propos : « Learn more about us » de Nile, titre à gauche avec la vague, trois cartes photo.
export function APropos() {
  const cartes = [
    { titre: 'Notre mission', href: '#mission', image: '/img/nz/agricultrice.webp' },
    { titre: 'Comment ça marche', href: '#fonctionnement', image: '/img/nz/pesee.webp' },
    { titre: `Contacter ${NOM}`, href: '#inscription', profil: 'contact', image: '/img/nz/livraison.webp' },
  ]
  return (
    <section id="apropos" className="bg-white py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Titre>{APROPOS.titre}</Titre>
            <Vague />
            <Texte className="mt-5 max-w-[640px]">{APROPOS.paragraphes[0]} {APROPOS.paragraphes[1]}</Texte>
          </div>
          <p className={`${N} text-[#054b54] lg:text-right`}>
            <span className="text-lg font-semibold">Fondée en </span>
            <span className="text-[64px] font-bold leading-none text-[#f64928]">{APROPOS.annee}</span>
          </p>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {cartes.map((c) => (
            <li key={c.titre}>
              <a href={c.href} onClick={c.profil ? () => choisirProfil(c.profil) : undefined} className="group relative block overflow-hidden rounded-[20px]">
                <img src={c.image} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-5 pt-12 pb-4 text-white">
                  <span className={`${N} block text-base font-bold`}>{c.titre}</span>
                  <span className="mt-0.5 block text-sm text-white/85">Découvrir ›</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// 14. Pourquoi NZANIRA ? Quatre publics, une icône chacun.
export function Pourquoi() {
  return (
    <section id="pourquoi" className="bg-[#fafafa] py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <Intro titre={POURQUOI.titre} vague />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {POURQUOI.publics.map(([t, d], i) => (
            <li key={t} className="rounded-[20px] bg-white p-6">
              <Icone nom={['graine', 'marche', 'maison', 'pays'][i]} />
              <p className={`${N} mt-4 text-lg font-bold text-[#054b54]`}>{t}</p>
              <Texte className="mt-2 text-[15px]">{d}</Texte>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// 15. Appels à l'action : le bandeau final de Nile, sarcelle avec un arc orange et la photo à droite.
export function Actions() {
  const [principal, ...autres] = ACTIONS
  return (
    <section id="actions" className="bg-white py-20 sm:py-[75px]">
      <div className={CONTENU}>
        <div className="relative grid overflow-hidden rounded-[20px] bg-[#054b54] lg:grid-cols-[1.2fr_1fr]">
          <div className="relative z-10 px-6 py-12 sm:px-14 sm:py-16">
            <h2 className={`${N} text-[32px] font-semibold leading-tight text-white sm:text-[40px]`}>Rejoignez {NOM}</h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/80">{ACCUEIL.paragraphes[1]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Bouton profil={principal.profil} couleur="orange">{principal.label}</Bouton>
              {autres.map((a) => (
                <a key={a.profil} href="#inscription" onClick={() => choisirProfil(a.profil)} className={`${N} inline-block rounded-[60px] border border-white/40 px-5 py-2 text-[15px] font-bold leading-6 text-white transition hover:border-white hover:bg-white/10`}>
                  {a.label}
                </a>
              ))}
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <span aria-hidden="true" className="absolute -top-24 -left-24 hidden size-[420px] rounded-full border-[48px] border-[#f64928] lg:block" />
            <img src="/img/nz/livraison.webp" alt="Un livreur remet une caisse de bananes et de mangues à une commerçante." loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover [clip-path:circle(78%_at_100%_60%)]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function PiedDePage() {
  const colonnes = [
    { titre: NOM, liens: [['#mission', 'Mission'], ['#fonctionnement', 'Comment ça marche'], ['#logistique', 'Logistique'], ['#qualite', 'Qualité'], ['#apropos', 'À propos']] },
    { titre: 'Agriculteurs', liens: [['#agriculteurs', 'Pour les agriculteurs'], ['#inscription', 'S’inscrire', 'agriculteur']] },
    { titre: 'Détaillants', liens: [['#detaillants', 'Pour les détaillants'], ['#inscription', 'S’inscrire', 'detaillant'], ['#inscription', 'Passer une commande', 'commande']] },
    { titre: 'Partenaires', liens: [['#partenariats', 'Partenariats'], ['#inscription', 'Devenir partenaire', 'partenaire'], ['#inscription', 'Contact', 'contact']] },
  ]
  return (
    <footer className="border-t border-[#054b54]/10 bg-white font-['Roboto_Flex',system-ui,sans-serif]">
      <div className={`${CONTENU} grid gap-12 py-14 lg:grid-cols-[1fr_2fr]`}>
        <div>
          <p className={`${N} text-[26px] font-extrabold text-[#054b54]`}>{NOM}</p>
          <p className={`${N} mt-3 max-w-xs text-lg font-semibold leading-snug text-[#054b54]`}>Connecter les agriculteurs du Burundi aux marchés.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {colonnes.map((c) => (
            <div key={c.titre}>
              <p className={`${N} text-sm font-bold text-[#054b54]`}>{c.titre}</p>
              <ul className="mt-3 grid gap-1">
                {c.liens.map(([href, label, profil]) => (
                  <li key={label}>
                    <a href={href} onClick={profil ? () => choisirProfil(profil) : undefined} className="inline-block py-1 text-sm text-[#4b5f63] transition-colors hover:text-[#f64928]">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#054b54]">
        <p className={`${CONTENU} py-5 text-sm text-white/75`}>© {ANNEE} {NOM}</p>
      </div>
    </footer>
  )
}
