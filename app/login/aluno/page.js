"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAluno } from "@/app/actions";
import TelaLogin from "@/components/TelaLogin";

export default function LoginAluno() {
  const [codigo, setCodigo] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();

  async function entrar(e) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    const res = await loginAluno(null, new FormData(e.currentTarget));
    if (res?.ok) return router.push("/jogos");
    setErro(res?.erro || "Não foi possível entrar.");
    setEnviando(false);
  }

  return (
    <TelaLogin
      titulo="Entrar como aluno"
      ajuda="Use o código que está na sua carteirinha."
      erro={erro}
      enviando={enviando}
      onSubmit={entrar}
    >
      <label className="campo">
        Código de acesso
        <input
          className="campo-codigo"
          name="codigo"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          placeholder="0000-0000"
          inputMode="numeric"
          autoComplete="off"
          autoFocus
        />
      </label>
    </TelaLogin>
  );
}
