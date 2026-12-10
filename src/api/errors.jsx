export //Affichage d'un message en cas d'erreur réseau
const getErrorMessage = (error) => {
  const msg = error.message || "";

  if (msg === "Network Error")
    return "Impossible de contacter le serveur. Vérifiez que json-server est lancé.";
  if (msg.includes("404"))
    return "Ressource introuvable (erreur 404).";
  if (msg.includes("500"))
    return "Erreur du serveur (500). Veuillez réessayer plus tard.";

  return "Une erreur est survenue. Veuillez réessayer.";
};