import HeroScroll from './components/HeroScroll'
import Rejoindre from './components/Rejoindre'
import {
  APropos, Accueil, Actions, Agriculteurs, Bananes, Detaillants, Fonctionnement, Impact, Logistique, Mission,
  Partenariats, PiedDePage, Pourquoi, Produits, Qualite,
} from './components/Sections'

// Site NZANIRA : sections 1 à 15 du document de contenu, dans l'ordre, cadrées sur nile.ag comme le hero.
export default function App() {
  return (
    <>
      <HeroScroll />
      <main className="font-['Roboto_Flex',system-ui,sans-serif] font-light">
        <Accueil />
        <Mission />
        <Fonctionnement />
        <Agriculteurs />
        <Rejoindre />
        <Detaillants />
        <Produits />
        <Logistique />
        <Qualite />
        <Bananes />
        <Impact />
        <Partenariats />
        <APropos />
        <Pourquoi />
        <Actions />
      </main>
      <PiedDePage />
    </>
  )
}
