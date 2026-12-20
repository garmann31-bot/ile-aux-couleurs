import { describe, it, expect } from 'vitest';
import { paquetsDeDix, compterLeLot, rangerLesTas, suiteDeMotifs, suiteDeNombres, grandRangement, partieTri } from '../src/enigmes/tri.js';
import { aleaPrevisible } from '../src/enigmes/hasard.js';

const ESSAIS = 500;

function pourChaqueTirage(generateur, verifier) {
  for (let graine = 1; graine <= ESSAIS; graine++) verifier(generateur(aleaPrevisible(graine)));
}

function ficheComplete(f) {
  expect(f.consigne.length).toBeGreaterThan(10);
  expect(f.indices).toHaveLength(3);
  for (const i of f.indices) expect(i.length).toBeGreaterThan(5);
  expect(f.verifier(f.solution)).toBe(true);
}

describe('paquets de dix', () => {
  it('a toujours une solution possible avec les objets donnés, sous 100', () => {
    pourChaqueTirage(paquetsDeDix, (f) => {
      ficheComplete(f);
      expect(f.donnees.cible).toBeLessThan(100);
      expect(f.donnees.cible % 10).not.toBe(0);
      expect(f.solution.filets).toBeLessThanOrEqual(f.donnees.filets);
      expect(f.solution.seuls).toBeLessThanOrEqual(f.donnees.seuls);
    });
  });

  it('refuse un mauvais total', () => {
    const f = paquetsDeDix(aleaPrevisible(7));
    expect(f.verifier({ filets: f.solution.filets, seuls: f.solution.seuls + 1 })).toBe(false);
    expect(f.verifier({ filets: 0, seuls: 0 })).toBe(false);
  });
});

describe('compter le lot', () => {
  it('donne un total sous 80 avec au moins un filet et un coquillage seul', () => {
    pourChaqueTirage(compterLeLot, (f) => {
      ficheComplete(f);
      expect(f.solution).toBe(f.donnees.filets * 10 + f.donnees.seuls);
      expect(f.solution).toBeLessThan(80);
      expect(f.donnees.seuls).toBeGreaterThan(0);
    });
  });

  it("repère l'inversion des dizaines et des unités", () => {
    const f = compterLeLot(aleaPrevisible(4));
    const inverse = f.donnees.seuls * 10 + f.donnees.filets;
    if (inverse !== f.solution) expect(f.messageErreur(inverse)).toMatch(/dizaines/);
    expect(f.verifier(null)).toBe(false);
  });
});

describe('ranger les tas', () => {
  it('propose 6 à 8 nombres différents entre 10 et 99, dont des paires aux chiffres inversés', () => {
    const tailles = new Set();
    pourChaqueTirage(rangerLesTas, (f) => {
      ficheComplete(f);
      const { tas } = f.donnees;
      tailles.add(tas.length);
      expect(tas.length).toBeGreaterThanOrEqual(6);
      expect(tas.length).toBeLessThanOrEqual(8);
      expect(new Set(tas).size).toBe(tas.length);
      for (const n of tas) {
        expect(n).toBeGreaterThanOrEqual(10);
        expect(n).toBeLessThan(100);
      }
      const inverse = (n) => (n % 10) * 10 + Math.floor(n / 10);
      const paires = tas.filter((n) => n % 10 !== 0 && inverse(n) !== n && tas.includes(inverse(n))).length / 2;
      expect(paires).toBeGreaterThanOrEqual(tas.length >= 7 ? 2 : 1);
    });
    expect([...tailles].sort()).toEqual([6, 7, 8]);
  });

  it("refuse un ordre faux ou incomplet", () => {
    const f = rangerLesTas(aleaPrevisible(3));
    expect(f.verifier([...f.solution].reverse())).toBe(false);
    expect(f.verifier(f.solution.slice(0, -1))).toBe(false);
  });
});

describe('suites', () => {
  it('les suites de motifs ont la bonne réponse parmi les choix', () => {
    pourChaqueTirage(suiteDeMotifs, (f) => {
      ficheComplete(f);
      expect(f.donnees.choix).toContain(f.solution);
      expect(f.donnees.suite.length).toBeGreaterThanOrEqual(4);
    });
  });

  it('les suites de nombres restent sous 100, avec 3 choix différents', () => {
    pourChaqueTirage(suiteDeNombres, (f) => {
      ficheComplete(f);
      expect(f.solution).toBeLessThan(100);
      expect(f.donnees.choix).toHaveLength(3);
      expect(new Set(f.donnees.choix).size).toBe(3);
      expect(f.donnees.choix).toContain(f.solution);
      for (const n of f.donnees.choix) expect(n).toBeGreaterThan(0);
    });
  });
});

describe('le grand rangement du crabe', () => {
  it('montre 4 lots qui forment une suite, et un dernier lot fabricable, sous 80', () => {
    pourChaqueTirage(grandRangement, (f) => {
      ficheComplete(f);
      const { lots, filets, seuls } = f.donnees;
      expect(lots).toHaveLength(4);
      for (const l of lots) expect(l.filets * 10 + l.seuls).toBe(l.nombre);
      const tries = lots.map((l) => l.nombre).sort((a, b) => a - b);
      const pas = tries[1] - tries[0];
      for (let i = 1; i < 4; i++) expect(tries[i] - tries[i - 1]).toBe(pas);
      expect(f.solution.total).toBe(tries[3] + pas);
      expect(f.solution.total).toBeLessThan(80);
      expect(f.solution.filets).toBeLessThanOrEqual(filets);
      expect(f.solution.seuls).toBeLessThanOrEqual(seuls);
    });
  });

  it('vérifie chaque temps séparément', () => {
    const f = grandRangement(aleaPrevisible(5));
    const bonOrdre = { ordre: f.solution.ordre, filets: 0, seuls: 0 };
    expect(f.etapes[0].verifier(bonOrdre)).toBe(true);
    expect(f.etapes[0].verifier({ ...bonOrdre, ordre: [...f.solution.ordre].reverse() })).toBe(false);
    expect(f.etapes[1].verifier({ ordre: [], filets: f.solution.filets, seuls: f.solution.seuls })).toBe(true);
    expect(f.etapes[1].verifier({ ordre: [], filets: f.solution.filets, seuls: f.solution.seuls + 1 })).toBe(false);
  });
});

describe('une partie', () => {
  it('contient 4 énigmes et change d’une partie à l’autre', () => {
    const a = partieTri(aleaPrevisible(1));
    const b = partieTri(aleaPrevisible(2));
    expect(a).toHaveLength(4);
    expect(a.at(-1).type).toBe('grandRangement');
    expect(a.map((f) => f.consigne).join()).not.toBe(b.map((f) => f.consigne).join());
  });
});
