"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import Link from "next/link";
import StudyHeader from "@/components/StudyHeader";
import { jogos } from "@/lib/jogos";

// Campo "componente" do catálogo (lib/jogos.js) -> componente React.
// Carregados só no navegador: cada página baixa apenas o seu jogo, e jogos com
// sorteio não divergem entre servidor e cliente.
const COMPONENTES = {
  adivinacao: dynamic(() => import("@/components/games/Adivinacao"), { ssr: false }),
  ciensapo: dynamic(() => import("@/components/games/Ciensapo"), { ssr: false }),
  rodaDaPreguica: dynamic(() => import("@/components/games/RodaDaPreguica"), { ssr: false }),
  mathShip: dynamic(() => import("@/components/games/mathShip"), { ssr: false }),
  artGame: dynamic(() => import("@/components/games/ArtGame"), { ssr: false }),
  wordSearch: dynamic(() => import("@/components/games/WordSearch"), { ssr: false }),
  fillBlanks: dynamic(() => import("@/components/games/FillBlanks"), { ssr: false }),
};

export default function JogoCliente({ id, aluno }) {
  const router = useRouter();
  const jogo = jogos.find((item) => item.id === id);
  const Jogo = jogo ? COMPONENTES[jogo.componente] : null;

  if (!jogo || !Jogo) {
    return (
      <div>
        <StudyHeader aluno={aluno} />
        <div className="tela">
          <div className="tela-centro">
            <div className="jogo-nao-encontrado">
              <h1>Jogo não encontrado.</h1>
              <Link className="btn btn-escuro" href="/jogos">Voltar aos jogos</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Linhas do quadro BNCC. Usamos os campos que existem no catálogo;
  // onde não há dado específico, mostramos um traço.
  const bnccLinhas = [
    { rotulo: "Componente", valor: jogo.materia },
    { rotulo: "Ano / Faixa", valor: jogo.ano },
    { rotulo: "Unidade temática", valor: jogo.trilha || "—" },
    { rotulo: "Objeto de conhecimento", valor: jogo.descricao },
    { rotulo: "Habilidade (BNCC)", valor: jogo.bncc },
  ];

  return (
    <div>
      <StudyHeader aluno={aluno} />
      <div className="tela">
        <div className="tela-centro">
          <div className="jogo-cabecalho">
            <button className="btn-voltar" onClick={() => router.push("/jogos")}>
              ‹ Voltar aos jogos
            </button>
            <h1 className="jogo-titulo">{jogo.titulo}</h1>
          </div>

          {/* moldura padrão com o jogo dentro (estilo Escola Games) */}
          <div className="jogo-moldura">
            <div className="game-shell jogo-area">
              <Jogo onBack={() => router.push("/jogos")} />
            </div>
          </div>

          {/* quadro BNCC relacionado ao jogo */}
          <div className="bncc-quadro">
            <div className="bncc-quadro-titulo">BNCC — Ensino Fundamental</div>
            <div className="bncc-tabela">
              {bnccLinhas.map((l) => (
                <div key={l.rotulo} className="bncc-coluna">
                  <div className="bncc-cabecalho">{l.rotulo}</div>
                  <div className="bncc-valor">{l.valor}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
