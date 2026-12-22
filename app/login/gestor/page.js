"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginGestor } from "@/app/actions";
import TelaLogin from "@/components/TelaLogin";

export default function LoginGestor() {
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const router = useRouter();

  async function entrar(e) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    const res = await loginGestor(null, new FormData(e.currentTarget));
    if (res?.ok) return router.push("/dashboard");
    setErro(res?.erro || "Não foi possível entrar.");
    setEnviando(false);
  }

  return (
    <TelaLogin
      titulo="Entrar como gestor"
      ajuda="Acompanhe suas turmas e o progresso dos alunos."
      erro={erro}
      enviando={enviando}
      onSubmit={entrar}
    >
      <label className="campo">
        E-mail
        <input name="email" type="email" autoComplete="username" autoFocus />
      </label>
      <label className="campo">
        Senha
        <input name="senha" type={mostrarSenha ? "text" : "password"} autoComplete="current-password" />
      </label>
      <label className="campo-opcao">
        <input type="checkbox" checked={mostrarSenha} onChange={(e) => setMostrarSenha(e.target.checked)} />
        Mostrar senha
      </label>
    </TelaLogin>
  );
}
