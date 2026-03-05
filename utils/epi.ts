export const getEpiNonConformes = (epi: any) => {
  const labels: Record<string, string> = {
    tenueHV: "Tenue haute visibilité",
    casque: "Casque",
    chaussures: "Chaussures de sécurité",
    lunettes: "Lunettes de protection",
    gants: "Gants",
    auditive: "Protection auditive",
    fsTunnel: "FS Tunnel",
    lampe: "Lampe frontale",
  };

  return Object.entries(epi)
    .filter(([_, v]) => v === "non" || v === "mauvais")
    .map(([k]) => labels[k]);
};