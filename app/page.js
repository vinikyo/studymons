import Link from "next/link";
import { MATERIAS } from "@/lib/materias";

export default function Inicial() {
  return (
    <main className="fundo-marca inicial">
      <div className="inicial-criaturas" aria-hidden>
        {["portugues", "arte", "matematica", "ciencias", "geografia"].map((id) => (
          <img key={id} src={MATERIAS[id].arte} alt="" />
        ))}
      </div>
      <h1>StudyMons</h1>
      <p>Jogue, aprenda e faça suas criaturas evoluírem.</p>
      <div className="inicial-acoes">
        <Link className="btn btn-claro btn-bloco" href="/login/aluno">Sou aluno</Link>
        <Link className="btn btn-escuro btn-bloco" href="/login/gestor">Sou gestor</Link>
      </div>
    </main>
  );
}
