import Equipement from "./Equipement.js";

const equipements = [
  new Equipement(1, "API-01", "Serveur", true, 42, 65),
  new Equipement(2, "DB-01", "Base de données", false, 0, 0),
  new Equipement(3, "GPU-01", "Calcul", true, 78, 92),
  new Equipement(4, "API-02", "Serveur", true, 54, 37),
  new Equipement(5, "CACHE-01", "Cache", true, 38, 24),
  new Equipement(6, "WORKER-01", "Traitement", false, 0, 0),
  new Equipement(7, "GPU-02", "Calcul", true, 65, 88),
  new Equipement(8, "DB-02", "Base de données", true, 45, 56),
  new Equipement(9, "TEST-01", "Test", true, 12, 34)
];

export default equipements;
