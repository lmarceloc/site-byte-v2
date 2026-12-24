// Power BI para logística (/servicos/power-bi-para-logistica).
// Antes era "Power BI para distribuidoras e transportadoras" em
// /servicos/power-bi-para-distribuidoras-e-transportadoras (301 em _redirects).
// Segmentos: distribuidora, transportadora, indústria e operador logístico/armazém.
// Só em português. Gerado por build-pages.mjs (powerbiLogisticsPage).
//
// Prova: case CargOn (i18n/pages.mjs). Use só o que o case publica: data warehouse,
// ETL, 4 dashboards com previsões, 30 dias até o go-live. Não afirmar aqui o que
// foi previsto nem quantas fontes foram integradas sem confirmar com a Byte.
//
// O post do blog /blog/2026/10/13/power-bi-para-logistica/ trata da previsão
// (informacional); esta página é a de serviço. Manter os dois ângulos separados.

export const PBI = {
  title: "Power BI para logística: dashboards e indicadores | Agência Byte",
  description: "Power BI para logística: 20 indicadores para transportadora, distribuidora, indústria e operador logístico (OTIF, custo por entrega, ruptura) e o prazo.",
  crumb: "Power BI para logística",
  eyebrow: "Dados e Power BI · Logística",
  h1: "Power BI para logística: os indicadores de transportadora, distribuidora, indústria e operador logístico",
  lead: "Quais números acompanhar em cada tipo de operação, de onde eles vêm e como chegar a um painel em que a operação, o comercial e o financeiro confiam no mesmo número.",
  tldrLabel: "Resposta curta",
  tldr: "Um projeto de Power BI para logística não começa pelo dashboard: começa por unificar os dados do ERP, do TMS, do WMS e das planilhas numa base única, porque o problema mais comum não é falta de gráfico, é cada área apresentar um número diferente para o mesmo indicador. A Agência Byte entregou para a CargOn, plataforma de logística, um data warehouse com pipelines ETL e quatro dashboards em Power BI com previsões, em 30 dias até o go-live. Os indicadores que mais mudam decisão variam com a operação: OTIF, custo por entrega e previsão de atraso na transportadora; margem por SKU, ruptura e giro na distribuidora; custo logístico sobre o faturamento e OTIF de fornecedor na indústria; produtividade de separação e acuracidade de inventário no operador logístico.",

  audience: {
    eyebrow: "Para quem",
    h2: "Para quem é: transportadora, distribuidora, indústria e operador logístico",
    intro: "Para empresas que transportam, vendem, produzem ou armazenam mercadoria e já têm dados, mas não têm um número em que todos confiem. Vale também para e-commerce e atacado com operação logística própria.",
    cards: [
      {
        h3: "Distribuidora: margem por SKU, ruptura, giro, prazo médio de recebimento",
        p: "Muitos SKUs, muitos clientes e margem apertada. A pergunta não é quanto vendeu, é quanto sobrou em cada produto e cliente, o que faltou na prateleira e quanto tempo o dinheiro leva para entrar.",
        items: ["Margem real por SKU, cliente e vendedor", "Ruptura e giro de estoque por depósito", "Prazo médio de recebimento (DSO) e inadimplência", "Curva ABC de produtos e clientes"],
      },
      {
        h3: "Transportadora: OTIF, custo por entrega, ocupação de frota, custo por modal",
        p: "A margem está no detalhe da operação: entrega no prazo e completa, quanto custou cada entrega, quanto do caminhão rodou vazio e qual modal compensa em cada rota.",
        items: ["OTIF por rota, cliente e motorista", "Custo por entrega e por quilômetro", "Ocupação de frota e retorno vazio", "Custo por modal e por rota"],
      },
      {
        h3: "Indústria: custo logístico, OTIF de fornecedor, cobertura de estoque, pedido perfeito",
        p: "Na indústria, a logística vai da compra do insumo à entrega do produto acabado. A pergunta é se a matéria-prima chega a tempo, se o estoque cobre a produção e quanto do faturamento vai embora em frete e armazenagem.",
        items: ["Custo logístico sobre o faturamento", "OTIF de fornecedor por insumo", "Cobertura de estoque de matéria-prima e produto acabado", "Pedido perfeito por cliente e região"],
      },
      {
        h3: "Operador logístico e armazém: produtividade, acuracidade, dock-to-stock, custo por pedido",
        p: "Para quem armazena e movimenta mercadoria, de terceiros ou a própria num centro de distribuição, a margem está no armazém: quanto cada equipe separa por hora, se o estoque do sistema bate com o físico e quanto custa expedir cada pedido de cada cliente.",
        items: ["Produtividade de separação por operador e turno", "Acuracidade de inventário por endereço e cliente", "Tempo da doca ao estoque (dock-to-stock)", "Custo por pedido expedido, por cliente"],
      },
    ],
  },

  sources: {
    eyebrow: "Origem dos dados",
    h2: "De onde vêm os dados: ERP, TMS, WMS e planilhas",
    intro: "O painel é tão confiável quanto a base por trás dele. Por isso o projeto começa juntando as fontes num data warehouse, com pipelines ETL ou ELT que tratam, padronizam e versionam cada regra de negócio (com dbt, por exemplo). Assim, “faturamento” e “entrega no prazo” têm uma definição só, para todas as áreas.",
    cards: [
      {
        h3: "Integração com TOTVS, Protheus, Sankhya, Omie e Bling",
        p: "Pedidos, notas, estoque, custos e contas a receber saem do ERP: TOTVS (Protheus, Winthor e outras linhas), Sankhya, Omie, Bling e outros. A conexão é por API, por acesso ao banco de dados quando o ERP roda no servidor da empresa, ou por exportação agendada quando não há outra saída. Na indústria, ordens de produção, MRP e pedidos de compra entram junto. Dados do WMS (recebimento, endereçamento, separação, inventário) vão para a mesma base.",
      },
      {
        h3: "Integração com TMS e rastreamento",
        p: "Do TMS vêm viagens, rotas, ocorrências e fretes. Os XMLs de CT-e e MDF-e trazem valor do frete, origem, destino e carga de cada viagem, mesmo quando o TMS não tem API. Rastreamento e telemetria completam com horário real de chegada, que é o que permite medir janela de entrega e OTIF de verdade.",
      },
    ],
    stack: ["ERP", "TMS", "WMS", "CT-e e MDF-e", "Planilhas", "ETL / ELT", "dbt", "Data warehouse", "Microsoft Fabric", "Power BI"],
  },

  indicators: {
    eyebrow: "Indicadores",
    h2: "Os 20 indicadores de logística, um a um",
    intro: "Seis para distribuidora, seis para transportadora, quatro para indústria e quatro para operador logístico. Muitas empresas fazem mais de uma dessas coisas e usam indicadores de mais de um grupo.",
    labels: { what: "O que mede", from: "De onde vem", decision: "Decisão que muda" },
    groups: [
      {
        name: "Distribuidora",
        items: [
          { n: "Margem por SKU", what: "Preço de venda menos custo, impostos, frete e desconto, por produto e por cliente.", from: "ERP (notas e custo médio)", decision: "Qual produto e qual cliente parar de empurrar." },
          { n: "Ruptura de estoque", what: "Quanto do pedido não foi atendido por falta de produto, e quanto isso custou em venda.", from: "ERP e WMS", decision: "O que comprar antes de faltar." },
          { n: "Giro de estoque", what: "Quantas vezes o estoque vira venda no período, por SKU e por depósito.", from: "ERP e WMS", decision: "Onde há capital parado." },
          { n: "Prazo médio de recebimento (DSO)", what: "Quantos dias, em média, o dinheiro da venda leva para entrar.", from: "ERP (contas a receber)", decision: "Política de prazo e crédito por cliente." },
          { n: "Curva ABC", what: "Quais produtos e clientes concentram a maior parte do faturamento e da margem.", from: "ERP", decision: "Onde concentrar atenção de compras e do comercial." },
          { n: "Pedido completo (fill rate)", what: "Percentual de pedidos atendidos inteiros, sem corte de item.", from: "ERP e WMS", decision: "Onde o estoque ou a separação estão falhando." },
        ],
      },
      {
        name: "Transportadora",
        items: [
          { n: "OTIF", what: "Entregas no prazo e completas (on time, in full), por rota, cliente e motorista.", from: "TMS e rastreamento", decision: "Qual rota, cliente ou parceiro está derrubando o nível de serviço." },
          { n: "Custo por entrega", what: "Combustível, pedágio, motorista, manutenção e terceiros, divididos pelas entregas.", from: "TMS, ERP e planilhas de frota", decision: "Qual cliente ou rota dá prejuízo." },
          { n: "Ocupação de frota", what: "Quanto da capacidade do veículo foi usada, em peso e volume, e quanto rodou vazio.", from: "TMS e MDF-e", decision: "Consolidar cargas e rever a roteirização." },
          { n: "Custo por modal", what: "Custo por quilo ou por entrega em cada modal e tipo de veículo.", from: "TMS e CT-e", decision: "Qual modal usar em cada rota." },
          { n: "Janela de entrega cumprida", what: "Percentual de chegadas dentro da janela combinada com o cliente.", from: "Rastreamento e TMS", decision: "Ajustar janela, rota ou horário de saída." },
          { n: "Lead time por rota", what: "Tempo real entre coleta e entrega, por rota e por tipo de carga.", from: "TMS, CT-e e rastreamento", decision: "Prometer prazo que dá para cumprir." },
        ],
      },
      {
        name: "Indústria",
        items: [
          { n: "Custo logístico sobre o faturamento", what: "Frete de entrada e de saída, armazenagem e movimentação como percentual da receita, por linha de produto e região.", from: "ERP, CT-e e TMS", decision: "Onde o frete come a margem e vale renegociar ou mudar o ponto de atendimento." },
          { n: "OTIF de fornecedor", what: "Insumos e matéria-prima recebidos no prazo e completos, por fornecedor.", from: "ERP (pedidos de compra e recebimento)", decision: "Qual fornecedor ameaça a produção e precisa de alternativa." },
          { n: "Cobertura de estoque", what: "Quantos dias de produção ou de venda o estoque atual garante, de matéria-prima e de produto acabado.", from: "ERP e MRP", decision: "O que comprar ou produzir antes de faltar, e onde há excesso." },
          { n: "Pedido perfeito", what: "Pedidos entregues no prazo, completos, sem avaria e com nota correta.", from: "ERP, TMS e devoluções", decision: "Qual etapa, entre expedição, transporte e faturamento, está gerando reclamação." },
        ],
      },
      {
        name: "Operador logístico e armazém",
        items: [
          { n: "Produtividade de separação", what: "Linhas ou pedidos separados por hora, por operador, turno e cliente.", from: "WMS", decision: "Quantas pessoas escalar em cada turno e nos picos." },
          { n: "Acuracidade de inventário", what: "Diferença entre o estoque do sistema e a contagem física, por endereço e por cliente.", from: "WMS e inventários", decision: "Onde está a perda ou o erro de endereçamento." },
          { n: "Dock-to-stock", what: "Tempo entre a chegada da carga na doca e o produto disponível no endereço para venda.", from: "WMS (recebimento e armazenagem)", decision: "Destravar o recebimento antes que vire atraso de pedido." },
          { n: "Custo por pedido expedido", what: "Mão de obra, armazenagem e embalagem divididos pelos pedidos expedidos, por cliente.", from: "WMS, ERP e folha", decision: "Qual contrato dá prejuízo e precisa de novo preço." },
        ],
      },
    ],
  },

  forecast: {
    eyebrow: "Previsão",
    h2: "Do indicador à previsão: quando faz sentido prever atraso e demanda",
    intro: "Prever é o passo seguinte, não o primeiro. Com a base organizada e um histórico consistente, o mesmo data warehouse alimenta modelos de previsão que aparecem dentro do Power BI.",
    yesTitle: "Faz sentido quando",
    yes: [
      "Os indicadores já batem entre as áreas e ninguém questiona a base.",
      "Há histórico suficiente de entregas ou de vendas, sem grandes buracos.",
      "A previsão muda uma decisão concreta: escalar uma entrega, mudar a rota, antecipar uma compra.",
    ],
    examples: "Exemplos: previsão de atraso por rota, cliente e janela de entrega; previsão de demanda por SKU para evitar ruptura e excesso de estoque; previsão de volume no armazém para escalar a equipe de cada turno.",
    noTitle: "Ainda não faz sentido quando",
    no: "Os dados de origem estão incompletos ou cada área ainda usa uma definição diferente para o mesmo número. Nesse caso, o ganho está em arrumar a base e os indicadores primeiro.",
  },

  time: {
    eyebrow: "Prazo",
    h2: "Prazo e etapas de um projeto",
    intro: "Uma primeira entrega costuma ir ao ar em 3 a 6 semanas. Na CargOn, o data warehouse, o ETL e os 4 dashboards foram do início ao go-live em 30 dias.",
    steps: [
      { t: "Diagnóstico", d: "Definimos os indicadores com a gestão e mapeamos as fontes: ERP, TMS, WMS, XMLs e planilhas.", dur: "1 semana" },
      { t: "Base única", d: "Data warehouse e pipelines ETL/ELT, com as regras de cada indicador escritas uma vez só.", dur: "1 a 3 semanas" },
      { t: "Dashboards", d: "Painéis em Power BI com atualização incremental e RLS (row-level security), para cada área, filial ou cliente ver só o que é seu.", dur: "1 a 2 semanas" },
      { t: "Validação", d: "Os números são conferidos com o financeiro e a operação até baterem.", dur: "junto com os painéis" },
    ],
  },

  faq: [
    { q: "Serve para indústria e operador logístico, ou só para transportadora?", a: "Serve para qualquer operação que move mercadoria. A base e o método são os mesmos; mudam os indicadores e o peso de cada fonte: TMS e CT-e na transportadora, ERP na distribuidora, ERP e MRP na indústria, WMS no operador logístico." },
    { q: "Preciso ter um data warehouse para usar Power BI?", a: "Para poucas fontes e poucos usuários, não. Quando o ERP, o TMS e as planilhas precisam ser cruzados e várias áreas usam o mesmo número, um data warehouse evita que cada relatório refaça a conta do seu jeito." },
    { q: "Quais ERPs, TMS e WMS vocês integram?", a: "Qualquer sistema com API, acesso ao banco de dados ou exportação de arquivos: TOTVS (Protheus, Winthor e outras linhas), Sankhya, Omie, Bling, TMS e WMS de mercado e sistemas próprios. Os XMLs de CT-e e MDF-e também servem de fonte." },
    { q: "Preciso de licença do Power BI ou do Microsoft Fabric?", a: "Depende de quantas pessoas vão ver os painéis e de como vão ser compartilhados. Para poucos usuários, licenças individuais do Power BI bastam; para muitos, uma capacidade do Microsoft Fabric pode sair mais em conta. Indicamos a opção no diagnóstico." },
    { q: "Cada filial ou cliente pode ver só os próprios dados?", a: "Sim. Com RLS (row-level security), o mesmo painel mostra a cada usuário só as linhas que ele pode ver, por filial, região, vendedor ou cliente." },
    { q: "De quanto em quanto tempo os dados atualizam?", a: "Em geral, várias vezes ao dia. Com atualização incremental, só o que mudou é carregado, o que deixa a atualização rápida mesmo com muito histórico." },
    { q: "Quanto custa um projeto de Power BI para logística?", a: "Depende de quantas fontes, indicadores e usuários entram. O diagnóstico de 30 minutos é gratuito e termina com escopo e prazo." },
  ],

  caseLink: "Ver o caso CargOn →",
  caseEyebrow: "Caso real",
  cta: "Quer ver esses indicadores com os dados da sua operação?",
};
