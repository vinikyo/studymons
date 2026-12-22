"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import TelaAluno from "@/components/aluno/TelaAluno";
import BarraProgresso from "@/components/BarraProgresso";
import CapaJogo from "@/components/CapaJogo";
import { jogos } from "@/lib/jogos";
import { MATERIAS, ORDEM_MATERIAS, corDaMateria } from "@/lib/materias";

function CardJogo({ jogo }) {
  const conteudo = (
    <>
      <CapaJogo jogo={jogo} />
      <span className="jogo-card-titulo">{jogo.titulo}</span>
      <span className="jogo-card-trilha">{jogo.componente ? jogo.trilha : "Em breve"}</span>
    </>
  );
  return jogo.componente ? (
    <Link href={`/jogos/${jogo.id}`} className="jogo-card">{conteudo}</Link>
  ) : (
    <div className="jogo-card travado">{conteudo}</div>
  );
}

export default function JogosCliente({ aluno, materias }) {
  const [busca, setBusca] = useState("");

  const porMateria = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const filtrados = jogos.filter((j) =>
      [j.titulo, j.bncc, j.materia].some((texto) => texto.toLowerCase().includes(termo))
    );
    return ORDEM_MATERIAS
      .map((id) => ({ id, itens: filtrados.filter((j) => j.materiaId === id) }))
      .filter((m) => m.itens.length > 0);
  }, [busca]);

  // Destaque: a criatura mais avançada do aluno
  const lider = [...materias].sort((a, b) => b.nivel - a.nivel || b.xp - a.xp)[0];

  return (
    <TelaAluno aluno={aluno} busca={busca} setBusca={setBusca}>
      {!busca && (
        <section className="destaque" style={corDaMateria(lider.id)}>
          <div className="destaque-texto">
            <h1>Olá, {aluno.nome}!</h1>
            <p>
              {lider.companheiro} está no nível {lider.nivel}. Vença batalhas no CombateQuiz para
              ganhar XP e evoluir.
            </p>
            <BarraProgresso
              rotulo="Próximo nível"
              valor={`${lider.xp} / ${lider.xpProximoNivel} XP`}
              pct={lider.progressoPct}
            />
            <Link className="btn btn-escuro" href="/combate">Batalhar agora</Link>
          </div>
          <img src={lider.arte} alt={lider.companheiro} />
        </section>
      )}

      {porMateria.map(({ id, itens }) => (
        <section key={id} className="materia" style={corDaMateria(id)}>
          <h2>{MATERIAS[id].nome}</h2>
          <div className="jogos-grade">
            {itens.map((j) => <CardJogo key={j.id} jogo={j} />)}
          </div>
        </section>
      ))}

      {porMateria.length === 0 && (
        <p className="vazio">Nenhum jogo encontrado para “{busca}”. Tente o nome de uma matéria.</p>
      )}
    </TelaAluno>
  );
}
