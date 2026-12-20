// Les zones de l'île et les lieux de la plage.
// Pour l'instant, seules la plage et sa première partie sont ouvertes.

export const zones = [
  { id: 'plage', nom: 'La plage', couleur: '#f2c14e', ouverte: true },
  { id: 'foret', nom: 'La forêt', couleur: '#5bb36a', ouverte: false },
  { id: 'grotte', nom: 'La grotte', couleur: '#3f8fd4', ouverte: false },
  { id: 'volcan', nom: 'Le volcan', couleur: '#e0533d', ouverte: false },
  { id: 'observatoire', nom: "L'observatoire", couleur: '#8d5cc9', ouverte: false },
  { id: 'recif', nom: 'Le récif de corail', couleur: '#f08a3c', ouverte: false },
  { id: 'ruines', nom: 'Les ruines oubliées', couleur: '#e77fb0', ouverte: false },
];

export const lieuxPlage = [
  { id: 'tri', nom: 'Le tri des coquillages', ouvert: true },
  { id: 'partage', nom: 'Le partage entre les crabes', ouvert: false },
  { id: 'marche', nom: 'Le marché de la marée', ouvert: false },
  { id: 'phare', nom: 'Le phare éteint', ouvert: false },
];
