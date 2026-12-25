UM NATAL DE MEMÓRIAS

# CONSTITUTION

Princípios e regras fundamentais do projeto

Documento de projeto • SDD • Versão consolidada

Escopo: experiência digital de Natal em formato de álbum interativo,
front-end estático.

## 1. Identificação do projeto

Nome: Um Natal de Memórias.

Descrição: experiência digital comemorativa de Natal apresentada como um
álbum/livro interativo de recordações, com fotografias, cartas,
animações delicadas e música opcional.

Objetivo: criar uma experiência afetiva, responsiva e fácil de
personalizar, priorizando a apresentação das fotografias e das
mensagens.

## 2. Princípios inegociáveis

Mobile-first: a experiência deve funcionar prioritariamente em
smartphones, sem deixar de oferecer uma apresentação aprimorada em
tablets e desktops.

Privacidade e conteúdo local: fotografias, textos, fontes e áudio devem
ser armazenados no próprio projeto. Não enviar conteúdo pessoal para
serviços externos.

Sem backend: a aplicação é exclusivamente front-end, sem servidor de
aplicação, banco de dados, autenticação ou APIs próprias.

Conteúdo autêntico: não inventar fotografias, mensagens pessoais, datas
ou acontecimentos. Utilizar placeholders claramente identificados até
que o conteúdo real seja fornecido.

Experiência acessível: navegação não pode depender exclusivamente de
gestos, som ou animações.

Modularidade: separar apresentação, lógica da aplicação, serviços e
dados.

Progressividade: implementar e validar o projeto por fases, sem tentar
construir tudo em uma única execução.

## 3. Tecnologias obrigatórias

HTML5 para estrutura semântica.

CSS3 para apresentação, responsividade e animações.

JavaScript Vanilla para estado, navegação, renderização e interação.

StPageFlip (pacote page-flip) para o efeito de virada de páginas,
isolado em um serviço independente.

Não utilizar React, Vue, Angular, jQuery, Bootstrap ou frameworks de
aplicação.

Manter a biblioteca e os recursos essenciais localmente, sem depender de
CDN para o funcionamento principal.

## 4. Arquitetura e organização

Organizar a aplicação em camadas: apresentação; aplicação; serviços;
dados e assets.

Centralizar a integração com StPageFlip em js/services/page-flip.js.

Manter áudio independente do ciclo de vida e da navegação do livro.

Manter os controles globais, como player e progresso, fora dos elementos
de página que possam ser clonados pela biblioteca.

Utilizar configuração em JavaScript para definir capa, introdução,
recordações, encerramento e música.

## 5. Qualidade e validação

Cada tarefa só pode ser considerada concluída após implementação, teste
pertinente, integração e atualização documental.

Testar em dispositivos móveis reais ou emuladores representativos,
especialmente Chrome Android e Safari iOS.

Respeitar prefers-reduced-motion, foco visível, contraste, textos
alternativos e navegação por teclado.

Tratar falhas de carregamento de imagens, áudio e inicialização do motor
de virada.

Não avançar de fase sem validar os marcos definidos no plano.

## 6. Processo SDD

Ordem obrigatória: Constitution → Specify → Clarify → Plan → Tasks →
Analyze → Implement.

Decisões aprovadas devem ser registradas em DECISIONS.md.

Alterações de escopo ou tecnologia devem ser justificadas e aprovadas
antes de implementação.

Durante Implement, executar tarefas pequenas, respeitar dependências e
aguardar aprovação entre fases.
