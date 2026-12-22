import { getResumoPainel } from "@/app/actions";
import { jogos } from "@/lib/jogos";
import PainelCliente from "./PainelCliente";

// PAINEL (Novidades): resumo por período + grade de jogos.
export default async function DashboardPainel() {
  const resumoInicial = await getResumoPainel("hoje");
  // só os jogos jogáveis aparecem na grade de novidades
  const jogaveis = jogos.filter((j) => j.componente);

  return <PainelCliente resumoInicial={resumoInicial} jogos={jogaveis} />;
}
