// Petits outils pour fabriquer les éléments des écrans.

export function element(balise, classe, texte) {
  const el = document.createElement(balise);
  if (classe) el.className = classe;
  if (texte) el.textContent = texte;
  return el;
}

export function bouton(texte, classe, auClic) {
  const b = element('button', classe, texte);
  b.type = 'button';
  if (auClic) b.addEventListener('click', auClic);
  return b;
}

export function boutonRetour(nav) {
  const b = bouton('←', 'bouton-retour', () => nav.retour());
  b.setAttribute('aria-label', 'Retour');
  return b;
}
