import HeroScroll from "../components/HeroScroll";
import {
  Accueil as SectionAccueil,
  Mission,
  Fonctionnement,
  Produits,
  Impact,
} from "../components/Sections";

export default function Acceuil() {
  return (
    <>
      <HeroScroll />
      <SectionAccueil />
      <Mission />
      <Fonctionnement />
      <Produits />
      <Impact />
    </>
  );
}