import Link from "next/link";
import { redirect } from "next/navigation";
import { getDadosAluno } from "@/app/actions";
import TelaAluno from "@/components/aluno/TelaAluno";
import { corDaMateria } from "@/lib/materias";

export default async function Perfil() {
  const dados = await getDadosAluno();
  if (!dados) redirect("/login/aluno");
  const { aluno, materias } = dados;

  const questoes = materias.reduce((soma, m) => soma + m.questoesRealizadas, 0);
  const acertos = materias.reduce((soma, m) => soma + m.acertos, 0);
  const numeros = [
    { rotulo: "XP total", valor: aluno.xpTotal },
    { rotulo: "Questões respondidas", valor: questoes },
    { rotulo: "Taxa de acerto", valor: questoes ? `${Math.round((acertos / questoes) * 100)}%` : "–" },
  ];

  return (
    <TelaAluno aluno={aluno}>
      <section className="perfil-topo">
        <span className="perfil-avatar" aria-hidden>{aluno.nome[0]}</span>
        <div>
          <h1>{aluno.nome}</h1>
          <p>Turma {aluno.turma}</p>
        </div>
      </section>

      <dl className="numeros">
        {numeros.map((n) => (
          <div key={n.rotulo}>
            <dt>{n.rotulo}</dt>
            <dd>{n.valor}</dd>
          </div>
        ))}
      </dl>

      <h2 className="tela-subtitulo">Sua equipe</h2>
      <ul className="equipe">
        {materias.map((m) => (
          <li key={m.id} style={corDaMateria(m.id)}>
            <img src={m.arte} alt="" />
            <strong>{m.companheiro}</strong>
            <span>{m.nome}, nível {m.nivel}</span>
          </li>
        ))}
      </ul>
      <Link className="btn btn-escuro" href="/studymons">Ver detalhes</Link>
    </TelaAluno>
  );
}
