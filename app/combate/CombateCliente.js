"use client";

import { useState } from "react";
import SeletorStudymon from "@/components/aluno/SeletorStudymon";
import TelaAluno from "@/components/aluno/TelaAluno";
import { corDaMateria } from "@/lib/materias";
import { QUIZ_BANK } from "@/lib/games/quizData";
import { salvarBatalha, registrarResposta } from "@/app/actions";
import CenaCombate from "./CenaCombate";

const HP_MAX = 3;
const PAUSA_ACERTO = 900;
const PAUSA_ERRO = 1800; // mais longa, para dar tempo de ler a resposta certa

const nivelInsuficiente = (m) => m.nivel < m.nivelMinimoCombate;

export default function CombateCliente({ aluno, materias }) {
  const [id, setId] = useState((materias.find((m) => !nivelInsuficiente(m)) || materias[0]).id);
  const [fase, setFase] = useState("selecao"); // selecao | batalha | fim
  const [hpEu, setHpEu] = useState(HP_MAX);
  const [hpInimigo, setHpInimigo] = useState(HP_MAX);
  const [qIndex, setQIndex] = useState(0);
  const [escolha, setEscolha] = useState(null);
  const [resultado, setResultado] = useState(null); // retorno de salvarBatalha

  const m = materias.find((item) => item.id === id);
  const bloqueado = nivelInsuficiente(m);
  const questoes = QUIZ_BANK[id].questions;
  const questao = questoes[qIndex];
  const acertou = escolha === questao.correct;
  const venceu = hpInimigo === 0;

  function iniciar() {
    setResultado(null);
    setHpEu(HP_MAX);
    setHpInimigo(HP_MAX);
    setQIndex(0);
    setEscolha(null);
    setFase("batalha");
  }

  function responder(idx) {
    if (escolha !== null) return;
    setEscolha(idx);
    const certo = idx === questao.correct;
    const registro = registrarResposta(id, certo); // grava cada resposta no histórico
    const novoHpInimigo = certo ? hpInimigo - 1 : hpInimigo;
    const novoHpEu = certo ? hpEu : hpEu - 1;
    setHpInimigo(novoHpInimigo);
    setHpEu(novoHpEu);

    setTimeout(async () => {
      if (novoHpInimigo === 0) {
        await registro; // o XP é gravado nesta última resposta
        setResultado(await salvarBatalha(id)); // salva XP e evolução
      }
      if (novoHpInimigo === 0 || novoHpEu === 0) {
        setFase("fim");
        return;
      }
      setQIndex((q) => (q + 1) % questoes.length);
      setEscolha(null);
    }, certo ? PAUSA_ACERTO : PAUSA_ERRO);
  }

  function classeDaOpcao(idx) {
    if (escolha === null) return "";
    if (idx === questao.correct) return "certa";
    return idx === escolha ? "errada" : "apagada";
  }

  return (
    <TelaAluno aluno={aluno} style={corDaMateria(id)}>
      {fase === "selecao" && (
        <>
          <h1 className="tela-titulo">Quem vai enfrentar o fantasma?</h1>
          <SeletorStudymon
            materias={materias}
            selecionada={id}
            onSelecionar={setId}
            bloqueada={nivelInsuficiente}
          />
          <CenaCombate materia={m} bloqueado={bloqueado} />
          <div className="combate-acao">
            {bloqueado ? (
              <p>
                {m.companheiro} está no nível {m.nivel} e precisa chegar ao {m.nivelMinimoCombate} para
                batalhar. Escolha outra criatura.
              </p>
            ) : (
              <>
                <p>Acerte {HP_MAX} perguntas de {m.nome} antes de errar {HP_MAX}.</p>
                <button className="btn btn-escuro" onClick={iniciar}>
                  Batalhar com {m.companheiro}
                </button>
              </>
            )}
          </div>
        </>
      )}

      {fase === "batalha" && (
        <>
          <CenaCombate
            materia={m}
            hpEu={hpEu}
            hpInimigo={hpInimigo}
            hpMax={HP_MAX}
            golpe={escolha === null ? null : acertou ? "inimigo" : "eu"}
          />
          <section className="pergunta">
            <h2>{questao.text}</h2>
            <div className="pergunta-opcoes">
              {questao.options.map((opcao, idx) => (
                <button
                  key={opcao}
                  className={classeDaOpcao(idx)}
                  disabled={escolha !== null}
                  onClick={() => responder(idx)}
                >
                  {opcao}
                </button>
              ))}
            </div>
            <p className="pergunta-retorno" aria-live="polite">
              {escolha !== null &&
                (acertou ? "Acertou! O fantasma levou dano." : `A resposta certa é: ${questao.options[questao.correct]}.`)}
            </p>
          </section>
        </>
      )}

      {fase === "fim" && (
        <>
          <CenaCombate materia={m} hpEu={hpEu} hpInimigo={hpInimigo} hpMax={HP_MAX} />
          <div className="combate-acao" role="status">
            <h1>{venceu ? "Vitória!" : "O fantasma venceu dessa vez"}</h1>
            {venceu ? (
              <>
                {resultado?.ok ? (
                  <p>{m.companheiro} ganhou {resultado.xpGanho} de XP.</p>
                ) : (
                  <p>Não foi possível salvar o XP desta batalha.</p>
                )}
                {resultado?.subiuNivel && <p>Subiu para o nível {resultado.nivel}!</p>}
                {resultado?.evoluiu && <p>{m.companheiro} evoluiu!</p>}
              </>
            ) : (
              <p>Reveja as perguntas e tente de novo.</p>
            )}
            <div className="combate-botoes">
              <button className="btn btn-escuro" onClick={iniciar}>Batalhar de novo</button>
              <button className="btn btn-claro" onClick={() => setFase("selecao")}>Trocar criatura</button>
            </div>
          </div>
        </>
      )}
    </TelaAluno>
  );
}
