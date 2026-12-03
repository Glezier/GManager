# Procedimentos internos de privacidade do My GManager

Este documento registra decisões operacionais aprovadas e pendências de implementação. Não é texto destinado às páginas públicas e não comprova, por si só, que controles técnicos já estejam implementados.

## Resposta a incidentes de segurança

Responsável pela coordenação inicial: Glezier Montalvane de Farias Ferreira.

Canal de recebimento de relatos: support@mygmanager.com.br. Pessoas sem conta também podem comunicar falhas. Não pedir senha, tokens utilizáveis ou acesso ao email do usuário para receber ou investigar um relato.

### 1. Registrar e identificar

Registrar quando o relato foi recebido ou o alerta foi identificado, quando houve conhecimento de que dados pessoais foram afetados, o serviço envolvido e as informações disponíveis. Preservar evidências com acesso restrito, sem publicar dados pessoais, credenciais ou detalhes que permitam explorar a falha.

### 2. Conter

Interromper ou limitar o problema conforme sua natureza, por exemplo, desativando temporariamente uma funcionalidade vulnerável, restringindo acessos ou revogando sessões e credenciais comprometidas. Preservar evidências necessárias antes de executar ações que possam eliminá-las, sempre que compatível com a contenção urgente.

### 3. Avaliar o alcance e os riscos

Identificar as categorias de dados, os titulares potencialmente afetados, o período, as causas conhecidas e os riscos de uso indevido. Avaliar o envolvimento de fornecedores e solicitar as informações necessárias. Registrar as conclusões e suas limitações; não aguardar certeza absoluta sobre toda a extensão para iniciar as medidas urgentes.

### 4. Comunicar quando exigido

Avaliar a obrigação de comunicar à ANPD e aos titulares conforme o risco ou dano relevante e a regulamentação aplicável. Acompanhar os prazos a partir do marco legal pertinente; não esperar a conclusão integral da investigação quando houver dever de comunicação.

Utilizar o canal oficial da ANPD para a comunicação à autoridade e os contatos disponíveis para informar os usuários afetados. A comunicação deve explicar, de forma clara, a natureza do incidente, as informações afetadas, os riscos conhecidos, as medidas adotadas e as orientações pertinentes, preservando informações cuja divulgação comprometa a segurança. Quando necessário, complementar a comunicação conforme a regulamentação.

Não exigir confirmação de token para o usuário receber o aviso. Se a comunicação individual for inviável, observar os meios alternativos previstos na regulamentação. Recuperação de acesso à conta é um fluxo separado.

### 5. Corrigir e acompanhar

Corrigir a causa, verificar a eficácia das medidas, acompanhar eventuais efeitos e registrar o encerramento e as melhorias necessárias. Manter os registros do incidente e da decisão de comunicar ou não comunicar pelo prazo aplicável na regulamentação, com acesso restrito.

### Preparação operacional pendente

- Confirmar acesso ao canal oficial de comunicação à ANPD e acompanhar os prazos e as exceções aplicáveis ao caso concreto.
- Manter os contatos dos fornecedores e meios de atuação no ambiente de produção disponíveis ao responsável.
- Definir onde guardar os registros com acesso restrito e o prazo de conservação aplicável. Não versionar evidências com dados de usuários ou segredos no Git.
- Preparar um modelo de comunicação aos titulares e testar o meio de envio. O endereço de recebimento do suporte, por encaminhamento, não comprova que o envio como esse endereço já esteja configurado.

Fonte: [Comunicação de incidentes de segurança — ANPD](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis).

## Limpeza de registros de tokens

Regra aprovada para implementação futura: eliminar registros de tokens que perderam a validade de uso em até 30 dias após expiração, utilização ou revogação, considerando o primeiro evento que os torne inválidos.

A regra abrange os fluxos de renovação de sessão, recuperação de senha, verificação ou troca de email e confirmação de exclusão da conta, respeitando as particularidades das tabelas. Não encurtar a validade de um token ainda utilizável apenas por ter sido criado há 30 dias e não prolongar sua validade em função da retenção do registro.

Antes de implementar, conferir as marcações de expiração, uso e revogação, a necessidade proporcional de evidências mínimas para detectar abuso e o tratamento de horários. Preservar o bloqueio de reutilização e a detecção necessária de abuso nos fluxos de segurança.

Implementação pendente: definir a execução periódica, o controle de acesso, o acompanhamento de falhas e a validação da limpeza. A criação deste documento não altera o banco nem executa exclusões. A exclusão de conta continua com seu fluxo próprio, sem uma espera adicional de 30 dias.

## Versões publicadas dos documentos

A primeira versão prevista é 1.0, com data a definir na publicação. Exibir versão e data na página do documento e disponibilizar versões anteriores por solicitação ao suporte.

Guardar o conteúdo exato de cada versão publicada e a data de vigência no repositório. Antes de substituir uma versão no site, assegurar que a anterior continue recuperável para atendimento. Definir e implementar a comunicação de alterações relevantes; não considerar a simples mudança do número da versão uma notificação aos usuários.

## Avaliação inicial e preparação para publicação

Avaliação documental de 28/11/2026. A minuta pública foi simplificada; retirar uma nota dela não significa concluir uma avaliação ou implementar um controle. Abaixo estão as decisões e as verificações que ainda dependem da operação real.

### Bases legais e dados sensíveis

**Observação para revisão (nota interna):** a tabela registra o enquadramento inicial e não uma avaliação jurídica concluída. Para os registros técnicos, documentar finalidade, dados mínimos, prazo, acessos permitidos, necessidade, alternativas, riscos e salvaguardas antes de concluir a avaliação de legítimo interesse. Conferir se cada categoria de log é necessária à finalidade declarada. Conteúdos de notas e tarefas podem conter dados sensíveis, cujo tratamento exige avaliação própria à luz do art. 11 da LGPD; não estender automaticamente a base contratual ou o legítimo interesse a esses dados. Essa avaliação não exige inspecionar preventivamente os conteúdos particulares dos usuários. [Referência da ANPD sobre bases legais](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes).

O enquadramento inicial do item 6 está redigido na política. A avaliação de legítimo interesse para logs deve ser registrada antes de concluir que cada categoria está justificada. A classificação de dados sensíveis inseridos livremente em tarefas e notas permanece uma questão específica de enquadramento, sem leitura preventiva desses conteúdos. Não considerar essa avaliação concluída pela aprovação da redação.

### Proposta inicial de condição de idade

Recomendação para avaliação do desenvolvedor: manter o serviço destinado a maiores de 18 anos e implementar aviso destacado acompanhado de uma confirmação obrigatória, desmarcada por padrão. Texto proposto: “Declaro ter 18 anos ou mais.” Aplicar também quando o login Google criar uma conta, sem impor uma verificação nova a cada login. Registrar a declaração e a versão dos Termos no momento da criação da conta, com validação pelo backend. A interface e a validação ainda não foram implementadas nesta tarefa.

Não coletar inicialmente CPF, documento de identidade, data de nascimento completa ou imagens para essa finalidade. A confirmação é uma declaração do usuário, não uma comprovação independente de idade. Essa é uma proposta proporcional inicial de produto, e não uma conclusão de que autodeclaração satisfaz qualquer obrigação legal aplicável.

A avaliação considera o escopo atual de tarefas e notas pessoais, sem recursos identificados de contato entre usuários ou publicação de conteúdos, e sem anúncios integrados. Esses fatores reduzem determinadas exposições, mas não eliminam o risco de acesso indevido, incidentes ou armazenamento de informações sensíveis. Não classificar o risco como zero.

A escolha de não acrescentar coleta documental ou biométrica considera também os riscos que esses mecanismos criariam. Registrar a análise de acesso provável por menores, acompanhar a regulamentação e reavaliar a suficiência das medidas conforme o uso real. Reavaliar antes de ativar publicidade, introduzir compartilhamento ou interação entre usuários, direcionar divulgação a menores ou identificar uso relevante por esse público. Não tratar a condição contratual de 18 anos como dispensa automática das obrigações do ECA Digital.

Quando houver indícios concretos de uso por menor, analisar pelo suporte, verificar o necessário de forma proporcional e restringir ou encerrar a conta quando cabível. Não encaminhar automaticamente tarefas e notas a supostos responsáveis e não criar backups adicionais para essa entrega. Registrar o procedimento antes da publicação.

Fonte: [Orientações preliminares da ANPD sobre mecanismos de aferição de idade](https://www.gov.br/anpd/pt-br/assuntos/eca-digital/mecanismos-confiaveis-de-afericao-de-idade-orientacoes-preliminares.pdf). A orientação exige considerar tanto os riscos do serviço quanto os do mecanismo de aferição; não certifica o método proposto para este aplicativo.

### Pesquisa dos fornecedores

**Referências da pesquisa (nota interna):** informações conferidas na documentação pública em 28/11/2026 e relacionadas ao código da aplicação. A tabela descreve a integração utilizada; não substitui a conferência dos contratos e das configurações reais da conta. Fontes: [logs da Vercel](https://vercel.com/docs/logs/runtime), [privacidade da Vercel](https://vercel.com/legal/privacy-notice), [segurança do Neon](https://neon.com/security), [tratamento de dados no Resend](https://resend.com/security/gdpr), [identidade Google](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token), [encaminhamento no Cloudflare](https://developers.cloudflare.com/email-service/concepts/email-lifecycle/) e [privacidade do Google](https://policies.google.com/privacy?hl=pt-BR).

**Resultado da pesquisa (nota interna):** o Resend informa que armazena dados de clientes nos Estados Unidos, incluindo conteúdos de mensagens e registros de entrega. O Neon oferece regiões de projeto que precisam ser conferidas no painel. O arquivo `backend/vercel.json` solicita a região `gru1` para o backend, mas isso não comprova que todos os serviços, registros ou subprocessadores da Vercel tratem dados somente no Brasil. As regiões e os tratamentos dos demais fornecedores, incluindo Google e Cloudflare, também precisam de verificação específica. Fontes: [localização de dados no Resend](https://resend.com/security/gdpr) e [regiões do Neon](https://neon.com/docs/introduction/regions).

### Conferência dos prazos de conservação

Esta tabela é interna e registra o resultado da pesquisa; os prazos aplicáveis ao projeto ainda precisam ser confirmados quando dependerem de plano ou configuração. Limites de consulta de logs e mecanismos de restauração não descrevem necessariamente todos os prazos de conservação internos de um fornecedor.

| Serviço ou categoria | Informação verificada | O que falta definir ou conferir |
| --- | --- | --- |
| Logs de execução da Vercel | A documentação informa retenção consultável de uma hora no Hobby, um dia no Pro e períodos diferentes para outros planos ou complementos. | Plano efetivamente utilizado, complementos, exportações e outras categorias de logs, como segurança. Não generalizar esse prazo para todos os dados tratados pela Vercel. |
| Histórico de restauração do Neon | A janela de restauração é configurável e depende do plano. Branches do banco também podem preservar cópias de dados. | Janela efetiva do projeto, branches existentes, snapshots ou exportações e procedimento para evitar reintroduzir dados excluídos ao restaurar uma cópia. |
| Emails e logs do Resend | A documentação informa 30 dias para emails e logs nos planos Free, Pro e Scale, com condições próprias para Enterprise. | Plano e condições efetivos, eventuais exportações e outras categorias de dados com prazos próprios. Esse período não é o prazo de validade dos links enviados. |
| Mensagens no Gmail do suporte | Mensagens movidas para a Lixeira são removidas automaticamente dela após 30 dias, salvo exclusão permanente anterior. | Prazo para manter atendimentos na caixa e rotina de limpeza. Os 30 dias começam ao mover a mensagem para a Lixeira, não ao recebê-la, e não descrevem todas as etapas internas de eliminação do Google. |
| Encaminhamento pelo Cloudflare | O serviço recebe, verifica e encaminha mensagens conforme as regras de Email Routing. | Prazos aplicáveis aos registros de encaminhamento e eventuais outras configurações utilizadas. Não presumir inexistência de tratamento ou de registros por ser um serviço de encaminhamento. |
| Tokens no banco da aplicação | A validade é conferida pelos fluxos de autenticação e confirmação. Regra aprovada: remover registros inválidos em até 30 dias após expiração, uso ou revogação, conforme o primeiro evento que os invalide. | Implementar e validar a rotina, conferir as tabelas abrangidas e a necessidade de registros mínimos para segurança, sem conservar tokens utilizáveis. Não publicar a regra como comportamento atual antes dessa validação. |

Fontes: [retenção dos logs de execução da Vercel](https://vercel.com/docs/logs/runtime), [histórico de restauração no Neon](https://neon.com/blog/new-usage-based-pricing), [retenção no Resend](https://resend.com/security/gdpr), [exclusão de mensagens no Gmail](https://support.google.com/mail/answer/7401?hl=pt-BR) e [ciclo de mensagens no Cloudflare](https://developers.cloudflare.com/email-service/concepts/email-lifecycle/).

### Verificações que ainda impedem considerar a minuta pronta para publicar

- Implementar e validar a limpeza de registros de tokens em até 30 dias após perderem validade de uso. A redação desse prazo na minuta descreve a regra aprovada para a versão 1.0, não uma rotina já executada.
- Confirmar o plano e os prazos aplicáveis aos logs, a região e a janela de restauração do Neon, as branches e cópias existentes e as condições dos demais fornecedores. Fixar no texto público os critérios específicos que resultarem dessa conferência.
- Definir o prazo de conservação das mensagens de suporte. A proposta anterior de 90 dias após encerrar um atendimento ainda não foi aprovada; não apresentá-la como regra vigente.
- Conferir os destinos e os mecanismos de transferência internacional aplicáveis, incluindo as informações de transparência exigidas. Os links públicos dos fornecedores não substituem essa verificação nem comprovam a adoção de garantias contratuais pelo projeto.
- Completar as avaliações de legítimo interesse e de tratamento de dados sensíveis descritas acima.
- Validar o fluxo de exclusão com o banco atualizado e executar a preparação operacional de incidentes.
- Avaliar a proposta de idade, implementar o cadastro correspondente e conferir sua suficiência diante do acesso provável por menores e das exigências aplicáveis.
- Implementar páginas públicas, versionamento e aceitação dos Termos; definir a comunicação de mudanças relevantes. A versão 1.0 só terá data quando estiver pronta para publicação.

As referências de pesquisa e tabelas de configuração ficam neste documento interno. A política pode manter links de consulta úteis aos usuários, sem anexar toda a documentação técnica dos fornecedores.
