import { useState } from "react";
import equipements from "./equipements.js";
import "./App.css";

function Menu({ filtre, changerFiltre, classe }) {
  return (
    <nav className={classe} aria-label="État des équipements">
      <button className={filtre === "tous" ? "actif" : ""} aria-pressed={filtre === "tous"} onClick={() => changerFiltre("tous")}>Tous</button>
      <button className={filtre === "en-ligne" ? "actif" : ""} aria-pressed={filtre === "en-ligne"} onClick={() => changerFiltre("en-ligne")}>En ligne</button>
      <button className={filtre === "hors-ligne" ? "actif" : ""} aria-pressed={filtre === "hors-ligne"} onClick={() => changerFiltre("hors-ligne")}>Hors ligne</button>
      <button className={filtre === "anomalie" ? "actif" : ""} aria-pressed={filtre === "anomalie"} onClick={() => changerFiltre("anomalie")}>Anomalies</button>
    </nav>
  );
}

function LigneEquipement({ equipement, changerEtat }) {
  const [ouvert, setOuvert] = useState(false);
  const anomalie = equipement.aUneAnomalie();
  let etat = "en-ligne";
  let classeTemperature = "";
  let classeUtilisation = "";

  if (!equipement.enLigne) etat = "hors-ligne";
  if (anomalie) etat = "anomalie";
  if (equipement.enLigne && equipement.temperature >= 75) classeTemperature = "anomalie";
  if (equipement.enLigne && equipement.utilisation >= 85) classeUtilisation = "anomalie";

  return (
    <article className="equipement">
      <div className="ligne-equipement">
        <button className="nom-equipement" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
          <span aria-hidden="true">{ouvert ? "⌄" : "›"}</span>
          {equipement.nom}
        </button>
        <span className="type-equipement">{equipement.type}</span>
        <div className="valeur">
          <span className="titre-mobile">Température</span>
          <span className={classeTemperature}>{equipement.temperature} °C</span>
        </div>
        <div className="valeur">
          <span className="titre-mobile">Utilisation</span>
          <span className={classeUtilisation}>{equipement.utilisation} %</span>
        </div>
        <div className={`etat ${etat}`}>
          <span className="point" aria-hidden="true"></span>
          {equipement.getEtat()}
          {anomalie && <span className="alerte">Anomalie</span>}
        </div>
        <div className="actions">
          <button title="Arrêter" aria-label={`Arrêter ${equipement.nom}`} disabled={!equipement.enLigne} onClick={() => changerEtat(equipement.id)}>■</button>
          <button title="Démarrer" aria-label={`Démarrer ${equipement.nom}`} disabled={equipement.enLigne} onClick={() => changerEtat(equipement.id)}>▶</button>
        </div>
      </div>
      {ouvert && (
        <div className="details">
          <div>ID : {equipement.id}</div>
          <div>Type : {equipement.type}</div>
          <div>État : {equipement.getEtat()}</div>
          <div>Température : {equipement.temperature} °C</div>
          <div>Utilisation : {equipement.utilisation} %</div>
          <div>Anomalie : {anomalie ? "Oui" : "Non"}</div>
          {equipement.enLigne && equipement.temperature >= 75 && <div className="anomalie">Température élevée</div>}
          {equipement.enLigne && equipement.utilisation >= 85 && <div className="anomalie">Utilisation élevée</div>}
        </div>
      )}
    </article>
  );
}

function App() {
  const [liste, setListe] = useState(equipements);
  const [recherche, setRecherche] = useState("");
  const [filtre, setFiltre] = useState("tous");
  const [type, setType] = useState("tous");
  const [menu, setMenu] = useState(false);

  function changerEtat(id) {
    const nouvelleListe = [...liste];

    for (let i = 0; i < nouvelleListe.length; i++) {
      if (nouvelleListe[i].id === id) {
        const equipement = nouvelleListe[i].copie();

        if (equipement.enLigne) {
          if (!window.confirm(`Arrêter ${equipement.nom} ?`)) return;
          equipement.arreter();
        } else {
          equipement.demarrer();
        }

        nouvelleListe[i] = equipement;
        break;
      }
    }

    setListe(nouvelleListe);
  }

  function changerFiltre(valeur) {
    setFiltre(valeur);
    setMenu(false);
  }

  function reinitialiser() {
    setRecherche("");
    setFiltre("tous");
    setType("tous");
  }

  let enLigne = 0;
  let horsLigne = 0;
  let anomalies = 0;
  const types = [];
  const visibles = [];
  const texteRecherche = recherche.toLowerCase();

  for (let i = 0; i < liste.length; i++) {
    const equipement = liste[i];

    if (equipement.enLigne) enLigne++;
    else horsLigne++;
    if (equipement.aUneAnomalie()) anomalies++;
    if (!types.includes(equipement.type)) types.push(equipement.type);

    let visible = true;

    if (!equipement.nom.toLowerCase().includes(texteRecherche)) visible = false;
    if (type !== "tous" && equipement.type !== type) visible = false;
    if (filtre === "en-ligne" && !equipement.enLigne) visible = false;
    if (filtre === "hors-ligne" && equipement.enLigne) visible = false;
    if (filtre === "anomalie" && !equipement.aUneAnomalie()) visible = false;

    if (visible) visibles.push(equipement);
  }

  return (
    <div className="page">
      <aside className="menu-lateral">
        <h2>concept-interface</h2>
        <Menu classe="navigation-laterale" filtre={filtre} changerFiltre={changerFiltre} />
      </aside>

      <main>
        <header>
          <button className="bouton-menu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
          <h1>Équipements</h1>
        </header>
        {menu && <Menu classe="menu-mobile" filtre={filtre} changerFiltre={changerFiltre} />}

        <div className="filtres">
          <input type="search" aria-label="Rechercher un équipement" placeholder="Rechercher" value={recherche} onChange={evenement => setRecherche(evenement.target.value)} />
          <select aria-label="État" value={filtre} onChange={evenement => changerFiltre(evenement.target.value)}>
            <option value="tous">Tous les états</option>
            <option value="en-ligne">En ligne</option>
            <option value="hors-ligne">Hors ligne</option>
            <option value="anomalie">Anomalies</option>
          </select>
          <select aria-label="Type" value={type} onChange={evenement => setType(evenement.target.value)}>
            <option value="tous">Tous les types</option>
            {types.map(choix => <option key={choix} value={choix}>{choix}</option>)}
          </select>
          <button onClick={reinitialiser}>Réinitialiser</button>
        </div>

        <section className="resume" aria-label="Synthèse du parc" aria-live="polite">
          <div>Total <strong>{liste.length}</strong></div>
          <div>En ligne <strong className="en-ligne">{enLigne}</strong></div>
          <div>Hors ligne <strong className="hors-ligne">{horsLigne}</strong></div>
          <div>Anomalies <strong className="anomalie">{anomalies}</strong></div>
        </section>

        <section aria-label="Liste des équipements">
          <div className="titres">
            <span>Nom</span><span>Type</span><span>Température</span><span>Utilisation</span><span>État</span><span>Actions</span>
          </div>
          {visibles.map(equipement => <LigneEquipement key={equipement.id} equipement={equipement} changerEtat={changerEtat} />)}
          {visibles.length === 0 && <p>Aucun équipement trouvé</p>}
        </section>
      </main>
      <Menu classe="menu-bas" filtre={filtre} changerFiltre={changerFiltre} />
    </div>
  );
}

export default App;
