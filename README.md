# Arquivo de Coincidências

Uma experiência web interativa, artística e enigmática sobre coincidências, pequenas observações da vida cotidiana e coisas que nem sempre possuem uma explicação clara.

O projeto é um pequeno arquivo digital de observações sobre o acaso, construído com HTML5, CSS3 e JavaScript puro.

## Conceito

O site não explica completamente seu próprio propósito. Ele funciona como um arquivo pessoal mantido fora de qualquer classificação:

- **Observações** — reflexões curtas sobre conversas, rotinas e lembranças.
- **A máquina de coincidências** — um terminal antigo que processa registros e retorna resultados inconclusos.
- **Museu de coisas pequenas** — objetos cotidianos que podem adquirir significado com o tempo.
- **Documentos não classificados** — páginas de arquivo, algumas preservadas, outras incompletas.
- **Constelação** — um mapa noturno de leituras sobre o acaso.
- **Frequências** — uma playlist conceitual de momentos, sem áudio, apenas leitura.
- **Arquivo encerrado** — o fim contemplativo do arquivo.

A narrativa explora perguntas como:

- Por que algumas pessoas acabam fazendo parte da nossa rotina?
- Como momentos aparentemente comuns se tornam lembranças?
- Será que todas as coincidências são realmente coincidências?

O visitante é convidado a navegar, interpretar e concluir o arquivo por conta própria.

## Estrutura

```
arquivo-de-coincidencias/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Como executar localmente

Basta abrir o `index.html` em um navegador moderno.

Também é possível servir a pasta por um servidor local simples:

```bash
# Python 3
python -m http.server 8080

# Node.js
npx serve .
```

Depois acesse: `http://localhost:8080`

## Tecnologias

- HTML5
- CSS3
- JavaScript puro (sem frameworks)

## Conteúdo

Todos os textos do arquivo estão organizados em estruturas JavaScript (`DATA`) dentro de `script.js`, facilitando alterações futuras sem necessidade de editar o HTML.

## Recursos visuais

A experiência é construída inteiramente com HTML, CSS e SVG:

- Textura de papel via SVG (`feTurbulence`).
- Estrelas e constelações via SVG e elementos posicionados por JavaScript.
- Capas da playlist abstratas criadas apenas com CSS.
- Carimbos de arquivo, linhas finas e bordas delicadas.

Não utiliza imagens externas, fotografia ou áudio.

## Acessibilidade e movimento

- Navegação suave com `scroll-behavior`.
- Animações de entrada via `IntersectionObserver`.
- Respeito à preferência `prefers-reduced-motion`.
- Foco visível, `aria-hidden`/`aria-expanded`/`aria-controls` nos componentes interativos.
- Navegação por teclado nos elementos de controle.

## Publicação

O projeto foi publicado como repositório privado no GitHub:

- Repositório: `arquivo-de-coincidencias`
- Descrição: "Uma experiência web interativa sobre coincidências, pequenas observações e coisas difíceis de explicar."
- Visibilidade: **privada**
- Branch: `main`

A publicação não utiliza GitHub Pages; o repositório serve apenas como arquivo do projeto.
