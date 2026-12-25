UM NATAL DE MEMÓRIAS

# IMPLEMENT

Diretrizes de execução e roteiro de desenvolvimento

Documento de projeto • SDD • Versão consolidada

Escopo: experiência digital de Natal em formato de álbum interativo,
front-end estático.

## 1. Objetivo

Transformar os documentos aprovados em uma aplicação funcional,
executando o backlog em incrementos pequenos e verificáveis.

Não construir todo o projeto em uma única execução.

## 2. Regras gerais

Respeitar Constitution, Specification, Clarify, Plan, Tasks e Analyze.

Utilizar HTML5, CSS3, JavaScript Vanilla e StPageFlip isolada em
serviço.

Não adicionar frameworks ou backend.

Não inventar fotografias, mensagens ou acontecimentos; utilizar
placeholders explícitos.

Manter assets essenciais localmente.

Não alterar requisitos aprovados sem justificativa.

Preservar funcionamento mobile.

Tratar falhas e oferecer alternativas de navegação.

Atualizar tarefas e documentação conforme o desenvolvimento.

## 3. Processo obrigatório por tarefa

1.  Consultar a tarefa no tasks.md.

2.  Verificar dependências.

3.  Identificar arquivos envolvidos.

4.  Implementar somente o escopo necessário.

5.  Executar testes pertinentes.

6.  Corrigir problemas.

7.  Atualizar status da tarefa.

8.  Registrar decisões técnicas relevantes.

## 4. Fases de execução

Fase 1 --- Fundação: estrutura de diretórios, index.html, CSS base,
main.js, configuração inicial e documentação.

Fase 2 --- Protótipo StPageFlip: bundle local, capa rígida e quatro
páginas HTML; validar desktop, mobile, gestos, orientação, resize,
eventos e destruição.

Fase 3 --- Sistema visual: paleta, tipografia, papel, ornamentos,
sombras e dimensões.

Fase 4 --- Abertura: capa, laço e carta inicial.

Fase 5 --- Motor do álbum: dados, validação, quatro modelos, páginas
físicas, navegação e progresso.

Fase 6 --- Complementos: música, encerramento, contracapa e reinício.

Fase 7 --- Qualidade: responsividade, acessibilidade, imagens,
desempenho e estabilidade.

Fase 8 --- Entrega: testes finais, documentação e hospedagem estática.

## 5. Marcos de aprovação

-   M1: após Fundação --- estrutura e documentação aprovadas.

-   M2: após Protótipo --- virada física aprovada em desktop e mobile.

-   M3: após Abertura --- capa e introdução aprovadas.

-   M4: após Motor do álbum e Complementos --- experiência completa
    aprovada.

-   M5: após Entrega --- testes e publicação aprovados.

Aguardar aprovação explícita antes de iniciar a fase seguinte.

## 6. Relatório obrigatório ao final de cada fase

Listar tarefas concluídas.

Listar arquivos criados e modificados.

Apresentar testes executados e resultados.

Relatar problemas encontrados e respectivas correções.

Listar tarefas pendentes.

Confirmar atendimento aos critérios do marco.

Não declarar sucesso sem evidência de execução ou teste.

## 7. Primeira execução --- Fase 1

Executar T001 a T006.

Criar a estrutura prevista no plan.md.

Criar index.html com HTML5, metadados e viewport mobile.

Criar reset.css, variables.css, typography.css e global.css.

Criar js/main.js com inicialização mínima.

Criar js/config/album.js com dados demonstrativos explicitamente
marcados como placeholders.

Consolidar README.md, SPECIFICATION.md e DECISIONS.md.

Verificar referências e abrir a aplicação em navegador.

Não desenvolver capa, animações ou integrar StPageFlip nesta fase.

Ao terminar, apresentar relatório e aguardar aprovação antes da Fase 2.

## 8. Critério de conclusão do projeto

A jornada capa → introdução → álbum → encerramento → reinício funciona.

Todas as recordações configuradas aparecem uma única vez e na ordem
correta.

Desktop apresenta duas páginas quando apropriado; mobile apresenta uma
por vez.

Áudio só começa após interação e pode ser pausado/retomado.

Navegação por teclado e controles alternativos funcionam.

Falhas de mídia e inicialização são tratadas.

Documentação de execução e personalização está completa.

Site publicado em hospedagem estática e validado no ambiente real.
