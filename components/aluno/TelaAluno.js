import StudyHeader from "./StudyHeader";

// Moldura das telas do aluno: cabeçalho + conteúdo centralizado.
export default function TelaAluno({ aluno, busca, setBusca, className = "", style, children }) {
  return (
    <div className={`tela-aluno ${className}`} style={style}>
      <StudyHeader aluno={aluno} busca={busca} setBusca={setBusca} />
      <main className="tela">{children}</main>
    </div>
  );
}
