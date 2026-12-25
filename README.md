# Um Natal de Memórias

Album digital interativo implementado como front-end estático em HTML,
CSS e JavaScript Vanilla.

## Estado atual

As fases de fundação e protótipo técnico foram preparadas. A capa,
o album completo e a musica dependem das próximas integrações.

## Executar localmente

Abra `index.html` em um servidor estático ou utilize uma extensão de
servidor local no VS Code. Para evitar problemas com módulos JavaScript,
não abra o arquivo diretamente por `file://`.

## Estrutura

- `css/`: estilos reset, tokens, tipografia e base global.
- `js/config/`: configuração demonstrativa do album.
- `js/main.js`: inicialização mínima da aplicação.
- `assets/`: imagens, fontes e musica locais.
- `vendor/page-flip/`: bundle local da biblioteca nas fases seguintes.

## Personalização

Edite `js/config/album.js` somente depois que o conteúdo real e as
imagens forem fornecidos. Os dados atuais são placeholders explicitos.
Não adicione mensagens, datas, fotografias ou acontecimentos inventados.

## Prototipo da Fase 2

Execute `npm run serve` e abra `http://127.0.0.1:4173/prototype.html`.
Os controles e o indicador de progresso ficam fora das paginas clonadas.
Use `npm run test:prototype` com o servidor ativo para validar desktop,
mobile e resize no Chromium.

## Executar a aplicacao completa

1. Execute `npm run serve`.
2. Abra `http://127.0.0.1:4173/`.
3. Toque no laco da capa para iniciar.
4. Use os botoes, gestos ou teclas de seta para navegar.

## Bloqueio ate o Natal

Configure o campo `unlock` em `js/config/album.js`:

```js
unlock: {
  enabled: true,
  date: "2026-12-25T00:00:00-03:00",
},
```

O contador usa o horario informado pelo fuso `-03:00`. Para desativar
temporariamente o bloqueio, altere `enabled` para `false`.

## Personalizar fotos e textos

Edite `js/config/album.js`. Para cada recordacao, informe um `id` unico,
um dos tipos `polaroid`, `double-photo`, `diary` ou `memory`, titulo,
legenda, data opcional, imagens, texto alternativo e posicao.

O album esta configurado para exatamente 25 recordacoes.

Os dados atuais sao placeholders. Substitua-os somente por conteudo real
fornecido pelo usuario. Fotos devem ser armazenadas em `assets/images/memories/`.
A musica opcional pode ser configurada em `assets/music/` e informada no campo
`music.src`.

## Verificacoes

- `npm run check`: sintaxe dos modulos JavaScript.
- `npm test`: limites de configuracao e conteudo incompleto.
- `npm run test:prototype`: validacao visual automatizada opcional.

## Hospedagem estatica

O projeto pode ser publicado em qualquer servidor estatico. Publique os
arquivos da raiz, mantendo `assets/`, `css/`, `js/` e `vendor/` juntos.

## Documentação SDD

Consulte os documentos numerados antes de iniciar novas fases:

## Documentos

1.  `01_Constitution.md` --- princípios e regras fundamentais.
2.  `02_Specify.md` --- especificação funcional e não funcional.
3.  `03_Clarify.md` --- decisões e ambiguidades resolvidas.
4.  `04_Plan.md` --- arquitetura e planejamento técnico.
5.  `05_Tasks.md` --- backlog e critérios de conclusão.
6.  `06_Analyze.md` --- análise de consistência, riscos e recomendações.
7.  `07_Implement.md` --- diretrizes e roteiro de implementação.

## Ordem SDD

Constitution → Specify → Clarify → Plan → Tasks → Analyze → Implement

## Como usar no projeto

Recomenda-se criar uma pasta `docs/` na raiz do repositório e colocar
estes arquivos nela. O agente de desenvolvimento deve consultar os
documentos antes de executar tarefas e respeitar os marcos de aprovação.

**Status:** documentação e planejamento consolidados. A implementação do
site ainda precisa ser executada.
