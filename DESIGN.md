# Design

Identidade "camada por camada": o site mostra a aplicação inteira, da tela à infraestrutura.

## Regras

1. **Cor é profundidade.** Claro é o que a pessoa vê (interface), preto é infraestrutura (deploy). Cabeçalho, abertura, contato e rodapé ficam sobre o preto; o meio da página é cinza-claro.
2. **Ferrugem é a única cor viva.** `--signal` marca ação (botões principais, idioma ativo, confirmações, a requisição que atravessa as placas) e o mesmo tom identifica a camada de dados. O resto é neutro.
3. **Sem azul, vinho, rosa ou coral.** Decisão do Gean. Erros sobre o preto usam âmbar (`--alert`), que não se confunde com a ferrugem.
4. **As camadas são a assinatura.** Aparecem abertas nos projetos (`LayerStack`) e como abas com nome e tecnologias atrás do retrato na abertura. Rotas, tabelas e plataformas desenhadas nas placas vêm do código dos repositórios.
5. **Celular e desktop têm o mesmo peso.** No celular a navegação fica no dock inferior, que só aparece depois da abertura para não cobrir o retrato.

## Cor (OKLCH, tema claro)

| Token          | Valor                   | Uso                               |
| -------------- | ----------------------- | --------------------------------- |
| `--background` | `oklch(0.945 0.003 60)` | Fundo da página                   |
| `--layer-0`    | `oklch(0.99 0.002 60)`  | Interface, superfícies            |
| `--layer-1`    | `oklch(0.81 0.005 60)`  | API                               |
| `--layer-2`    | `oklch(0.66 0.19 40)`   | Dados (texto escuro por cima)     |
| `--layer-3`    | `oklch(0.19 0.004 60)`  | Deploy; também `--abyss`, o preto |
| `--signal`     | `oklch(0.66 0.19 40)`   | Ação (texto escuro por cima)      |
| `--accent`     | `oklch(0.52 0.165 38)`  | Foco sobre fundo claro            |
| `--alert`      | `oklch(0.87 0.13 88)`   | Erro no formulário                |

O tema claro é o padrão para todo visitante; o escuro só entra por escolha no botão e redefine os mesmos tokens em `:root.dark`. Sobre o preto, a classe `.on-abyss` troca os valores de texto, borda e destaque, então os componentes funcionam ali sem variação própria.

## Tipografia

- **Funnel Display** em títulos e nomes, peso 500 a 600, espaçamento negativo.
- **Funnel Sans** em texto corrido, a partir de 1.0625rem.
- Mono do sistema só em código de verdade (rotas, colunas, hosts).

## Forma

Cartões 1.75rem, botões e campos 0.75 a 1rem. Profundidade vem da lateral das placas, sem sombras difusas nem gradientes.

## Movimento

- Uma sequência grande na abertura (título, retrato, placas); o resto responde a uma ação.
- Curvas: `--ease-out` em entradas, `--ease-spring` nas placas. Pressionar botão: escala 0.97.
- Abrir e fechar usa transição, nunca keyframe, para poder ser interrompido.
- Com `prefers-reduced-motion`, tudo já aparece no lugar.

## Acessibilidade

Contraste AA nos dois temas, foco visível (ferrugem), alvos de toque de 44px, conteúdo decorativo das placas fora da árvore de acessibilidade.
