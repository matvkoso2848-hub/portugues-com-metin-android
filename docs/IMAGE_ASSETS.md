# Ativos visuais — v0.6

Os quatro SVGs desta versão são ilustrações vetoriais originais criadas para o protótipo, sem dependência de imagens externas.

| Palavra | Ficheiro | Intenção pedagógica |
|---|---|---|
| fome | `assets/images/fome.svg` | Duas crianças imaginam uma mesa com comida; comunica desejo/necessidade de comer. |
| água | `assets/images/agua.svg` | Copo e jarro com água; representa a substância. |
| cansado | `assets/images/cansado.svg` | Pessoa a descansar no sofá; representa cansaço. |
| comer | `assets/images/comer.svg` | Pessoas a partilhar uma refeição; representa a ação. |

Cada SVG contém título e descrição acessíveis. A ilustração de “fome” usa como referência criativa o conceito aprovado pelo utilizador: crianças a pensar em comida. Antes da versão pública, validar compreensão por falantes nativos e melhorar a arte se necessário.


## v2.2.0 additions

| Palavra | Ficheiro | Intenção pedagógica |
|---|---|---|
| porta | `assets/images/porta.svg` | Porta de madeira entreaberta, com a passagem e a luz visíveis. |
| mesa | `assets/images/mesa.svg` | Mesa com tampo, pernas e um livro pousado em cima. |
| cadeira | `assets/images/cadeira.svg` | Cadeira com assento, pernas e encosto claramente representados. |
| cozinha | `assets/images/cozinha.svg` | Divisão com armários, bancada, fogão e janela. |

All four are original vector illustrations with accessible Portuguese title/description metadata and no visible embedded words.


## v2.3.0 — WebP pilot

The `cozinha` vocabulary entry now uses `assets/images/cozinha.webp` (1200 × 800, optimized WebP, generated specifically for this learning app). The original `cozinha.svg` remains in the package and is referenced as a fallback if the WebP cannot load. The WebP is used consistently in the lesson, flashcard reverse, image-matching game and image crossword clue, and is included in the service-worker precache. It contains no visible words.

This release intentionally tests one non-SVG image before converting more of the library. SVG remains suitable for simple diagrams and scalable icons; WebP is suitable for detailed painted or photographic-style vocabulary scenes. Keep image files compressed, text-free, semantically accurate, and accompanied by Portuguese alt text.


## v2.12.0 — communication vocabulary WebP batch

| Palavra | Ficheiro | Intenção pedagógica |
|---|---|---|
| perguntar | `assets/images/perguntar.webp` | Uma pessoa faz uma pergunta e a outra escuta e pensa antes de responder. |
| pergunta | `assets/images/pergunta.webp` | Uma jovem pensa numa dúvida; o ponto de interrogação reforça visualmente o conceito. |
| responder | `assets/images/responder.webp` | Um jovem explica algo com um gesto enquanto outra pessoa escuta. |
| resposta | `assets/images/resposta.webp` | Uma pessoa dá uma resposta a alguém que a escuta com atenção. |

These are original generated illustrations, cropped from a single 2×2 artwork sheet into separate WebP assets, optimized for mobile, and contain no English or Portuguese words embedded in the image. Portuguese alt text is stored in the vocabulary records. They are included in the service-worker precache.

- `trabalho.webp`: organized home-work desk; no embedded text.
- `trabalhador.webp`: construction worker with toolbox; no embedded text.


## v2.18.0 — workplace vocabulary WebP batch

| Palavra | Ficheiro | Intenção pedagógica |
|---|---|---|
| oficina | `assets/images/oficina.webp` | Pessoa a trabalhar numa oficina de carpintaria, com ferramentas e uma peça de madeira. |
| escritório | `assets/images/escritorio.webp` | Secretária de escritório com computador portátil, caderno, canetas e uma planta. |
| construção | `assets/images/construcao.webp` | Trabalhador com capacete numa obra, com edifícios em construção. |
| documento | `assets/images/documento.webp` | Pessoa a organizar papéis e a escrever num documento junto de um computador. |

These four optimized WebP assets were cropped from one coordinated generated artwork sheet. They contain no visible English or Portuguese words. Each image is linked to its vocabulary entry, has Portuguese alt text, and is included in the service-worker precache.


## v2.20.0 — construction and tools illustrations

| Palavra | Ficheiro | Intenção pedagógica |
|---|---|---|
| reparar | `assets/images/reparar.webp` | Pessoa a reparar uma cadeira com uma chave de parafusos. |
| construir | `assets/images/construir.webp` | Trabalhador a construir uma parede de tijolos. |
| ferramenta | `assets/images/ferramenta.webp` | Martelo, chaves, alicate e fita métrica organizados. |
| profissão | `assets/images/profissao.webp` | Duas pessoas em profissões diferentes, medicina e escritório. |

Original generated WebP artwork, cropped from one coordinated 2×2 sheet, optimized for mobile and containing no embedded words. Portuguese alt text is stored in the catalogue; all four assets are precached.


## v2.22.0 — shopping and commerce SVG illustrations

| Palavra | Ficheiro | Intenção pedagógica |
|---|---|---|
| comprar | `assets/images/comprar.svg` | Pessoa a escolher fruta numa banca de mercado. |
| compra | `assets/images/compra.svg` | Saco de compras com alimentos. |
| vender | `assets/images/vender.svg` | Vendedor a entregar uma compra a uma cliente. |
| venda | `assets/images/venda.svg` | Balança e moedas num balcão de loja, representando uma transação. |

Original vector illustrations with Portuguese accessible titles/descriptions and no visible embedded words. All four are included in the service-worker precache.


## v2.23.0 — opening and closing illustrations
- `abrir.svg`: an open door letting light into a room.
- `aberto.svg`: an open cardboard box.
- `fechar.svg`: a person closing a door.
- `fechado.svg`: a closed wooden door.
- All four are original, text-free SVGs with Portuguese accessible titles and descriptions.


## WebP replacement for v2.22–v2.23 batches
- Replaced the primary `image` paths for `comprar`, `compra`, `vender`, `venda`, `abrir`, `aberto`, `fechar`, and `fechado` with coordinated, text-free 640×640 WebP illustrations (`assets/images/*.webp`) cropped from two 2×2 artwork sheets.
- Retained all eight original SVG files as `imageFallback` assets and precached both `.webp` and `.svg` assets in `sw.js`.

