/**
 * Política de privacidade, termos de utilização e página inicial pública (pt-PT).
 * Os textos descrevem o que a ANEN faz hoje (fornecedores, cookies, apagamento, pagamentos). Ao mudar o produto,
 * mudar aqui também e atualizar `updated`. A identidade da entidade responsável vem das variáveis LEGAL_*.
 */
export const legalPT = {
  updated: "Última atualização: {date}",
  updatedOn: "2 de dezembro de 2026",
  draftNotice: "Os dados da entidade responsável ainda não foram publicados. Até lá, use o contacto disponível na aplicação.",
  controller: {
    title: "Entidade responsável",
    name: "Nome",
    taxId: "Número fiscal",
    address: "Morada",
    email: "Contacto para privacidade e apoio",
  },
  nav: {
    home: "Início",
    privacy: "Privacidade",
    terms: "Termos",
    signIn: "Entrar",
    signUp: "Criar conta",
    openApp: "Abrir a ANEN",
  },
  footer: "ANEN · Finanças, orçamentos e gestão para Portugal e Brasil.",
  privacy: {
    title: "Política de privacidade",
    intro:
      "Esta política explica que dados pessoais a ANEN trata, para quê, com quem os partilha e como pode exercer os seus direitos, nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD) e da Lei Geral de Proteção de Dados (LGPD).",
    sections: [
      {
        title: "1. Quem somos",
        body: [
          "A ANEN é uma plataforma de finanças pessoais e empresariais, orçamentos, compras, stock e relatórios, para pessoas e empresas em Portugal e no Brasil. A entidade responsável pelo tratamento dos dados da sua conta está identificada no topo desta página, com o contacto para qualquer pedido sobre privacidade.",
        ],
      },
      {
        title: "2. Que dados tratamos",
        body: [
          "Conta: nome, email, palavra-passe (guardada pelo serviço de autenticação só em forma cifrada, nunca legível), país, idioma, moeda e fuso horário. Se entrar com a Google, recebemos o nome e o email dessa conta.",
          "O que regista: contas, movimentos, orçamentos, projetos, clientes e fornecedores, compras, stock, fichas técnicas, planos do mês, anexos e extratos bancários que importar.",
          "Organizações: membros, funções, convites e um registo de auditoria das ações importantes.",
          "ANEN AI: as perguntas, as respostas e os resumos, guardados na sua conta.",
          "Pagamentos: plano, período, valor, estado e referência da transação. Os dados do cartão e do Pix são tratados pela InfinitePay e nunca chegam à ANEN.",
          "Faturação: se ligar a sua conta InvoiceXpress, guardamos a chave da API cifrada e uma cópia de consulta dos documentos que emitir.",
          "Notificações push: o endereço de entrega que o navegador cria para o seu aparelho, se as ativar.",
          "Dados técnicos: registos de acesso e de erros mantidos pelos fornecedores de alojamento, para segurança e funcionamento.",
        ],
      },
      {
        title: "3. Para que usamos e com que fundamento",
        body: [
          "Prestar o serviço que pediu (execução do contrato): guardar e calcular os seus dados, enviar emails de confirmação e recuperação da conta, gerar notificações na aplicação.",
          "Cobrar os planos pagos (execução do contrato) e cumprir obrigações legais, como as de contabilidade e faturação.",
          "ANEN AI e notificações push (consentimento): só funcionam depois de as ativar, e pode retirar o consentimento a qualquer momento.",
          "Segurança, prevenção de abuso e registo de auditoria (interesse legítimo em proteger a plataforma e os seus dados).",
          "No Brasil, estas finalidades assentam nas bases correspondentes do artigo 7.º da LGPD: execução de contrato, cumprimento de obrigação legal, consentimento e legítimo interesse.",
          "Não vendemos dados, não fazemos publicidade e não usamos os seus dados para treinar modelos de inteligência artificial.",
        ],
      },
      {
        title: "4. Dados de clientes, fornecedores e colegas que regista",
        body: [
          "Quando regista dados de outras pessoas (clientes, fornecedores, membros da equipa), é responsável por ter fundamento legal para isso. A ANEN trata esses dados por sua conta, como subcontratante (operadora, na LGPD), e só para lhe prestar o serviço.",
        ],
      },
      {
        title: "5. Com quem partilhamos",
        body: [
          "Supabase: base de dados, autenticação, ficheiros e emails da conta, em servidores na União Europeia (Irlanda).",
          "Vercel: alojamento da aplicação, com as funções do servidor a correr na União Europeia (Dublin).",
          "Google (API Gemini): só quando usa a ANEN AI, depois do seu consentimento. Recebe a pergunta e os dados que as ferramentas da ANEN calcularam para lhe responder.",
          "InfinitePay: pagamentos por Pix e cartão, cobrados em reais.",
          "InvoiceXpress: só se ligar a sua conta, para emitir documentos fiscais em seu nome.",
          "Serviços de notificações do navegador (por exemplo Google, Apple, Mozilla ou Microsoft): entregam as notificações push ao seu aparelho, cifradas.",
          "Autoridades públicas, apenas quando a lei o exigir.",
        ],
      },
      {
        title: "6. Transferências para fora do Espaço Económico Europeu",
        body: [
          "Os dados da sua conta ficam guardados na União Europeia. Alguns fornecedores (Vercel, Google e InfinitePay) estão sediados ou operam fora do Espaço Económico Europeu. Essas transferências fazem-se com as garantias previstas no RGPD, como as cláusulas contratuais-tipo da Comissão Europeia, ou quando são necessárias para executar o que pediu, como um pagamento por cartão.",
        ],
      },
      {
        title: "7. Quanto tempo guardamos",
        body: [
          "Enquanto a conta existir. Ao apagar a conta (Definições), apagamos os seus dados pessoais, os seus ficheiros anexados e as organizações de que era a única pessoa. Os dados de organizações com outros membros continuam com essas organizações, sem a sua identificação.",
          "Os documentos fiscais emitidos no InvoiceXpress e os registos de pagamento na InfinitePay ficam com esses fornecedores, que os guardam pelos prazos legais a que estão obrigados.",
        ],
      },
      {
        title: "8. Os seus direitos",
        body: [
          "Pode pedir o acesso, a retificação, o apagamento, a limitação ou a portabilidade dos seus dados, opor-se a um tratamento e retirar o consentimento. Na aplicação pode corrigir o perfil, exportar os movimentos em CSV e apagar a conta. Para o resto, escreva para o contacto indicado no topo; respondemos dentro dos prazos legais.",
          "Pode também apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD, www.cnpd.pt), em Portugal, ou à Autoridade Nacional de Proteção de Dados (ANPD, www.gov.br/anpd), no Brasil.",
        ],
      },
      {
        title: "9. Segurança",
        body: [
          "Cada organização só vê os seus dados: o isolamento é aplicado na própria base de dados, com permissões por função. As ligações são cifradas (HTTPS), as palavras-passe nunca são guardadas em texto legível, as chaves do InvoiceXpress são cifradas (AES-256-GCM) e as ações importantes ficam num registo de auditoria.",
        ],
      },
      {
        title: "10. Cookies e armazenamento no aparelho",
        body: [
          "Usamos apenas cookies necessários: os da sessão (para manter a sessão iniciada) e os das suas preferências neste aparelho (idioma, tema, tamanho do texto, acessibilidade e avisos já vistos). A app instalável guarda no aparelho só ficheiros públicos, nunca páginas com os seus dados.",
          "Não usamos cookies de publicidade nem de análise.",
        ],
      },
      {
        title: "11. Idade mínima",
        body: ["A ANEN destina-se a maiores de 18 anos."],
      },
      {
        title: "12. Alterações",
        body: [
          "Se mudarmos esta política de forma relevante, avisamos na aplicação antes de a alteração entrar em vigor. A data da última atualização está no topo.",
        ],
      },
    ],
  },
  terms: {
    title: "Termos de utilização",
    intro:
      "Estes termos regulam o uso da ANEN. Ao criar conta, aceita-os. Leia também a política de privacidade, que explica como tratamos os seus dados.",
    sections: [
      {
        title: "1. O serviço",
        body: [
          "A ANEN é uma plataforma online de finanças pessoais e empresariais, orçamentos, projetos, compras, stock, relatórios e assistente de inteligência artificial, prestada pela entidade identificada no topo desta página.",
        ],
      },
      {
        title: "2. Conta",
        body: [
          "Tem de ter pelo menos 18 anos e dar informação verdadeira. É responsável por manter a palavra-passe em segredo e pelo que se faz com a sua conta. Nas organizações, os proprietários e administradores decidem quem entra e com que permissões.",
        ],
      },
      {
        title: "3. Planos e pagamentos",
        body: [
          "O plano Free não tem custo. Os planos Pro e Max custam o valor indicado na página Planos no momento da compra e valem por 1 ou 12 meses. Não há renovação automática: no fim do período, a conta volta ao Free, sem perder dados.",
          "No Brasil, paga-se pela InfinitePay, por Pix ou cartão, em reais. Em Portugal, pode pagar por cartão pela InfinitePay, cobrado em reais ao preço do Brasil (o seu banco faz a conversão para euros e pode cobrar comissões), ou por transferência bancária (IBAN) em euros; neste caso, o plano ativa quando confirmarmos a receção.",
          "Renovar o mesmo plano soma o novo período ao fim do atual. Mudar para outro plano começa no dia da compra e substitui o plano em curso; o tempo que faltava não passa para o novo plano. Os preços podem mudar, mas só para compras futuras.",
        ],
      },
      {
        title: "4. Direito de desistência",
        body: [
          "Se for consumidor, pode desistir de uma compra sem indicar motivo: em Portugal, no prazo de 14 dias (Decreto-Lei n.º 24/2014); no Brasil, no prazo de 7 dias (artigo 49 do Código de Defesa do Consumidor). Peça pelo contacto indicado no topo e devolvemos o valor pago, pelo mesmo meio de pagamento sempre que possível.",
        ],
      },
      {
        title: "5. Uso aceitável",
        body: [
          "Não pode usar a ANEN para atividades ilegais, tentar aceder a dados de outras pessoas ou organizações, sobrecarregar ou contornar a segurança do serviço, nem registar dados de terceiros sem fundamento legal.",
        ],
      },
      {
        title: "6. Os seus dados",
        body: [
          "Os dados que regista são seus. Dá-nos apenas a autorização necessária para os guardar, calcular e mostrar, para lhe prestar o serviço. Pode exportá-los e apagar a conta quando quiser.",
        ],
      },
      {
        title: "7. Cálculos, ANEN AI e informação de mercado",
        body: [
          "Os cálculos da ANEN são feitos a partir dos dados que regista. A ANEN AI usa esses cálculos e mostra as fontes, mas pode errar, e as estimativas são identificadas como tal. Nada na ANEN é aconselhamento financeiro, fiscal, jurídico ou de investimento: confirme antes de decidir.",
          "Os índices de mercado vêm de fontes oficiais (como o Eurostat e o IBGE), com a data e a licença indicadas na aplicação.",
        ],
      },
      {
        title: "8. Faturação certificada",
        body: [
          "A ANEN não é um programa de faturação certificado pela Autoridade Tributária. Os documentos fiscais são emitidos pelo InvoiceXpress, na conta que ligar. O cumprimento das suas obrigações fiscais é da sua responsabilidade.",
        ],
      },
      {
        title: "9. Disponibilidade e alterações do serviço",
        body: [
          "Trabalhamos para que a ANEN esteja sempre disponível, mas pode haver interrupções para manutenção ou por falhas de fornecedores. Podemos melhorar ou mudar funcionalidades; se uma alteração reduzir de forma relevante o que pagou, avisamos com antecedência.",
        ],
      },
      {
        title: "10. Responsabilidade",
        body: [
          "Dentro do permitido por lei, não respondemos por decisões tomadas com base na informação da ANEN nem por perdas indiretas. Nada nestes termos limita direitos que a lei não permite limitar, incluindo os direitos dos consumidores.",
        ],
      },
      {
        title: "11. Suspensão e fim da conta",
        body: [
          "Pode apagar a conta a qualquer momento, nas Definições. Podemos suspender uma conta em caso de violação grave destes termos, avisando sempre que possível.",
        ],
      },
      {
        title: "12. Alterações aos termos",
        body: [
          "Se mudarmos estes termos de forma relevante, avisamos na aplicação antes de entrarem em vigor. A data da última atualização está no topo.",
        ],
      },
      {
        title: "13. Lei aplicável e litígios",
        body: [
          "Aplica-se a lei do país da entidade responsável, sem prejuízo das normas de proteção do consumidor do país onde reside.",
          "Em Portugal, pode recorrer a uma entidade de resolução alternativa de litígios de consumo (lista em www.consumidor.gov.pt) e ao Livro de Reclamações Eletrónico (www.livroreclamacoes.pt). No Brasil, pode recorrer ao Procon ou à plataforma consumidor.gov.br.",
        ],
      },
    ],
  },
  landing: {
    metaTitle: "ANEN · Finanças, orçamentos e gestão",
    metaDescription: "Finanças pessoais e da empresa, orçamentos, stock e relatórios, com uma IA que calcula com os seus dados. Comece grátis.",
    badge: "Portugal e Brasil",
    title: "O seu dinheiro e o seu negócio,",
    titleAccent: "no mesmo lugar.",
    subtitle: "Finanças pessoais e da empresa, orçamentos, stock e relatórios. Com uma IA que calcula com os seus dados e mostra de onde vieram.",
    cta: "Começar grátis",
    signIn: "Já tenho conta",
    featuresTitle: "Tudo o que precisa para decidir melhor",
    features: [
      { title: "Receitas e despesas", text: "Contas, categorias, recorrentes e importação do extrato do banco (CSV e OFX)." },
      { title: "Plano do mês", text: "Salário, despesas fixas, reserva e quanto sobra para o futuro." },
      { title: "Orçamentos", text: "Materiais, mão de obra, margem e desconto, num documento para o cliente." },
      { title: "Stock e compras", text: "Encomendas, lotes, validades e sugestões de reposição." },
      { title: "Clientes e projetos", text: "Valores a receber e a pagar, previsto contra real em cada projeto." },
      { title: "Relatórios e alertas", text: "Período a período, com avisos do que precisa de atenção." },
    ],
    aiTitle: "ANEN AI",
    aiText: "Pergunte quanto gastou, quem lhe deve ou quanto precisa de faturar. Os cálculos são feitos pelo motor da ANEN, não inventados pela IA, e cada resposta mostra as fontes. Experimente no Free; o Pro e o Max dão mais perguntas por dia.",
    plansTitle: "Planos",
    plansText: "Comece no Free. O Pro e o Max dão mais espaço, mais perguntas à ANEN AI e resumos escritos pela IA, e pagam-se por período, sem renovação automática.",
    installTitle: "Instale no telemóvel",
    installText: "A ANEN funciona no navegador e instala-se como app, sem passar por lojas.",
  },
};
