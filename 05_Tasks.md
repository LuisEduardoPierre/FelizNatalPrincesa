UM NATAL DE MEMÓRIAS

# TASKS

Backlog de implementação e critérios de conclusão

Documento de projeto • SDD • Versão consolidada

Escopo: experiência digital de Natal em formato de álbum interativo,
front-end estático.

## 1. Estratégia

Executar em oito fases. Respeitar dependências e marcos de aprovação.

Fase 2 (protótipo StPageFlip) é uma barreira técnica obrigatória antes
do álbum completo.

Prioridades: crítica para motor de virada e motor do álbum; alta para
fundação, visual, abertura, qualidade e entrega; média para
complementos.

## 2. Fase 1 --- Fundação

-   T001 Criar diretórios do projeto. Arquivos: estrutura geral.
    Conclusão: pastas previstas existem.

-   T002 Criar index.html. Conclusão: HTML5 válido, metadados, viewport
    e referências.

-   T003 Criar CSS base: reset, variables, typography e global.
    Conclusão: estilos fundamentais organizados.

-   T004 Criar js/main.js. Conclusão: inicialização sem erros.

-   T005 Criar js/config/album.js. Conclusão: configuração inicial com
    placeholders explícitos.

-   T006 Consolidar README.md, SPECIFICATION.md e DECISIONS.md.
    Conclusão: documentação coerente.

Dependências: nenhuma.

## 3. Fase 2 --- Protótipo StPageFlip

-   T007 Obter e fixar versão da biblioteca; bundle local e licença
    documentada.

-   T008 Criar protótipo isolado com capa rígida e quatro páginas HTML.

-   T009 Implementar configuração inicial do motor em
    js/services/page-flip.js.

-   T010 Validar desktop: duas páginas, lombada e virada.

-   T011 Validar mobile: uma página, dimensões e gestos.

-   T012 Validar resize e orientação sem perda de estado.

-   T013 Validar eventos flip, changeOrientation, changeState e destroy.

-   T014 Registrar resultados e aprovação ou correções.

Dependências: fundação; T007 antes de T008; T008 antes de T009; T009
antes de T010--T013.

## 4. Fase 3 --- Sistema visual

-   T015 Definir tokens visuais em variables.css.

-   T016 Definir hierarquia tipográfica em typography.css.

-   T017 Criar estilos de papel e texturas.

-   T018 Criar elementos decorativos reutilizáveis.

-   T019 Definir padrão visual do livro, margens, lombada e proporções.

Dependências: T003 e aprovação do protótipo.

## 5. Fase 4 --- Abertura

-   T020 Construir estrutura da capa.

-   T021 Implementar animação do laço.

-   T022 Integrar abertura ao motor de virada.

-   T023 Construir carta de introdução configurável.

-   T024 Implementar transição para o álbum.

Dependências: sistema visual e integração do motor.

## 6. Fase 5 --- Motor do álbum

-   T025 Definir modelo de dados das recordações.

-   T026 Implementar validação dos dados.

-   T027 Implementar modelos polaroid, double-photo, diary e memory.

-   T028 Implementar montagem das páginas físicas.

-   T029 Integrar álbum ao StPageFlip.

-   T030 Implementar estado central.

-   T031 Implementar navegação por botões, teclado e gestos.

-   T032 Implementar indicador de progresso.

-   T033 Implementar carregamento e fallback de imagens.

-   T034 Bloquear viradas simultâneas.

-   T035 Implementar transição da última recordação ao encerramento.

Dependências: modelo e validação antes de renderização; motor validado
antes da integração; estado antes de navegação e progresso.

## 7. Fase 6 --- Complementos

-   T036 Implementar gerenciador de áudio.

-   T037 Construir interface do player.

-   T038 Integrar carta de encerramento.

-   T039 Implementar contracapa e finalização.

-   T040 Implementar opção de rever o álbum.

-   T041 Garantir independência do áudio em relação à navegação.

Dependências: estado e navegação.

## 8. Fase 7 --- Qualidade

-   T042 Implementar breakpoints responsivos.

-   T043 Ajustar imagens a diferentes proporções.

-   T044 Implementar navegação acessível e foco visível.

-   T045 Respeitar prefers-reduced-motion.

-   T046 Revisar contraste e legibilidade.

-   T047 Implementar carregamento progressivo.

-   T048 Otimizar mídia.

-   T049 Revisar desempenho e estabilidade.

Dependências: componentes principais implementados.

## 9. Fase 8 --- Testes e entrega

-   T050 Testar validação e configuração.

-   T051 Testar navegação e progresso.

-   T052 Testar jornada completa.

-   T053 Testar dispositivos e navegadores.

-   T054 Testar falhas de mídia e acessibilidade.

-   T055 Atualizar README com execução, personalização de fotos, textos
    e música.

-   T056 Preparar hospedagem estática.

-   T057 Validar publicação real.

Dependências: fases anteriores.

## Status de implementação

Fases 1 a 8 foram implementadas na estrutura do projeto. O conteudo pessoal,
a publicação externa em hospedagem real e a validacao visual em dispositivos
dependem da verificacao final solicitada pelo usuario.

## 10. Tarefas adicionais da análise

-   T058 Criar contrato de interface entre aplicação e StPageFlip.

-   T059 Definir recuperação de falhas do motor de virada.

-   T060 Validar sequência de páginas físicas.

-   T061 Definir fallback de fontes locais.

-   T062 Testar experiência sem JavaScript ou com falha de
    inicialização.

-   T063 Testar áudio em navegadores diferentes.

-   T064 Validar álbum com conteúdo incompleto.

-   T065 Testar 24, 25 e 26 recordações para detectar perda,
    duplicação ou inacessibilidade.

## 11. Marcos de aprovação

-   M1 após T006: estrutura e documentação.

-   M2 após T014: protótipo de virada física.

-   M3 após T024: capa e introdução.

-   M4 após T041: álbum e encerramento.

-   M5 após T057: aplicação testada e publicada.

## 12. Definição de pronto

Implementação concluída; critérios testados; integração preservada;
código organizado; documentação atualizada quando necessário;
compatibilidade verificada.

Não marcar tarefa concluída apenas porque o código foi escrito.
