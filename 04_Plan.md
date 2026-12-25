UM NATAL DE MEMÓRIAS

# PLAN

Planejamento técnico e arquitetura

Documento de projeto • SDD • Versão consolidada

Escopo: experiência digital de Natal em formato de álbum interativo,
front-end estático.

## 1. Arquitetura proposta

Camada de apresentação: HTML e CSS para estrutura e aparência.

Camada de aplicação: JavaScript Vanilla para estado, navegação,
renderização e interação.

Camada de serviços: integração StPageFlip, carregamento de imagens e
gerenciamento de áudio.

Camada de dados: configuração local em JavaScript e assets locais.

## 2. Estrutura de diretórios

christmas-memory/

├── index.html, README.md, SPECIFICATION.md, DECISIONS.md

├── assets/images/{cover,memories,decorations}/, assets/fonts/,
assets/music/christmas.mp3

├──
css/{reset.css,variables.css,typography.css,global.css,animations.css,responsive.css}

├──
css/components/{cover.css,letter.css,album.css,pages.css,decorations.css,music-player.css}

├── js/main.js

├── js/config/album.js

├── js/core/{state.js,navigation.js,event-manager.js}

├──
js/components/{cover.js,introduction.js,album.js,page-renderer.js,ending.js,music-player.js}

├── js/services/{page-flip.js,image-loader.js,audio-manager.js}

├── js/utils/{device.js,validation.js,accessibility.js}

└── vendor/page-flip/

## 3. Responsabilidades dos módulos

state.js: estado central da experiência.

navigation.js: transições entre telas e navegação.

event-manager.js: centralização de eventos.

cover.js: capa e animação de abertura.

introduction.js: carta inicial.

album.js: organização e montagem do álbum.

page-renderer.js: renderização dos modelos de página.

ending.js: encerramento e contracapa.

music-player.js: interface do áudio.

page-flip.js: wrapper/adapter da StPageFlip.

image-loader.js: carregamento e fallback de imagens.

audio-manager.js: reprodução, pausa, retomada e erros.

device.js: dimensões e orientação.

validation.js: validação de configuração e conteúdo.

accessibility.js: recursos de acessibilidade.

## 4. Estado conceitual

currentScreen: cover, opening, introduction, album, ending ou finished.

book: isOpen, currentPage, totalPages e isAnimating.

audio: isPlaying e isAvailable.

viewport: orientation e mode.

A posição física deve ser obtida do motor de virada e sincronizada com o
estado central por eventos.

## 5. Integração StPageFlip

Utilizar HTML mode com loadFromHTML.

Configurar showCover, usePortrait, size stretch, limites de tamanho,
drawShadow e flippingTime.

Valores de flippingTime próximos de 800--1000 ms são ponto de partida e
devem ser ajustados por teste.

Observar eventos flip, changeOrientation e changeState.

Utilizar métodos flipNext, flipPrev, turnToPage, getCurrentPageIndex e
destroy conforme necessário.

Testar comportamento de clonagem HTML no modo retrato; evitar
referências e listeners presos a nós antigos.

Manter player e controles globais fora das páginas.

## 6. Modelo de dados

Configurar dados em js/config/album.js.

Entidades conceituais: Album, Introduction, MemoryPage, Ending e Music.

MemoryPage: id, type, title, caption, date opcional, images (src, alt,
position, fit) e decoration opcional.

Validar campos obrigatórios, IDs únicos, tipos permitidos, caminhos,
compatibilidade do modelo e alt text.

Uma imagem quebrada deve apresentar fallback sem quebrar o álbum.

## 7. Paginação física

Sequência conceitual: front-cover hard; introduction; 15--20 memory
pages; decorative pages quando necessárias; ending; back-cover hard.

Não confundir quantidade de recordações com quantidade de páginas
físicas.

Gerador de páginas deve montar a sequência e validar que nenhum conteúdo
seja perdido, duplicado ou inacessível.

Validar com diferentes quantidades de recordações antes de fechar a
implementação.

## 8. Design e responsividade

Paleta sugerida: vinho #6F263D, verde #234B38, dourado #D5B879, papel
#F3E9D5 e kraft #B98D70.

Fontes locais sugeridas: Cormorant Garamond e Caveat.

Página vertical aproximada 3:4, com margens internas, lombada, sombras
suaves e fotos protagonistas.

Breakpoints propostos: até 480 px; 481--767 px; 768--1023 px; 1024 px ou
mais.

Não forçar dupla de páginas em celular landscape se a legibilidade ficar
comprometida.

## 9. Performance

WebP preferencial.

Metas indicativas: capa até 300 KB; foto até 400 KB; decoração até 100
KB; HTML/CSS/JS até 250 KB sem biblioteca; áudio até 5 MB.

Carregar inicialmente a página atual e antecipar páginas vizinhas, sem
baixar todas as fotos em resolução máxima.

Priorizar transform e opacity e evitar layout thrashing.

Assets locais; evitar CDN.

## 10. Estratégia de testes e riscos

Testes unitários: validação, estado, navegação, progresso, orientação,
áudio e falha de imagem.

Testes de integração: navegação + StPageFlip, progresso,
álbum/encerramento, persistência do áudio e resize.

Testes visuais: abertura, virada, fotos, legibilidade, sombras, capa
rígida e pareamento ímpar/par.

Prioridade de navegadores: Chrome Android, Safari iOS e Chrome Desktop;
Firefox, Edge e Safari macOS como cobertura complementar.

Riscos: compatibilidade da biblioteca, clonagem DOM, mídia pesada,
alinhamento, viradas simultâneas, áudio, resize e acessibilidade.

Mitigações: protótipo obrigatório, controles externos, compressão,
fallback, bloqueio de flip e navegação alternativa.

## 11. Fases de implementação

1.  Fundação: estrutura, HTML, CSS base, configuração e documentação.

2.  Protótipo do motor de virada: capa rígida e quatro páginas HTML;
    validar spread desktop, portrait mobile, texto/fotos e resize.

3.  Sistema visual: paleta, tipografia, papel, ornamentos e dimensões.

4.  Abertura: capa, laço e carta inicial.

5.  Motor do álbum: modelos, dados, montagem, navegação e progresso.

6.  Complementos: música, carta final, contracapa e reinício.

7.  Qualidade: responsividade, acessibilidade e performance.

8.  Entrega: testes, documentação e hospedagem.

## 12. Documentos de referência

plan.md: plano de execução.

architecture.md: arquitetura e responsabilidades.

data-model.md: contrato dos dados.

testing-strategy.md: plano de testes.

DECISIONS.md: registro de decisões.

SPECIFICATION.md: requisitos consolidados.
