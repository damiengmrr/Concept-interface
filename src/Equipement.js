export default class Equipement {
  constructor(id, nom, type, enLigne, temperature, utilisation) {
    this.id = id;
    this.nom = nom;
    this.type = type;
    this.enLigne = enLigne;
    this.temperature = temperature;
    this.utilisation = utilisation;
  }

  demarrer() {
    this.enLigne = true;
    this.temperature = 0;
    this.utilisation = 0;
  }

  arreter() {
    this.enLigne = false;
    this.temperature = 0;
    this.utilisation = 0;
  }

  aUneAnomalie() {
    if (this.enLigne && this.temperature >= 75) return true;
    if (this.enLigne && this.utilisation >= 85) return true;
    return false;
  }

  getEtat() {
    if (this.enLigne) return "En ligne";
    return "Hors ligne";
  }

  copie() {
    return new Equipement(this.id, this.nom, this.type, this.enLigne, this.temperature, this.utilisation);
  }
}
