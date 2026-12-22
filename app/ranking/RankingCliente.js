"use client";

import { useState } from "react";
import TelaAluno from "@/components/aluno/TelaAluno";
import { getRankingPorMateria, getRanking } from "@/app/actions";
import { MATERIAS, ORDEM_MATERIAS, corDaMateria } from "@/lib/materias";

// "Geral" usa o azul do site; as demais, a cor da matéria
const corDaAba = (id) => (id === "geral" ? { "--cor": "var(--azul-medio)" } : corDaMateria(id));

const ABAS = [
  { id: "geral", nome: "Geral" },
  ...ORDEM_MATERIAS.map((id) => ({ id, nome: MATERIAS[id].nome })),
];

export default function RankingCliente({ ranking: rankingInicial, meuId, aluno }) {
  const [aba, setAba] = useState("geral");
  const [ranking, setRanking] = useState(rankingInicial);
  const [carregando, setCarregando] = useState(false);

  async function trocarAba(id) {
    if (id === aba || carregando) return;
    setAba(id);
    setCarregando(true);
    try {
      const novo = id === "geral" ? await getRanking() : await getRankingPorMateria(id);
      if (novo) setRanking(novo); // vazio = sessão expirou e a action redirecionou
    } finally {
      setCarregando(false);
    }
  }

  const maior = Math.max(...ranking.map((a) => a.xpTotal), 1);

  return (
    <TelaAluno aluno={aluno} style={corDaAba(aba)}>
      <h1 className="tela-titulo">Ranking</h1>
      <div className="abas" role="group" aria-label="Filtrar ranking">
        {ABAS.map((a) => (
          <button
            key={a.id}
            aria-pressed={a.id === aba}
            style={corDaAba(a.id)}
            onClick={() => trocarAba(a.id)}
          >
            {a.nome}
          </button>
        ))}
      </div>

      {ranking.length === 0 ? (
        <p className="vazio">Ninguém pontuou nesta matéria ainda.</p>
      ) : (
        <ol className="ranking" aria-busy={carregando}>
          {ranking.map((a, i) => (
            <li key={a.id} className={a.id === meuId ? "eu" : ""}>
              <span className={`ranking-posicao lugar-${i + 1}`}>{i + 1}</span>
              <span className="ranking-nome">
                {a.nome} <small>{a.turma}</small>
              </span>
              <span className="ranking-barra" aria-hidden>
                <span style={{ width: `${(a.xpTotal / maior) * 100}%` }} />
              </span>
              <span className="ranking-xp">{a.xpTotal} XP</span>
            </li>
          ))}
        </ol>
      )}
    </TelaAluno>
  );
}
