UM NATAL DE MEMÓRIAS

# CLARIFY

Decisões e ambiguidades resolvidas

Documento de projeto • SDD • Versão consolidada

Escopo: experiência digital de Natal em formato de álbum interativo,
front-end estático.

## 1. Conceito e navegação

Identidade visual aprovada: scrapbook romântico.

Metáfora de navegação aprovada: livro interativo.

Efeito de virada aprovado: realista, simulando folha física.

Desktop: duas páginas simultâneas, com lombada central.

Mobile: uma página por vez.

Tablet: comportamento adaptável conforme espaço disponível e
legibilidade.

## 2. Capa e fluxo

A capa começa fechada e apresenta laço.

A interação do usuário desfaz ou faz desaparecer o laço e inicia a
abertura da capa.

Após a abertura, é apresentada uma carta de introdução.

A carta contém mensagem configurável, assinatura e CTA "Começar nossa
história".

O álbum termina em uma carta de encerramento e uma finalização delicada.

Deve existir opção de rever o álbum.

## 3. Conteúdo e páginas

Quantidade aprovada: exatamente 25 recordações fotográficas.

Capa, introdução, encerramento e contracapa não entram nessa contagem.

Página lógica significa uma unidade de conteúdo, como uma foto ou carta.

Dupla física significa duas páginas vistas simultaneamente no desktop.

Se o pareamento físico exigir uma página extra, poderá ser inserida uma
página decorativa sem fotografia. Não inventar fotos para completar uma
dupla.

Cada recordação pode escolher individualmente um modelo: polaroid,
double-photo, diary ou memory.

Cada registro pode conter ID, tipo, título, legenda, data opcional,
imagens, alt text, posição e decoração.

## 4. Tecnologia e integração

Stack aprovada: HTML5, CSS3 e JavaScript Vanilla.

Biblioteca aprovada: StPageFlip (page-flip), isolada em serviço
independente.

Utilizar modo HTML para composições com fotos, texto e decoração.

Manter o bundle local e fixar a versão após o protótipo técnico;
documentar a licença.

Controles globais, progresso e player devem ficar fora dos elementos de
página sujeitos à clonagem no modo retrato.

Antes do álbum completo, construir protótipo com capa rígida e quatro
páginas HTML, testando desktop, mobile, orientação e resize.

## 5. Imagens e mídia

Fotografias armazenadas localmente; WebP é o formato preferencial.

Preservar proporções de imagens verticais e horizontais.

Permitir ajuste individual de enquadramento para evitar cortes de rostos
ou elementos importantes.

Áudio local e opcional.

Player externo ao livro, discreto, com pausar e retomar.

Não iniciar música automaticamente; iniciar somente após interação
explícita.

O estado da música deve persistir durante a navegação.

## 6. Acessibilidade e responsividade

Controles acessíveis por teclado e com foco visível.

Alt text em todas as fotografias.

Respeitar prefers-reduced-motion.

Contraste e legibilidade devem ser verificados.

Gestos não podem ser o único meio de navegação.

Em celular landscape, aproveitar a largura apenas quando não prejudicar
a leitura.

## 7. Registro de decisões

Manter DECISIONS.md como fonte de registro das decisões aprovadas.

IDs propostos: DEC-001 identidade scrapbook; DEC-002 livro interativo;
DEC-003 virada realista; DEC-004 desktop spread; DEC-005 mobile single
page; DEC-006 decoração minimalista; DEC-007 capa com laço; DEC-008
música opcional; DEC-009 15--20 recordações; DEC-010 stack front-end;
DEC-011 modelos de páginas; DEC-012 StPageFlip; DEC-013 fotos
locais/WebP; DEC-014 composições; DEC-015 áudio independente; DEC-016
acessibilidade; DEC-017 responsividade.
