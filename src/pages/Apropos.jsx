import {
  APropos as SectionAPropos,
  Pourquoi,
  Partenariats,
  Impact,
} from "../components/Sections";

export default function APropos() {
  return (
    <>
      <SectionAPropos />
      <Pourquoi />
      <Partenariats />
      <Impact />
    </>
  );
}