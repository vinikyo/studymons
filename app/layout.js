import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "./globals.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/entrada.css";
import "./styles/aluno.css";
import "./styles/jogos.css";
import "./styles/combate.css";
import "./styles/gestor.css";

export const metadata = {
  title: "StudyMons",
  description: "Hub escolar gamificado com jogos educativos, quizzes e ranking por sala.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
