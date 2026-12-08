import {
  Detaillants as SectionDetaillants,
  Produits,
  Logistique,
} from "../components/Sections";
import Rejoindre from "../components/Rejoindre";

export default function Detaillants() {
  return (
    <>
      <SectionDetaillants />
      <Produits />
      <Logistique />
      <Rejoindre />
    </>
  );
}