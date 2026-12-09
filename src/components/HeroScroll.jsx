import { Link } from 'react-router-dom'
import { ACCUEIL, NOM, choisirProfil } from '../contenu'

const NUNITO = "font-['Nunito',system-ui,sans-serif]"
const ROBOTO = "font-['Roboto_Flex',system-ui,sans-serif]"

export default function HeroScroll() {
  return (
    <>
      <section className="relative h-[90vh] overflow-hidden bg-[linear-gradient(180deg,#e4f3f4_45%,#eef7f7_100%)] md:bg-[#e4f3f4]" aria-label="Présentation">
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-[75px] lg:pt-[80px]">
          <div className="max-w-[620px] lg:max-w-[840px]">
            <p className={`${NUNITO} text-[20px] font-bold leading-[1.2] text-[#f66f50] lg:text-[30px]`}>
              Distribution alimentaire au Burundi
            </p>
            <h1 className={`${NUNITO} mt-4 text-[28.8px] font-semibold leading-[1.2] text-[#054b54] lg:mt-3 lg:text-[56px] lg:font-medium lg:leading-[1.11]`}>
              {ACCUEIL.titre} {ACCUEIL.titreAccent}
            </h1>
            <p className={`${ROBOTO} mt-6 max-w-[540px] text-[18px] font-light leading-[1.6] text-[#054b54] lg:mt-10 lg:text-[20px]`}>
              <strong className="font-semibold">{NOM}</strong>
              {ACCUEIL.intro.replace(NOM, '')}
            </p>
            <div className={`${NUNITO} mt-6 flex flex-wrap gap-4 lg:mt-7`}>
              <Link
                to="/contact"
                onClick={() => choisirProfil('agriculteur')}
                className="rounded-[60px] bg-[#054b54] px-6 py-2 text-base font-bold leading-6 text-white transition hover:bg-[#043b42]"
              >
                Je suis agriculteur
              </Link>
              <Link
                to="/contact"
                onClick={() => choisirProfil('commande')}
                className="rounded-[60px] bg-[#f64928] px-6 py-2 text-base font-bold leading-6 text-white transition hover:bg-[#e03d1d]"
              >
                Je suis détaillant
              </Link>
            </div>
          </div>
        </div>

        <picture>
          <source media="(max-width: 767px)" srcSet="/img/nz/illu-m.webp" />
          <source media="(max-width: 1440px)" srcSet="/img/nz/illu-1440.webp" />
          <img
            src="/img/nz/illu-2400.webp"
            alt="Illustration : des collines cultivées du Burundi au centre de collecte, un agent NZANIRA avec sa tablette, le camion de livraison et le commerce en ville."
            width="2400"
            height="36"
            fetchPriority="high"
            decoding="async"
            className="mt-8 block w-full md:-mt-[20vw] lg:-mt-[25vw]"
          />
        </picture>
      </section>

      {/* La bande sarcelle aux grands coins arrondis qui suit le hero. */}
      <section className={`${NUNITO} relative z-10 -mt-6 rounded-t-[40px] bg-[#054b54] px-4 pt-14 pb-16 text-white sm:-mt-10 sm:rounded-t-[100px] sm:pt-20 sm:pb-20`}>
        <h2 className="text-balance text-center text-[28px] font-semibold leading-tight sm:text-[40px]">
          Une chaîne alimentaire plus efficace, du champ au commerce
        </h2>
        <svg viewBox="0 0 100 30" aria-hidden="true" className="mx-auto mt-5 w-[100px]">
          <path d="M4 20c14-14 26-14 46-2s32 10 46-4" fill="none" stroke="#f64928" strokeWidth="8" strokeLinecap="round" />
        </svg>
        <div className="mx-auto mt-10 grid max-w-[960px] gap-12 text-center sm:grid-cols-2 sm:text-left">
          {[
            {
              titre: 'Agriculteur, vous souhaitez :',
              liens: [
                ['/contact', 'Vous inscrire', 'agriculteur'],
                ['/agriculteurs', 'Vendre vos produits'],
              ],
            },
            {
              titre: 'Détaillant, vous souhaitez :',
              liens: [
                ['/contact', 'Vous inscrire', 'detaillant'],
                ['/contact', 'Passer une commande', 'commande'],
              ],
            },
          ].map((c) => (
            <div key={c.titre} className="sm:justify-self-center">
              <p className={`${ROBOTO} text-[24px] font-light sm:text-[32px]`}>{c.titre}</p>
              <ul className="mt-4 flex justify-center gap-10 sm:justify-start">
                {c.liens.map(([to, label, profil]) => (
                  <li key={label}>
                    <Link
                      to={to}
                      onClick={profil ? () => choisirProfil(profil) : undefined}
                      className="border-b border-white/80 pb-1 text-sm font-bold transition-colors hover:border-[#f64928] hover:text-[#ffb3a3]"
                    >
                      {label}
                    </Link>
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