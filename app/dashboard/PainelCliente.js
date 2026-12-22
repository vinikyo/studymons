"use client";

import { useState } from "react";
import { getResumoPainel } from "@/app/actions";
import CapaJogo from "@/components/CapaJogo";

const PERIODOS = [
  { id: "hoje", label: "Hoje" },
  { id: "7dias", label: "Últimos 7 dias" },
  { id: "30dias", label: "Últimos 30 dias" },
];

export default function PainelCliente({ resumoInicial, jogos }) {
  const [periodo, setPeriodo] = useState("hoje");
  const [resumo, setResumo] = useState(resumoInicial);
  const [carregando, setCarregando] = useState(false);

  async function trocarPeriodo(p) {
    setPeriodo(p);
    setCarregando(true);
    try {
      const novo = await getResumoPainel(p);
      if (novo) setResumo(novo); // vazio = sessão expirou e a action redirecionou
    }
    finally { setCarregando(false); }
  }

  return (
    <main className="dashboard-shell">
      <div className="dash-topo">
        <h1 className="dash-titulo">Painel</h1>
        <select
          className="dash-select"
          aria-label="Período"
          value={periodo}
          onChange={(e) => trocarPeriodo(e.target.value)}
        >
          {PERIODOS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </div>

      <dl className="numeros">
        <div>
          <dt>Respostas no quiz</dt>
          <dd>{carregando ? "…" : resumo.jogosJogados}</dd>
        </div>
        <div>
          <dt>XP ganho pelos alunos</dt>
          <dd>{carregando ? "…" : resumo.xpGanho}</dd>
        </div>
      </dl>

      <h2 className="dash-subtitulo">Jogos disponíveis</h2>
      <ul className="dash-jogos">
        {jogos.map((j) => (
          <li key={j.id}>
            <CapaJogo jogo={j} />
            <strong>{j.titulo}</strong>
            <span>{j.materia} · {j.bncc}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
