"use client";

import { useState } from "react";
import SeletorStudymon from "@/components/aluno/SeletorStudymon";
import TelaAluno from "@/components/aluno/TelaAluno";
import BarraProgresso from "@/components/BarraProgresso";
import { corDaMateria } from "@/lib/materias";

export default function StudymonsCliente({ aluno, materias, nivelEvolucao }) {
  const [id, setId] = useState(materias[0].id);
  const m = materias.find((item) => item.id === id);
  const evoluido = m.estagioEvolucao === "evolved";

  return (
    <TelaAluno aluno={aluno} className="tela-colorida" style={corDaMateria(id)}>
      <h1 className="tela-titulo">Meus Studymons</h1>
      <SeletorStudymon materias={materias} selecionada={id} onSelecionar={setId} />

      <section className="ficha">
        <div className="ficha-arte">
          <img key={id} src={m.arte} alt={m.companheiro} />
        </div>
        <div className="ficha-info">
          <h2>{m.companheiro}</h2>
          <p className="ficha-etiquetas">
            <span>{m.nome}</span>
            <span>nível {m.nivel}</span>
            <span>{evoluido ? "evoluído" : `evolui no nível ${nivelEvolucao}`}</span>
          </p>
          <p>{m.descricao}</p>

          <BarraProgresso
            rotulo="Próximo nível"
            valor={`${m.xp} / ${m.xpProximoNivel} XP`}
            pct={m.progressoPct}
          />
          <BarraProgresso
            rotulo={`Acertos em ${m.questoesRealizadas} ${m.questoesRealizadas === 1 ? "questão" : "questões"}`}
            valor={`${m.acertosPct}%`}
            pct={m.acertosPct}
          />
        </div>
      </section>
    </TelaAluno>
  );
}
