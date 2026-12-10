// Les deux adresses à remplir quand elles existeront (entre les guillemets). Vide = bouton « bientôt ».
const LIENS = {
  demo: "https://awxstudio.itch.io/atelier-maker-simulator",
  discord: "https://discord.gg/TcnrsaFRR5",
};

for (const a of document.querySelectorAll("[data-lien]")) {
  const adresse = LIENS[a.dataset.lien];
  if (adresse) a.href = adresse;
  else a.textContent = a.dataset.attente;
}
