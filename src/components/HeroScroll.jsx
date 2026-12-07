import { useEffect, useState } from 'react'
import { ACCUEIL, NOM, choisirProfil } from '../contenu'

// Header, hero et bande suivante reproduits d'après nile.ag (mesures relevées sur leur page) :
// Nunito (titres, liens, boutons) et Roboto Flex (texte), sarcelle #054b54, orange #f64928, fond #e4f3f4,
// boutons en pilule 16 px gras (8 px × 24 px), menu à droite avec un point orange sous la page active,
// illustration de la chaîne en bas du hero, puis une bande sarcelle aux grands coins arrondis.

const NUNITO = "font-['Nunito',system-ui,sans-serif]"
const ROBOTO = "font-['Roboto_Flex',system-ui,sans-serif]"

const LIENS = [
  { href: '#', label: 'Accueil', icone: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8.5Z' },
  { href: '#agriculteurs', label: 'Agriculteurs', icone: 'M12 21V11m0 0c0-4 3-6 7-6 0 4-3 6-7 6Zm0 3c0-3-2.5-5-6-5 0 3 2.5 5 6 5Z' },
  { href: '#detaillants', label: 'Détaillants', icone: 'M4 9h16l-1 11H5L4 9Zm4 0V7a4 4 0 0 1 8 0v2' },
  { href: '#apropos', label: 'À propos', icone: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-11v6m0-9.5v.5' },
  { href: '#inscription', label: 'Contact', profil: 'contact', icone: 'M4 5h16v12H8l-4 3V5Z' },
]

export default function HeroScroll() {
  return (
    <>
      <EnTete />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#e4f3f4_45%,#eef7f7_100%)] md:bg-[#e4f3f4] h-[90vh]" aria-label="Présentation">
        <div className="relative z-10 mx-auto max-w-[1440px] px-4  sm:px-[75px] lg:pt-[80px]">
          <div className="max-w-[620px] lg:max-w-[840px]">
            <p className={`${NUNITO} text-[20px] font-bold leading-[1.2] text-[#f66f50] lg:text-[30px]`}>Distribution alimentaire au Burundi</p>
            <h1 className={`${NUNITO} mt-4 text-[28.8px] font-semibold leading-[1.2] text-[#054b54] lg:mt-3 lg:text-[56px] lg:font-medium lg:leading-[1.11]`}>
              {ACCUEIL.titre} {ACCUEIL.titreAccent}
            </h1>
            <p className={`${ROBOTO} mt-6 max-w-[540px] text-[18px] font-light leading-[1.6] text-[#054b54] lg:mt-10 lg:text-[20px]`}>
              <strong className="font-semibold">{NOM}</strong>{ACCUEIL.intro.replace(NOM, '')}
            </p>
            <div className={`${NUNITO} mt-6 flex flex-wrap gap-4 lg:mt-7`}>
              <a href="#inscription" onClick={() => choisirProfil('agriculteur')} className="rounded-[60px] bg-[#054b54] px-6 py-2 text-base font-bold leading-6 text-white transition hover:bg-[#043b42]">
                Je suis agriculteur
              </a>
              <a href="#inscription" onClick={() => choisirProfil('commande')} className="rounded-[60px] bg-[#f64928] px-6 py-2 text-base font-bold leading-6 text-white transition hover:bg-[#e03d1d]">
                Je suis détaillant
              </a>
            </div>
          </div>
        </div>

        <picture>
          <source media="(max-width: 767px)" srcSet="/img/nz/illu-m.webp" />
          <source media="(max-width: 1440px)" srcSet="/img/nz/illu-1440.webp" />
          <img
            src="/img/nz/illu-2400.webp"
            alt="Illustration : des collines cultivées du Burundi au centre de collecte, un agent NZANIRA avec sa tablette, le camion de livraison et le commerce en ville."
            width="2400" height="36" fetchPriority="high" decoding="async"
            className="mt-8 block w-full md:-mt-[20vw] lg:-mt-[25vw]"
          />
        </picture>
      </section>

      {/* La bande sarcelle aux grands coins arrondis qui suit le hero de Nile. */}
      <section className={`${NUNITO} relative z-10 -mt-6 rounded-t-[40px] bg-[#054b54] px-4 pt-14 pb-16 text-white sm:-mt-10 sm:rounded-t-[100px] sm:pt-20 sm:pb-20`}>
        <h2 className="text-balance text-center text-[28px] font-semibold leading-tight sm:text-[40px]">Une chaîne alimentaire plus efficace, du champ au commerce</h2>
        <svg viewBox="0 0 100 30" aria-hidden="true" className="mx-auto mt-5 w-[100px]">
          <path d="M4 20c14-14 26-14 46-2s32 10 46-4" fill="none" stroke="#f64928" strokeWidth="8" strokeLinecap="round" />
        </svg>
        <div className="mx-auto mt-10 grid max-w-[960px] gap-12 text-center sm:grid-cols-2 sm:text-left">
          {[
            { titre: 'Agriculteur, vous souhaitez :', liens: [['#inscription', 'Vous inscrire', 'agriculteur'], ['#agriculteurs', 'Vendre vos produits']] },
            { titre: 'Détaillant, vous souhaitez :', liens: [['#inscription', 'Vous inscrire', 'detaillant'], ['#inscription', 'Passer une commande', 'commande']] },
          ].map((c) => (
            <div key={c.titre} className="sm:justify-self-center">
              <p className={`${ROBOTO} text-[24px] font-light sm:text-[32px]`}>{c.titre}</p>
              <ul className="mt-4 flex justify-center gap-10 sm:justify-start">
                {c.liens.map(([href, label, profil]) => (
                  <li key={label}>
                    <a href={href} onClick={profil ? () => choisirProfil(profil) : undefined} className="border-b border-white/80 pb-1 text-sm font-bold transition-colors hover:border-[#f64928] hover:text-[#ffb3a3]">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

const Logo = () => (
  <a href="#" className={`${NUNITO} flex items-center gap-2 text-[#054b54]`} aria-label={`${NOM}, accueil`}>

    <span className="text-[26px] font-extrabold leading-none tracking-[-0.02em]">{NOM}</span>
  </a>
)

function EnTete() {
  const [actif, setActif] = useState('#')

  // Le point orange suit la section visible, comme l'onglet actif de Nile.
  useEffect(() => {
    const ids = LIENS.map((l) => l.href).filter((h) => h.length > 1 && h !== '#inscription')
    const voir = () => {
      let courant = '#'
      for (const h of ids) {
        const el = document.querySelector(h)
        if (el && el.getBoundingClientRect().top < 160) courant = h
      }
      setActif(courant)
    }
    voir()
    window.addEventListener('scroll', voir, { passive: true })
    return () => window.removeEventListener('scroll', voir)
  }, [])

  const lien = (l, mobile) => (
    <a
      href={l.href}
      onClick={l.profil ? () => choisirProfil(l.profil) : undefined}
      aria-current={actif === l.href ? 'page' : undefined}
      className={
        mobile
          ? `flex flex-col items-center gap-1 px-2 py-2 text-[12px] font-semibold ${actif === l.href ? 'text-[#054b54]' : 'text-[#141414]/60'}`
          : `relative px-2 text-base font-semibold transition-colors hover:text-[#054b54] ${actif === l.href ? 'text-[#054b54]' : 'text-[#141414]/60'}`
      }
    >
      {mobile && (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={l.icone} />
        </svg>
      )}
      {l.label}
      {actif === l.href && <span aria-hidden="true" className={`absolute left-1/2 size-[9px] -translate-x-1/2 rounded-full bg-[#f64928] ${mobile ? 'bottom-0' : '-bottom-3'}`} />}
    </a>
  )

  return (
    <>
      <header className={`${NUNITO} sticky top-0 z-50 bg-[#e4f3f4]`}>
        <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-[84px] sm:px-12" aria-label="Principale">
          <Logo />
          <div className="flex items-center gap-4">
            <ul className="hidden items-center gap-4 lg:flex">
              {LIENS.map((l) => <li key={l.label}>{lien(l)}</li>)}
            </ul>
            <a href="#inscription" onClick={() => choisirProfil('agriculteur')} className="hidden rounded-[60px] bg-[#f64928] px-4 py-1.5 text-base font-bold leading-6 text-white transition hover:bg-[#e03d1d] sm:inline-block lg:ml-2">S’inscrire</a>
            <a href="#inscription" onClick={() => choisirProfil('commande')} className="rounded-[60px] bg-[#054b54] px-4 py-1.5 text-base font-bold leading-6 text-white transition hover:bg-[#043b42]">Commander</a>
          </div>
        </nav>
      </header>

      {/* Sur mobile, la barre d'onglets en bas d'écran de Nile. */}
      <nav className={`${NUNITO} fixed inset-x-0 bottom-0 z-50 border-t border-black/5 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden`} aria-label="Navigation mobile">
        <ul className="mx-auto flex max-w-md justify-between px-2">
          {LIENS.map((l) => <li key={l.label} className="relative">{lien(l, true)}</li>)}
        </ul>
      </nav>
    </>
  )
}
