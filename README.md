# 🌊 Maré do Saber (StudyMons)

![Next.js](https://skillicons.dev/icons?i=nextjs,tailwind,js,css,prisma,sqlite)

**Plataforma educacional gamificada para o ensino fundamental**, construída em **30 horas ininterruptas** durante o Hackathon 2026 do IFSP-Caraguatatuba, em parceria com a **Secretaria da Educação de Caraguatatuba (SEDUC)** e a **STII**.

O projeto nasce de um problema real de sala de aula: manter alunos do ensino fundamental engajados com o conteúdo alinhado à **BNCC**. A resposta foi transformar o conteúdo escolar em uma jornada de RPG: cada matéria tem uma criatura, avaliações viram batalhas e o progresso do aluno vira evolução e ranking.

![Tela de jogos do aluno](docs/screenshots/jogos.webp)

## 🎮 Funcionalidades

**Aluno** (entra com um código de acesso, sem senha)

- **Jogos**: 7 minigames de 7 matérias, cada um com a habilidade da BNCC correspondente
- **Meus Studymons**: uma criatura por matéria, com nível, progresso e taxa de acerto
- **CombateQuiz**: batalha de perguntas em 8 matérias; vencer dá 100 XP, e a criatura evolui no nível 5
- **Ranking**: geral e por matéria
- **Perfil**: XP total, taxa de acerto e a equipe de criaturas

**Gestor** (entra com e-mail e senha)

- **Painel**: respostas e XP por período
- **Turmas**: relatório por turma e cadastro de alunos, com código de acesso gerado na hora
- **Análise**: resumo do desempenho por matéria, com respostas prontas montadas a partir dos dados reais (não usa IA)

## 📸 Telas

| Início | Meus Studymons |
| --- | --- |
| ![Tela inicial](docs/screenshots/inicio.webp) | ![Meus Studymons](docs/screenshots/studymons.webp) |

| CombateQuiz | Ranking |
| --- | --- |
| ![Batalha de perguntas](docs/screenshots/combate.webp) | ![Ranking da sala](docs/screenshots/ranking.webp) |

| Math Ship (Matemática) | Roda da Preguiça (Português) |
| --- | --- |
| ![Jogo Math Ship](docs/screenshots/jogo-math-ship.webp) | ![Jogo Roda da Preguiça](docs/screenshots/jogo-roda-da-preguica.webp) |

| Ciensapo (Ciências) | Painel do gestor |
| --- | --- |
| ![Jogo Ciensapo](docs/screenshots/jogo-ciensapo.webp) | ![Painel do gestor](docs/screenshots/painel-gestor.webp) |

| Perfil | Relatório da turma |
| --- | --- |
| ![Perfil do aluno](docs/screenshots/perfil.webp) | ![Relatório da turma](docs/screenshots/relatorio-turma.webp) |

![Análise de desempenho](docs/screenshots/analise.webp)

## 🛠️ Stack

- **Next.js 14** (App Router e Server Actions) e **React 18**
- **Prisma** com **SQLite**
- CSS próprio nas telas e **Tailwind CSS** nos minigames

## 🚀 Como rodar

Pré-requisito: [Node.js](https://nodejs.org) 18.17 ou superior. O banco é um arquivo local, sem servidor para configurar.

```bash
npm install
npm run setup
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). Nas próximas vezes, basta `npm run dev`.

> `npm run setup` cria as tabelas e carrega os dados de exemplo. Rodá-lo de novo **apaga** os dados atuais e volta aos de exemplo.

**Logins de exemplo**

| Perfil | Acesso |
| --- | --- |
| Aluno | código `7841-2241` |
| Gestor | `professor@escola.com` / `senha123` |

## 🧱 Estrutura

```
app/                  rotas (App Router)
  actions.js          Server Actions: login, XP, ranking e relatórios
  styles/             CSS das telas, um arquivo por área (cores em tokens.css)
  login/              login do aluno e do gestor
  jogos/              catálogo e página de cada jogo
  studymons/          criaturas do aluno
  combate/            batalha de perguntas
  ranking/  perfil/
  dashboard/          painel, turmas e análise do gestor
components/           peças usadas em mais de uma tela
  aluno/  gestor/     cabeçalho, seletor de criaturas e menu do gestor
  games/              minigames
lib/
  materias.js         nome, arte e cor de cada matéria
  jogos.js            catálogo de jogos
  regras.js           XP por vitória, XP por nível e nível de evolução
  games/quizData.js   perguntas do CombateQuiz
prisma/               schema, migrations e dados de exemplo
public/               imagens
docs/screenshots/     imagens deste README
```

## 🗺️ Roadmap

- [ ] Assinar o cookie de sessão: hoje ele guarda só o id do usuário e pode ser forjado, então o projeto **não deve ser publicado com dados reais de alunos**
- [ ] Dar XP e registrar histórico também nos minigames (hoje só o CombateQuiz conta)
- [ ] Customização do personagem no perfil
- [ ] Minigame de História, jogos marcados como "Em breve" e capas que faltam

## 🏆 Contexto do hackathon

Desenvolvido do zero à entrega funcional em uma maratona de 30 horas, com escopo, design de mecânicas de jogo e implementação conduzidos em paralelo, incluindo negociação de conteúdo pedagógico alinhado à BNCC junto à equipe da SEDUC.
