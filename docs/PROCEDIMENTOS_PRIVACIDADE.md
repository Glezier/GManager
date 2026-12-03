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

Regra aprovada para a versão 1.1, ainda não implementada: eliminar registros de tokens que perderam a validade de uso em até 30 dias após expiração, utilização ou revogação, considerando o primeiro evento que os torne inválidos. A política da versão 1.0 não promete esse prazo de limpeza. A validação de validade e o bloqueio de reutilização permanecem requisitos atuais, não adiados para a 1.1.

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

### Condição de idade aprovada

Decisão aprovada: serviço destinado a maiores de 18 anos, com autodeclaração no cadastro. A implementação está listada na seção final de desenvolvimento; não considerar o controle disponível antes de concluí-la.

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
| Histórico de restauração do Neon | Janela de 6 horas conferida pelo desenvolvedor em 03/12/2026, aplicada a todas as branches do projeto. | Região, plano, branches com dados reais, snapshots/exportações e procedimento para evitar reintroduzir dados excluídos ao restaurar uma cópia. A janela não limita a conservação de cópias independentes. |
| Emails e logs do Resend | A documentação informa 30 dias para emails e logs nos planos Free, Pro e Scale, com condições próprias para Enterprise. | Plano e condições efetivos, eventuais exportações e outras categorias de dados com prazos próprios. Esse período não é o prazo de validade dos links enviados. |
| Mensagens no Gmail do suporte | Prazo aprovado pelo projeto: até 30 dias após o encerramento do atendimento comum. A Lixeira do Gmail tem um prazo próprio e não deve acrescentar 30 dias à regra. | Operar a rotina manual descrita abaixo, com exclusão permanente no prazo e exceções documentadas. Isso não descreve todas as etapas internas de eliminação do Google. |
| Encaminhamento pelo Cloudflare | O serviço recebe, verifica e encaminha mensagens conforme as regras de Email Routing. | Prazos aplicáveis aos registros de encaminhamento e eventuais outras configurações utilizadas. Não presumir inexistência de tratamento ou de registros por ser um serviço de encaminhamento. |
| Tokens no banco da aplicação | A validade é conferida pelos fluxos de autenticação e confirmação. Regra aprovada: remover registros inválidos em até 30 dias após expiração, uso ou revogação, conforme o primeiro evento que os invalide. | Implementar e validar a rotina, conferir as tabelas abrangidas e a necessidade de registros mínimos para segurança, sem conservar tokens utilizáveis. Não publicar a regra como comportamento atual antes dessa validação. |

Fontes: [retenção dos logs de execução da Vercel](https://vercel.com/docs/logs/runtime), [histórico de restauração no Neon](https://neon.com/blog/new-usage-based-pricing), [retenção no Resend](https://resend.com/security/gdpr), [exclusão de mensagens no Gmail](https://support.google.com/mail/answer/7401?hl=pt-BR) e [ciclo de mensagens no Cloudflare](https://developers.cloudflare.com/email-service/concepts/email-lifecycle/).

## Pesquisa complementar de transferências internacionais

Consulta pública concluída em 03/12/2026 para os fornecedores identificados. Conclusão limitada às fontes públicas: não confirma configurações privadas, contratos efetivamente aplicáveis à conta nem regularidade jurídica de todas as transferências.

| Fornecedor | Destinos e garantias declarados | Resultado para o projeto |
| --- | --- | --- |
| Resend | Armazena mensagens, logs e outros dados de clientes nos EUA. A região de envio não muda o armazenamento. Declara DPA com cláusulas europeias e DPF para os fluxos abrangidos; informa expressamente que não assina cláusulas específicas LGPD/ANPD. | Destino principal identificado. Mecanismo aplicável à transferência brasileira permanece pendente de avaliação; não afirmar que cláusulas europeias resolvem automaticamente esse requisito. |
| Vercel | DPA prevê instalações principais nos EUA e processamento nos demais países em que opera ou possui subprocessadores, com mecanismos contratuais para os fluxos previstos. | `gru1` não comprova residência exclusiva no Brasil. Conferir versão contratual aplicável e garantia para o fluxo brasileiro. |
| Neon / Databricks | Região do projeto define a localização principal do banco. Termos atuais remetem ao contrato e DPA da Databricks e identificam subprocessadores, incluindo Grafana Labs nos EUA. O DPA público consultado descreve cláusulas europeias para os fluxos definidos como transferências restritas. | Confirmar região no painel, contrato aplicável à conta e acessos/subprocessamento internacional. Não usar automaticamente o antigo DPA Neon como prova do contrato atual. |
| Google Identity Services e Gmail | Política informa servidores e processamento internacionais. Página de estruturas jurídicas descreve decisões de adequação e outros mecanismos, inclusive DPF para origens abrangidas. | Não foi identificada residência exclusiva para o Gmail comum ou login usados aqui. Não tratar conta Gmail gratuita como contratação automática de Google Workspace ou de seu DPA. Confirmar enquadramento do fluxo brasileiro. |
| Cloudflare Email Routing | Política informa armazenamento principalmente nos EUA e EEE e acessos globais. DPA descreve cláusulas e salvaguardas para transferências abrangidas, incluindo as europeias. | Não foi comprovada residência específica das mensagens nem garantia contratual brasileira para esta conta. Conferir condições do Email Routing e contrato aplicável. |

Fontes consultadas: [Resend — GDPR e localização](https://resend.com/security/gdpr/), [DPA Vercel](https://vercel.com/legal/dpa), [termos atuais Neon](https://neon.com/platform-terms), [DPA Databricks](https://www.databricks.com/legal/dpa), [privacidade Google](https://policies.google.com/privacy?hl=pt-BR), [estruturas Google](https://policies.google.com/privacy/frameworks?hl=pt-BR), [privacidade Cloudflare](https://www.cloudflare.com/privacypolicy/) e [DPA Cloudflare](https://www.cloudflare.com/cloudflare-customer-dpa/).

Próxima ação documental: obter e guardar as versões contratuais aplicáveis à conta e solicitar esclarecimento aos fornecedores quando o mecanismo brasileiro não estiver identificado. Aplicar a análise ao fluxo concreto, incluindo transferências subsequentes; não concluir pela proibição ou regularidade somente pela ausência de cláusula encontrada na pesquisa. A ANPD informa que cláusulas estrangeiras não são automaticamente equivalentes às brasileiras: [transferências internacionais](https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados/international-affairs).

Revisão complementar de 03/12/2026: o DPA público da Vercel consultado declara aplicabilidade aos planos Pro e Enterprise. Não presumir sua aplicação a uma conta Hobby; conferir o plano e as condições efetivas antes de apontá-lo como garantia adotada pelo projeto. A divulgação dos destinos na política foi ampliada, mas a base jurídica e as garantias das transferências brasileiras continuam pendentes de confirmação. Não substituir essa análise por um checkbox genérico de aceitação dos Termos ou da Política.

## Retenção do suporte

Prazo aprovado: mensagens e anexos de atendimentos comuns por até 30 dias após o encerramento, além do período em que o atendimento estiver aberto. Registrar o encerramento e revisar semanalmente os prazos, eliminando os itens antes de ultrapassarem 30 dias. Ao encerrar, remover anexos desnecessários; não conservar duplicatas fora da caixa de suporte.

Excluir permanentemente da caixa e da Lixeira no prazo, em vez de simplesmente mover para a Lixeira e acrescentar seus 30 dias. Isso não comprova eliminação instantânea de todas as cópias internas do Google. Em casos excepcionais, conservar apenas os dados necessários, registrar motivo, responsável, prazo de revisão e acessos. A rotina é manual e deve estar operacional na publicação da política.

## Conferência da recuperação no Neon e backups

No projeto de produção, consultar e registrar, sem alterar configurações:
- Plano da conta e região principal do projeto (Settings / General ou visão geral).
- Settings > Postgres > History window: valor efetivo de retenção do histórico para Instant restore. Em interfaces anteriores, procurar Settings / Instant restore ou Restore window.
- Branches: listar quais contêm dados reais, sua origem e necessidade de conservação. Expirar o histórico não apaga uma cópia mantida em outra branch.
- Snapshots, exportações e outros backups existentes e seus prazos. Definir como reaplicar exclusões antes de recolocar uma restauração em serviço.

Conferência recebida em 03/12/2026: janela de 6 horas aplicada a todas as branches do projeto. Não foi solicitada mudança dessa configuração. Registrar também plano, região e cópias existentes, sem credenciais ou dados pessoais. Fonte: [History window — Neon](https://neon.com/docs/postgres/backup-restore/history-window). A janela é configuração do projeto e não se confunde com intervalo de cópias externas.

Backup externo no Drive: planejado para a versão 1.1, ainda não implementado. O arquivo `docs/BACKUP_AUTOMATICO_DRIVE.txt` prevê execução a cada 3 dias e retenção de arquivos por 10 dias. Não foi aprovada mudança para 5 dias. Antes de ativar, definir proteção, acesso, limpeza também no Drive/Lixeira, falhas do agendamento e restauração sem reintroduzir dados excluídos. Esses prazos planejados não são garantias atuais nem substituem a janela do Neon.

## Pendências documentais e operacionais

- Confirmar plano e prazos aplicáveis aos logs, região do Neon, branches e cópias existentes e condições dos demais fornecedores. A janela de histórico de 6 horas já foi conferida e registrada na política. Atualizar os demais critérios públicos conforme as verificações.
- Colocar em prática a rotina manual de retenção do suporte por até 30 dias após o encerramento.
- Concluir a conferência contratual dos mecanismos de transferência e a transparência do item 11 da política, conforme o resultado da pesquisa acima. A pesquisa pública está concluída; as verificações específicas da conta e o enquadramento não estão.
- Completar as avaliações de legítimo interesse e de tratamento de dados sensíveis descritas acima.
- Executar a preparação operacional de incidentes e conferir a suficiência da condição de idade diante do acesso provável por menores e das exigências aplicáveis.

As referências de pesquisa e tabelas de configuração ficam neste documento interno. A política pode manter links de consulta úteis aos usuários, sem anexar toda a documentação técnica dos fornecedores.

## Desenvolvimento pendente

### Antes da publicação da versão 1.0

- Desenvolvedor informou alinhamento dos schemas e ambientes e conclusão dos testes de exclusão manual em dev. Antes do deploy, conferir o SQL necessário em produção e os checks da versão a publicar. Esses resultados foram relatados pelo desenvolvedor, não reproduzidos nesta revisão documental.
- Implementar aviso e checkbox obrigatório, desmarcado por padrão: “Declaro ter 18 anos ou mais.” Aplicar também à criação pelo Google, sem repetir em cada login. Validar no backend e registrar declaração, data e versão dos Termos; definir o tratamento das contas existentes sem inventar aceites anteriores. Não coletar documentos ou biometria inicialmente.
- Publicar Política de Privacidade e Termos em rotas públicas, com links antes/depois do login, versão e data real. Guardar versões anteriores, implementar a aceitação dos Termos e definir a comunicação de alterações relevantes. Este documento de procedimentos permanece interno.
- Conferir a interface para não afirmar controles ainda não entregues e executar lint, build e testes proporcionais antes do deploy.

### Versão 1.1

- Implementar e testar limpeza periódica dos registros inválidos de tokens, conforme a regra de 30 dias descrita acima, com acompanhamento de falhas. Não adiar validação de expiração e bloqueio de reutilização.
- Implementar backup externo no Drive, proteção, retenção e teste de restauração conforme o plano revisado. Publicar mudanças de tratamento antes de ativá-las quando necessário; não anunciar a rotina como existente antecipadamente.