import { corDaMateria } from "@/lib/materias";

// Fileira com as criaturas do aluno; a escolhida fica destacada.
// `bloqueada(materia)` marca as que ainda não podem ser usadas.
export default function SeletorStudymon({ materias, selecionada, onSelecionar, bloqueada }) {
  return (
    <div className="seletor" role="group" aria-label="Escolha um Studymon">
      {materias.map((m) => (
        <button
          key={m.id}
          type="button"
          className={`seletor-item ${bloqueada?.(m) ? "bloqueado" : ""}`}
          style={corDaMateria(m.id)}
          aria-pressed={m.id === selecionada}
          onClick={() => onSelecionar(m.id)}
        >
          <img src={m.arte} alt="" />
          <span className="seletor-nome">{m.nome}</span>
          <span className="seletor-nivel">nível {m.nivel}</span>
        </button>
      ))}
    </div>
  );
}
