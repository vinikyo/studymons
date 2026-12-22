"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getRelatorioTurma, criarAluno } from "@/app/actions";
import BarraProgresso from "@/components/BarraProgresso";

const PERIODOS = [
  { id: "hoje", label: "Hoje" },
  { id: "7dias", label: "Últimos 7 dias" },
  { id: "30dias", label: "Últimos 30 dias" },
  { id: "ano", label: "Último ano" },
];

export default function TurmasCliente({ turmas, turmaInicial, relatorioInicial }) {
  const [turma, setTurma] = useState(turmaInicial);
  const [periodo, setPeriodo] = useState("30dias");
  const [rel, setRel] = useState(relatorioInicial);
  const [carregando, setCarregando] = useState(false);
  const router = useRouter();

  // form de novo aluno
  const [nome, setNome] = useState("");
  const [msg, setMsg] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function recarregar(novaTurma, novoPeriodo) {
    setCarregando(true);
    try {
      const novo = await getRelatorioTurma(novaTurma, novoPeriodo);
      if (novo) setRel(novo); // vazio = sessão expirou e a action redirecionou
    }
    finally { setCarregando(false); }
  }

  function trocarTurma(t) { setTurma(t); recarregar(t, periodo); }
  function trocarPeriodo(p) { setPeriodo(p); recarregar(turma, p); }

  async function adicionarAluno(e) {
    e.preventDefault();
    if (!nome.trim()) return;
    setEnviando(true); setMsg(null);
    const fd = new FormData();
    fd.set("nome", nome);
    fd.set("turma", turma);
    const res = await criarAluno(null, fd);
    setEnviando(false);
    if (res?.ok) {
      setMsg({ tipo: "ok", texto: `${res.nome} criado! Código: ${res.codigoAcesso}` });
      setNome("");
      recarregar(turma, periodo);
      router.refresh();
    } else {
      setMsg({ tipo: "erro", texto: res?.erro || "Erro ao criar aluno." });
    }
  }

  const participantes = rel.top5.filter((a) => a.jogos > 0);

  return (
    <main className="dashboard-shell">
      <h1 className="dash-titulo">Turmas</h1>

      <div className="dash-filtros">
        <select className="dash-select" aria-label="Turma" value={turma} onChange={(e) => trocarTurma(e.target.value)}>
          {turmas.length === 0 && <option value="">Nenhuma turma</option>}
          {turmas.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="dash-select" aria-label="Período" value={periodo} onChange={(e) => trocarPeriodo(e.target.value)}>
          {PERIODOS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </div>

      <div className="dash-colunas">
        <dl className="numeros">
          <div>
            <dt>Respostas no quiz</dt>
            <dd>{carregando ? "…" : rel.jogosJogados}</dd>
          </div>
          <div>
            <dt>XP total da turma</dt>
            <dd>{carregando ? "…" : rel.xpTurma}</dd>
          </div>
        </dl>

        <section className="dash-cartao">
          <h2>Quem mais participou</h2>
          {participantes.length === 0 && <p>Ninguém respondeu o quiz neste período.</p>}
          {participantes.map((a) => (
            <BarraProgresso
              key={a.id}
              rotulo={a.nome}
              valor={`${a.jogos} ${a.jogos === 1 ? "resposta" : "respostas"}`}
              pct={(a.jogos / participantes[0].jogos) * 100}
            />
          ))}
        </section>
      </div>

      <section className="dash-cartao">
        <h2>Alunos</h2>
        <div className="dash-tabela-rolagem">
          <table className="dash-tabela">
            <thead>
              <tr><th>Nome</th><th>Respostas</th><th>XP</th></tr>
            </thead>
            <tbody>
              {rel.ranking.map((a) => (
                <tr key={a.id}><td>{a.nome}</td><td>{a.jogos}</td><td>{a.xpTotal}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        {rel.ranking.length === 0 && <p>Nenhum aluno nesta turma.</p>}

        <form className="dash-add-aluno" onSubmit={adicionarAluno}>
          <input
            placeholder={`Novo aluno em ${turma || "..."}`}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            aria-label="Nome do novo aluno"
          />
          <button className="btn btn-escuro" type="submit" disabled={enviando || !turma}>
            {enviando ? "Criando..." : "Adicionar aluno"}
          </button>
        </form>
        {msg && (
          <p className={`dash-add-msg ${msg.tipo}`} role="status">{msg.texto}</p>
        )}
      </section>
    </main>
  );
}
