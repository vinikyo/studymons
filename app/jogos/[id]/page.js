import { redirect } from "next/navigation";
import { getDadosAluno } from "@/app/actions";
import JogoCliente from "./JogoCliente";

export default async function PaginaDoJogo({ params }) {
  const dados = await getDadosAluno();
  if (!dados) redirect("/login/aluno");
  return <JogoCliente id={params.id} aluno={dados.aluno} />;
}
