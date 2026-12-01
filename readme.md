# Portfólio — Natã Pires

Site pessoal feito com [Astro](https://astro.build), com visual de terminal, tema escuro/claro e conteúdo separado do layout.

**Site:** [natapiresdev.vercel.app](https://natapiresdev.vercel.app/)

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera ./dist
```

Requer Node 18.17+.

## Onde editar o conteúdo

| Arquivo | O que muda |
| --- | --- |
| `src/data/profile.ts` | Nome, textos, contatos, skills, currículo |
| `src/data/experience.ts` | Experiências profissionais |
| `src/data/projects.ts` | Projetos (basta adicionar um item ao array) |

## Estrutura

```text
public/            # imagens, favicon e currículo (servidos como estão)
src/
├── components/    # Hero, About, Experience, Projects, Contact, Header, Footer
├── data/          # conteúdo em TypeScript
├── layouts/       # Layout.astro (head, SEO, tema)
├── pages/         # index.astro
├── scripts/       # main.ts: tema, menu mobile, efeito de digitação
└── styles/        # global.css: variáveis de cor e estilos base
```

## Deploy

Na Vercel o framework Astro é detectado automaticamente (`vercel.json`).
