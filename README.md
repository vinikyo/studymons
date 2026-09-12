# 🌊 Maré do Saber (StudyMons)

![Next.js](https://skillicons.dev/icons?i=nextjs,tailwind,js,css)

**Plataforma educacional gamificada para o ensino fundamental**, construída em **30 horas ininterruptas** durante o Hackathon 2026 do IFSP-Caraguatatuba, em parceria com a **Secretaria da Educação de Caraguatatuba (SEDUC)** e a **STII**.

O projeto nasce de um problema real de sala de aula: manter alunos do ensino fundamental engajados com o conteúdo alinhado à **BNCC**. A resposta foi transformar o conteúdo escolar em uma jornada de RPG — trilhas de matérias viram fases, avaliações viram batalhas contra chefes, e o progresso do aluno vira personagem e ranking.

---

## 🎮 O que já existe

- **Login** — acesso simplificado por código, pensado para uso em sala de aula
- **`/hub`** — trilha com as 3 matérias: Português, Matemática e Ciências
- **`/quiz/[materia]`** — quiz-batalha estilo RPG: o aluno enfrenta um "chefe" com barra de HP, e cada resposta certa é um ataque
- **`/personagem`** — tela de customização/status do personagem do aluno
- **`/ranking`** — ranking geral entre os alunos, pensado como reforço de engajamento

Todo o front-end já está funcional com dados mock (`lib/mockData.js`), simulando o comportamento real da aplicação — arquitetura pronta para ser plugada em um backend real sem refatoração estrutural.

## 🛠️ Stack

- **Next.js** (App Router)
- **Tailwind CSS**
- **JavaScript**

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🗺️ Roadmap

- [ ] Autenticação real via Server Action (leitura de código + criação de sessão)
- [ ] Substituir os imports de `lib/mockData.js` por leitura do banco nas páginas Server Component (`hub`, `personagem`, `ranking`)
- [ ] Persistência de progresso do aluno (histórico de acertos por matéria)
- [ ] Painel do professor/gestor (acompanhamento de turma)

## 🏆 Contexto do hackathon

Desenvolvido do zero à entrega funcional em uma maratona de 30 horas, com escopo, design de mecânicas de jogo e implementação conduzidos em paralelo — incluindo negociação de conteúdo pedagógico alinhado à BNCC junto à equipe da SEDUC.

---

Feito por [Vinícius Garcia](https://github.com/vinikyo)
