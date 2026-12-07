import { useEffect, useState } from 'react'
import { INSCRIPTION, NOM, PARTENARIATS, PROFILS } from '../contenu'

// Section 5 du document : inscription des agriculteurs. Le même formulaire sert aux autres appels à l'action
// (détaillant, commande, partenaire, contact) : seul le motif change les champs demandés.

const CHAMPS = {
  agriculteur: ['nom', 'telephone', 'localisation', 'superficie', 'produits'],
  detaillant: ['nom', 'commerce', 'telephone', 'localisation', 'produits'],
  commande: ['nom', 'commerce', 'telephone', 'localisation', 'commande'],
  partenaire: ['nom', 'organisation', 'telephone', 'domaine', 'message'],
  contact: ['nom', 'telephone', 'message'],
}

const OBLIGATOIRES = {
  agriculteur: ['nom', 'telephone', 'localisation', 'produits'],
  detaillant: ['nom', 'telephone', 'localisation'],
  commande: ['nom', 'telephone', 'localisation', 'commande'],
  partenaire: ['nom', 'organisation', 'telephone'],
  contact: ['nom', 'telephone', 'message'],
}

const ENVOI = {
  agriculteur: 'S’inscrire comme agriculteur',
  detaillant: 'S’inscrire comme détaillant',
  commande: 'Passer une commande',
  partenaire: 'Devenir partenaire',
  contact: `Contacter ${NOM}`,
}

const VIDE = { profil: 'agriculteur', nom: '', commerce: '', organisation: '', telephone: '', localisation: '', superficie: '', produits: '', commande: '', domaine: '', message: '', accord: false }

const MESSAGES = {
  nom: 'Indiquez votre nom complet.',
  organisation: 'Indiquez le nom de votre organisation.',
  telephone: 'Indiquez un numéro d’au moins 8 chiffres.',
  localisation: 'Indiquez votre commune ou votre ville.',
  produits: 'Indiquez au moins un produit.',
  commande: 'Indiquez les produits et les quantités souhaités.',
  message: 'Écrivez votre message.',
  accord: 'Cochez cette case pour continuer.',
}

const valider = (f) => {
  const e = {}
  for (const c of OBLIGATOIRES[f.profil]) {
    const v = f[c].trim()
    if (c === 'telephone' ? v.replace(/\D/g, '').length < 8 : !v) e[c] = MESSAGES[c]
  }
  if (!f.accord) e.accord = MESSAGES.accord
  return e
}

export default function Rejoindre() {
  const [form, setForm] = useState(VIDE)
  const [erreurs, setErreurs] = useState({})
  const [etat, setEtat] = useState('saisie') // saisie | envoi | envoye

  // Les boutons de la page ouvrent le formulaire sur le bon motif.
  useEffect(() => {
    const ecouter = (e) => {
      setForm((f) => ({ ...f, profil: e.detail }))
      setErreurs({})
      setEtat('saisie')
    }
    window.addEventListener('profil', ecouter)
    return () => window.removeEventListener('profil', ecouter)
  }, [])

  const maj = (nom, valeur) => {
    setForm((f) => ({ ...f, [nom]: valeur }))
    if (erreurs[nom]) setErreurs((x) => ({ ...x, [nom]: undefined }))
  }

  const soumettre = async (e) => {
    e.preventDefault()
    const errs = valider(form)
    setErreurs(errs)
    const premiere = Object.keys(errs)[0]
    if (premiere) return document.getElementById(`c-${premiere}`)?.focus()
    setEtat('envoi')
    // TODO : brancher l'envoi vers le backend ou le CMS.
    await new Promise((r) => setTimeout(r, 700))
    setEtat('envoye')
  }

  const p = form.profil
  const agri = p === 'agriculteur'
  const a = CHAMPS[p]
  const req = (c) => OBLIGATOIRES[p].includes(c)
  const champ = (id, label, props = {}, large = false) =>
    a.includes(id) && (
      <Champ id={id} label={label} optionnel={!req(id)} erreur={erreurs[id]} large={large}>
        <input id={`c-${id}`} value={form[id]} onChange={(e) => maj(id, e.target.value)} className={classeChamp(erreurs[id])} {...props} />
      </Champ>
    )

  return (
    <section id="inscription" className="bg-[#e4f3f4] py-20 sm:py-[75px]">
      <div className="mx-auto grid max-w-[1290px] items-start gap-12 px-4 sm:px-[75px] lg:grid-cols-[1fr_1.25fr] lg:gap-20 xl:px-0">
        <div className="lg:sticky lg:top-40">
          <p className="font-['Nunito',system-ui,sans-serif] text-lg font-bold text-[#f66f50]">Rejoindre {NOM}</p>
          <h2 className="font-['Nunito',system-ui,sans-serif] mt-2 text-balance text-[30px] font-bold leading-[1.25] text-[#054b54] sm:text-[44px] lg:text-[48px]">{INSCRIPTION.titre}</h2>
          <svg viewBox="0 0 100 30" aria-hidden="true" className="mt-4 w-[72px]"><path d="M4 20c14-14 26-14 46-2s32 10 46-4" fill="none" stroke="#f64928" strokeWidth="9" strokeLinecap="round" /></svg>
          <p className="mt-5 max-w-sm text-base leading-[1.6] text-[#4b5f63]">Quelques informations suffisent. L'équipe {NOM} vous rappelle.</p>
        </div>

        {etat === 'envoye' ? (
          <div className="rounded-[20px] bg-white p-8 sm:p-10" role="status">
            <p className="font-['Nunito',system-ui,sans-serif] text-3xl font-bold leading-tight text-[#054b54]">
              Merci {form.nom.trim().split(' ')[0]}, c'est bien reçu.
            </p>
            <p className="mt-3 text-lg leading-relaxed text-[#555]">
              L'équipe {NOM} vous contactera au <strong className="font-semibold text-[#1a1a1a]">{form.telephone}</strong>.
            </p>
            <button type="button" onClick={() => { setForm({ ...VIDE, profil: p }); setEtat('saisie') }} className="mt-8 font-semibold text-[#054b54] underline underline-offset-4 hover:text-[#f64928]">
              Envoyer une autre demande
            </button>
          </div>
        ) : (
          <form onSubmit={soumettre} noValidate className="grid gap-6 rounded-[20px] bg-white p-6 font-normal text-[#1a1a1a] shadow-[0_4px_24px_rgba(5,75,84,.06)] sm:grid-cols-2 sm:p-10">
            <fieldset className="sm:col-span-2">
              <legend className="mb-3 text-sm font-medium">Votre demande</legend>
              <div className="flex flex-wrap gap-2">
                {PROFILS.map(({ cle, label }) => (
                  <label key={cle} className="cursor-pointer rounded-full border border-[#d6d3cc] px-4 py-2 text-sm font-medium text-[#555] transition-colors hover:border-[#1a1a1a] hover:text-[#1a1a1a] has-[:checked]:border-[#054b54] has-[:checked]:bg-[#054b54] has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#054b54]">
                    <input type="radio" name="profil" value={cle} checked={p === cle} onChange={() => { maj('profil', cle); setErreurs({}) }} className="sr-only" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {champ('nom', 'Nom complet', { autoComplete: 'name' }, !a.includes('commerce') && !a.includes('organisation'))}
            {champ('commerce', 'Nom du commerce', { autoComplete: 'organization' })}
            {champ('organisation', 'Organisation', { autoComplete: 'organization' })}
            {champ('telephone', 'Numéro de téléphone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+257 …' })}
            {champ('localisation', p === 'commande' ? 'Lieu de livraison' : 'Localisation', { autoComplete: 'address-level2', placeholder: 'Commune ou ville' })}
            {champ('superficie', 'Superficie de l’exploitation ou du terrain', { placeholder: 'ex. 2 hectares' })}
            {champ('produits', agri ? 'Principaux produits cultivés' : 'Produits recherchés', { placeholder: agri ? 'ex. bananes, tomates' : 'ex. bananes, oignons' }, true)}

            {a.includes('domaine') && (
              <Champ id="domaine" label="Domaine de partenariat" optionnel>
                <select id="c-domaine" value={form.domaine} onChange={(e) => maj('domaine', e.target.value)} className={classeChamp()}>
                  <option value="">Choisir…</option>
                  {PARTENARIATS.domaines.map((d) => <option key={d}>{d}</option>)}
                </select>
              </Champ>
            )}
            {a.includes('commande') && (
              <Champ id="commande" label="Produits et quantités" erreur={erreurs.commande} large>
                <textarea id="c-commande" rows="4" value={form.commande} onChange={(e) => maj('commande', e.target.value)} placeholder="ex. 50 kg de tomates, 2 régimes de bananes" className={classeChamp(erreurs.commande)} />
              </Champ>
            )}
            {a.includes('message') && (
              <Champ id="message" label="Message" optionnel={!req('message')} erreur={erreurs.message} large>
                <textarea id="c-message" rows="4" value={form.message} onChange={(e) => maj('message', e.target.value)} className={classeChamp(erreurs.message)} />
              </Champ>
            )}

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#555]">
                <input id="c-accord" type="checkbox" checked={form.accord} onChange={(e) => maj('accord', e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[#054b54]" />
                J'accepte d'être contacté par {NOM} au sujet de ma demande.
              </label>
              {erreurs.accord && <Erreur>{erreurs.accord}</Erreur>}
            </div>

            <button type="submit" disabled={etat === 'envoi'} className="font-['Nunito',system-ui,sans-serif] rounded-[60px] bg-[#f64928] px-7 py-3 text-base font-bold text-white transition hover:bg-[#e03d1d] active:translate-y-px disabled:cursor-wait disabled:opacity-70 sm:col-span-2">
              {etat === 'envoi' ? 'Envoi en cours…' : ENVOI[p]}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

const classeChamp = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-base text-[#1a1a1a] placeholder:text-[#999] transition-colors focus:border-[#054b54] focus:outline-none focus:ring-1 focus:ring-[#054b54] ${err ? 'border-red-600' : 'border-[#d6d3cc] hover:border-[#a8a49b]'}`

function Champ({ id, label, optionnel, erreur, large, children }) {
  return (
    <div className={large ? 'sm:col-span-2' : ''}>
      <label htmlFor={`c-${id}`} className="mb-2 block text-sm font-medium">
        {label}
        {optionnel && <span className="font-normal text-[#888]"> (facultatif)</span>}
      </label>
      {children}
      {erreur && <Erreur>{erreur}</Erreur>}
    </div>
  )
}

function Erreur({ children }) {
  return <p className="mt-2 text-sm text-red-700" role="alert">{children}</p>
}
