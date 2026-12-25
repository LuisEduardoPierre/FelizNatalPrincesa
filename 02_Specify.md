UM NATAL DE MEMÓRIAS

# SPECIFICATION

Especificação funcional e não funcional

Documento de projeto • SDD • Versão consolidada

Escopo: experiência digital de Natal em formato de álbum interativo,
front-end estático.

## 1. Visão do produto

Um Natal de Memórias é um livro digital interativo, com estética
scrapbook romântica, criado como presente comemorativo.

A experiência conduz a pessoa por uma capa fechada, uma carta de
introdução, um álbum com exatamente 25 recordações fotográficas e uma carta de
encerramento.

A contagem de 25 refere-se às recordações, não incluindo capa,
introdução, encerramento ou contracapa.

## 2. Jornada principal

1.  A pessoa encontra uma capa fechada, com textura de papel ou tecido,
    laço, título "Um Natal de Memórias" e convite "Preparei algo
    especial para você".

2.  Ao tocar na capa, o laço se desfaz ou desaparece e o livro abre com
    animação tridimensional.

3.  Uma carta de introdução apresenta mensagem personalizável,
    assinatura e CTA "Começar nossa história".

    4.  O álbum apresenta exatamente 25 recordações, com fotografias e
    textos opcionais.

5.  A última recordação conduz à carta de encerramento com mensagem
    pessoal e saudação de Feliz Natal.

6.  A experiência termina delicadamente, com opção de fechar o livro ou
    rever o álbum.

## 3. Requisitos funcionais

-   RF-01: Exibir uma capa fechada com título, convite e laço.

-   RF-02: Abrir a capa após interação do usuário, com animação de laço
    e virada.

-   RF-03: Exibir carta de introdução configurável.

-   RF-04: Apresentar exatamente 25 recordações fotográficas.

-   RF-05: Suportar quatro modelos de composição: polaroid,
    double-photo, diary e memory.

-   RF-06: Permitir configurar título, legenda, data opcional, imagens,
    texto alternativo, posição e decoração por recordação.

-   RF-07: Navegar por gestos horizontais em dispositivos móveis.

-   RF-08: Oferecer controles visíveis para avançar e voltar.

-   RF-09: Permitir navegação por teclado.

-   RF-10: Exibir indicador de progresso atualizado após as viradas.

-   RF-11: Impedir viradas simultâneas e impedir navegação além dos
    limites.

-   RF-12: Exibir carta de encerramento configurável.

-   RF-13: Permitir reiniciar ou rever o álbum.

-   RF-14: Oferecer música opcional, com início apenas após interação,
    pausa e retomada.

-   RF-15: Manter o estado do áudio independente da navegação.

-   RF-16: Tratar imagens ausentes sem interromper a experiência.

## 4. Requisitos não funcionais

-   RNF-01: Mobile-first, com uma página por vez em smartphones.

-   RNF-02: Desktop com duas páginas simultâneas e lombada central.

-   RNF-03: Tablet com layout adaptável.

-   RNF-04: HTML5, CSS3 e JavaScript Vanilla, sem framework de frontend.

-   RNF-05: Sem backend ou banco de dados.

-   RNF-06: Assets locais e hospedagem estática.

-   RNF-07: Acessibilidade por teclado, foco visível, alt text e
    movimento reduzido.

-   RNF-08: Fotos devem preservar proporção e evitar cortes de rostos ou
    elementos relevantes.

-   RNF-09: Carregamento progressivo de imagens, priorizando a página
    atual e as próximas.

-   RNF-10: Animações devem priorizar transform e opacity quando
    possível.

-   RNF-11: Tratamento de falhas de áudio, imagens e motor de virada.

-   RNF-12: Testes em navegadores mobile e desktop.

## 5. Regras de apresentação

Identidade: scrapbook romântico, delicado e minimalista; fotografias são
protagonistas.

Paleta sugerida: vinho #6F263D, verde pinheiro #234B38, dourado #D5B879,
papel #F3E9D5 e kraft #B98D70.

Tipografia sugerida: Cormorant Garamond para títulos e Caveat para
detalhes manuscritos, com arquivos locais.

Proporção visual de página aproximada: 3:4, ajustada ao dispositivo.

Decorações: fitas, adesivos, sombras e ornamentos discretos. Neve
decorativa é opcional e deve ser sutil.

## 6. Critérios de aceitação

A jornada completa deve funcionar da capa até o encerramento e permitir
rever o álbum.

Todas as recordações configuradas devem ser exibidas uma única vez e na
ordem definida.

Em desktop, o livro deve apresentar duas páginas quando a largura
permitir; em mobile, uma página por vez.

A música não pode iniciar automaticamente.

É possível utilizar o livro sem gestos e sem áudio.

Conteúdo pessoal não pode ser inventado pelo agente de desenvolvimento.
