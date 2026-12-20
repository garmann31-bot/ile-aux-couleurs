// Rendre un objet déplaçable au doigt dans une zone.
// auLacher(objet) est appelé quand l'enfant relâche l'objet.

export function rendreDeplacable(objet, zone, auLacher) {
  let decalageX = 0;
  let decalageY = 0;

  objet.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    objet.setPointerCapture(e.pointerId);
    const r = objet.getBoundingClientRect();
    decalageX = e.clientX - r.left;
    decalageY = e.clientY - r.top;
    objet.classList.add('en-main');
  });

  objet.addEventListener('pointermove', (e) => {
    if (!objet.hasPointerCapture(e.pointerId)) return;
    const z = zone.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - z.left - decalageX, 0), z.width - objet.offsetWidth);
    const y = Math.min(Math.max(e.clientY - z.top - decalageY, 0), z.height - objet.offsetHeight);
    objet.style.left = `${x}px`;
    objet.style.top = `${y}px`;
  });

  const lacher = (e) => {
    if (!objet.hasPointerCapture(e.pointerId)) return;
    objet.releasePointerCapture(e.pointerId);
    objet.classList.remove('en-main');
    auLacher(objet);
  };
  objet.addEventListener('pointerup', lacher);
  objet.addEventListener('pointercancel', lacher);
}

// Le centre de l'objet est-il dans la cible ?
export function estDans(objet, cible) {
  const o = objet.getBoundingClientRect();
  const c = cible.getBoundingClientRect();
  const x = o.left + o.width / 2;
  const y = o.top + o.height / 2;
  return x >= c.left && x <= c.right && y >= c.top && y <= c.bottom;
}
