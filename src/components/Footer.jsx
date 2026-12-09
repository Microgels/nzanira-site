import { Link } from "react-router-dom";
import { NOM, choisirProfil } from "../contenu";

const N = "font-['Nunito',system-ui,sans-serif]";
const ANNEE = new Date().getFullYear();
const CONTENU = "mx-auto max-w-[1290px] px-4 sm:px-[75px] xl:px-0";

export default function Footer() {
  const colonnes = [
    {
      titre: NOM,
      liens: [
        ["/", "Accueil"],
        ["/a-propos", "À propos"],
        ["/agriculteurs", "Agriculteurs"],
        ["/detaillants", "Détaillants"],
      ],
    },
    {
      titre: "Agriculteurs",
      liens: [
        ["/agriculteurs", "Pour les agriculteurs"],
        ["/contact", "S’inscrire", "agriculteur"],
      ],
    },
    {
      titre: "Détaillants",
      liens: [
        ["/detaillants", "Pour les détaillants"],
        ["/contact", "S’inscrire", "detaillant"],
        ["/contact", "Passer une commande", "commande"],
      ],
    },
    {
      titre: "Partenaires",
      liens: [
        ["/a-propos", "Partenariats"],
        ["/contact", "Devenir partenaire", "partenaire"],
        ["/contact", "Contact", "contact"],
      ],
    },
  ];

  return (
    <footer className="border-t border-[#054b54]/10 bg-white font-['Roboto_Flex',system-ui,sans-serif]">
      <div className={`${CONTENU} grid gap-12 py-14 lg:grid-cols-[1fr_2fr]`}>
        <div>
          <p className={`${N} text-[26px] font-extrabold text-[#054b54]`}>{NOM}</p>
          <p className={`${N} mt-3 max-w-xs text-lg font-semibold leading-snug text-[#054b54]`}>
            Connecter les agriculteurs du Burundi aux marchés.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {colonnes.map((c) => (
            <div key={c.titre}>
              <p className={`${N} text-sm font-bold text-[#054b54]`}>{c.titre}</p>
              <ul className="mt-3 grid gap-1">
                {c.liens.map(([to, label, profil]) => (
                  <li key={label}>
                    <Link
                      to={to}
                      onClick={profil ? () => choisirProfil(profil) : undefined}
                      className="inline-block py-1 text-sm text-[#4b5f63] transition-colors hover:text-[#f64928]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#054b54]">
        <p className={`${CONTENU} py-5 text-sm text-white/75`}>
          © {ANNEE} {NOM}
        </p>
      </div>
    </footer>
  );
}