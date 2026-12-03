# Minutas dos documentos legais do GManager

Este arquivo reúne os textos discutidos para orientar a implementação posterior. Os Termos de Uso e a Política de Privacidade são minutas: a política ainda está incompleta e existem pendências descritas ao final. Não publicar este arquivo integralmente como documento destinado aos usuários.

## Decisões para implementação

- Responsável: Glezier Montalvane de Farias Ferreira.
- Contato: support@mygmanager.com.br.
- Público inicialmente definido: pessoas com 18 anos ou mais.
- Publicar páginas acessíveis sem login em `/termos-de-uso` e `/politica-de-privacidade`.
- Disponibilizar links no footer e no cadastro.
- PDF pode ser uma opção adicional; não é necessário para a primeira versão.
- No cadastro, apresentar a condição de idade mínima e a aceitação dos Termos. A ciência da Política de Privacidade não deve ser apresentada como consentimento genérico para todo tratamento de dados.
- Definir a versão e a data de atualização de cada documento quando os textos estiverem prontos para publicação.

## Pendências antes da publicação

Esta seção é de acompanhamento interno e não deve ser copiada para as páginas públicas.

### Completar os textos

- Identificar o provedor da caixa de email que recebe as mensagens de suporte.
- Mapear as bases legais para cada finalidade de tratamento; não considerar a aceitação dos Termos como consentimento para todas elas.
- Confirmar a existência, o conteúdo e os prazos dos registros técnicos tratados pela infraestrutura, incluindo eventuais endereços IP e logs. Complementar o inventário quando necessário.
- Definir e descrever retenção e exclusão para dados da conta, tokens, mensagens de suporte, logs e backups. Expiração de token não implica necessariamente apagar seu registro do banco.
- Confirmar as regiões de tratamento e as condições aplicáveis às transferências internacionais dos fornecedores, antes de redigir essa seção.
- Completar a Política de Privacidade com segurança, direitos dos titulares, procedimento de atendimento, tratamento de contas de menores e atualização da política.
- Revisar o alcance territorial dos documentos; a definição de idade mínima não definiu os países atendidos.
- Acrescentar as informações de publicidade antes de ativar o AdSense, conforme a integração e as configurações efetivamente adotadas. Não apresentar anúncios ou preferências de publicidade como recursos já existentes.
- Fazer a revisão final de consistência entre documentos, funcionalidades e operação real do serviço.

### Alinhar a implementação

- Aplicar o script de exclusão de conta no banco do ambiente correspondente e validar a remoção dos dados relacionados e o encerramento das sessões.
- Definir e implementar medidas proporcionais à condição de idade mínima. A declaração de 18 anos, isoladamente, não resolve a avaliação de acesso provável por menores e das proteções aplicáveis.
- Implementar a apresentação e a aceitação dos Termos no cadastro, incluindo o login Google quando envolver criação de conta. Definir como tratar contas existentes e registrar a versão aceita.
- Implementar as páginas públicas e os links no footer e no cadastro.
- Definir como comunicar alterações relevantes do serviço e dos documentos e como solicitar nova aceitação quando necessária.
- Confirmar o procedimento de atendimento pelo suporte para direitos sobre dados e situações em que o usuário não consegue acessar a conta.

## Referências consultadas

As fontes abaixo apoiam a revisão. As minutas não constituem certificação de conformidade; precisam refletir a implementação e as condições reais do serviço na publicação.

- [Direitos dos titulares — ANPD](https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados/direito-dos-titulares).
- [Perguntas frequentes sobre proteção de dados — ANPD](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes).
- [Tratamento de dados de crianças e adolescentes — ANPD](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes).
- [Estatuto Digital da Criança e do Adolescente — Lei nº 15.211/2025](https://www2.camara.leg.br/legin/fed/lei/2025/lei-15211-17-setembro-2025-797997-normaatualizada-pl.html).
- [Conteúdo obrigatório da política de privacidade — Google AdSense](https://support.google.com/adsense/answer/1348695?hl=pt-BR).
