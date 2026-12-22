"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import Link from "next/link";
import TelaAluno from "@/components/aluno/TelaAluno";
import { jogos } from "@/lib/jogos";
import { corDaMateria } from "@/lib/materias";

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

  if (!Jogo) {
    return (
      <TelaAluno aluno={aluno}>
        <div className="vazio">
          <h1>Jogo não encontrado</h1>
          <Link className="btn btn-escuro" href="/jogos">Voltar aos jogos</Link>
        </div>
      </TelaAluno>
    );
  }

  const bncc = [
    { rotulo: "Componente", valor: jogo.materia },
    { rotulo: "Ano", valor: jogo.ano },
    { rotulo: "Unidade temática", valor: jogo.trilha },
    { rotulo: "Habilidade", valor: jogo.bncc },
  ];

  return (
    <TelaAluno aluno={aluno} style={corDaMateria(jogo.materiaId)}>
      <div className="jogo-topo">
        <Link className="btn btn-claro" href="/jogos">Voltar aos jogos</Link>
        <h1>{jogo.titulo}</h1>
      </div>

      <div className="jogo-moldura">
        <div className="game-shell jogo-area">
          <Jogo onBack={() => router.push("/jogos")} />
        </div>
      </div>

      <section className="bncc">
        <h2>Este jogo na BNCC</h2>
        <p>{jogo.descricao}</p>
        <dl>
          {bncc.map((l) => (
            <div key={l.rotulo}>
              <dt>{l.rotulo}</dt>
              <dd>{l.valor}</dd>
            </div>
          ))}
        </dl>
      </section>
    </TelaAluno>
  );
}
