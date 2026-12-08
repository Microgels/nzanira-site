import {
  Agriculteurs as SectionAgriculteurs,
  Qualite,
  Bananes,
} from "../components/Sections";
import Rejoindre from "../components/Rejoindre";

export default function Agriculteurs() {
  return (
    <>
      <SectionAgriculteurs />
      <Qualite />
      <Bananes />
      <Rejoindre />
    </>
  );
}