import Link from "next/link";
import MensagemErro from "./MensagemErro";

// Moldura dos logins de aluno e gestor; os campos vêm em children.
export default function TelaLogin({ titulo, ajuda, erro, enviando, onSubmit, children }) {
  return (
    <main className="fundo-marca">
      <form className="login-card" onSubmit={onSubmit}>
        <img src="/studymons/logo.png" alt="StudyMons" className="login-logo" />
        <h1>{titulo}</h1>
        <p className="login-ajuda">{ajuda}</p>
        {children}
        <MensagemErro>{erro}</MensagemErro>
        <button className="btn btn-escuro btn-bloco" type="submit" disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </button>
        <Link href="/" className="link-voltar">Voltar ao início</Link>
      </form>
    </main>
  );
}
