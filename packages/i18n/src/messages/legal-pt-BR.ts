import type { legalPT } from "./legal-pt-PT";

type Widen<T> = T extends string ? string : { readonly [K in keyof T]: Widen<T[K]> };

/** Política de privacidade, termos de uso e página inicial pública (pt-BR). Mesma estrutura de legal-pt-PT. */
export const legalBR: Widen<typeof legalPT> = {
  updated: "Última atualização: {date}",
  updatedOn: "2 de dezembro de 2026",
  draftNotice: "Os dados da empresa responsável ainda não foram publicados. Até lá, use o contato disponível no app.",
  controller: {
    title: "Responsável",
    name: "Nome",
    taxId: "Número fiscal",
    address: "Endereço",
    email: "Contato para privacidade e suporte",
  },
  nav: {
    home: "Início",
    privacy: "Privacidade",
    terms: "Termos",
    signIn: "Entrar",
    signUp: "Criar conta",
    openApp: "Abrir a ANEN",
  },
  footer: "ANEN · Finanças, orçamentos e gestão para Brasil e Portugal.",
  privacy: {
    title: "Política de privacidade",
    intro:
      "Esta política explica quais dados pessoais a ANEN trata, para quê, com quem compartilha e como você pode exercer seus direitos, nos termos da Lei Geral de Proteção de Dados (LGPD) e do Regulamento Geral sobre a Proteção de Dados (RGPD) europeu.",
    sections: [
      {
        title: "1. Quem somos",
        body: [
          "A ANEN é uma plataforma de finanças pessoais e empresariais, orçamentos, compras, estoque e relatórios, para pessoas e empresas no Brasil e em Portugal. O responsável (controlador) pelos dados da sua conta está identificado no topo desta página, com o contato para qualquer pedido sobre privacidade.",
        ],
      },
      {
        title: "2. Quais dados tratamos",
        body: [
          "Conta: nome, email, senha (guardada pelo serviço de autenticação só em forma criptografada, nunca legível), país, idioma, moeda e fuso horário. Se você entrar com o Google, recebemos o nome e o email dessa conta.",
          "O que você registra: contas, lançamentos, orçamentos, projetos, clientes e fornecedores, compras, estoque, fichas técnicas, planos do mês, anexos e extratos bancários que importar.",
          "Organizações: membros, funções, convites e um registro de auditoria das ações importantes.",
          "ANEN AI: as perguntas, as respostas e os resumos, guardados na sua conta.",
          "Pagamentos: plano, período, valor, status e referência da transação. Os dados do cartão e do Pix são tratados pela InfinitePay e nunca chegam à ANEN.",
          "Faturação: se você conectar sua conta InvoiceXpress, guardamos a chave da API criptografada e uma cópia de consulta dos documentos emitidos.",
          "Notificações push: o endereço de entrega que o navegador cria para o seu aparelho, se você ativá-las.",
          "Dados técnicos: registros de acesso e de erros mantidos pelos fornecedores de hospedagem, para segurança e funcionamento.",
        ],
      },
      {
        title: "3. Para que usamos e com qual base legal",
        body: [
          "Prestar o serviço que você pediu (execução de contrato): guardar e calcular seus dados, enviar emails de confirmação e recuperação da conta, gerar notificações no app.",
          "Cobrar os planos pagos (execução de contrato) e cumprir obrigações legais, como as contábeis e fiscais.",
          "ANEN AI e notificações push (consentimento): só funcionam depois que você ativa, e você pode retirar o consentimento quando quiser.",
          "Segurança, prevenção de abuso e registro de auditoria (legítimo interesse em proteger a plataforma e seus dados).",
          "Essas finalidades correspondem às bases do artigo 7º da LGPD (execução de contrato, cumprimento de obrigação legal, consentimento e legítimo interesse) e às equivalentes do RGPD.",
          "Não vendemos dados, não fazemos publicidade e não usamos seus dados para treinar modelos de inteligência artificial.",
        ],
      },
      {
        title: "4. Dados de clientes, fornecedores e colegas que você registra",
        body: [
          "Quando você registra dados de outras pessoas (clientes, fornecedores, membros da equipe), é responsável por ter base legal para isso. A ANEN trata esses dados em seu nome, como operadora (subcontratante, no RGPD), e só para prestar o serviço a você.",
        ],
      },
      {
        title: "5. Com quem compartilhamos",
        body: [
          "Supabase: banco de dados, autenticação, arquivos e emails da conta, em servidores na União Europeia (Irlanda).",
          "Vercel: hospedagem do app, com as funções do servidor rodando na União Europeia (Dublin).",
          "Google (API Gemini): só quando você usa a ANEN AI, depois do seu consentimento. Recebe a pergunta e os dados que as ferramentas da ANEN calcularam para responder.",
          "InfinitePay: pagamentos por Pix e cartão, cobrados em reais.",
          "InvoiceXpress: só se você conectar sua conta, para emitir documentos fiscais em seu nome.",
          "Serviços de notificação do navegador (por exemplo Google, Apple, Mozilla ou Microsoft): entregam as notificações push ao seu aparelho, criptografadas.",
          "Autoridades públicas, apenas quando a lei exigir.",
        ],
      },
      {
        title: "6. Transferência internacional de dados",
        body: [
          "Os dados da sua conta ficam armazenados na União Europeia. Alguns fornecedores (Vercel, Google e InfinitePay) estão sediados ou operam em outros países. Essas transferências seguem as garantias previstas na LGPD e no RGPD, como cláusulas contratuais padrão, ou acontecem quando são necessárias para executar o que você pediu, como um pagamento.",
        ],
      },
      {
        title: "7. Por quanto tempo guardamos",
        body: [
          "Enquanto a conta existir. Ao excluir a conta (Configurações), apagamos seus dados pessoais, seus arquivos anexados e as organizações em que você era a única pessoa. Os dados de organizações com outros membros continuam com essas organizações, sem a sua identificação.",
          "Os documentos fiscais emitidos no InvoiceXpress e os registros de pagamento na InfinitePay ficam com esses fornecedores, que os guardam pelos prazos legais a que estão obrigados.",
        ],
      },
      {
        title: "8. Seus direitos",
        body: [
          "Você pode pedir confirmação e acesso, correção, eliminação, anonimização, bloqueio ou portabilidade dos seus dados, se opor a um tratamento e revogar o consentimento. No app você pode corrigir o perfil, exportar os lançamentos em CSV e excluir a conta. Para o resto, escreva para o contato indicado no topo; respondemos dentro dos prazos legais.",
          "Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD, www.gov.br/anpd), no Brasil, ou à Comissão Nacional de Proteção de Dados (CNPD, www.cnpd.pt), em Portugal.",
        ],
      },
      {
        title: "9. Segurança",
        body: [
          "Cada organização só vê os próprios dados: o isolamento é aplicado no próprio banco de dados, com permissões por função. As conexões são criptografadas (HTTPS), as senhas nunca ficam em texto legível, as chaves do InvoiceXpress são criptografadas (AES-256-GCM) e as ações importantes ficam em um registro de auditoria.",
        ],
      },
      {
        title: "10. Cookies e armazenamento no aparelho",
        body: [
          "Usamos apenas cookies necessários: os da sessão (para manter você conectado) e os das suas preferências neste aparelho (idioma, tema, tamanho do texto, acessibilidade e avisos já vistos). O app instalável guarda no aparelho só arquivos públicos, nunca páginas com os seus dados.",
          "Não usamos cookies de publicidade nem de análise.",
        ],
      },
      {
        title: "11. Idade mínima",
        body: ["A ANEN é destinada a maiores de 18 anos."],
      },
      {
        title: "12. Alterações",
        body: [
          "Se mudarmos esta política de forma relevante, avisamos no app antes de a alteração entrar em vigor. A data da última atualização está no topo.",
        ],
      },
    ],
  },
  terms: {
    title: "Termos de uso",
    intro:
      "Estes termos regulam o uso da ANEN. Ao criar sua conta, você os aceita. Leia também a política de privacidade, que explica como tratamos seus dados.",
    sections: [
      {
        title: "1. O serviço",
        body: [
          "A ANEN é uma plataforma online de finanças pessoais e empresariais, orçamentos, projetos, compras, estoque, relatórios e assistente de inteligência artificial, prestada pelo responsável identificado no topo desta página.",
        ],
      },
      {
        title: "2. Conta",
        body: [
          "Você precisa ter pelo menos 18 anos e informar dados verdadeiros. É responsável por manter a senha em segredo e pelo que é feito com a sua conta. Nas organizações, os proprietários e administradores decidem quem entra e com quais permissões.",
        ],
      },
      {
        title: "3. Planos e pagamentos",
        body: [
          "O plano Free não tem custo. Os planos Pro e Max custam o valor indicado na página Planos no momento da compra e valem por 1 ou 12 meses. Não há renovação automática: no fim do período, a conta volta ao Free, sem perder dados.",
          "No Brasil, o pagamento é feito pela InfinitePay, por Pix ou cartão, em reais. Em Portugal, é possível pagar no cartão pela InfinitePay, cobrado em reais pelo preço do Brasil (o banco converte para euros e pode cobrar taxas), ou por transferência bancária (IBAN) em euros; nesse caso, o plano ativa quando confirmarmos o recebimento.",
          "Renovar o mesmo plano soma o novo período ao fim do atual. Mudar para outro plano começa no dia da compra e substitui o plano em curso; o tempo que faltava não passa para o novo plano. Os preços podem mudar, mas só para compras futuras.",
        ],
      },
      {
        title: "4. Direito de arrependimento",
        body: [
          "Se você é consumidor, pode desistir de uma compra sem dar motivo: no Brasil, em até 7 dias (artigo 49 do Código de Defesa do Consumidor); em Portugal, em até 14 dias (Decreto-Lei n.º 24/2014). Peça pelo contato indicado no topo e devolvemos o valor pago, pelo mesmo meio de pagamento sempre que possível.",
        ],
      },
      {
        title: "5. Uso aceitável",
        body: [
          "Você não pode usar a ANEN para atividades ilegais, tentar acessar dados de outras pessoas ou organizações, sobrecarregar ou burlar a segurança do serviço, nem registrar dados de terceiros sem base legal.",
        ],
      },
      {
        title: "6. Seus dados",
        body: [
          "Os dados que você registra são seus. Você nos dá apenas a autorização necessária para guardá-los, calculá-los e exibi-los, para prestar o serviço. Você pode exportá-los e excluir a conta quando quiser.",
        ],
      },
      {
        title: "7. Cálculos, ANEN AI e informação de mercado",
        body: [
          "Os cálculos da ANEN são feitos a partir dos dados que você registra. A ANEN AI usa esses cálculos e mostra as fontes, mas pode errar, e as estimativas são identificadas como tal. Nada na ANEN é consultoria financeira, fiscal, jurídica ou de investimento: confirme antes de decidir.",
          "Os índices de mercado vêm de fontes oficiais (como o IBGE e o Eurostat), com a data e a licença indicadas no app.",
        ],
      },
      {
        title: "8. Faturação certificada",
        body: [
          "A ANEN não é um programa de faturação certificado pela Autoridade Tributária portuguesa. Os documentos fiscais em Portugal são emitidos pelo InvoiceXpress, na conta que você conectar. O cumprimento das suas obrigações fiscais é responsabilidade sua.",
        ],
      },
      {
        title: "9. Disponibilidade e mudanças no serviço",
        body: [
          "Trabalhamos para que a ANEN esteja sempre disponível, mas pode haver interrupções para manutenção ou por falhas de fornecedores. Podemos melhorar ou mudar funcionalidades; se uma mudança reduzir de forma relevante o que você pagou, avisamos com antecedência.",
        ],
      },
      {
        title: "10. Responsabilidade",
        body: [
          "Dentro do permitido por lei, não respondemos por decisões tomadas com base na informação da ANEN nem por perdas indiretas. Nada nestes termos limita direitos que a lei não permite limitar, incluindo os direitos do consumidor.",
        ],
      },
      {
        title: "11. Suspensão e encerramento da conta",
        body: [
          "Você pode excluir a conta a qualquer momento, nas Configurações. Podemos suspender uma conta em caso de violação grave destes termos, avisando sempre que possível.",
        ],
      },
      {
        title: "12. Mudanças nos termos",
        body: [
          "Se mudarmos estes termos de forma relevante, avisamos no app antes de entrarem em vigor. A data da última atualização está no topo.",
        ],
      },
      {
        title: "13. Lei aplicável e conflitos",
        body: [
          "Aplica-se a lei do país do responsável, sem prejuízo das normas de proteção do consumidor do país onde você mora.",
          "No Brasil, você pode recorrer ao Procon ou à plataforma consumidor.gov.br. Em Portugal, a uma entidade de resolução alternativa de litígios de consumo (lista em www.consumidor.gov.pt) e ao Livro de Reclamações Eletrónico (www.livroreclamacoes.pt).",
        ],
      },
    ],
  },
  landing: {
    metaTitle: "ANEN · Finanças, orçamentos e gestão",
    metaDescription: "Finanças pessoais e da empresa, orçamentos, estoque e relatórios, com uma IA que calcula com os seus dados. Comece grátis.",
    badge: "Brasil e Portugal",
    title: "Seu dinheiro e seu negócio,",
    titleAccent: "no mesmo lugar.",
    subtitle: "Finanças pessoais e da empresa, orçamentos, estoque e relatórios. Com uma IA que calcula com os seus dados e mostra de onde eles vieram.",
    cta: "Começar grátis",
    signIn: "Já tenho conta",
    featuresTitle: "Tudo o que você precisa para decidir melhor",
    features: [
      { title: "Receitas e despesas", text: "Contas, categorias, recorrentes e importação do extrato do banco (CSV e OFX)." },
      { title: "Plano do mês", text: "Salário, despesas fixas, reserva e quanto sobra para o futuro." },
      { title: "Orçamentos", text: "Materiais, mão de obra, margem e desconto, em um documento para o cliente." },
      { title: "Estoque e compras", text: "Pedidos, lotes, validades e sugestões de reposição." },
      { title: "Clientes e projetos", text: "Contas a receber e a pagar, previsto contra real em cada projeto." },
      { title: "Relatórios e alertas", text: "Período a período, com avisos do que precisa de atenção." },
    ],
    aiTitle: "ANEN AI",
    aiText: "Pergunte quanto gastou, quem te deve ou quanto precisa faturar. Os cálculos são feitos pelo motor da ANEN, não inventados pela IA, e cada resposta mostra as fontes. Experimente no Free; o Pro e o Max dão mais perguntas por dia.",
    plansTitle: "Planos",
    plansText: "Comece no Free. O Pro e o Max dão mais espaço, mais perguntas à ANEN AI e resumos escritos pela IA, e são pagos por período, sem renovação automática.",
    installTitle: "Instale no celular",
    installText: "A ANEN funciona no navegador e pode ser instalada como app, sem passar por lojas.",
  },
};
