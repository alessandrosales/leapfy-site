/* Textos finais da Política de privacidade e dos Termos de uso.
 * Os trechos [entre colchetes] (classe .ph) aguardam os dados da empresa. */

export type LegalSection = { id: string; title: string; html: string }
export type LegalDoc = { title: string; titleStart: string; titleLime: string; lead: string; summary: string[]; sections: LegalSection[] }

export const privacy: LegalDoc = {
  "title": "Política de privacidade",
  "titleStart": "Política de ",
  "titleLime": "privacidade",
  "lead": "Como a Leapfy coleta, usa, guarda e protege os seus dados pessoais, e como você exerce seus direitos pela LGPD.",
  "summary": [
    "Usamos seus dados para prestar a mentoria: manter sua conta, cobrar a assinatura, mostrar suas operações ao seu mentor e responder suas dúvidas.",
    "Seu mentor vê apenas os dados dos alunos que a equipe designou para ele.",
    "Não vendemos dados pessoais.",
    "Cookies de análise e de marketing só são usados com a sua permissão, e você pode mudar a escolha a qualquer momento.",
    "Você pode pedir acesso, correção, portabilidade ou exclusão dos seus dados pelo e-mail do encarregado."
  ],
  "sections": [
    {
      "id": "quem-somos",
      "title": "Quem somos",
      "html": "<p>A Leapfy é uma plataforma de mentoria e acompanhamento para quem opera no mercado financeiro. Ela é operada por <span class=\"ph\">[razão social]</span>, inscrita no CNPJ sob o nº <span class=\"ph\">[CNPJ]</span>, com sede em <span class=\"ph\">[endereço completo]</span>, que é a controladora dos dados pessoais tratados de acordo com esta política.</p>\n<p>Esta política vale para o site da Leapfy, para a plataforma usada por alunos, mentores e equipe, inclusive quando instalada no celular como app, e para os canais de atendimento. Ela segue a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, a LGPD) e o Marco Civil da Internet (Lei nº 12.965/2014).</p>"
    },
    {
      "id": "dados",
      "title": "Dados que coletamos",
      "html": "<h3>Cadastro e conta</h3>\n<ul><li>Nome, e-mail, telefone e senha. A senha é guardada de forma criptografada e ninguém da equipe tem acesso a ela.</li><li>Perfil de acesso (aluno, mentor ou equipe) e o mentor designado para você.</li></ul>\n<h3>Assinatura e pagamento</h3>\n<ul><li>CPF, plano escolhido, histórico de cobranças e situação da assinatura.</li><li>Os dados do cartão são digitados e processados pela Asaas, nossa parceira de pagamentos. A Leapfy não recebe nem guarda o número completo do cartão.</li></ul>\n<h3>Operações e diário</h3>\n<ul><li>As operações que você lança ou importa: instrumento, data e hora, compra ou venda, quantidade, preços, resultado e anotações.</li><li>Arquivos e imagens que você envia, como relatórios da corretora e prints de gráficos.</li><li>Os indicadores calculados a partir dessas operações e os comentários do seu mentor.</li></ul>\n<h3>Estudos e comunicação</h3>\n<ul><li>Seu progresso nas aulas.</li><li>Dúvidas enviadas aos mentores e as respostas.</li><li>Conversas com o agente de IA da mentoria.</li><li>Mensagens enviadas pelo formulário de contato, por e-mail ou WhatsApp.</li></ul>\n<h3>Uso e dispositivo</h3>\n<ul><li>Endereço IP, data e hora de acesso, navegador, sistema operacional e páginas acessadas.</li><li>Cookies e tecnologias parecidas, descritos na seção 07.</li></ul>\n<p>Não pedimos dados sensíveis, como origem racial, saúde ou religião, e pedimos que você não os inclua em anotações, dúvidas ou conversas.</p>"
    },
    {
      "id": "uso",
      "title": "Para que usamos seus dados",
      "html": "<p>Cada uso tem uma finalidade definida e uma base legal prevista na LGPD:</p>\n<table class=\"tbl\"><thead><tr><th>Finalidade</th><th>Base legal</th></tr></thead><tbody><tr><td>Criar e manter sua conta e dar acesso às aulas, ao diário e ao agente de IA</td><td>Execução de contrato (art. 7º, V)</td></tr><tr><td>Cobrar a assinatura e emitir documentos fiscais</td><td>Execução de contrato e cumprimento de obrigação legal (art. 7º, II e V)</td></tr><tr><td>Mostrar suas operações ao mentor designado, calcular indicadores e registrar as revisões</td><td>Execução de contrato (art. 7º, V)</td></tr><tr><td>Responder dúvidas, mensagens de contato e pedidos de suporte</td><td>Execução de contrato ou procedimentos preliminares a ele (art. 7º, V)</td></tr><tr><td>Guardar registros de acesso à aplicação</td><td>Cumprimento de obrigação legal, Marco Civil da Internet, art. 15 (art. 7º, II)</td></tr><tr><td>Proteger contas, prevenir fraudes e manter a plataforma segura</td><td>Legítimo interesse (art. 7º, IX) e prevenção à fraude (art. 11, II, g, quando aplicável)</td></tr><tr><td>Melhorar aulas, materiais e a plataforma com base em dados de uso agregados</td><td>Legítimo interesse (art. 7º, IX)</td></tr><tr><td>Enviar a newsletter e comunicações de marketing</td><td>Consentimento (art. 7º, I), que pode ser revogado a qualquer momento</td></tr><tr><td>Usar cookies de análise e de marketing</td><td>Consentimento (art. 7º, I)</td></tr><tr><td>Defender a Leapfy em processos judiciais, administrativos ou arbitrais</td><td>Exercício regular de direitos (art. 7º, VI)</td></tr></tbody></table>\n<p>Não tomamos decisões sobre você baseadas apenas em tratamento automatizado que afetem seus interesses. Os indicadores da plataforma são cálculos sobre as operações que você registrou e servem de apoio à mentoria.</p>"
    },
    {
      "id": "compartilhamento",
      "title": "Com quem compartilhamos",
      "html": "<p>Seus dados são acessados apenas por quem precisa deles para prestar o serviço:</p>\n<ul><li><strong>Seu mentor:</strong> vê seu cadastro básico, suas operações, seus indicadores, seu progresso e suas dúvidas. Cada mentor acessa somente os alunos que a equipe designou para ele.</li>\n<li><strong>Equipe da Leapfy:</strong> acessa os dados necessários para administrar contas, assinaturas, conteúdo e atendimento.</li>\n<li><strong>Asaas:</strong> processa pagamentos e cobranças.</li>\n<li><strong>Serviço de envio de e-mails (Resend):</strong> entrega e-mails de conta, como convites, recuperação de senha e avisos de cobrança.</li>\n<li><strong>Provedores de inteligência artificial:</strong> recebem o texto das conversas com o agente e trechos da base de conhecimento da mentoria, apenas o necessário para gerar cada resposta.</li>\n<li><strong>Provedores de hospedagem e armazenamento em nuvem:</strong> guardam a plataforma, o banco de dados e os arquivos enviados.</li>\n<li><strong>Autoridades:</strong> quando houver obrigação legal, ordem judicial ou requisição de autoridade competente.</li></ul>\n<p>Esses fornecedores tratam os dados em nome da Leapfy, seguindo nossas instruções e obrigações contratuais de confidencialidade e segurança. <strong>A Leapfy não vende dados pessoais.</strong></p>"
    },
    {
      "id": "internacional",
      "title": "Transferência internacional",
      "html": "<p>Alguns fornecedores, como provedores de nuvem, de e-mail e de inteligência artificial, podem processar dados em servidores fora do Brasil. Nesses casos, a transferência segue o artigo 33 da LGPD, com cláusulas contratuais e garantias de proteção compatíveis com a lei brasileira.</p>"
    },
    {
      "id": "agente",
      "title": "Agente de IA",
      "html": "<p>O agente de IA responde dúvidas sobre o conteúdo da mentoria usando a base de conhecimento montada pela equipe. As conversas ficam salvas no seu histórico para você consultar depois, e a equipe pode revisá-las de forma agregada para melhorar aulas e materiais.</p>\n<p>As respostas são geradas automaticamente, podem conter erros e não são recomendação de investimento. Evite colocar nas conversas dados pessoais que não sejam necessários para a sua dúvida.</p>"
    },
    {
      "id": "cookies",
      "title": "Cookies",
      "html": "<p>Cookies são pequenos arquivos guardados no seu navegador. Usamos três tipos:</p>\n<ul><li><strong>Necessários:</strong> mantêm você conectado, lembram suas preferências de cookies e protegem a plataforma. Não podem ser desativados.</li>\n<li><strong>Análise:</strong> medem visitas e o uso do site de forma agregada, para entendermos o que funciona. Só com o seu consentimento.</li>\n<li><strong>Marketing:</strong> medem o resultado de anúncios e permitem mostrar anúncios da Leapfy em outros sites. Só com o seu consentimento.</li></ul>\n<p>Você escolhe no aviso de cookies que aparece no primeiro acesso e pode mudar a escolha a qualquer momento pelo link <strong>Preferências de cookies</strong>, no rodapé do site. Também é possível apagar ou bloquear cookies nas configurações do seu navegador.</p>"
    },
    {
      "id": "retencao",
      "title": "Por quanto tempo guardamos",
      "html": "<ul><li><strong>Dados da conta, operações, dúvidas e conversas:</strong> enquanto a conta estiver ativa. Depois do encerramento, são excluídos ou anonimizados em até 90 dias, salvo as exceções abaixo.</li>\n<li><strong>Dados de cobrança e documentos fiscais:</strong> pelo prazo exigido pela legislação tributária, em geral 5 anos.</li>\n<li><strong>Registros de acesso à aplicação:</strong> 6 meses, como exige o Marco Civil da Internet.</li>\n<li><strong>Newsletter e marketing:</strong> até você cancelar a inscrição ou revogar o consentimento.</li>\n<li><strong>Dados necessários para defesa em processos:</strong> até o fim do prazo de prescrição aplicável.</li></ul>"
    },
    {
      "id": "seguranca",
      "title": "Segurança",
      "html": "<p>Usamos conexão criptografada (HTTPS), senhas guardadas com criptografia, controle de acesso por perfil, registro de acessos administrativos e cópias de segurança. Nenhum sistema é totalmente imune a falhas, por isso mantemos um processo de resposta a incidentes.</p>\n<p>Se ocorrer um incidente de segurança que possa trazer risco ou dano relevante aos titulares, comunicaremos a Autoridade Nacional de Proteção de Dados (ANPD) e as pessoas afetadas, como prevê o artigo 48 da LGPD.</p>\n<p>Você também ajuda a proteger sua conta: use uma senha só sua, não compartilhe o acesso e avise a equipe se notar algo estranho.</p>"
    },
    {
      "id": "direitos",
      "title": "Seus direitos",
      "html": "<p>Pelo artigo 18 da LGPD, você pode pedir a qualquer momento:</p>\n<ul><li>Confirmação de que tratamos seus dados e acesso a eles.</li>\n<li>Correção de dados incompletos, inexatos ou desatualizados.</li>\n<li>Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei.</li>\n<li>Portabilidade dos seus dados, inclusive das suas operações, em formato estruturado.</li>\n<li>Eliminação dos dados tratados com base no seu consentimento.</li>\n<li>Informação sobre com quem compartilhamos seus dados.</li>\n<li>Informação sobre a possibilidade de não consentir e suas consequências.</li>\n<li>Revogação do consentimento.</li>\n<li>Oposição a tratamentos feitos com base em outras hipóteses legais, quando houver descumprimento da lei.</li>\n<li>Revisão de decisões tomadas apenas com base em tratamento automatizado.</li></ul>\n<p>Para exercer seus direitos, escreva para <span class=\"ph\">[e-mail do encarregado]</span>. Podemos pedir informações para confirmar sua identidade. Respondemos em até 15 dias. Você também pode apresentar reclamação à ANPD pelo site gov.br/anpd.</p>"
    },
    {
      "id": "menores",
      "title": "Menores de idade",
      "html": "<p>A Leapfy é destinada a maiores de 18 anos. Não coletamos intencionalmente dados de crianças ou adolescentes. Se identificarmos uma conta de menor de idade, ela será encerrada e os dados, excluídos.</p>"
    },
    {
      "id": "encarregado",
      "title": "Encarregado de dados",
      "html": "<p>O encarregado pelo tratamento de dados pessoais (DPO) da Leapfy é <span class=\"ph\">[nome do encarregado]</span>, que pode ser contatado pelo e-mail <span class=\"ph\">[e-mail do encarregado]</span>.</p>"
    },
    {
      "id": "alteracoes",
      "title": "Alterações nesta política",
      "html": "<p>Podemos atualizar esta política quando mudarmos a forma de tratar dados ou quando a lei exigir. A data da última atualização fica no topo da página. Se a mudança for relevante, avisaremos por e-mail ou por um aviso na plataforma antes que ela passe a valer.</p>"
    }
  ]
}

export const terms: LegalDoc = {
  "title": "Termos de uso",
  "titleStart": "Termos de ",
  "titleLime": "uso",
  "lead": "As regras para usar a plataforma da Leapfy: o que oferecemos, o que esperamos de quem usa e como funcionam assinatura e cancelamento.",
  "summary": [
    "A Leapfy é uma mentoria educacional. Não recomenda operações, não envia sinais e não opera por você.",
    "Operar no mercado envolve risco de perda. As decisões e os resultados das suas operações são seus.",
    "A assinatura renova automaticamente até você cancelar, e você pode desistir em até 7 dias da contratação com reembolso integral.",
    "As operações que você registra continuam suas. A Leapfy usa esses dados só para prestar a mentoria.",
    "O acesso é pessoal. Compartilhar a conta ou redistribuir as aulas leva ao encerramento do acesso."
  ],
  "sections": [
    {
      "id": "aceite",
      "title": "Aceite destes termos",
      "html": "<p>Estes Termos de uso regulam o acesso ao site e à plataforma da Leapfy, operada por <span class=\"ph\">[razão social]</span>, CNPJ nº <span class=\"ph\">[CNPJ]</span>, com sede em <span class=\"ph\">[endereço completo]</span>.</p>\n<p>Ao criar uma conta, contratar um plano ou aceitar um convite, você declara que leu e concorda com estes termos e com a <a href=\"/privacidade\">Política de privacidade</a>. Se não concordar, não use a plataforma.</p>"
    },
    {
      "id": "definicoes",
      "title": "Definições",
      "html": "<ul><li><strong>Plataforma:</strong> o site, o sistema web e o app instalável da Leapfy.</li>\n<li><strong>Aluno:</strong> pessoa que contrata um plano para estudar e registrar suas operações.</li>\n<li><strong>Mentor:</strong> profissional convidado pela equipe para acompanhar os alunos designados a ele.</li>\n<li><strong>Equipe:</strong> as pessoas da Leapfy que administram a plataforma, os planos, o conteúdo e as designações de mentores.</li>\n<li><strong>Conteúdo:</strong> aulas, vídeos, materiais, textos e a base de conhecimento da mentoria.</li>\n<li><strong>Agente de IA:</strong> assistente automático que responde dúvidas sobre o conteúdo da mentoria.</li></ul>"
    },
    {
      "id": "educacional",
      "title": "Natureza educacional e riscos",
      "html": "<p>A Leapfy oferece conteúdo educacional e acompanhamento sobre método, gestão de risco e disciplina operacional. A Leapfy <strong>não presta consultoria nem análise de valores mobiliários</strong>, atividades reguladas pela Comissão de Valores Mobiliários (CVM), <strong>não envia sinais, não recomenda a compra ou a venda de ativos e não opera em nome de ninguém</strong>.</p>\n<p>Os exemplos de operações em aulas, artigos e revisões são ilustrativos. Comentários de mentores e respostas do agente de IA tratam do método e da execução de operações que você já decidiu e registrou.</p>\n<p>Operar no mercado financeiro envolve risco de perda. Em contratos futuros, como mini-índice e mini-dólar, e em criptoativos, as perdas podem superar o valor inicialmente depositado na corretora. Resultados passados, seus ou de terceiros, não garantem resultados futuros. A decisão de operar, o tamanho das posições e os resultados obtidos são de sua responsabilidade.</p>"
    },
    {
      "id": "conta",
      "title": "Cadastro e conta",
      "html": "<ul><li>A plataforma é destinada a maiores de 18 anos com capacidade civil plena.</li>\n<li>Você deve informar dados verdadeiros e mantê-los atualizados.</li>\n<li>A conta é pessoal e intransferível. Cada pessoa pode ter uma conta, e o login e a senha não podem ser compartilhados.</li>\n<li>Você é responsável pelo que for feito com o seu acesso. Se suspeitar de uso indevido, troque a senha e avise a equipe.</li>\n<li>Mentores entram por convite da equipe e seguem, além destes termos, o acordo firmado com a Leapfy.</li></ul>"
    },
    {
      "id": "planos",
      "title": "Planos, pagamento e renovação",
      "html": "<ul><li>Os planos, seus preços, a periodicidade da cobrança e o que cada um inclui aparecem na página de planos antes da contratação.</li>\n<li>O pagamento é processado pela Asaas, nos meios disponíveis no checkout.</li>\n<li>A assinatura renova automaticamente ao fim de cada período, pelo mesmo plano, até você cancelar.</li>\n<li>Mudanças de preço são avisadas por e-mail com pelo menos 30 dias de antecedência e valem a partir da renovação seguinte.</li>\n<li>Se um pagamento não for confirmado, o acesso pode ser suspenso até a regularização. A suspensão não apaga suas operações.</li></ul>"
    },
    {
      "id": "cancelamento",
      "title": "Cancelamento e direito de arrependimento",
      "html": "<p>Você pode desistir da contratação em até 7 dias corridos a partir da data da compra, como prevê o artigo 49 do Código de Defesa do Consumidor, e recebe de volta o valor pago, pelo mesmo meio de pagamento.</p>\n<p>Depois desse prazo, você pode cancelar a renovação a qualquer momento na tela Assinatura da plataforma. O acesso continua até o fim do período já pago e não há cobrança de multa. Não há reembolso proporcional de períodos já iniciados, exceto nos casos previstos em lei.</p>"
    },
    {
      "id": "mentoria",
      "title": "Mentoria e atendimento",
      "html": "<ul><li>A equipe designa um mentor para cada aluno e pode trocar a designação quando necessário, mantendo o histórico do aluno.</li>\n<li>O mentor revisa as operações registradas, comenta a execução em relação ao método e responde dúvidas pela plataforma.</li>\n<li>Os prazos de resposta informados na plataforma são estimativas e podem variar em feriados e períodos de grande demanda.</li>\n<li>Pedimos respeito no contato com mentores e equipe. Assédio, ameaças ou ofensas levam à suspensão da conta.</li></ul>"
    },
    {
      "id": "agente",
      "title": "Agente de IA",
      "html": "<p>O agente de IA responde dúvidas sobre o conteúdo da mentoria a partir da base de conhecimento montada pela equipe. As respostas são geradas automaticamente, podem conter erros e não substituem o mentor. Elas não são recomendação de investimento. Confira informações importantes com o seu mentor antes de usá-las.</p>"
    },
    {
      "id": "conteudo-usuario",
      "title": "Suas operações e arquivos",
      "html": "<p>As operações, anotações, arquivos e mensagens que você envia continuam sendo seus. Para prestar o serviço, você autoriza a Leapfy a armazenar, processar e exibir esse conteúdo ao seu mentor e à equipe, e a calcular indicadores a partir dele, durante a vigência da sua conta e nos prazos da Política de privacidade.</p>\n<p>Você é responsável pela veracidade do que registra e por ter o direito de enviar os arquivos. Não envie documentos de outras pessoas nem dados que não sejam necessários.</p>"
    },
    {
      "id": "uso-permitido",
      "title": "Uso permitido",
      "html": "<p>Não é permitido:</p>\n<ul><li>Compartilhar, vender ou ceder o acesso à conta.</li>\n<li>Baixar, gravar, copiar ou redistribuir aulas e materiais, com ou sem custo.</li>\n<li>Usar robôs, scripts ou extração automatizada de dados da plataforma.</li>\n<li>Tentar acessar dados de outros usuários ou burlar mecanismos de segurança.</li>\n<li>Usar a plataforma para divulgar sinais, ofertas de investimento ou serviços de terceiros.</li>\n<li>Enviar conteúdo ilegal, ofensivo ou que viole direitos de terceiros.</li></ul>"
    },
    {
      "id": "propriedade",
      "title": "Propriedade intelectual",
      "html": "<p>A marca Leapfy, o conteúdo da mentoria, o software e o design da plataforma pertencem à Leapfy ou a seus licenciantes e são protegidos pela Lei de Direitos Autorais (Lei nº 9.610/1998) e pela Lei de Propriedade Industrial (Lei nº 9.279/1996). A assinatura dá a você uma licença pessoal, não exclusiva e intransferível para acessar o conteúdo durante a vigência do plano, para estudo próprio.</p>"
    },
    {
      "id": "disponibilidade",
      "title": "Disponibilidade da plataforma",
      "html": "<p>Trabalhamos para manter a plataforma disponível e segura, mas ela pode ficar fora do ar por manutenção, atualização ou falhas de terceiros, como provedores de internet e de nuvem. Manutenções programadas são avisadas com antecedência sempre que possível. Recomendamos guardar também os registros oficiais das suas operações fornecidos pela corretora.</p>"
    },
    {
      "id": "responsabilidade",
      "title": "Responsabilidades",
      "html": "<p>A Leapfy responde pela prestação do serviço contratado nos termos da lei. A Leapfy não responde por:</p>\n<ul><li>Resultados financeiros das operações feitas por você, inclusive perdas.</li>\n<li>Decisões tomadas com base em aulas, artigos, comentários de mentores ou respostas do agente de IA.</li>\n<li>Falhas, cobranças ou condições de corretoras, exchanges e outras plataformas de terceiros.</li>\n<li>Dados incorretos informados ou importados por você.</li></ul>\n<p>Nada nestes termos afasta os direitos garantidos pelo Código de Defesa do Consumidor.</p>"
    },
    {
      "id": "suspensao",
      "title": "Suspensão e encerramento",
      "html": "<p>A Leapfy pode suspender ou encerrar contas que violem estes termos, depois de aviso e oportunidade de explicação sempre que a gravidade do caso permitir. Você pode encerrar sua conta a qualquer momento pela equipe de atendimento. Ao encerrar, seus dados seguem os prazos de guarda da Política de privacidade, e você pode pedir antes uma cópia das suas operações.</p>"
    },
    {
      "id": "alteracoes",
      "title": "Alterações destes termos",
      "html": "<p>Podemos atualizar estes termos para refletir mudanças no serviço ou na lei. A data da última atualização fica no topo da página. Mudanças relevantes são avisadas por e-mail ou na plataforma com pelo menos 15 dias de antecedência. Se você não concordar, pode cancelar a assinatura antes que elas passem a valer.</p>"
    },
    {
      "id": "lei",
      "title": "Lei aplicável e foro",
      "html": "<p>Estes termos seguem as leis da República Federativa do Brasil. Fica eleito o foro do domicílio do consumidor para resolver qualquer questão relacionada a eles. Antes de recorrer à Justiça, você pode procurar a equipe ou a plataforma consumidor.gov.br.</p>"
    },
    {
      "id": "contato",
      "title": "Contato",
      "html": "<p>Dúvidas sobre estes termos podem ser enviadas pela <a href=\"/contato\">página de contato</a> ou pelo e-mail <span class=\"ph\">[e-mail de contato]</span>.</p>"
    }
  ]
}
