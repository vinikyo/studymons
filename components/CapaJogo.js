import { arteDaCriatura, corDaMateria } from "@/lib/materias";

// Capa do jogo. Sem imagem própria, mostra a criatura na cor da matéria.
export default function CapaJogo({ jogo }) {
  return (
    <div className="capa" style={corDaMateria(jogo.materiaId)}>
      {jogo.imagem ? (
        <img className="capa-foto" src={jogo.imagem} alt="" />
      ) : (
        <img className="capa-criatura" src={arteDaCriatura(jogo.materiaId)} alt="" />
      )}
    </div>
  );
}
