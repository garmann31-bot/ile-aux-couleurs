// Les générateurs d'énigmes de la partie « Le tri des coquillages ».
// Chacun renvoie une fiche d'énigme :
//   type      : le genre d'énigme, qui choisit l'affichage
//   consigne  : ce que l'axolotl lit
//   donnees   : ce qu'il faut afficher
//   solution  : la bonne réponse
//   verifier  : (reponse) => true si la réponse est juste
//   indices   : trois aides, du coup de pouce à la solution expliquée

import { entier, choisir, melanger } from './hasard.js';

// 1. Compter par paquets de 10 : mettre un nombre exact de coquillages dans le seau,
//    avec des filets de 10 et des coquillages seuls.
export function paquetsDeDix(alea = Math.random) {
  const dizaines = entier(1, 5, alea);
  const unites = entier(1, 9, alea);
  const cible = dizaines * 10 + unites;
  return {
    type: 'paquets',
    consigne: `Mets exactement ${cible} coquillages dans le seau. Un filet contient 10 coquillages.`,
    donnees: { cible, filets: dizaines + 1, seuls: unites + 4 },
    solution: { filets: dizaines, seuls: unites },
    verifier: (r) => r.filets * 10 + r.seuls === cible,
    messageErreur: (r) => {
      const total = r.filets * 10 + r.seuls;
      if (total === 0) return 'Le seau est vide ! Glisses-y des filets et des coquillages.';
      return total < cible
        ? `Presque ! Il n'y en a pas encore assez. Il en faut ${cible}.`
        : `Il y en a trop ! Il en faut seulement ${cible}.`;
    },
    indices: [
      `Un filet, c'est 10 coquillages d'un coup. Combien de filets faut-il pour ${dizaines * 10} ?`,
      `${cible}, c'est ${dizaines} dizaine${dizaines > 1 ? 's' : ''} et ${unites} unité${unites > 1 ? 's' : ''}.`,
      `Mets ${dizaines} filet${dizaines > 1 ? 's' : ''} et ${unites} coquillage${unites > 1 ? 's' : ''} seul${unites > 1 ? 's' : ''} dans le seau.`,
    ],
  };
}

// 1 bis. Compter un lot : des filets de 10 et des coquillages seuls,
//        l'enfant écrit le total avec le pavé de chiffres.
export function compterLeLot(alea = Math.random) {
  const filets = entier(1, 7, alea);
  const seuls = entier(1, 9, alea);
  const total = filets * 10 + seuls;
  return {
    type: 'compter',
    consigne: 'Le crabe a ramassé des coquillages. Combien en a-t-il en tout ? Écris le nombre.',
    donnees: { filets, seuls },
    solution: total,
    verifier: (r) => r === total,
    messageErreur: (r) => {
      if (r == null) return 'Écris un nombre avec les touches.';
      if (r === seuls * 10 + filets) return 'Presque ! Les filets sont les dizaines, les coquillages seuls les unités.';
      return r < total ? 'Presque ! Il y en a plus que ça. Recompte bien.' : 'Presque ! Il y en a moins que ça. Recompte bien.';
    },
    indices: [
      "Chaque filet contient 10 coquillages. Compte d'abord les filets.",
      `Il y a ${filets} filet${filets > 1 ? 's' : ''}, ça fait ${filets * 10}. Ajoute les coquillages seuls.`,
      `${filets * 10} plus ${seuls}, ça fait ${total}.`,
    ],
  };
}

// 2. Ranger des tas de coquillages du plus petit au plus grand (6 à 8 tas).
//    On glisse des nombres aux chiffres inversés (47 et 74) pour faire réfléchir :
//    une paire, et une deuxième à partir de 7 tas.
function paireInversee(nombres, alea) {
  for (;;) {
    const a = entier(1, 9, alea);
    const b = entier(1, 9, alea);
    const x = a * 10 + b;
    const y = b * 10 + a;
    if (a !== b && !nombres.has(x) && !nombres.has(y)) {
      nombres.add(x);
      nombres.add(y);
      return;
    }
  }
}

export function rangerLesTas(alea = Math.random) {
  const combien = entier(6, 8, alea);
  const nombres = new Set();
  paireInversee(nombres, alea);
  if (combien >= 7) paireInversee(nombres, alea);
  while (nombres.size < combien) nombres.add(entier(10, 99, alea));
  const tas = melanger([...nombres], alea);
  const ordre = [...tas].sort((x, y) => x - y);
  return {
    type: 'ranger',
    consigne: 'Range les tas de coquillages du plus petit au plus grand. Touche-les dans l’ordre.',
    donnees: { tas },
    solution: ordre,
    verifier: (r) => r.length === ordre.length && r.every((n, i) => n === ordre[i]),
    messageErreur: (r) =>
      r.length < ordre.length ? 'Presque ! Il reste des tas à ranger.' : "L'ordre n'est pas encore bon. Regarde bien les dizaines.",
    indices: [
      "Regarde d'abord le chiffre des dizaines : c'est lui qui compte le plus.",
      `Le plus petit tas, c'est ${ordre[0]}.`,
      `Le bon ordre est : ${ordre.join(', ')}.`,
    ],
  };
}

// 3. Compléter une suite : des motifs dans le sable, ou des nombres qui avancent.
const MOTIFS = ['coquillage', 'etoile', 'rond'];
const NOMS_MOTIFS = { coquillage: 'coquillage', etoile: 'étoile', rond: 'galet' };
const MODELES = [[0, 1], [0, 1, 2], [0, 0, 1], [0, 1, 1]];

export function suiteDeMotifs(alea = Math.random) {
  const formes = melanger(MOTIFS, alea);
  const modele = choisir(MODELES, alea).map((i) => formes[i]);
  const longueur = modele.length * 2 + 1 + entier(0, modele.length - 1, alea);
  const suite = Array.from({ length: longueur }, (_, i) => modele[i % modele.length]);
  const reponse = suite.pop();
  return {
    type: 'suite',
    consigne: 'Quel dessin vient ensuite dans le sable ? Choisis-le, puis appuie sur « C’est fait ».',
    donnees: { genre: 'motifs', suite, choix: melanger(MOTIFS, alea) },
    solution: reponse,
    verifier: (r) => r === reponse,
    messageErreur: (r) => (r == null ? 'Choisis un dessin en le touchant.' : 'Presque ! Ce n’est pas celui-là. Regarde ce qui se répète.'),
    indices: [
      'Regarde bien : un petit groupe de dessins se répète.',
      `Le groupe qui se répète, c'est : ${modele.map((m) => NOMS_MOTIFS[m]).join(', ')}.`,
      `Après le dernier dessin, il faut un ${NOMS_MOTIFS[reponse]}.`,
    ],
  };
}

export function suiteDeNombres(alea = Math.random) {
  const pas = choisir([2, 5, 10, 3], alea);
  const longueur = 5;
  const depart = entier(1, 95 - pas * (longueur - 1), alea);
  const suite = Array.from({ length: longueur }, (_, i) => depart + i * pas);
  const reponse = suite.pop();
  // Des pièges proches : un de plus, un de moins, ou le pas oublié.
  const pieges = new Set([reponse + 1, reponse - 1, reponse + pas, reponse - pas + 1, reponse + 2].filter((n) => n > 0 && n !== reponse && n < 100));
  const choix = melanger([reponse, ...melanger([...pieges], alea).slice(0, 2)], alea);
  return {
    type: 'suite',
    consigne: 'Les crabes ont écrit des nombres dans le sable. Lequel vient ensuite ?',
    donnees: { genre: 'nombres', suite, choix },
    solution: reponse,
    verifier: (r) => r === reponse,
    messageErreur: (r) => (r == null ? 'Choisis un nombre en le touchant.' : 'Presque ! Regarde de combien on avance à chaque fois.'),
    indices: [
      'Regarde de combien on avance d’un nombre au suivant.',
      `On ajoute ${pas} à chaque fois.`,
      `${suite.at(-1)} plus ${pas}, ça fait ${reponse}.`,
    ],
  };
}

// 4. Le grand rangement du crabe : les trois notions mélangées, en deux temps.
//    Le crabe montre 4 lots en filets et coquillages seuls (sans nombre écrit).
//    D'abord, ranger les lots du plus petit au plus grand.
//    Ensuite, ils forment une suite : fabriquer le lot suivant dans le seau.
export function grandRangement(alea = Math.random) {
  const pas = choisir([3, 5, 10, 11], alea);
  const depart = entier(11, 79 - 4 * pas, alea);
  const suite = Array.from({ length: 5 }, (_, i) => depart + i * pas);
  const dernier = suite.pop();
  const lots = melanger(suite, alea);
  const decomposer = (n) => ({ filets: Math.floor(n / 10), seuls: n % 10 });
  const dizaines = Math.floor(dernier / 10);
  const unites = dernier % 10;
  const etapes = [
    {
      consigne: 'Le crabe a préparé des lots de coquillages. Compte-les, puis touche-les du plus petit au plus grand.',
      verifier: (r) => r.ordre.length === suite.length && r.ordre.every((n, i) => n === suite[i]),
      messageErreur: (r) =>
        r.ordre.length < suite.length
          ? 'Presque ! Il reste des lots à ranger.'
          : 'Presque ! Compte bien chaque lot : un filet, c’est 10 coquillages.',
    },
    {
      consigne: 'Bien rangé ! Regarde : chaque lot a le même nombre de coquillages en plus. Fabrique le lot suivant dans le seau.',
      verifier: (r) => r.filets * 10 + r.seuls === dernier,
      messageErreur: (r) => {
        const total = r.filets * 10 + r.seuls;
        if (total === 0) return 'Le seau est vide ! Glisses-y des filets et des coquillages.';
        return total < dernier ? 'Presque ! Il en manque encore.' : 'Oups, il y en a trop !';
      },
    },
  ];
  return {
    type: 'grandRangement',
    consigne: etapes[0].consigne,
    etapes,
    donnees: {
      lots: lots.map((n) => ({ nombre: n, ...decomposer(n) })),
      filets: dizaines + 1,
      seuls: Math.min(unites + 3, 12),
    },
    solution: { ordre: suite, filets: dizaines, seuls: unites, total: dernier },
    // La fiche est réussie quand les deux temps sont justes.
    verifier: (r) => etapes[0].verifier(r) && etapes[1].verifier(r),
    indices: [
      'Pour compter un lot, compte les filets de dix, puis ajoute les coquillages seuls.',
      `Les lots valent ${suite.join(', ')}. On ajoute ${pas} à chaque fois.`,
      `${suite.at(-1)} plus ${pas}, ça fait ${dernier} : mets ${dizaines} filet${dizaines > 1 ? 's' : ''} et ${unites} coquillage${unites > 1 ? 's' : ''} seul${unites > 1 ? 's' : ''}.`,
    ],
  };
}

// Une partie : une énigme de chaque sorte, puis le grand rangement du crabe.
export function partieTri(alea = Math.random) {
  return [
    choisir([paquetsDeDix, compterLeLot], alea)(alea),
    rangerLesTas(alea),
    choisir([suiteDeMotifs, suiteDeNombres], alea)(alea),
    grandRangement(alea),
  ];
}
