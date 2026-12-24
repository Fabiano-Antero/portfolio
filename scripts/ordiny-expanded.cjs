// Product case expansion, using the existing case components and translation pipeline.
module.exports=function expandOrdiny(h,{tr,card,section,nav,prior,grid,steps,figure}){
 h=h.replaceAll('Disponibilidade, status, reagendamentos e cancelamentos.','Disponibilidade, status, encaixes, pausas, reagendamentos e cancelamentos. Colaboradores com acesso recebem um convite por e-mail para criar sua senha. A unidade pode reenviar o convite se necessário.').replaceAll('O recurso depende de contratação, consentimento do cliente, critérios de elegibilidade, intervalo entre contatos e um modelo de mensagem de marketing aprovado.','A recuperação de clientes tem contratação própria e considera consentimento, elegibilidade, intervalo entre contatos e um modelo de mensagem de marketing aprovado. Para campanhas e promoções pelo link, a unidade pode alcançar clientes que autorizaram notificações.');
 const caption=(src,w,height,pt,en,es)=>figure(src,w,height,tr(pt,en,es));
 const paired=(...items)=>'<div class="two-columns" style="width:100%;max-width:860px;margin-inline:auto;align-items:start;justify-items:center">'+items.join('')+'</div>';
 const {screenshotFigure}=require('./case-device.cjs');
 const phone=(src,pt,en,es,bg='#FFFFFF',bottom=bg)=>screenshotFigure(src,tr(pt,en,es),bg,bottom);
 const customer=section('experiencia-cliente',
 tr('EXPERIÊNCIA DO CLIENTE','CUSTOMER EXPERIENCE','EXPERIENCIA DEL CLIENTE'),
 tr('A experiência continua depois da reserva.','The experience continues after booking.','La experiencia continúa después de la reserva.'),
 tr('Projetar a vitrine foi apenas parte da jornada. O cliente também precisa conseguir voltar, consultar o que contratou e agendar novamente sem depender da recepção.',
 'Designing the storefront was only part of the journey. Customers also need to return, view what they purchased and book again without depending on reception.',
 'Diseñar la página pública fue solo parte del recorrido. El cliente también necesita volver, consultar lo contratado y reservar de nuevo sin depender de recepción.'),
 grid(
 card(tr('IDENTIDADE','IDENTITY','IDENTIDAD'),tr('Uma vitrine que pertence à unidade','A storefront that belongs to the business','Una página que pertenece al establecimiento'),
 tr('O estabelecimento define sua identidade visual, serviços em destaque e ordem dos blocos. Nos dispositivos compatíveis, pode oferecer a instalação do link como aplicativo com nome e ícone próprios.',
 'The business defines its visual identity, featured services and section order. On compatible devices, it can offer installation of the link as an app with its own name and icon.',
 'El establecimiento define su identidad visual, servicios destacados y orden de los bloques. En dispositivos compatibles, puede ofrecer la instalación del enlace como aplicación con nombre e icono propios.')),
 card(tr('AUTONOMIA','AUTONOMY','AUTONOMÍA'),tr('O cliente acompanha agendamentos e benefícios','Customers track appointments and benefits','El cliente consulta citas y beneficios'),
 tr('Minha conta concentra agendamentos, benefícios e pagamentos. Na área autenticada, o cliente pode consultar os benefícios disponíveis antes de reservar.',
 'My Account brings bookings, benefits and payments together. In the authenticated account area, customers can review available benefits before booking.',
 'Mi cuenta reúne reservas, beneficios y pagos. En el área autenticada, el cliente puede consultar sus beneficios antes de reservar.'))
 )+paired(
 phone('ordiny-cliente-pacote.png','Pacote adquirido com saldo de três utilizações. Dados de demonstração.','Purchased package with three uses remaining. Demonstration data.','Paquete adquirido con tres usos disponibles. Datos de demostración.','#F8FAFD','#F4F6F9'),
 phone('ordiny-cliente-assinatura.png','Assinatura com ciclo vigente e benefícios por serviço. Dados de demonstração.','Subscription with a current cycle and service-level benefits. Demonstration data.','Suscripción con ciclo vigente y beneficios por servicio. Datos de demostración.','#F8FAFD','#F4F6F9')
 )+grid(
 card(tr('COMPRA ÚNICA','ONE-TIME PURCHASE','COMPRA ÚNICA'),tr('Pacotes de serviços','Service packages','Paquetes de servicios'),
 tr('O pacote reúne serviços e uma quantidade contratada de utilizações. A cada utilização, o saldo é atualizado. Decidi mostrar esse saldo antes do agendamento.',
 'A package groups services and a purchased number of uses. The balance updates as each visit is used. I chose to make the balance visible before booking.',
 'Un paquete reúne servicios y una cantidad contratada de usos. El saldo se actualiza con cada uso. Decidí mostrar ese saldo antes de reservar.')),
 card(tr('RECORRÊNCIA','RECURRING SERVICE','RECURRENCIA'),tr('Clube de assinatura','Membership subscription','Suscripción de membresía'),
 tr('A cobrança é recorrente, e os benefícios são renovados a cada ciclo pago. Cada serviço pode ter uma quantidade de usos no ciclo ou ser ilimitado. Separei ciclo, saldo e situação da assinatura para evitar tratar uma mensalidade como um pacote avulso.',
 'Billing is recurring, and benefits renew with each paid cycle. Each service can have a usage allowance or be unlimited. I separated the cycle, remaining uses and subscription status so a membership is not treated as a one-time package.',
 'El cobro es recurrente y los beneficios se renuevan en cada ciclo pagado. Cada servicio puede tener una cantidad de usos o ser ilimitado. Separé ciclo, saldo y estado de la suscripción para no tratar una membresía como un paquete puntual.'))
 ));
 const ody=section('ody-assistente',tr('IA NA OPERAÇÃO','AI IN OPERATIONS','IA EN LA OPERACIÓN'),
 tr('Ody ajuda a equipe a agir dentro do sistema.','Ody helps the team act within the system.','Ody ayuda al equipo a actuar dentro del sistema.'),
 tr('Além de atender clientes pelo WhatsApp, o Ody funciona como assistente interno da Ordiny. O objetivo é reduzir a dificuldade de encontrar configurações e transformar perguntas em ações possíveis dentro da unidade.',
 'Besides helping customers on WhatsApp, Ody works as Ordiny’s internal assistant. Its purpose is to make settings easier to find and turn questions into actionable tasks within the business.',
 'Además de atender a clientes por WhatsApp, Ody funciona como asistente interno de Ordiny. Su objetivo es facilitar la búsqueda de configuraciones y convertir preguntas en acciones posibles dentro del establecimiento.'),
 grid(
 card(tr('CONFIGURAÇÃO','SETUP','CONFIGURACIÓN'),tr('Orientação contextual','Contextual guidance','Orientación contextual'),
 tr('O assistente identifica o que falta configurar e orienta o cadastro do expediente, categorias e serviços. Em vez de apresentar uma lista de instruções genéricas, conduz a equipe pelos dados que ainda precisa informar.',
 'The assistant identifies unfinished setup and guides the user through working hours, categories and services. Rather than showing generic instructions, it guides the team through the information still needed.',
 'El asistente identifica lo que falta configurar y orienta el registro de horarios, categorías y servicios. En lugar de instrucciones genéricas, guía al equipo por los datos pendientes.')),
 card(tr('DECISÃO','DECISION','DECISIÓN'),tr('Sugerir não é salvar','Suggesting is not saving','Sugerir no es guardar'),
 tr('As alterações são preparadas para revisão. A confirmação explícita autoriza o registro na unidade selecionada. O perfil e o plano limitam as ações disponíveis, inclusive a consulta de relatórios.',
 'Changes are prepared for review. Explicit confirmation authorizes saving to the selected business unit. The user role and plan limit available actions, including access to reports.',
 'Los cambios se preparan para revisión. La confirmación explícita autoriza guardarlos en el establecimiento seleccionado. El perfil y el plan limitan las acciones disponibles, incluido el acceso a informes.'))
 )+paired(
 phone('ordiny-ody-configuracao.png','Configuração do expediente guiada pelo Ody.','Working-hour setup guided by Ody.','Configuración del horario guiada por Ody.'),
 phone('ordiny-ody-relatorio.png','Pedido de relatório financeiro com verificação da unidade e do período.','Financial report request with unit and period verification.','Solicitud de informe financiero con verificación del establecimiento y del período.'))+
 grid(
 card(tr('INFORMAÇÃO','INFORMATION','INFORMACIÓN'),tr('Dados da unidade, não estimativas da IA','Business data, not AI estimates','Datos del establecimiento, no estimaciones de IA'),
 tr('O Ody pode apresentar indicadores da operação e oferecer a geração de PDF a partir dos dados do sistema, de acordo com a permissão de acesso. Os valores vêm dos registros da unidade.',
 'Ody can present operational indicators and offer PDFs from system data, subject to access permission. The figures come from business records.',
 'Ody puede mostrar indicadores y ofrecer PDF a partir de los datos del sistema, según los permisos. Las cifras provienen de los registros del establecimiento.')),
 card(tr('LIMITES','BOUNDARIES','LÍMITES'),tr('Controle permanece com a equipe','The team remains in control','El equipo mantiene el control'),
 tr('A interface distingue o assistente interno do atendimento ao cliente no WhatsApp. Na configuração e na gestão, a equipe decide se aceita a proposta. No WhatsApp, um atendente pode assumir a conversa.',
 'The interface distinguishes the internal assistant from customer support on WhatsApp. In setup and management, the team decides whether to accept a proposal. On WhatsApp, an operator can take over the conversation.',
 'La interfaz distingue al asistente interno de la atención al cliente por WhatsApp. En configuración y gestión, el equipo decide si acepta la propuesta. En WhatsApp, un operador puede continuar la conversación.'))
 ));
 const finance=section('gestao-financeira',tr('GESTÃO DO ESTABELECIMENTO','BUSINESS MANAGEMENT','GESTIÓN DEL ESTABLECIMIENTO'),
 tr('O atendimento não termina no agendamento.','Service does not end with booking.','La atención no termina con la reserva.'),
 tr('Depois do atendimento, a operação precisa registrar o que foi realizado, o que foi vendido e o que ficou para receber. Estruturei a gestão financeira para acompanhar essas etapas sem repetir os registros da agenda.',
 'After a visit, the business needs to record services delivered, products sold and outstanding amounts. I structured financial management to follow these steps without duplicating booking records.',
 'Después de la atención, el establecimiento necesita registrar los servicios prestados, los productos vendidos y los importes pendientes. Estructuré la gestión financiera para seguir estas etapas sin duplicar registros de la agenda.'),
 steps(
 card(tr('01 / ATENDIMENTO','01 / SERVICE','01 / ATENCIÓN'),tr('Abrir a comanda','Open the ticket','Abrir la cuenta'),
 tr('A comanda reúne atendimentos, produtos, descontos e gorjetas. A recepção acompanha os itens antes de iniciar o pagamento.',
 'The ticket brings together services, products, discounts and tips. Reception reviews items before starting payment.',
 'La cuenta reúne servicios, productos, descuentos y propinas. Recepción revisa los conceptos antes de iniciar el pago.')),
 card(tr('02 / PAGAMENTO','02 / PAYMENT','02 / PAGO'),tr('Distinguir pagamentos confirmados e pendentes','Distinguish confirmed and pending payments','Distinguir pagos confirmados y pendientes'),
 tr('Pix, cartão, parcelamento e cobrança de sinal dependem da configuração e do provedor da unidade. Os estados deixam claro o que foi confirmado, o que está pendente e o que foi estornado.',
 'Pix, cards, installments and deposits depend on the business unit’s configuration and payment provider. Statuses distinguish confirmed, pending and refunded payments.',
 'Pix, tarjeta, cuotas y anticipos dependen de la configuración y del proveedor. Los estados distinguen cobros confirmados, pendientes y reembolsados.')),
 card(tr('03 / CONFERÊNCIA','03 / RECONCILIATION','03 / CONCILIACIÓN'),tr('Acompanhar caixa e pendências','Track cash and outstanding items','Seguir caja y pendientes'),
 tr('Recebíveis, despesas, contas a pagar, comissões e fechamento do caixa têm registros próprios. Notas fiscais e relatórios avançados ficam disponíveis conforme a contratação e a configuração.',
 'Receivables, expenses, payables, commissions and cash closing have their own records. Fiscal invoices and advanced reports are available depending on configuration and subscription.',
 'Cobros pendientes, gastos, cuentas por pagar, comisiones y cierre de caja tienen registros propios. Las facturas fiscales y los informes avanzados dependen de la configuración y la contratación.'))
 )+
 grid(
 caption('ordiny-comandas.png',1200,603,'Lista de comandas e estados de pagamento. Dados de demonstração.','Ticket list and payment statuses. Demonstration data.','Lista de cuentas y estados de pago. Datos de demostración.'),
 caption('ordiny-financeiro-relatorios.png',1200,520,'DRE simplificada e previsão de caixa. Dados de demonstração.','Simplified income statement and cashflow forecast. Demonstration data.','Estado de resultados simplificado y previsión de caja. Datos de demostración.'))+
 grid(
 card(tr('PRODUTOS','PRODUCTS','PRODUCTOS'),tr('Vender dentro e fora do atendimento','Sell during and outside a visit','Vender durante y fuera de la atención'),
 tr('O estabelecimento organiza produtos, preços e estoque disponível. A compra pode acontecer pelo link ou na comanda, com acompanhamento do pedido e retirada na unidade.',
 'The business organizes products, prices and available stock. Purchases can occur through the link or on a service ticket, with order tracking and pickup at the location.',
 'El establecimiento organiza productos, precios y stock disponible. Las compras pueden realizarse mediante el enlace o la cuenta, con seguimiento del pedido y recogida en el local.')),
 card(tr('INSUMOS','CONSUMABLES','CONSUMIBLES'),tr('Controlar materiais utilizados nos serviços','Track materials used in services','Controlar materiales utilizados en los servicios'),
 tr('Separei o estoque de venda dos materiais consumidos para executar um serviço. A unidade define a quantidade padrão por atendimento, e o estoque de insumos é atualizado quando o atendimento é concluído. Movimentações e avisos de estoque baixo permitem acompanhar a reposição.',
 'I separated retail stock from the materials used to provide a service. The business defines the standard quantity per appointment, and consumable stock updates when service is completed. Stock movements and low-stock indicators support replenishment.',
 'Separé el stock de venta de los materiales utilizados en los servicios. El establecimiento define la cantidad estándar por cita y el stock de consumibles se actualiza al finalizar la atención. Los movimientos y avisos de stock bajo ayudan a reponer materiales.'))
 )+
 grid(
 caption('ordiny-catalogo-produtos.jpg',1418,800,'Catálogo de produtos disponíveis para venda.','Catalog of products available for sale.','Catálogo de productos disponibles para la venta.'),
 caption('ordiny-insumos.png',1200,750,'Insumos com quantidades, custos e aviso de estoque baixo. Dados de demonstração.','Consumables with quantities, costs and low-stock warning. Demonstration data.','Consumibles con cantidades, costes y aviso de stock bajo. Datos de demostración.')),'');
 const reports=section('relatorios',tr('RELATÓRIOS E INDICADORES','REPORTS AND INDICATORS','INFORMES E INDICADORES'),
 tr('Entender a rotina para decidir o próximo passo.','Understand operations to decide what comes next.','Entender la rutina para decidir el siguiente paso.'),
 tr('A gestão precisa ir além de visualizar horários. Organizei indicadores da agenda e do financeiro em uma leitura que permite ao gestor identificar o que merece atenção e consultar os registros por trás dos números.',
 'Management needs more than a calendar view. I organized booking and financial indicators so managers can identify what needs attention and consult the records behind the numbers.',
 'La gestión necesita más que una vista de horarios. Organicé indicadores de agenda y finanzas para que los gestores identifiquen qué merece atención y consulten los registros detrás de los números.'),
 caption('ordiny-relatorios-dashboard.png',1200,1005,'Visão de relatórios da agenda com dados de demonstração.','Booking reports with demonstration data.','Informes de agenda con datos de demostración.')+
 grid(
 card(tr('DECISÃO DE INTERFACE','INTERFACE DECISION','DECISIÓN DE INTERFAZ'),tr('Resumo visual e dados detalhados','Visual summary and detailed data','Resumen visual y datos detallados'),
 tr('Combinei cartões de indicadores com gráficos, rankings e tabelas. O resumo ajuda a identificar padrões de movimento, conclusão e faltas; os detalhes permitem conferir serviço e profissional.',
 'I combined metric cards with charts, rankings and tables. The overview helps identify patterns in booking volume, completion and missed visits; details support checking services and staff.',
 'Combiné tarjetas de indicadores con gráficos, clasificaciones y tablas. El resumen ayuda a identificar patrones de reservas, finalización y ausencias; los detalles permiten revisar servicios y profesionales.')),
 card(tr('ESCOPO DOS DADOS','DATA SCOPE','ALCANCE DE LOS DATOS'),tr('Comparar períodos sem misturar registros','Compare periods without mixing records','Comparar períodos sin mezclar registros'),
 tr('Os filtros consideram período, unidade, status, categoria, serviço e profissional. A exportação em CSV ou PDF respeita os recursos e permissões da conta. A mesma fonte de dados alimenta os relatórios disponíveis pelo Ody.',
 'Filters consider period, business unit, status, category, service and staff member. CSV or PDF export follows account features and permissions. The same data source supports reports available through Ody.',
 'Los filtros tienen en cuenta el período, establecimiento, estado, categoría, servicio y profesional. La exportación CSV o PDF respeta los recursos y permisos. La misma fuente de datos alimenta los informes disponibles mediante Ody.'))
 ),'');
 h=prior(h,'pagamentos',customer);h=prior(h,'comissoes',ody);h=prior(h,'comissoes',finance);h=prior(h,'validacao',reports);
 h=nav(h,'experiencia-cliente',tr('Experiência do cliente','Customer experience','Experiencia del cliente'),'pagamentos');
 h=nav(h,'ody-assistente',tr('Ody','Ody','Ody'),'comissoes');
 h=nav(h,'gestao-financeira',tr('Gestão financeira','Financial management','Gestión financiera'),'comissoes');
 h=nav(h,'relatorios',tr('Relatórios','Reports','Informes'),'validacao');
 if(!h.includes('assets/css/ordiny-case-phones.css'))h=h.replace('</head>','<link rel="stylesheet" href="assets/css/ordiny-case-phones.css?v=20261224-iphone"></head>');
 return h;
};
