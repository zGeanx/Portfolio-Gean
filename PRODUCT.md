# Product

<!-- impeccable:product-schema 1 -->

> Fatos extraídos do repositório (dados, textos e README). Itens marcados com _(inferido)_ não foram confirmados pelo Gean.

## Platform

web

## Users

- Recrutadores e líderes técnicos avaliando candidatos a vagas de desenvolvedor full stack, muitas vezes pelo celular, com pouco tempo _(inferido)_.
- Pessoas que querem propor um projeto ou colaboração.

O trabalho deles: decidir em poucos minutos se vale chamar o Gean para uma conversa.

## Product Purpose

Portfólio pessoal de Gean Luca, desenvolvedor full stack em Pelotas, RS. Mostra quatro aplicações com demo no ar, três delas com código aberto, e leva a pessoa a entrar em contato ou abrir o currículo.

## Positioning

Cada competência citada pode ser conferida: os quatro projetos têm demo no ar, três têm repositório público (o da API Pulso é privado), e juntos cobrem interface, API, banco de dados e deploy.

## Operating Context

A visita costuma começar por um link no currículo, no LinkedIn ou no GitHub. O visitante alterna entre o site, a demo e o repositório.

## Capabilities and Constraints

- TanStack Start (React 19, Vite 8), Tailwind CSS v4, Nitro em Cloudflare Workers.
- Bilíngue: pt-BR em `/` (padrão) e inglês em `/en`, com paridade de chaves garantida por tipo.
- Temas claro e escuro, com script anti-flicker.
- Formulário de contato via server function + Resend, com honeypot, tempo mínimo e rate limit.
- CSP restritiva: scripts, imagens e conexões só do próprio domínio, mais o script do Web Analytics da Cloudflare.
- IDs de seção usados em links: `inicio`, `projetos`, `sobre`, `tecnologias`, `contato`, `projeto-{id}`.

## Brand Commitments

- Nome: Gean Luca. Domínio: geanluca.dev.
- Voz: primeira pessoa, direta, sem exagero.

## Evidence on Hand

- Projetos: Pulso TV, Sistema de Folgas, API Pulso, Books Library (`src/data/portfolio.ts`), com capturas em `src/assets/`.
- Retrato: `src/assets/profile.webp`.
- Currículo: `public/gean-luca-cv.pdf` e, em inglês, `public/gean-luca-cv-en.pdf`.
- Formação: Análise e Desenvolvimento de Sistemas, Senac RS, cursando o último semestre (dezembro de 2026).
- Não existem depoimentos, clientes, métricas de uso ou anos de experiência registrados. Não inventar.

## Product Principles

1. Prova antes de adjetivo: toda afirmação aponta para um projeto ou para o código dele.
2. O trabalho aparece cedo.
3. Contato e currículo estão sempre a um toque.
4. Celular e desktop têm o mesmo peso.

## Accessibility & Inclusion

Contraste AA, navegação completa por teclado, foco visível, `prefers-reduced-motion` respeitado, conteúdo legível sem JavaScript.
