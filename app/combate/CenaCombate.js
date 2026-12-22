import { MATERIAS } from "@/lib/materias";

function Vida({ nome, hp, max, className }) {
  return (
    <div className={`vida ${className}`}>
      <span>{nome}</span>
      <div className="vida-trilho" role="img" aria-label={`${nome}: ${hp} de ${max} de vida`}>
        {Array.from({ length: max }, (_, i) => (
          <i key={i} className={i < hp ? "cheia" : ""} />
        ))}
      </div>
    </div>
  );
}

// Cenário com a criatura do aluno e o monstro. Sem `hpEu`, mostra só a cena.
export default function CenaCombate({ materia, bloqueado, hpEu, hpInimigo, hpMax, golpe }) {
  const costas = MATERIAS[materia.id].costas;
  const derrotado = hpInimigo === 0;

  return (
    <div className="cena">
      <img
        className={`cena-eu ${costas ? "pixel" : ""} ${bloqueado ? "cinza" : ""} ${golpe === "eu" ? "atingido" : ""}`}
        src={costas || materia.arte}
        alt={materia.companheiro}
      />
      <img
        className={`cena-inimigo pixel ${golpe === "inimigo" ? "atingido" : ""}`}
        src={`/studymons/combate/${derrotado ? "fantasmaDerrota" : "fantasmaVivo"}.png`}
        alt={derrotado ? "Fantasma derrotado" : "Fantasma"}
      />
      {hpEu !== undefined && (
        <>
          <Vida className="vida-inimigo" nome="Fantasma" hp={hpInimigo} max={hpMax} />
          <Vida className="vida-eu" nome={materia.companheiro} hp={hpEu} max={hpMax} />
        </>
      )}
    </div>
  );
}
