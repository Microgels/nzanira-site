import { Link, NavLink } from 'react-router-dom'
import { NOM, choisirProfil } from '../contenu'

const NUNITO = "font-['Nunito',system-ui,sans-serif]"

const LIENS = [
  { to: '/', label: 'Accueil', icone: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8.5Z' },
  { to: '/agriculteurs', label: 'Agriculteurs', icone: 'M12 21V11m0 0c0-4 3-6 7-6 0 4-3 6-7 6Zm0 3c0-3-2.5-5-6-5 0 3 2.5 5 6 5Z' },
  { to: '/detaillants', label: 'Détaillants', icone: 'M4 9h16l-1 11H5L4 9Zm4 0V7a4 4 0 0 1 8 0v2' },
  { to: '/a-propos', label: 'À propos', icone: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-11v6m0-9.5v.5' },
  { to: '/contact', label: 'Contact', profil: 'contact', icone: 'M4 5h16v12H8l-4 3V5Z' },
]

const Logo = () => (
  <Link to="/" className={`${NUNITO} flex items-center gap-2 text-[#054b54]`} aria-label={`${NOM}, accueil`}>
    <span className="text-[26px] font-extrabold leading-none tracking-[-0.02em]">{NOM}</span>
  </Link>
)

export default function Navbar() {
  const renduLien = (l, mobile = false) => (
    <NavLink
      to={l.to}
      end={l.to === '/'}
      onClick={l.profil ? () => choisirProfil(l.profil) : undefined}
      className={({ isActive }) =>
        mobile
          ? `flex flex-col items-center gap-1 px-2 py-2 text-[12px] font-semibold ${isActive ? 'text-[#054b54]' : 'text-[#141414]/60'}`
          : `relative px-2 text-base font-semibold transition-colors hover:text-[#054b54] ${isActive ? 'text-[#054b54]' : 'text-[#141414]/60'}`
      }
    >
      {({ isActive }) => (
        <>
          {mobile && (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={l.icone} />
            </svg>
          )}
          {l.label}
          {isActive && (
            <span
              aria-hidden="true"
              className={`absolute left-1/2 size-[9px] -translate-x-1/2 rounded-full bg-[#f64928] ${mobile ? 'bottom-0' : '-bottom-3'}`}
            />
          )}
        </>
      )}
    </NavLink>
  )

  return (
    <>
      <header className={`${NUNITO} sticky top-0 z-50 bg-[#e4f3f4]`}>
        <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-[84px] sm:px-12" aria-label="Principale">
          <Logo />
          <div className="flex items-center gap-4">
            <ul className="hidden items-center gap-4 lg:flex">
              {LIENS.map((l) => (
                <li key={l.label}>{renduLien(l)}</li>
              ))}
            </ul>
            <Link
              to="/contact"
              onClick={() => choisirProfil('agriculteur')}
              className="hidden rounded-[60px] bg-[#f64928] px-4 py-1.5 text-base font-bold leading-6 text-white transition hover:bg-[#e03d1d] sm:inline-block lg:ml-2"
            >
              S’inscrire
            </Link>
            <Link
              to="/contact"
              onClick={() => choisirProfil('commande')}
              className="rounded-[60px] bg-[#054b54] px-4 py-1.5 text-base font-bold leading-6 text-white transition hover:bg-[#043b42]"
            >
              Commander
            </Link>
          </div>
        </nav>
      </header>

      {/* Sur mobile, la barre d'onglets en bas d'écran. */}
      <nav className={`${NUNITO} fixed inset-x-0 bottom-0 z-50 border-t border-black/5 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden`} aria-label="Navigation mobile">
        <ul className="mx-auto flex max-w-md justify-between px-2">
          {LIENS.map((l) => (
            <li key={l.label} className="relative">
              {renduLien(l, true)}
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}