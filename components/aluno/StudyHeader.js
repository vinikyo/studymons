"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/app/actions";

const links = [
  { href: "/jogos", label: "Jogos" },
  { href: "/studymons", label: "Meus Studymons" },
  { href: "/combate", label: "CombateQuiz" },
  { href: "/ranking", label: "Ranking" },
];

// Cabeçalho das telas do aluno. A busca só aparece quando a tela a usa.
export default function StudyHeader({ busca, setBusca, aluno }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    if (!menuAberto) return;
    const fecharComEsc = (e) => e.key === "Escape" && setMenuAberto(false);
    document.addEventListener("keydown", fecharComEsc);
    return () => document.removeEventListener("keydown", fecharComEsc);
  }, [menuAberto]);

  async function sair() {
    await logout();
    router.push("/");
  }

  return (
    <header className="cabecalho">
      <div className="cabecalho-topo">
        <Link href="/jogos" className="cabecalho-marca">
          <img src="/studymons/logo.png" alt="" />
          StudyMons
        </Link>

        {setBusca && (
          <input
            type="search"
            className="cabecalho-busca"
            placeholder="Pesquise por jogo ou matéria"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            aria-label="Pesquisar jogos"
          />
        )}

        <div className="cabecalho-conta">
          <span className="cabecalho-xp">{aluno.xpTotal} XP</span>
          <button
            className="cabecalho-avatar"
            onClick={() => setMenuAberto((v) => !v)}
            aria-label="Menu do perfil"
            aria-expanded={menuAberto}
          >
            {aluno.nome[0]}
          </button>

          {menuAberto && (
            <>
              <div className="menu-fundo" onClick={() => setMenuAberto(false)} />
              <div className="menu-conta">
                <strong>{aluno.nome}</strong>
                <Link href="/perfil" onClick={() => setMenuAberto(false)}>Meu perfil</Link>
                <button onClick={sair}>Sair</button>
              </div>
            </>
          )}
        </div>
      </div>

      <nav className="cabecalho-nav">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
