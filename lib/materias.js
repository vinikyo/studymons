// Fonte única das matérias no front: nome, artes da criatura e cores.
// As cores ficam em app/styles/tokens.css (--mat-<id> e --mat-<id>-claro).
export const MATERIAS = {
  portugues: { nome: "Português", arte: "/studymons/preguica-1.png" },
  matematica: { nome: "Matemática", arte: "/studymons/coelho-1.png", costas: "/studymons/combate/coelhoCosta.png" },
  ciencias: { nome: "Ciências", arte: "/studymons/Sapo-1.png", evoluida: "/studymons/Sapo-2.png" },
  ingles: { nome: "Inglês", arte: "/studymons/aguia-1.png", evoluida: "/studymons/aguia-2.png" },
  erer: { nome: "ERER", arte: "/studymons/cavalo-1.png" },
  arte: { nome: "Arte", arte: "/studymons/onca-1.png" },
  geografia: { nome: "Geografia", arte: "/studymons/lobo-1.png" },
  historia: { nome: "História", arte: "/studymons/tartaruga-1.png" },
};

export const ORDEM_MATERIAS = Object.keys(MATERIAS);

// Variáveis CSS com as cores da matéria: use em style={corDaMateria(id)} e
// leia no CSS com var(--cor) e var(--cor-clara).
export function corDaMateria(id) {
  return { "--cor": `var(--mat-${id})`, "--cor-clara": `var(--mat-${id}-claro)` };
}

// Arte da criatura; sem arte evoluída, repete a inicial.
export function arteDaCriatura(id, estagio) {
  const materia = MATERIAS[id];
  return (estagio === "evolved" && materia?.evoluida) || materia?.arte || null;
}
