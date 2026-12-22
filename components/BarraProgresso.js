// Barra com rótulo e valor. A cor vem de --cor (ver corDaMateria).
export default function BarraProgresso({ rotulo, valor, pct }) {
  return (
    <div className="barra">
      <div className="barra-rotulo">
        <span>{rotulo}</span>
        <span>{valor}</span>
      </div>
      <div className="barra-trilho">
        <div className="barra-cheia" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
