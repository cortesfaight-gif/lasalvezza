/* La Salvezza — loja (vanilla JS, sem dependências) */
(function () {
  "use strict";

  /* ================= Utilidades ================= */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function store(k, v) { try { if (v === undefined) { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= Idiomas ================= */
  var LANGS = [
    { code: "pt-PT", short: "PT", name: "Português (Portugal)", locale: "pt-PT" },
    { code: "pt-BR", short: "BR", name: "Português (Brasil)", locale: "pt-BR" },
    { code: "en", short: "EN", name: "English", locale: "en-IE" },
    { code: "es", short: "ES", name: "Español", locale: "es-ES" }
  ];

  var T = {
    "pt-PT": {
      skip: "Saltar para o conteúdo", menu: "Menu", close: "Fechar", language: "Idioma",
      usp: ["Envio grátis em encomendas acima de 50 €", "Trocas e devoluções em 30 dias", "Produzido em Paços de Ferreira, Portugal"],
      nav_novidades: "Novidades", nav_promocoes: "Promoções", cat_calcado: "Calçado", cat_roupa: "Roupa", cat_acessorios: "Acessórios", filter_all: "Tudo",
      search_label: "Pesquisar", search_ph: "Procurar ténis, botas, camisolas…", search_popular: "Pesquisas populares",
      search_terms: ["Ténis", "Botas", "Camisola", "Mala", "Castanho"], search_products: "Produtos",
      search_none: "Não encontrámos resultados para «{q}».", search_try: "Experimente outra palavra ou explore as categorias.",
      search_all: "Ver todos os resultados ({n})", search_for: "Resultados para «{q}»", clear_search: "Limpar pesquisa",
      hero_eyebrow: "Coleção Outono / Inverno", hero_title: "Feito em Portugal. Feito para durar.",
      hero_text: "Calçado, roupa e acessórios de Paços de Ferreira, vendidos diretamente, sem intermediários.",
      hero_cta1: "Ver novidades", hero_cta2: "Comprar calçado",
      cats_title: "Comprar por categoria", shop_title: "A coleção",
      sort_label: "Ordenar", sort_rec: "Recomendados", sort_new: "Novidades primeiro", sort_asc: "Preço: mais baixo", sort_desc: "Preço: mais alto",
      results: "{n} artigos", results1: "1 artigo", no_results: "Nenhum artigo corresponde a esta seleção.", clear: "Ver toda a coleção",
      badge_new: "Novo", quick_add: "Adicionar rápido", add: "Adicionar ao carrinho", one_size: "Tamanho único",
      wish_add: "Guardar nos favoritos", wish_remove: "Remover dos favoritos",
      home: "Início", colour: "Cor", size: "Tamanho", size_guide: "Guia de tamanhos", select_size: "Selecione um tamanho",
      add_to_bag: "Adicionar ao carrinho", delivery: "Entrega estimada", delivery_free: "Envio grátis em encomendas acima de 50 €",
      returns_note: "Trocas e devoluções em 30 dias", vat: "IVA incluído",
      acc_desc: "Descrição", acc_mat: "Composição e cuidados", acc_ship: "Envio e devoluções",
      ship_text: "Envio normal para Portugal em 2 a 4 dias úteis: 3,90 €, grátis em encomendas acima de 50 €. Envio expresso em 1 dia útil: 6,90 €. Tem 30 dias para trocar ou devolver.",
      related: "Também pode gostar", mat_label: "Composição", care_label: "Cuidados",
      desc_calcado: "Produzido em Paços de Ferreira, com materiais selecionados e acabamento feito à mão. Pensado para o uso diário e para durar várias estações.",
      desc_roupa: "Desenhado e confecionado em Portugal, com um corte confortável e tecidos escolhidos para durar.",
      desc_acessorios: "O complemento certo para o dia a dia, feito em Portugal com o mesmo cuidado que pomos em cada peça.",
      bag: "Carrinho", bag_title: "Carrinho ({n})", bag_empty: "O seu carrinho está vazio.", bag_empty_sub: "Explore a coleção e adicione o que gostar.",
      free_left: "Faltam {x} para ter envio grátis.", free_ok: "Tem envio grátis.", subtotal: "Subtotal", shipping: "Envio", free: "Grátis", total: "Total",
      checkout_btn: "Finalizar compra", continue: "Continuar a comprar", dec: "Diminuir quantidade", inc: "Aumentar quantidade", qty: "Quantidade",
      remove: "Remover", removed: "{n} foi removido do carrinho.", undo: "Anular", added: "Adicionado ao carrinho", view_bag: "Ver carrinho", size_short: "Tam.",
      wish_title: "Favoritos", wish_title_n: "Favoritos ({n})", wish_empty: "Ainda não guardou nenhum artigo.",
      wish_empty_sub: "Toque no coração de um produto para o guardar aqui.", wish_saved: "Guardado nos favoritos", wish_removed: "Removido dos favoritos",
      explore: "Explorar a coleção", choose_size: "Escolher tamanho",
      story_eyebrow: "A marca", story_title: "De Paços de Ferreira para a sua porta",
      story_p1: "A La Salvezza nasceu em Paços de Ferreira, uma das regiões com mais tradição no calçado e no têxtil em Portugal.",
      story_p2: "Desenhamos e produzimos perto de casa, em pequenas séries, e vendemos diretamente online. Assim controlamos a qualidade de cada peça e mantemos um preço justo.",
      s1_t: "Envio grátis", s1_d: "Em encomendas acima de 50 €. Entrega em 2 a 4 dias úteis.",
      s2_t: "Trocas em 30 dias", s2_d: "Troque ou devolva sem complicações.",
      s3_t: "Pagamento seguro", s3_d: "MB WAY, Multibanco, cartão e PayPal.",
      s4_t: "Apoio ao cliente", s4_d: "De segunda a sexta, das 9h00 às 18h00.",
      news_title: "Receba 10% na primeira compra", news_text: "Subscreva a newsletter para saber primeiro das novidades e das promoções.",
      news_ph: "O seu email", news_btn: "Subscrever", news_note: "Pode cancelar a subscrição a qualquer momento.",
      news_ok: "Obrigado pelo interesse! A newsletter ainda não está ativa, mas será das primeiras pessoas a saber.", news_err: "Introduza um email válido, por exemplo nome@email.pt.",
      f_text: "Calçado, roupa e acessórios desenhados e produzidos em Portugal.", f_shop: "Loja", f_help: "Ajuda", f_copy_nif: "Copiar", nif_copied: "NIF copiado",
      f_hours: "Seg.–Sex., 9h00–18h00", f_complaints: "Livro de Reclamações", f_rights: "Todos os direitos reservados.",
      help_title: "Ajuda", help_ship_t: "Envios", help_ret_t: "Trocas e devoluções", help_size_t: "Guia de tamanhos", help_contact_t: "Contactos",
      help_ship_p: ["Enviamos para Portugal continental, ilhas e restante União Europeia.", "Envio normal: 2 a 4 dias úteis, 3,90 € (grátis em encomendas acima de 50 €). Envio expresso: 1 dia útil, 6,90 €."],
      help_ret_p: ["Tem 30 dias a partir da receção para trocar ou devolver qualquer artigo sem uso e com as etiquetas.", "O reembolso é feito pelo mesmo método de pagamento, até 14 dias depois de recebermos a devolução."],
      help_size_p: ["Os nossos tamanhos seguem a numeração europeia. Se estiver entre dois tamanhos, recomendamos o maior."],
      help_size_btn: "Abrir o guia de tamanhos",
      help_contact_p: ["La Salvezza Unipessoal Lda · NIF 517 764 849", "Rua José de Lencastre, n.º 108, 5.º Dto., 4590-506 Paços de Ferreira, Portugal", "Atendimento de segunda a sexta, das 9h00 às 18h00."],
      sg_title: "Guia de tamanhos", sg_shoes: "Calçado", sg_clothes: "Roupa", sg_eu: "Tamanho EU", sg_foot: "Comprimento do pé (cm)",
      sg_size: "Tamanho", sg_chest: "Peito (cm)", sg_waist: "Cintura (cm)",
      sg_tip_shoes: "Meça o pé ao fim do dia, do calcanhar à ponta do dedo maior. Se estiver entre dois tamanhos, escolha o maior.",
      sg_tip_clothes: "Meça o peito na parte mais larga e a cintura na parte mais estreita, com a fita bem assente mas sem apertar.",
      co_title: "Finalizar compra", back_bag: "Voltar ao carrinho",
      co_demo: "Esta loja está em modo de demonstração. Nenhuma encomenda é processada e nada é cobrado.",
      co_contact: "Contacto", co_delivery: "Morada de entrega", co_method: "Método de envio", co_payment: "Pagamento",
      f_email: "Email", f_phone: "Telemóvel", f_first: "Nome", f_last: "Apelido", f_addr: "Morada", f_addr2: "Andar, porta", optional: "(opcional)",
      f_zip: "Código postal", f_city: "Localidade", f_country: "País", f_nif: "NIF para a fatura",
      phone_hint: "Usado apenas para avisos sobre a entrega.", phone_hint_mbway: "Vai receber o pedido de pagamento MB WAY neste número.",
      ship_std: "Envio normal", ship_std_d: "2 a 4 dias úteis", ship_exp: "Envio expresso", ship_exp_d: "1 dia útil",
      pay_mbway: "MB WAY", pay_mbway_d: "Confirme o pagamento na app", pay_mb: "Multibanco", pay_mb_d: "Referência válida durante 48 horas",
      pay_card: "Cartão", pay_card_d: "Visa ou Mastercard", pay_paypal: "PayPal", pay_paypal_d: "Será redirecionado para o PayPal",
      place: "Confirmar encomenda · {x}", co_legal: "Ao confirmar, aceita os termos e condições de venda e a política de privacidade.",
      summary: "Resumo da encomenda", show: "Mostrar", hide: "Ocultar", edit: "Editar", co_empty: "Não tem artigos no carrinho.",
      err_required: "Preencha este campo.", err_email: "Introduza um email válido.", err_zip: "Código postal inválido. Exemplo: {e}",
      err_phone: "Introduza um número de telemóvel válido.", err_nif: "O NIF tem 9 dígitos e tem de ser válido.", err_fix: "Reveja os campos assinalados.",
      ok_title: "Obrigado pela sua encomenda", ok_text: "Número da encomenda: {id}", ok_demo: "Como a loja está em modo de demonstração, nada foi cobrado nem enviado.",
      ok_cta: "Continuar a comprar",
      types: { sneaker: "Ténis", boot: "Botas", loafer: "Mocassins", sandal: "Sandálias", knit: "Camisola", tee: "T-shirt", coat: "Gabardina", hoodie: "Sweat com capuz", jeans: "Calças de ganga", dress: "Vestido", bag: "Mala", scarf: "Cachecol", cap: "Boné", belt: "Cinto", socks: "Meias, pack de 3" },
      mat: {
        mesh: ["Gáspea em malha técnica respirável, palmilha amovível e sola de borracha.", "Limpe com um pano húmido. Não lave na máquina."],
        suede: ["Pele camurça, forro em pele e sola de borracha antiderrapante.", "Escove com uma escova própria para camurça e proteja com spray impermeabilizante."],
        leather: ["Pele de vitela com curtimenta vegetal e forro em pele.", "Limpe com um pano seco e hidrate de vez em quando com creme neutro."],
        wool: ["50% lã, 50% algodão.", "Lave à mão em água fria e seque na horizontal."],
        cotton: ["100% algodão.", "Lave a 30 °C do avesso. Não use máquina de secar."],
        coat: ["Sarja de algodão com acabamento repelente à água.", "Limpeza a seco recomendada."],
        fleece: ["80% algodão, 20% poliéster, interior cardado.", "Lave a 30 °C do avesso."],
        denim: ["Ganga 100% algodão, 12 oz.", "Lave a 30 °C do avesso, com cores escuras."],
        viscose: ["100% viscose.", "Lave à mão em água fria e passe a ferro do avesso."],
        socks: ["80% algodão, 18% poliamida, 2% elastano.", "Lave a 40 °C."]
      }
    },

    "pt-BR": {
      skip: "Pular para o conteúdo", menu: "Menu", close: "Fechar", language: "Idioma",
      usp: ["Frete grátis em pedidos acima de 50 €", "Trocas e devoluções em 30 dias", "Produzido em Paços de Ferreira, Portugal"],
      nav_novidades: "Novidades", nav_promocoes: "Promoções", cat_calcado: "Calçados", cat_roupa: "Roupas", cat_acessorios: "Acessórios", filter_all: "Tudo",
      search_label: "Buscar", search_ph: "Buscar tênis, botas, suéteres…", search_popular: "Buscas populares",
      search_terms: ["Tênis", "Botas", "Suéter", "Bolsa", "Marrom"], search_products: "Produtos",
      search_none: "Não encontramos resultados para «{q}».", search_try: "Tente outra palavra ou explore as categorias.",
      search_all: "Ver todos os resultados ({n})", search_for: "Resultados para «{q}»", clear_search: "Limpar busca",
      hero_eyebrow: "Coleção Outono / Inverno", hero_title: "Feito em Portugal. Feito para durar.",
      hero_text: "Calçados, roupas e acessórios de Paços de Ferreira, vendidos direto, sem intermediários.",
      hero_cta1: "Ver novidades", hero_cta2: "Comprar calçados",
      cats_title: "Comprar por categoria", shop_title: "A coleção",
      sort_label: "Ordenar", sort_rec: "Recomendados", sort_new: "Novidades primeiro", sort_asc: "Preço: menor", sort_desc: "Preço: maior",
      results: "{n} itens", results1: "1 item", no_results: "Nenhum item corresponde a esta seleção.", clear: "Ver toda a coleção",
      badge_new: "Novo", quick_add: "Adição rápida", add: "Adicionar ao carrinho", one_size: "Tamanho único",
      wish_add: "Salvar nos favoritos", wish_remove: "Remover dos favoritos",
      home: "Início", colour: "Cor", size: "Tamanho", size_guide: "Guia de tamanhos", select_size: "Selecione um tamanho",
      add_to_bag: "Adicionar ao carrinho", delivery: "Entrega estimada", delivery_free: "Frete grátis em pedidos acima de 50 €",
      returns_note: "Trocas e devoluções em 30 dias", vat: "Impostos incluídos",
      acc_desc: "Descrição", acc_mat: "Composição e cuidados", acc_ship: "Frete e devoluções",
      ship_text: "Frete padrão para Portugal em 2 a 4 dias úteis: 3,90 €, grátis em pedidos acima de 50 €. Frete expresso em 1 dia útil: 6,90 €. Você tem 30 dias para trocar ou devolver.",
      related: "Você também pode gostar", mat_label: "Composição", care_label: "Cuidados",
      desc_calcado: "Produzido em Paços de Ferreira, com materiais selecionados e acabamento feito à mão. Pensado para o dia a dia e para durar várias estações.",
      desc_roupa: "Desenhado e confeccionado em Portugal, com corte confortável e tecidos escolhidos para durar.",
      desc_acessorios: "O complemento certo para o dia a dia, feito em Portugal com o mesmo cuidado que colocamos em cada peça.",
      bag: "Carrinho", bag_title: "Carrinho ({n})", bag_empty: "Seu carrinho está vazio.", bag_empty_sub: "Explore a coleção e adicione o que gostar.",
      free_left: "Faltam {x} para ganhar frete grátis.", free_ok: "Você ganhou frete grátis.", subtotal: "Subtotal", shipping: "Frete", free: "Grátis", total: "Total",
      checkout_btn: "Finalizar compra", continue: "Continuar comprando", dec: "Diminuir quantidade", inc: "Aumentar quantidade", qty: "Quantidade",
      remove: "Remover", removed: "{n} foi removido do carrinho.", undo: "Desfazer", added: "Adicionado ao carrinho", view_bag: "Ver carrinho", size_short: "Tam.",
      wish_title: "Favoritos", wish_title_n: "Favoritos ({n})", wish_empty: "Você ainda não salvou nenhum item.",
      wish_empty_sub: "Toque no coração de um produto para salvá-lo aqui.", wish_saved: "Salvo nos favoritos", wish_removed: "Removido dos favoritos",
      explore: "Explorar a coleção", choose_size: "Escolher tamanho",
      story_eyebrow: "A marca", story_title: "De Paços de Ferreira para a sua casa",
      story_p1: "A La Salvezza nasceu em Paços de Ferreira, uma das regiões com mais tradição em calçados e têxteis de Portugal.",
      story_p2: "Desenhamos e produzimos perto de casa, em pequenas séries, e vendemos direto online. Assim controlamos a qualidade de cada peça e mantemos um preço justo.",
      s1_t: "Frete grátis", s1_d: "Em pedidos acima de 50 €. Entrega em 2 a 4 dias úteis.",
      s2_t: "Trocas em 30 dias", s2_d: "Troque ou devolva sem complicação.",
      s3_t: "Pagamento seguro", s3_d: "MB WAY, Multibanco, cartão e PayPal.",
      s4_t: "Atendimento", s4_d: "De segunda a sexta, das 9h às 18h (horário de Portugal).",
      news_title: "Ganhe 10% na primeira compra", news_text: "Assine a newsletter e saiba primeiro das novidades e promoções.",
      news_ph: "Seu email", news_btn: "Assinar", news_note: "Você pode cancelar a assinatura quando quiser.",
      news_ok: "Obrigado pelo interesse! A newsletter ainda não está ativa, mas você vai ser dos primeiros a saber.", news_err: "Digite um email válido, por exemplo nome@email.com.",
      f_text: "Calçados, roupas e acessórios desenhados e produzidos em Portugal.", f_shop: "Loja", f_help: "Ajuda", f_copy_nif: "Copiar", nif_copied: "NIF copiado",
      f_hours: "Seg.–Sex., 9h–18h (Portugal)", f_complaints: "Livro de Reclamações", f_rights: "Todos os direitos reservados.",
      help_title: "Ajuda", help_ship_t: "Envios", help_ret_t: "Trocas e devoluções", help_size_t: "Guia de tamanhos", help_contact_t: "Contato",
      help_ship_p: ["Enviamos para Portugal continental, ilhas e o restante da União Europeia.", "Frete padrão: 2 a 4 dias úteis, 3,90 € (grátis em pedidos acima de 50 €). Frete expresso: 1 dia útil, 6,90 €."],
      help_ret_p: ["Você tem 30 dias a partir do recebimento para trocar ou devolver qualquer item sem uso e com as etiquetas.", "O reembolso é feito pelo mesmo meio de pagamento, em até 14 dias após recebermos a devolução."],
      help_size_p: ["Nossos tamanhos seguem a numeração europeia. Se estiver entre dois tamanhos, recomendamos o maior."],
      help_size_btn: "Abrir o guia de tamanhos",
      help_contact_p: ["La Salvezza Unipessoal Lda · NIF 517 764 849", "Rua José de Lencastre, n.º 108, 5.º Dto., 4590-506 Paços de Ferreira, Portugal", "Atendimento de segunda a sexta, das 9h às 18h (horário de Portugal)."],
      sg_title: "Guia de tamanhos", sg_shoes: "Calçados", sg_clothes: "Roupas", sg_eu: "Tamanho EU", sg_foot: "Comprimento do pé (cm)",
      sg_size: "Tamanho", sg_chest: "Busto/peito (cm)", sg_waist: "Cintura (cm)",
      sg_tip_shoes: "Meça o pé no fim do dia, do calcanhar à ponta do dedo maior. Se ficar entre dois tamanhos, escolha o maior.",
      sg_tip_clothes: "Meça o peito na parte mais larga e a cintura na parte mais estreita, com a fita firme mas sem apertar.",
      co_title: "Finalizar compra", back_bag: "Voltar ao carrinho",
      co_demo: "Esta loja está em modo de demonstração. Nenhum pedido é processado e nada é cobrado.",
      co_contact: "Contato", co_delivery: "Endereço de entrega", co_method: "Forma de envio", co_payment: "Pagamento",
      f_email: "Email", f_phone: "Celular", f_first: "Nome", f_last: "Sobrenome", f_addr: "Endereço", f_addr2: "Complemento", optional: "(opcional)",
      f_zip: "Código postal", f_city: "Cidade", f_country: "País", f_nif: "NIF para a nota fiscal",
      phone_hint: "Usado só para avisos sobre a entrega.", phone_hint_mbway: "Você vai receber o pedido de pagamento MB WAY neste número.",
      ship_std: "Frete padrão", ship_std_d: "2 a 4 dias úteis", ship_exp: "Frete expresso", ship_exp_d: "1 dia útil",
      pay_mbway: "MB WAY", pay_mbway_d: "Confirme o pagamento no app", pay_mb: "Multibanco", pay_mb_d: "Referência válida por 48 horas",
      pay_card: "Cartão", pay_card_d: "Visa ou Mastercard", pay_paypal: "PayPal", pay_paypal_d: "Você será redirecionado para o PayPal",
      place: "Confirmar pedido · {x}", co_legal: "Ao confirmar, você aceita os termos e condições de venda e a política de privacidade.",
      summary: "Resumo do pedido", show: "Mostrar", hide: "Ocultar", edit: "Editar", co_empty: "Seu carrinho está vazio.",
      err_required: "Preencha este campo.", err_email: "Digite um email válido.", err_zip: "Código postal inválido. Exemplo: {e}",
      err_phone: "Digite um número de celular válido.", err_nif: "O NIF tem 9 dígitos e precisa ser válido.", err_fix: "Revise os campos marcados.",
      ok_title: "Obrigado pelo seu pedido", ok_text: "Número do pedido: {id}", ok_demo: "Como a loja está em modo de demonstração, nada foi cobrado nem enviado.",
      ok_cta: "Continuar comprando",
      types: { sneaker: "Tênis", boot: "Botas", loafer: "Mocassins", sandal: "Sandálias", knit: "Suéter", tee: "Camiseta", coat: "Trench coat", hoodie: "Moletom com capuz", jeans: "Calça jeans", dress: "Vestido", bag: "Bolsa", scarf: "Cachecol", cap: "Boné", belt: "Cinto", socks: "Meias, kit com 3" },
      mat: {
        mesh: ["Cabedal em malha técnica respirável, palmilha removível e solado de borracha.", "Limpe com pano úmido. Não lave na máquina."],
        suede: ["Couro camurça, forro em couro e solado de borracha antiderrapante.", "Escove com escova própria para camurça e proteja com spray impermeabilizante."],
        leather: ["Couro bovino com curtimento vegetal e forro em couro.", "Limpe com pano seco e hidrate de vez em quando com creme neutro."],
        wool: ["50% lã, 50% algodão.", "Lave à mão em água fria e seque na horizontal."],
        cotton: ["100% algodão.", "Lave a 30 °C do avesso. Não use secadora."],
        coat: ["Sarja de algodão com acabamento repelente à água.", "Recomendamos lavagem a seco."],
        fleece: ["80% algodão, 20% poliéster, interior flanelado.", "Lave a 30 °C do avesso."],
        denim: ["Jeans 100% algodão, 12 oz.", "Lave a 30 °C do avesso, com cores escuras."],
        viscose: ["100% viscose.", "Lave à mão em água fria e passe do avesso."],
        socks: ["80% algodão, 18% poliamida, 2% elastano.", "Lave a 40 °C."]
      }
    },

    "en": {
      skip: "Skip to content", menu: "Menu", close: "Close", language: "Language",
      usp: ["Free shipping on orders over €50", "30-day exchanges and returns", "Made in Paços de Ferreira, Portugal"],
      nav_novidades: "New in", nav_promocoes: "Sale", cat_calcado: "Footwear", cat_roupa: "Clothing", cat_acessorios: "Accessories", filter_all: "All",
      search_label: "Search", search_ph: "Search sneakers, boots, jumpers…", search_popular: "Popular searches",
      search_terms: ["Sneakers", "Boots", "Jumper", "Bag", "Brown"], search_products: "Products",
      search_none: "No results for “{q}”.", search_try: "Try another word or browse the categories.",
      search_all: "See all results ({n})", search_for: "Results for “{q}”", clear_search: "Clear search",
      hero_eyebrow: "Autumn / Winter collection", hero_title: "Made in Portugal. Made to last.",
      hero_text: "Footwear, clothing and accessories from Paços de Ferreira, sold direct with no middlemen.",
      hero_cta1: "Shop new in", hero_cta2: "Shop footwear",
      cats_title: "Shop by category", shop_title: "The collection",
      sort_label: "Sort by", sort_rec: "Recommended", sort_new: "Newest first", sort_asc: "Price: low to high", sort_desc: "Price: high to low",
      results: "{n} items", results1: "1 item", no_results: "No items match this selection.", clear: "See the whole collection",
      badge_new: "New", quick_add: "Quick add", add: "Add to bag", one_size: "One size",
      wish_add: "Save to wishlist", wish_remove: "Remove from wishlist",
      home: "Home", colour: "Colour", size: "Size", size_guide: "Size guide", select_size: "Select a size",
      add_to_bag: "Add to bag", delivery: "Estimated delivery", delivery_free: "Free shipping on orders over €50",
      returns_note: "30-day exchanges and returns", vat: "VAT included",
      acc_desc: "Description", acc_mat: "Composition & care", acc_ship: "Shipping & returns",
      ship_text: "Standard delivery to Portugal in 2–4 working days: €3.90, free on orders over €50. Express in 1 working day: €6.90. You have 30 days to exchange or return.",
      related: "You may also like", mat_label: "Composition", care_label: "Care",
      desc_calcado: "Made in Paços de Ferreira from selected materials and finished by hand. Designed for everyday wear and to last for many seasons.",
      desc_roupa: "Designed and made in Portugal, with a comfortable fit and fabrics chosen to last.",
      desc_acessorios: "The right finishing touch for every day, made in Portugal with the same care we put into every piece.",
      bag: "Bag", bag_title: "Bag ({n})", bag_empty: "Your bag is empty.", bag_empty_sub: "Browse the collection and add what you like.",
      free_left: "You're {x} away from free shipping.", free_ok: "You've got free shipping.", subtotal: "Subtotal", shipping: "Shipping", free: "Free", total: "Total",
      checkout_btn: "Checkout", continue: "Continue shopping", dec: "Decrease quantity", inc: "Increase quantity", qty: "Quantity",
      remove: "Remove", removed: "{n} was removed from your bag.", undo: "Undo", added: "Added to bag", view_bag: "View bag", size_short: "Size",
      wish_title: "Wishlist", wish_title_n: "Wishlist ({n})", wish_empty: "You haven't saved anything yet.",
      wish_empty_sub: "Tap the heart on any product to save it here.", wish_saved: "Saved to wishlist", wish_removed: "Removed from wishlist",
      explore: "Explore the collection", choose_size: "Choose size",
      story_eyebrow: "The brand", story_title: "From Paços de Ferreira to your door",
      story_p1: "La Salvezza was born in Paços de Ferreira, one of Portugal's most established regions for footwear and textiles.",
      story_p2: "We design and produce close to home, in small runs, and sell directly online. That way we control the quality of every piece and keep prices fair.",
      s1_t: "Free shipping", s1_d: "On orders over €50. Delivered in 2–4 working days.",
      s2_t: "30-day returns", s2_d: "Exchange or return, hassle-free.",
      s3_t: "Secure payment", s3_d: "MB WAY, Multibanco, card and PayPal.",
      s4_t: "Customer care", s4_d: "Monday to Friday, 9am–6pm (Lisbon time).",
      news_title: "Get 10% off your first order", news_text: "Subscribe to our newsletter to hear first about new arrivals and offers.",
      news_ph: "Your email", news_btn: "Subscribe", news_note: "You can unsubscribe at any time.",
      news_ok: "Thanks for your interest! The newsletter isn't live yet, but you'll be among the first to know.", news_err: "Enter a valid email, e.g. name@email.com.",
      f_text: "Footwear, clothing and accessories designed and made in Portugal.", f_shop: "Shop", f_help: "Help", f_copy_nif: "Copy", nif_copied: "VAT number copied",
      f_hours: "Mon–Fri, 9am–6pm", f_complaints: "Complaints Book", f_rights: "All rights reserved.",
      help_title: "Help", help_ship_t: "Shipping", help_ret_t: "Exchanges & returns", help_size_t: "Size guide", help_contact_t: "Contact",
      help_ship_p: ["We ship to mainland Portugal, the islands and the rest of the European Union.", "Standard: 2–4 working days, €3.90 (free on orders over €50). Express: 1 working day, €6.90."],
      help_ret_p: ["You have 30 days from delivery to exchange or return any unworn item with its tags.", "Refunds go back to your original payment method within 14 days of us receiving the return."],
      help_size_p: ["Our sizes follow European sizing. If you're between two sizes, we recommend the larger one."],
      help_size_btn: "Open the size guide",
      help_contact_p: ["La Salvezza Unipessoal Lda · VAT no. PT 517 764 849", "Rua José de Lencastre, n.º 108, 5.º Dto., 4590-506 Paços de Ferreira, Portugal", "Customer care Monday to Friday, 9am–6pm (Lisbon time)."],
      sg_title: "Size guide", sg_shoes: "Footwear", sg_clothes: "Clothing", sg_eu: "EU size", sg_foot: "Foot length (cm)",
      sg_size: "Size", sg_chest: "Chest (cm)", sg_waist: "Waist (cm)",
      sg_tip_shoes: "Measure your foot at the end of the day, from heel to the tip of your longest toe. If you're between sizes, go up.",
      sg_tip_clothes: "Measure your chest at its widest point and your waist at its narrowest, keeping the tape snug but not tight.",
      co_title: "Checkout", back_bag: "Back to bag",
      co_demo: "This shop is in demo mode. No orders are processed and nothing is charged.",
      co_contact: "Contact", co_delivery: "Delivery address", co_method: "Delivery method", co_payment: "Payment",
      f_email: "Email", f_phone: "Mobile number", f_first: "First name", f_last: "Last name", f_addr: "Address", f_addr2: "Apartment, floor", optional: "(optional)",
      f_zip: "Postcode", f_city: "Town / city", f_country: "Country", f_nif: "Portuguese tax number (NIF) for the invoice",
      phone_hint: "Only used for delivery updates.", phone_hint_mbway: "You'll receive the MB WAY payment request on this number.",
      ship_std: "Standard delivery", ship_std_d: "2–4 working days", ship_exp: "Express delivery", ship_exp_d: "1 working day",
      pay_mbway: "MB WAY", pay_mbway_d: "Confirm the payment in the app", pay_mb: "Multibanco", pay_mb_d: "Reference valid for 48 hours",
      pay_card: "Card", pay_card_d: "Visa or Mastercard", pay_paypal: "PayPal", pay_paypal_d: "You'll be redirected to PayPal",
      place: "Place order · {x}", co_legal: "By placing your order you accept our terms of sale and privacy policy.",
      summary: "Order summary", show: "Show", hide: "Hide", edit: "Edit", co_empty: "Your bag is empty.",
      err_required: "Please fill in this field.", err_email: "Enter a valid email address.", err_zip: "Invalid postcode. Example: {e}",
      err_phone: "Enter a valid mobile number.", err_nif: "The NIF must be a valid 9-digit number.", err_fix: "Please check the highlighted fields.",
      ok_title: "Thank you for your order", ok_text: "Order number: {id}", ok_demo: "As the shop is in demo mode, nothing was charged or shipped.",
      ok_cta: "Continue shopping",
      nameOrder: "model-first",
      types: { sneaker: "Sneakers", boot: "Boots", loafer: "Loafers", sandal: "Sandals", knit: "Jumper", tee: "T-shirt", coat: "Trench coat", hoodie: "Hoodie", jeans: "Jeans", dress: "Dress", bag: "Tote bag", scarf: "Scarf", cap: "Cap", belt: "Belt", socks: "Socks, 3-pack" },
      mat: {
        mesh: ["Breathable technical knit upper, removable insole and rubber sole.", "Wipe clean with a damp cloth. Do not machine wash."],
        suede: ["Suede leather, leather lining and non-slip rubber sole.", "Brush with a suede brush and protect with a waterproofing spray."],
        leather: ["Vegetable-tanned calf leather with leather lining.", "Wipe with a dry cloth and condition occasionally with neutral cream."],
        wool: ["50% wool, 50% cotton.", "Hand wash cold and dry flat."],
        cotton: ["100% cotton.", "Wash at 30 °C inside out. Do not tumble dry."],
        coat: ["Cotton twill with a water-repellent finish.", "Dry clean recommended."],
        fleece: ["80% cotton, 20% polyester, brushed inside.", "Wash at 30 °C inside out."],
        denim: ["100% cotton denim, 12 oz.", "Wash at 30 °C inside out, with dark colours."],
        viscose: ["100% viscose.", "Hand wash cold and iron inside out."],
        socks: ["80% cotton, 18% polyamide, 2% elastane.", "Wash at 40 °C."]
      }
    },

    "es": {
      skip: "Saltar al contenido", menu: "Menú", close: "Cerrar", language: "Idioma",
      usp: ["Envío gratis en pedidos superiores a 50 €", "Cambios y devoluciones en 30 días", "Producido en Paços de Ferreira, Portugal"],
      nav_novidades: "Novedades", nav_promocoes: "Rebajas", cat_calcado: "Calzado", cat_roupa: "Ropa", cat_acessorios: "Accesorios", filter_all: "Todo",
      search_label: "Buscar", search_ph: "Buscar zapatillas, botas, jerséis…", search_popular: "Búsquedas populares",
      search_terms: ["Zapatillas", "Botas", "Jersey", "Bolso", "Marrón"], search_products: "Productos",
      search_none: "No hay resultados para «{q}».", search_try: "Prueba con otra palabra o explora las categorías.",
      search_all: "Ver todos los resultados ({n})", search_for: "Resultados para «{q}»", clear_search: "Borrar búsqueda",
      hero_eyebrow: "Colección Otoño / Invierno", hero_title: "Hecho en Portugal. Hecho para durar.",
      hero_text: "Calzado, ropa y accesorios de Paços de Ferreira, vendidos directamente, sin intermediarios.",
      hero_cta1: "Ver novedades", hero_cta2: "Comprar calzado",
      cats_title: "Comprar por categoría", shop_title: "La colección",
      sort_label: "Ordenar", sort_rec: "Recomendados", sort_new: "Novedades primero", sort_asc: "Precio: menor a mayor", sort_desc: "Precio: mayor a menor",
      results: "{n} artículos", results1: "1 artículo", no_results: "Ningún artículo coincide con esta selección.", clear: "Ver toda la colección",
      badge_new: "Nuevo", quick_add: "Añadir rápido", add: "Añadir a la cesta", one_size: "Talla única",
      wish_add: "Guardar en favoritos", wish_remove: "Quitar de favoritos",
      home: "Inicio", colour: "Color", size: "Talla", size_guide: "Guía de tallas", select_size: "Selecciona una talla",
      add_to_bag: "Añadir a la cesta", delivery: "Entrega estimada", delivery_free: "Envío gratis en pedidos superiores a 50 €",
      returns_note: "Cambios y devoluciones en 30 días", vat: "IVA incluido",
      acc_desc: "Descripción", acc_mat: "Composición y cuidados", acc_ship: "Envío y devoluciones",
      ship_text: "Envío estándar a Portugal en 2 a 4 días laborables: 3,90 €, gratis en pedidos superiores a 50 €. Exprés en 1 día laborable: 6,90 €. Tienes 30 días para cambiar o devolver.",
      related: "También te puede gustar", mat_label: "Composición", care_label: "Cuidados",
      desc_calcado: "Producido en Paços de Ferreira con materiales seleccionados y acabado a mano. Pensado para el día a día y para durar muchas temporadas.",
      desc_roupa: "Diseñado y confeccionado en Portugal, con un corte cómodo y tejidos elegidos para durar.",
      desc_acessorios: "El complemento perfecto para el día a día, hecho en Portugal con el mismo cuidado que ponemos en cada pieza.",
      bag: "Cesta", bag_title: "Cesta ({n})", bag_empty: "Tu cesta está vacía.", bag_empty_sub: "Explora la colección y añade lo que te guste.",
      free_left: "Te faltan {x} para el envío gratis.", free_ok: "Tienes envío gratis.", subtotal: "Subtotal", shipping: "Envío", free: "Gratis", total: "Total",
      checkout_btn: "Tramitar pedido", continue: "Seguir comprando", dec: "Reducir cantidad", inc: "Aumentar cantidad", qty: "Cantidad",
      remove: "Eliminar", removed: "{n} se ha eliminado de la cesta.", undo: "Deshacer", added: "Añadido a la cesta", view_bag: "Ver cesta", size_short: "Talla",
      wish_title: "Favoritos", wish_title_n: "Favoritos ({n})", wish_empty: "Aún no has guardado ningún artículo.",
      wish_empty_sub: "Toca el corazón de un producto para guardarlo aquí.", wish_saved: "Guardado en favoritos", wish_removed: "Eliminado de favoritos",
      explore: "Explorar la colección", choose_size: "Elegir talla",
      story_eyebrow: "La marca", story_title: "De Paços de Ferreira a tu puerta",
      story_p1: "La Salvezza nació en Paços de Ferreira, una de las regiones con más tradición en calzado y textil de Portugal.",
      story_p2: "Diseñamos y producimos cerca de casa, en series cortas, y vendemos directamente online. Así controlamos la calidad de cada pieza y mantenemos un precio justo.",
      s1_t: "Envío gratis", s1_d: "En pedidos superiores a 50 €. Entrega en 2 a 4 días laborables.",
      s2_t: "Cambios en 30 días", s2_d: "Cambia o devuelve sin complicaciones.",
      s3_t: "Pago seguro", s3_d: "MB WAY, Multibanco, tarjeta y PayPal.",
      s4_t: "Atención al cliente", s4_d: "De lunes a viernes, de 9:00 a 18:00 (hora de Lisboa).",
      news_title: "Consigue un 10% en tu primer pedido", news_text: "Suscríbete a la newsletter y entérate antes que nadie de las novedades y ofertas.",
      news_ph: "Tu email", news_btn: "Suscribirme", news_note: "Puedes darte de baja cuando quieras.",
      news_ok: "¡Gracias por tu interés! La newsletter aún no está activa, pero serás de los primeros en saberlo.", news_err: "Introduce un email válido, por ejemplo nombre@email.es.",
      f_text: "Calzado, ropa y accesorios diseñados y producidos en Portugal.", f_shop: "Tienda", f_help: "Ayuda", f_copy_nif: "Copiar", nif_copied: "NIF copiado",
      f_hours: "Lun–Vie, 9:00–18:00", f_complaints: "Libro de Reclamaciones", f_rights: "Todos los derechos reservados.",
      help_title: "Ayuda", help_ship_t: "Envíos", help_ret_t: "Cambios y devoluciones", help_size_t: "Guía de tallas", help_contact_t: "Contacto",
      help_ship_p: ["Enviamos a Portugal continental, las islas y el resto de la Unión Europea.", "Estándar: 2 a 4 días laborables, 3,90 € (gratis en pedidos superiores a 50 €). Exprés: 1 día laborable, 6,90 €."],
      help_ret_p: ["Tienes 30 días desde la entrega para cambiar o devolver cualquier artículo sin usar y con sus etiquetas.", "El reembolso se hace con el mismo método de pago, en un plazo de 14 días desde que recibimos la devolución."],
      help_size_p: ["Nuestras tallas siguen la numeración europea. Si estás entre dos tallas, te recomendamos la mayor."],
      help_size_btn: "Abrir la guía de tallas",
      help_contact_p: ["La Salvezza Unipessoal Lda · NIF 517 764 849", "Rua José de Lencastre, n.º 108, 5.º Dto., 4590-506 Paços de Ferreira, Portugal", "Atención de lunes a viernes, de 9:00 a 18:00 (hora de Lisboa)."],
      sg_title: "Guía de tallas", sg_shoes: "Calzado", sg_clothes: "Ropa", sg_eu: "Talla EU", sg_foot: "Largo del pie (cm)",
      sg_size: "Talla", sg_chest: "Pecho (cm)", sg_waist: "Cintura (cm)",
      sg_tip_shoes: "Mide el pie al final del día, del talón a la punta del dedo más largo. Si estás entre dos tallas, elige la mayor.",
      sg_tip_clothes: "Mide el pecho por la parte más ancha y la cintura por la más estrecha, con la cinta ajustada pero sin apretar.",
      co_title: "Tramitar pedido", back_bag: "Volver a la cesta",
      co_demo: "Esta tienda está en modo demostración. No se procesa ningún pedido ni se cobra nada.",
      co_contact: "Contacto", co_delivery: "Dirección de entrega", co_method: "Método de envío", co_payment: "Pago",
      f_email: "Email", f_phone: "Móvil", f_first: "Nombre", f_last: "Apellidos", f_addr: "Dirección", f_addr2: "Piso, puerta", optional: "(opcional)",
      f_zip: "Código postal", f_city: "Localidad", f_country: "País", f_nif: "NIF portugués para la factura",
      phone_hint: "Solo lo usamos para avisos sobre la entrega.", phone_hint_mbway: "Recibirás la solicitud de pago MB WAY en este número.",
      ship_std: "Envío estándar", ship_std_d: "2 a 4 días laborables", ship_exp: "Envío exprés", ship_exp_d: "1 día laborable",
      pay_mbway: "MB WAY", pay_mbway_d: "Confirma el pago en la app", pay_mb: "Multibanco", pay_mb_d: "Referencia válida durante 48 horas",
      pay_card: "Tarjeta", pay_card_d: "Visa o Mastercard", pay_paypal: "PayPal", pay_paypal_d: "Te redirigiremos a PayPal",
      place: "Confirmar pedido · {x}", co_legal: "Al confirmar, aceptas las condiciones de venta y la política de privacidad.",
      summary: "Resumen del pedido", show: "Mostrar", hide: "Ocultar", edit: "Editar", co_empty: "Tu cesta está vacía.",
      err_required: "Rellena este campo.", err_email: "Introduce un email válido.", err_zip: "Código postal no válido. Ejemplo: {e}",
      err_phone: "Introduce un número de móvil válido.", err_nif: "El NIF debe tener 9 dígitos y ser válido.", err_fix: "Revisa los campos marcados.",
      ok_title: "Gracias por tu pedido", ok_text: "Número de pedido: {id}", ok_demo: "Como la tienda está en modo demostración, no se ha cobrado ni enviado nada.",
      ok_cta: "Seguir comprando",
      types: { sneaker: "Zapatillas", boot: "Botas", loafer: "Mocasines", sandal: "Sandalias", knit: "Jersey", tee: "Camiseta", coat: "Gabardina", hoodie: "Sudadera con capucha", jeans: "Vaqueros", dress: "Vestido", bag: "Bolso", scarf: "Bufanda", cap: "Gorra", belt: "Cinturón", socks: "Calcetines, pack de 3" },
      mat: {
        mesh: ["Empeine de punto técnico transpirable, plantilla extraíble y suela de goma.", "Limpiar con un paño húmedo. No lavar a máquina."],
        suede: ["Piel ante, forro de piel y suela de goma antideslizante.", "Cepillar con un cepillo para ante y proteger con spray impermeabilizante."],
        leather: ["Piel de becerro curtida al vegetal con forro de piel.", "Limpiar con un paño seco e hidratar de vez en cuando con crema neutra."],
        wool: ["50% lana, 50% algodón.", "Lavar a mano en agua fría y secar en horizontal."],
        cotton: ["100% algodón.", "Lavar a 30 °C del revés. No usar secadora."],
        coat: ["Sarga de algodón con acabado repelente al agua.", "Se recomienda limpieza en seco."],
        fleece: ["80% algodón, 20% poliéster, interior perchado.", "Lavar a 30 °C del revés."],
        denim: ["Denim 100% algodón, 12 oz.", "Lavar a 30 °C del revés, con colores oscuros."],
        viscose: ["100% viscosa.", "Lavar a mano en agua fría y planchar del revés."],
        socks: ["80% algodón, 18% poliamida, 2% elastano.", "Lavar a 40 °C."]
      }
    }
  };

  var COLOURS = {
    red: { hex: "#b3262d", "pt-PT": "Vermelho", "pt-BR": "Vermelho", en: "Red", es: "Rojo" },
    camel: { hex: "#b8875a", "pt-PT": "Camel", "pt-BR": "Caramelo", en: "Camel", es: "Camel" },
    ecru: { hex: "#ece6da", "pt-PT": "Cru", "pt-BR": "Off-white", en: "Ecru", es: "Crudo" },
    white: { hex: "#fbfbfa", "pt-PT": "Branco", "pt-BR": "Branco", en: "White", es: "Blanco" },
    burgundy: { hex: "#6e1f2b", "pt-PT": "Bordéus", "pt-BR": "Bordô", en: "Burgundy", es: "Burdeos" },
    brown: { hex: "#6b4329", "pt-PT": "Castanho", "pt-BR": "Marrom", en: "Brown", es: "Marrón" },
    grey: { hex: "#a7a6a2", "pt-PT": "Cinzento", "pt-BR": "Cinza", en: "Grey", es: "Gris" },
    lime: { hex: "#c7e04a", "pt-PT": "Verde-lima", "pt-BR": "Verde-limão", en: "Lime", es: "Verde lima" },
    denim: { hex: "#4a6a93", "pt-PT": "Azul ganga", "pt-BR": "Azul jeans", en: "Denim blue", es: "Azul vaquero" },
    pink: { hex: "#e6b4a3", "pt-PT": "Rosa", "pt-BR": "Rosa", en: "Pink", es: "Rosa" },
    green: { hex: "#8a9b4a", "pt-PT": "Verde", "pt-BR": "Verde", en: "Green", es: "Verde" },
    multi: { hex: "conic-gradient(#c33 0 25%,#e9b23a 0 50%,#3a7d6b 0 75%,#2b3d6e 0)", "pt-PT": "Multicolor", "pt-BR": "Colorido", en: "Multicolour", es: "Multicolor" }
  };

  var TYPE_INFO = {
    sneaker: { cat: "calcado", mat: "mesh" }, boot: { cat: "calcado", mat: "suede" }, loafer: { cat: "calcado", mat: "leather" }, sandal: { cat: "calcado", mat: "leather" },
    knit: { cat: "roupa", mat: "wool" }, tee: { cat: "roupa", mat: "cotton" }, coat: { cat: "roupa", mat: "coat" }, hoodie: { cat: "roupa", mat: "fleece" },
    jeans: { cat: "roupa", mat: "denim" }, dress: { cat: "roupa", mat: "viscose" },
    bag: { cat: "acessorios", mat: "leather" }, scarf: { cat: "acessorios", mat: "wool" }, cap: { cat: "acessorios", mat: "cotton" },
    belt: { cat: "acessorios", mat: "leather" }, socks: { cat: "acessorios", mat: "socks" }
  };

  var SH = ["39", "40", "41", "42", "43", "44"], CL = ["XS", "S", "M", "L", "XL"], U = ["U"];
  var PRODUCTS = [
    { id: 1, type: "sneaker", model: "Porto", colour: "red", price: 89.90, was: 119.90, sizes: SH },
    { id: 2, type: "boot", model: "Lencastre", colour: "camel", price: 139.90, sizes: ["39", "40", "41", "42", "43"] },
    { id: 3, type: "knit", model: "Ferreira", colour: "ecru", price: 69.90, isNew: true, sizes: ["S", "M", "L", "XL"] },
    { id: 4, type: "tee", model: "Essencial", colour: "white", price: 24.90, sizes: CL },
    { id: 5, type: "coat", model: "Douro", colour: "camel", price: 179.90, was: 219.90, sizes: ["S", "M", "L", "XL"] },
    { id: 6, type: "sneaker", model: "Minho", colour: "burgundy", price: 79.90, isNew: true, sizes: SH },
    { id: 7, type: "bag", model: "Paços", colour: "brown", price: 99.90, sizes: U },
    { id: 8, type: "knit", model: "Serra", colour: "grey", price: 59.90, sizes: ["S", "M", "L", "XL"] },
    { id: 9, type: "loafer", model: "Ribeira", colour: "brown", price: 109.90, sizes: SH },
    { id: 10, type: "sandal", model: "Foz", colour: "brown", price: 49.90, isNew: true, sizes: ["36", "37", "38", "39", "40", "41"] },
    { id: 11, type: "sneaker", model: "Gerês", colour: "lime", price: 94.90, was: 114.90, sizes: ["40", "41", "42", "43", "44", "45"] },
    { id: 12, type: "hoodie", model: "Norte", colour: "white", price: 64.90, isNew: true, sizes: ["S", "M", "L", "XL"] },
    { id: 13, type: "jeans", model: "Ave", colour: "denim", price: 74.90, sizes: ["38", "40", "42", "44", "46"] },
    { id: 14, type: "dress", model: "Lia", colour: "pink", price: 99.90, was: 129.90, sizes: ["XS", "S", "M", "L"] },
    { id: 15, type: "scarf", model: "Estrela", colour: "green", price: 34.90, sizes: U },
    { id: 16, type: "cap", model: "Essencial", colour: "white", price: 29.90, isNew: true, sizes: U },
    { id: 17, type: "belt", model: "Sousa", colour: "brown", price: 44.90, sizes: ["85", "90", "95", "100"] },
    { id: 18, type: "socks", model: "Arco", colour: "multi", price: 14.90, sizes: ["35–38", "39–42", "43–46"] }
  ];
  PRODUCTS.forEach(function (p, i) { p.cat = TYPE_INFO[p.type].cat; p.mat = TYPE_INFO[p.type].mat; p.img = "img/p" + p.id + ".jpg"; p.rank = i; });
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }

  var FREE_FROM = 50, SHIP_STD = 3.90, SHIP_EXP = 6.90;

  /* ================= Estado ================= */
  var lang = (function () {
    var s = store("ls-lang");
    if (s && T[s]) return s;
    var nav = (navigator.language || "pt-PT").toLowerCase();
    if (nav.indexOf("pt-br") === 0) return "pt-BR";
    if (nav.indexOf("pt") === 0) return "pt-PT";
    if (nav.indexOf("es") === 0) return "es";
    if (nav.indexOf("en") === 0) return "en";
    return "pt-PT";
  })();
  var cart = (store("ls-cart2") || []).filter(function (l) { return byId(l.id); });
  var wish = (store("ls-wish2") || []).filter(function (id) { return byId(id); });
  var filter = { cat: "all", q: "", sort: "rec" };
  var view = "home";
  var pdp = { id: null, size: null };
  var co = store("ls-co") || { country: "PT", ship: "std", pay: "mbway" };
  var lastOrder = null;

  function L() { return LANGS.filter(function (x) { return x.code === lang; })[0]; }
  function t(k) { var d = T[lang][k]; return d !== undefined ? d : (T["pt-PT"][k] !== undefined ? T["pt-PT"][k] : k); }
  function tf(k, map) { var s = t(k); for (var m in map) s = s.split("{" + m + "}").join(map[m]); return s; }
  var fmtCache = {};
  function money(n) {
    var loc = L().locale;
    if (!fmtCache[loc]) fmtCache[loc] = new Intl.NumberFormat(loc, { style: "currency", currency: "EUR" });
    return fmtCache[loc].format(n);
  }
  function pname(p) {
    var type = T[lang].types[p.type];
    return T[lang].nameOrder === "model-first" ? p.model + " " + type : type + " " + p.model;
  }
  function cname(key) { return COLOURS[key][lang] || COLOURS[key].en; }
  function sizeLabel(s) { return s === "U" ? t("one_size") : s; }
  function catLabel(c) { return t("cat_" + c); }
  function off(p) { return p.was ? Math.round((1 - p.price / p.was) * 100) : 0; }

  /* ================= Toast ================= */
  var toastTimer;
  function toast(msg, opts) {
    opts = opts || {};
    var el = $("#toast");
    el.innerHTML = '<span class="t-msg">' + (opts.icon ? icon(opts.icon) : "") + "<span>" + esc(msg) + "</span></span>" + (opts.action ? '<button type="button">' + esc(opts.action.label) + "</button>" : "");
    if (opts.action) $("button", el).onclick = function () { hideToast(); opts.action.fn(); };
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, opts.action ? 5500 : 3000);
  }
  function hideToast() { $("#toast").classList.remove("show"); }

  /* ================= Camadas (painéis, pesquisa, modal) ================= */
  var layer = null, lastFocus = null;
  function openLayer(el, opener) {
    if (layer && layer !== el) closeLayer(true);
    lastFocus = opener || document.activeElement;
    layer = el;
    el.hidden = false;
    var scrim = $("#scrim");
    if (!el.classList.contains("modal")) { scrim.hidden = false; }
    document.body.classList.add("locked");
    requestAnimationFrame(function () {
      el.classList.add("show");
      if (!el.classList.contains("modal")) scrim.classList.add("show");
      var f = el.querySelector("[data-autofocus]") || el.querySelector("input, button, a[href], select");
      if (f) f.focus({ preventScroll: true });
    });
    $$("[aria-controls='" + el.id + "']").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
  }
  function closeLayer(instant) {
    if (!layer) return;
    var el = layer;
    layer = null;
    el.classList.remove("show");
    $("#scrim").classList.remove("show");
    $$("[aria-controls='" + el.id + "']").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    var done = function () { el.hidden = true; if (!layer) { $("#scrim").hidden = true; document.body.classList.remove("locked"); } };
    if (instant || reduceMotion) done(); else setTimeout(done, 260);
    if (lastFocus && document.contains(lastFocus) && !instant) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }
  $("#scrim").addEventListener("click", function () { closeLayer(); });
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-close]");
    if (c) closeLayer();
  });
  $$(".modal").forEach(function (m) { m.addEventListener("click", function (e) { if (e.target === m) closeLayer(); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if ($("#lang").classList.contains("open")) { closeLang(); return; }
      if (layer) closeLayer();
    }
    if (e.key === "Tab" && layer) { // focus trap
      var f = $$("button:not([disabled]), a[href], input:not([disabled]), select, [tabindex]:not([tabindex='-1'])", layer).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ================= Cabeçalho, menu, idioma ================= */
  var NAV = [
    { k: "novidades", label: "nav_novidades" }, { k: "calcado", label: "cat_calcado" }, { k: "roupa", label: "cat_roupa" },
    { k: "acessorios", label: "cat_acessorios" }, { k: "promocoes", label: "nav_promocoes", sale: true }
  ];
  function renderNav() {
    var cur = view === "home" ? filter.cat : (view === "product" && pdp.id ? byId(pdp.id).cat : "");
    $("#mainnav").innerHTML = NAV.map(function (n) {
      return '<a href="#/loja/' + n.k + '"' + (n.sale ? ' class="sale"' : "") + (cur === n.k ? ' aria-current="true"' : "") + ">" + esc(t(n.label)) + "</a>";
    }).join("");
    $("#menuBody").innerHTML = NAV.map(function (n) {
      return '<a class="menu-link' + (n.sale ? " sale" : "") + '" href="#/loja/' + n.k + '">' + esc(t(n.label)) + icon("i-chev-right") + "</a>";
    }).join("") +
      '<div class="menu-sub"><a href="#/ajuda/envios">' + esc(t("help_ship_t")) + '</a><a href="#/ajuda/trocas">' + esc(t("help_ret_t")) + '</a><a href="#/ajuda/tamanhos">' + esc(t("help_size_t")) + '</a><a href="#/ajuda/contactos">' + esc(t("help_contact_t")) + "</a></div>" +
      '<div class="menu-lang"><p>' + esc(t("language")) + '</p><div class="opts">' + LANGS.map(function (l) {
        return '<button type="button" data-lang="' + l.code + '" aria-pressed="' + (l.code === lang) + '">' + esc(l.name) + "</button>";
      }).join("") + "</div></div>";
  }
  $("#menuBtn").addEventListener("click", function () { openLayer($("#menuPanel"), this); });
  $("#menuBody").addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) { setLang(b.getAttribute("data-lang")); return; }
    if (e.target.closest("a")) closeLayer(true);
  });

  function renderLangMenu() {
    $("#langCode").textContent = L().short;
    $("#langMenu").innerHTML = LANGS.map(function (l) {
      return '<button type="button" role="menuitemradio" aria-checked="' + (l.code === lang) + '" data-lang="' + l.code + '">' + esc(l.name) + (l.code === lang ? icon("i-check") : "") + "</button>";
    }).join("");
    $("#langSelFooter").innerHTML = LANGS.map(function (l) { return '<option value="' + l.code + '"' + (l.code === lang ? " selected" : "") + ">" + esc(l.name) + "</option>"; }).join("");
  }
  function closeLang() { $("#lang").classList.remove("open"); $("#langBtn").setAttribute("aria-expanded", "false"); }
  $("#langBtn").addEventListener("click", function (e) {
    e.stopPropagation();
    var open = !$("#lang").classList.contains("open");
    $("#lang").classList.toggle("open", open);
    this.setAttribute("aria-expanded", String(open));
    if (open) { var s = $("#langMenu [aria-checked='true']"); if (s) s.focus(); }
  });
  $("#langMenu").addEventListener("click", function (e) { var b = e.target.closest("[data-lang]"); if (b) { closeLang(); setLang(b.getAttribute("data-lang")); $("#langBtn").focus(); } });
  document.addEventListener("click", function (e) { if (!$("#lang").contains(e.target)) closeLang(); });
  $("#langSelFooter").addEventListener("change", function () { setLang(this.value); });

  function setLang(code) {
    if (!T[code] || code === lang) { if (layer && layer.id === "menuPanel") renderNav(); return; }
    lang = code; store("ls-lang", lang);
    if (view === "checkout") readCheckoutForm();
    applyLang();
  }

  var uspIdx = 0, uspTimer;
  function startUsp() {
    var el = $("#usp"), list = t("usp");
    uspIdx = 0; el.textContent = list[0];
    clearInterval(uspTimer);
    if (reduceMotion) return;
    uspTimer = setInterval(function () {
      el.classList.add("fade");
      setTimeout(function () { uspIdx = (uspIdx + 1) % list.length; el.textContent = list[uspIdx]; el.classList.remove("fade"); }, 300);
    }, 5000);
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-t]").forEach(function (el) { var v = t(el.getAttribute("data-t")); if (typeof v === "string") el.textContent = v; });
    $("#newsEmail").placeholder = t("news_ph");
    $("#searchInput").placeholder = t("search_ph");
    renderLangMenu(); renderNav(); startUsp(); renderSort();
    updateCounts();
    render();
    if (layer) {
      if (layer.id === "bagPanel") renderBag();
      if (layer.id === "wishPanel") renderWish();
      if (layer.id === "searchPanel") renderSearch();
      if (layer.id === "sizeModal") renderSizeGuide(sgTab);
    }
  }

  var hdr = $("#hdr");
  window.addEventListener("scroll", function () { hdr.classList.toggle("scrolled", window.scrollY > 4); }, { passive: true });

  /* ================= Listagem ================= */
  function renderSort() {
    var opts = [["rec", "sort_rec"], ["new", "sort_new"], ["asc", "sort_asc"], ["desc", "sort_desc"]];
    $("#sortSel").innerHTML = opts.map(function (o) { return '<option value="' + o[0] + '"' + (filter.sort === o[0] ? " selected" : "") + ">" + esc(t(o[1])) + "</option>"; }).join("");
  }
  $("#sortSel").addEventListener("change", function () { filter.sort = this.value; renderGrid(); });

  var CHIPS = ["all", "novidades", "calcado", "roupa", "acessorios", "promocoes"];
  function chipLabel(c) { return c === "all" ? t("filter_all") : c === "novidades" ? t("nav_novidades") : c === "promocoes" ? t("nav_promocoes") : catLabel(c); }
  function renderChips() {
    $("#chips").innerHTML = CHIPS.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (filter.cat === c) + '">' + esc(chipLabel(c)) + "</button>";
    }).join("");
    var box = $("#chips"), on = $('[aria-pressed="true"]', box);
    if (on) box.scrollLeft = Math.max(0, on.offsetLeft - box.offsetLeft - 16);
  }
  $("#chips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    filter.cat = b.getAttribute("data-cat");
    history.replaceState(null, "", filter.cat === "all" ? "#/loja" : "#/loja/" + filter.cat);
    renderChips(); renderGrid(); renderNav();
  });

  function searchIndex(p) {
    if (!p._idx || p._idxLang !== lang) {
      var parts = [pname(p), p.model, catLabel(p.cat), cname(p.colour)];
      LANGS.forEach(function (l) { parts.push(T[l.code].types[p.type], COLOURS[p.colour][l.code] || "", T[l.code]["cat_" + p.cat]); });
      p._idx = norm(parts.join(" ")); p._idxLang = lang;
    }
    return p._idx;
  }
  function matches(p, q) {
    if (!q) return true;
    var idx = searchIndex(p);
    return norm(q).split(/\s+/).filter(Boolean).every(function (w) { return idx.indexOf(w) >= 0; });
  }
  function listProducts() {
    var list = PRODUCTS.filter(function (p) {
      var c = filter.cat;
      var okCat = c === "all" || (c === "novidades" ? p.isNew : c === "promocoes" ? !!p.was : p.cat === c);
      return okCat && matches(p, filter.q);
    });
    var s = filter.sort;
    list.sort(function (a, b) {
      if (s === "asc") return a.price - b.price;
      if (s === "desc") return b.price - a.price;
      if (s === "new") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || a.rank - b.rank;
      return a.rank - b.rank;
    });
    return list;
  }

  function priceHtml(p, qty) {
    qty = qty || 1;
    if (p.was) return '<span class="now is-sale">' + money(p.price * qty) + '</span><span class="was">' + money(p.was * qty) + '</span><span class="off">−' + off(p) + "%</span>";
    return '<span class="now">' + money(p.price * qty) + "</span>";
  }
  function inWish(id) { return wish.indexOf(id) >= 0; }
  function wishBtn(p, cls) {
    var on = inWish(p.id);
    return '<button type="button" class="' + (cls || "wish-btn") + '" data-wish="' + p.id + '" aria-pressed="' + on + '" aria-label="' + esc((on ? t("wish_remove") : t("wish_add")) + ": " + pname(p)) + '">' + icon(on ? "i-heart-fill" : "i-heart") + "</button>";
  }
  function card(p) {
    var badge = p.was ? '<span class="badge sale">−' + off(p) + "%</span>" : p.isNew ? '<span class="badge">' + esc(t("badge_new")) + "</span>" : "";
    var quick = p.sizes[0] === "U"
      ? '<button type="button" class="quick-one" data-qadd="' + p.id + '" data-size="U">' + esc(t("add")) + "</button>"
      : '<p class="quick-title">' + esc(t("quick_add")) + '</p><div class="quick-sizes">' + p.sizes.map(function (s) {
        return '<button type="button" data-qadd="' + p.id + '" data-size="' + esc(s) + '" aria-label="' + esc(t("add") + " — " + pname(p) + ", " + t("size") + " " + s) + '">' + esc(s) + "</button>";
      }).join("") + "</div>";
    return '<article class="card">' +
      '<a class="card-media" href="#/p/' + p.id + '" tabindex="-1" aria-hidden="true">' + badge + '<img src="' + p.img + '" alt="" loading="lazy" decoding="async" width="680" height="680"></a>' +
      wishBtn(p) +
      '<div class="quick">' + quick + "</div>" +
      '<a class="card-body" href="#/p/' + p.id + '"><h3 class="card-name">' + esc(pname(p)) + '</h3><p class="card-meta">' + esc(cname(p.colour)) + '</p><p class="price">' + priceHtml(p) + "</p></a>" +
      "</article>";
  }
  function renderGrid() {
    var list = listProducts();
    $("#grid").innerHTML = list.length ? list.map(card).join("") :
      '<div class="empty"><p>' + esc(t("no_res") === "no_res" ? t("no_results") : t("no_results")) + '</p><a class="btn btn-secondary" href="#/loja">' + esc(t("clear")) + "</a></div>";
    $("#shopCount").textContent = list.length === 1 ? t("results1") : tf("results", { n: list.length });
    var titles = { all: t("shop_title"), novidades: t("nav_novidades"), promocoes: t("nav_promocoes"), calcado: catLabel("calcado"), roupa: catLabel("roupa"), acessorios: catLabel("acessorios") };
    $("#shopTitle").textContent = filter.q ? tf("search_for", { q: filter.q }) : titles[filter.cat];
    var note = $("#searchNote");
    if (filter.q) {
      note.hidden = false;
      note.innerHTML = '<button type="button" class="link-btn" id="clearQ">' + esc(t("clear_search")) + "</button>";
      $("#clearQ").onclick = function () { location.hash = "#/loja"; };
    } else note.hidden = true;
  }

  // Cliques nos cartões (delegação para grelha, relacionados e favoritos)
  document.addEventListener("click", function (e) {
    var w = e.target.closest("[data-wish]");
    if (w) { e.preventDefault(); toggleWish(+w.getAttribute("data-wish")); return; }
    var q = e.target.closest("[data-qadd]");
    if (q) { e.preventDefault(); addToCart(+q.getAttribute("data-qadd"), q.getAttribute("data-size"), 1, q); }
  });

  /* ================= Favoritos ================= */
  function toggleWish(id) {
    var i = wish.indexOf(id);
    if (i >= 0) wish.splice(i, 1); else wish.push(id);
    store("ls-wish2", wish);
    var on = inWish(id), p = byId(id);
    $$('[data-wish="' + id + '"]').forEach(function (b) {
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", (on ? t("wish_remove") : t("wish_add")) + ": " + pname(p));
      $("use", b).setAttribute("href", on ? "#i-heart-fill" : "#i-heart");
    });
    updateCounts(on ? "wish" : null);
    if (layer && layer.id === "wishPanel") renderWish();
    else toast(on ? t("wish_saved") : t("wish_removed"), { icon: on ? "i-heart-fill" : "i-heart" });
  }
  function renderWish() {
    $("#wishTitle").textContent = wish.length ? tf("wish_title_n", { n: wish.length }) : t("wish_title");
    if (!wish.length) {
      $("#wishBody").innerHTML = '<div class="panel-empty">' + icon("i-heart") + "<div><p><b>" + esc(t("wish_empty")) + "</b></p><p>" + esc(t("wish_empty_sub")) + '</p></div><a class="btn btn-primary" href="#/loja" data-go>' + esc(t("explore")) + "</a></div>";
      return;
    }
    $("#wishBody").innerHTML = wish.map(byId).map(function (p) {
      var action = p.sizes[0] === "U"
        ? '<button type="button" class="btn btn-secondary" style="min-height:36px;padding:0 14px;font-size:13px" data-qadd="' + p.id + '" data-size="U">' + esc(t("add")) + "</button>"
        : '<a class="btn btn-secondary" style="min-height:36px;padding:0 14px;font-size:13px" href="#/p/' + p.id + '" data-go>' + esc(t("choose_size")) + "</a>";
      return '<div class="line"><a class="line-img" href="#/p/' + p.id + '" data-go><img src="' + p.img + '" alt="" loading="lazy"></a><div>' +
        '<div class="line-top"><div><a class="line-name" href="#/p/' + p.id + '" data-go>' + esc(pname(p)) + '</a><p class="line-meta">' + esc(cname(p.colour)) + '</p></div><p class="line-price">' + money(p.price) + (p.was ? '<span class="was">' + money(p.was) + "</span>" : "") + "</p></div>" +
        '<div class="line-actions">' + action + '<button type="button" class="remove" data-wish="' + p.id + '">' + esc(t("remove")) + "</button></div></div></div>";
    }).join("");
  }
  $("#wishBtn").addEventListener("click", function () { renderWish(); openLayer($("#wishPanel"), this); });
  $("#wishBody").addEventListener("click", function (e) { if (e.target.closest("[data-go]")) closeLayer(true); });

  /* ================= Carrinho ================= */
  function cartCount() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function cartSubtotal() { return cart.reduce(function (a, l) { return a + byId(l.id).price * l.qty; }, 0); }
  function stdShipping(sub) { return sub >= FREE_FROM ? 0 : SHIP_STD; }
  function saveCart() { store("ls-cart2", cart); }

  function updateCounts(bump) {
    var n = cartCount(), bc = $("#bagCount"), wc = $("#wishCount");
    bc.textContent = n; bc.hidden = n === 0;
    wc.textContent = wish.length; wc.hidden = wish.length === 0;
    $("#bagBtn").setAttribute("aria-label", t("bag") + (n ? " (" + n + ")" : ""));
    $("#wishBtn").setAttribute("aria-label", t("wish_title") + (wish.length ? " (" + wish.length + ")" : ""));
    var el = bump === "bag" ? bc : bump === "wish" ? wc : null;
    if (el && !reduceMotion) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  }

  function addToCart(id, size, qty, from) {
    var p = byId(id); if (!p) return;
    var line = cart.filter(function (l) { return l.id === id && l.size === size; })[0];
    if (line) line.qty = Math.min(10, line.qty + qty); else cart.push({ id: id, size: size, qty: qty });
    saveCart(); updateCounts("bag");
    if (layer && layer.id === "wishPanel") { closeLayer(true); }
    toast(t("added") + " · " + pname(p) + (size !== "U" ? ", " + size : ""), { icon: "i-check", action: { label: t("view_bag"), fn: openBag } });
  }

  function shipBar(sub) {
    var left = FREE_FROM - sub;
    if (left <= 0) return '<div class="ship-bar done"><p>' + icon("i-check") + esc(t("free_ok")) + '</p><div class="track"><div class="fill" style="width:100%"></div></div></div>';
    return '<div class="ship-bar"><p>' + esc(tf("free_left", { x: money(left) })) + '</p><div class="track"><div class="fill" style="width:' + Math.round(sub / FREE_FROM * 100) + '%"></div></div></div>';
  }
  function renderBag() {
    var n = cartCount();
    $("#bagTitle").textContent = n ? tf("bag_title", { n: n }) : t("bag");
    if (!cart.length) {
      $("#bagBody").innerHTML = '<div class="panel-empty">' + icon("i-bag") + "<div><p><b>" + esc(t("bag_empty")) + "</b></p><p>" + esc(t("bag_empty_sub")) + '</p></div><div class="links">' +
        ["calcado", "roupa", "acessorios"].map(function (c) { return '<a class="btn btn-secondary" href="#/loja/' + c + '" data-go>' + esc(catLabel(c)) + "</a>"; }).join("") + "</div></div>";
      $("#bagFoot").innerHTML = "";
      return;
    }
    var sub = cartSubtotal(), ship = stdShipping(sub);
    $("#bagBody").innerHTML = shipBar(sub) + cart.map(function (l, i) {
      var p = byId(l.id);
      return '<div class="line"><a class="line-img" href="#/p/' + p.id + '" data-go><img src="' + p.img + '" alt="" loading="lazy"></a><div>' +
        '<div class="line-top"><div><a class="line-name" href="#/p/' + p.id + '" data-go>' + esc(pname(p)) + '</a><p class="line-meta">' + esc(cname(p.colour)) + " · " + esc(l.size === "U" ? t("one_size") : t("size_short") + " " + l.size) + "</p></div>" +
        '<p class="line-price">' + money(p.price * l.qty) + (p.was ? '<span class="was">' + money(p.was * l.qty) + "</span>" : "") + "</p></div>" +
        '<div class="line-actions"><div class="stepper" role="group" aria-label="' + esc(t("qty") + ": " + pname(p)) + '">' +
        '<button type="button" data-dec="' + i + '" aria-label="' + esc(t("dec")) + '"' + (l.qty <= 1 ? " disabled" : "") + ">" + icon("i-minus") + "</button>" +
        "<output aria-live=\"polite\">" + l.qty + "</output>" +
        '<button type="button" data-inc="' + i + '" aria-label="' + esc(t("inc")) + '"' + (l.qty >= 10 ? " disabled" : "") + ">" + icon("i-plus") + "</button></div>" +
        '<button type="button" class="remove" data-rm="' + i + '">' + esc(t("remove")) + "</button></div></div></div>";
    }).join("");
    $("#bagFoot").innerHTML =
      '<div class="tot"><span>' + esc(t("subtotal")) + "</span><span>" + money(sub) + "</span></div>" +
      '<div class="tot"><span>' + esc(t("shipping")) + "</span><span>" + (ship ? money(ship) : esc(t("free"))) + "</span></div>" +
      '<div class="tot grand"><span>' + esc(t("total")) + "<small>" + esc(t("vat")) + "</small></span><span>" + money(sub + ship) + "</span></div>" +
      '<a class="btn btn-primary btn-block" href="#/checkout" data-go>' + esc(t("checkout_btn")) + "</a>" +
      '<button type="button" class="btn btn-secondary btn-block" data-close>' + esc(t("continue")) + "</button>";
  }
  function openBag() { renderBag(); openLayer($("#bagPanel"), $("#bagBtn")); }
  $("#bagBtn").addEventListener("click", openBag);
  $("#bagPanel").addEventListener("click", function (e) {
    var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rm = e.target.closest("[data-rm]");
    if (inc) { var a = cart[+inc.getAttribute("data-inc")]; a.qty = Math.min(10, a.qty + 1); after(); return; }
    if (dec) { var b = cart[+dec.getAttribute("data-dec")]; b.qty = Math.max(1, b.qty - 1); after(); return; }
    if (rm) {
      var idx = +rm.getAttribute("data-rm"), removed = cart.splice(idx, 1)[0];
      after();
      toast(tf("removed", { n: pname(byId(removed.id)) }), { action: { label: t("undo"), fn: function () { cart.splice(Math.min(idx, cart.length), 0, removed); after(); } } });
      return;
    }
    if (e.target.closest("[data-go]")) closeLayer(true);
    function after() { saveCart(); updateCounts(); renderBag(); if (view === "checkout") renderCheckout(); }
  });

  /* ================= Pesquisa ================= */
  var srActive = -1, srList = [];
  function highlight(text, q) {
    var safe = esc(text); if (!q) return safe;
    var words = norm(q).split(/\s+/).filter(Boolean), n = norm(text), marks = [];
    words.forEach(function (w) { var i = n.indexOf(w); if (i >= 0) marks.push([i, i + w.length]); });
    if (!marks.length) return safe;
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = "", pos = 0;
    marks.forEach(function (m) { if (m[0] < pos) return; out += esc(text.slice(pos, m[0])) + "<mark>" + esc(text.slice(m[0], m[1])) + "</mark>"; pos = m[1]; });
    return out + esc(text.slice(pos));
  }
  function renderSearch() {
    var q = $("#searchInput").value.trim(), box = $("#searchResults");
    srActive = -1;
    if (!q) {
      srList = [];
      box.innerHTML = "<h3>" + esc(t("search_popular")) + '</h3><div class="sr-chips">' + t("search_terms").map(function (w) {
        return '<button type="button" class="chip" data-term="' + esc(w) + '">' + esc(w) + "</button>";
      }).join("") + "</div>";
      return;
    }
    srList = PRODUCTS.filter(function (p) { return matches(p, q); });
    if (!srList.length) {
      box.innerHTML = '<p class="sr-empty"><b>' + esc(tf("search_none", { q: q })) + "</b><br>" + esc(t("search_try")) + '</p><div class="sr-chips">' +
        ["calcado", "roupa", "acessorios"].map(function (c) { return '<a class="chip" style="display:inline-flex;align-items:center" href="#/loja/' + c + '" data-go>' + esc(catLabel(c)) + "</a>"; }).join("") + "</div>";
      return;
    }
    var shown = srList.slice(0, 6);
    box.innerHTML = "<h3>" + esc(t("search_products")) + '</h3><div class="sr-list" role="listbox">' + shown.map(function (p, i) {
      return '<a class="sr-item" role="option" id="sr' + i + '" href="#/p/' + p.id + '" data-go><img src="' + p.img + '" alt="" loading="lazy"><span><span class="n">' + highlight(pname(p), q) + '</span><br><span class="m">' + esc(catLabel(p.cat)) + " · " + esc(cname(p.colour)) + '</span></span><span class="p">' + money(p.price) + "</span></a>";
    }).join("") + "</div>" + (srList.length > shown.length || srList.length > 1 ? '<a class="btn btn-secondary sr-all" href="#/pesquisa/' + encodeURIComponent(q) + '" data-go>' + esc(tf("search_all", { n: srList.length })) + "</a>" : "");
  }
  $("#searchBtn").addEventListener("click", function () { renderSearch(); openLayer($("#searchPanel"), this); });
  $("#searchClose").addEventListener("click", function () { closeLayer(); });
  $("#searchInput").addEventListener("input", renderSearch);
  $("#searchInput").addEventListener("keydown", function (e) {
    var items = $$("#searchResults .sr-item");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!items.length) return;
      e.preventDefault();
      srActive = e.key === "ArrowDown" ? (srActive + 1) % items.length : (srActive - 1 + items.length) % items.length;
      items.forEach(function (it, i) { it.classList.toggle("active", i === srActive); });
      this.setAttribute("aria-activedescendant", "sr" + srActive);
    }
  });
  $("#searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var items = $$("#searchResults .sr-item"), q = $("#searchInput").value.trim();
    closeLayer(true);
    if (srActive >= 0 && items[srActive]) location.hash = items[srActive].getAttribute("href");
    else if (q) location.hash = "#/pesquisa/" + encodeURIComponent(q);
  });
  $("#searchResults").addEventListener("click", function (e) {
    var term = e.target.closest("[data-term]");
    if (term) { $("#searchInput").value = term.getAttribute("data-term"); renderSearch(); $("#searchInput").focus(); return; }
    if (e.target.closest("[data-go]")) closeLayer(true);
  });

  /* ================= Guia de tamanhos ================= */
  var sgTab = "shoes";
  function renderSizeGuide(tab) {
    sgTab = tab;
    var shoes = [[36, "23,0"], [37, "23,7"], [38, "24,3"], [39, "25,0"], [40, "25,7"], [41, "26,3"], [42, "27,0"], [43, "27,7"], [44, "28,3"], [45, "29,0"]];
    var clothes = [["XS", "82–86", "66–70"], ["S", "86–92", "70–76"], ["M", "92–98", "76–82"], ["L", "98–104", "82–88"], ["XL", "104–110", "88–94"]];
    var dec = function (s) { return lang === "en" ? s.replace(",", ".") : s; };
    var table = tab === "shoes"
      ? '<table class="sg-table"><thead><tr><th>' + esc(t("sg_eu")) + "</th><th>" + esc(t("sg_foot")) + "</th></tr></thead><tbody>" + shoes.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + dec(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>"
      : '<table class="sg-table"><thead><tr><th>' + esc(t("sg_size")) + "</th><th>" + esc(t("sg_chest")) + "</th><th>" + esc(t("sg_waist")) + "</th></tr></thead><tbody>" + clothes.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td></tr>"; }).join("") + "</tbody></table>";
    $("#sgBody").innerHTML = '<div class="tabs" role="tablist">' +
      '<button type="button" role="tab" data-sg="shoes" aria-selected="' + (tab === "shoes") + '">' + esc(t("sg_shoes")) + "</button>" +
      '<button type="button" role="tab" data-sg="clothes" aria-selected="' + (tab === "clothes") + '">' + esc(t("sg_clothes")) + "</button></div>" +
      table + '<p class="sg-tip">' + icon("i-info") + "<span>" + esc(t(tab === "shoes" ? "sg_tip_shoes" : "sg_tip_clothes")) + "</span></p>";
  }
  function openSizeGuide(tab, opener) { renderSizeGuide(tab || "shoes"); $("#sgTitle").textContent = t("sg_title"); openLayer($("#sizeModal"), opener); }
  $("#sgBody").addEventListener("click", function (e) { var b = e.target.closest("[data-sg]"); if (b) { renderSizeGuide(b.getAttribute("data-sg")); $('[data-sg="' + sgTab + '"]').focus(); } });

  /* ================= Datas de entrega ================= */
  function addBusinessDays(d, n) { var x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w !== 0 && w !== 6) n--; } return x; }
  function deliveryRange(a, b) {
    var f = new Intl.DateTimeFormat(L().locale, { weekday: "short", day: "numeric", month: "short" });
    var now = new Date();
    return f.format(addBusinessDays(now, a)) + (b ? " – " + f.format(addBusinessDays(now, b)) : "");
  }

  /* ================= Página de produto ================= */
  var stickyObs = null;
  function renderProduct() {
    var p = byId(pdp.id), el = $("#view-product");
    if (!p) { location.hash = "#/"; return; }
    var one = p.sizes[0] === "U";
    if (one) pdp.size = "U";
    document.title = pname(p) + " · La Salvezza";
    var sizes = one ? '<p class="colour-row"><b>' + esc(t("size")) + ":</b> " + esc(t("one_size")) + "</p>" :
      '<div><div class="opt-head"><span id="sizeLbl"><b>' + esc(t("size")) + ':</b> <span id="sizeVal">' + (pdp.size ? esc(pdp.size) : esc(t("select_size"))) + "</span></span>" +
      '<button type="button" class="link-btn" id="openSg">' + icon("i-ruler") + esc(t("size_guide")) + "</button></div>" +
      '<div class="size-grid" id="sizeGrid" role="radiogroup" aria-labelledby="sizeLbl">' + p.sizes.map(function (s) {
        return '<button type="button" role="radio" aria-checked="' + (pdp.size === s) + '" data-size="' + esc(s) + '">' + esc(s) + "</button>";
      }).join("") + '</div><p class="size-err" id="sizeErr" hidden role="alert">' + icon("i-info") + esc(t("select_size")) + "</p></div>";
    var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; });
    if (related.length < 4) related = related.concat(PRODUCTS.filter(function (x) { return x.cat !== p.cat; }));
    related = related.slice(0, 4);
    var m = t("mat")[p.mat];
    el.innerHTML =
      '<div class="container pdp">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">' + esc(t("home")) + "</a>" + icon("i-chev-right") + '<a href="#/loja/' + p.cat + '">' + esc(catLabel(p.cat)) + "</a>" + icon("i-chev-right") + '<span aria-current="page">' + esc(pname(p)) + "</span></nav>" +
      '<div class="pdp-grid">' +
      '<div class="pdp-media">' + (p.was ? '<span class="badge sale">−' + off(p) + "%</span>" : p.isNew ? '<span class="badge">' + esc(t("badge_new")) + "</span>" : "") + '<img src="' + p.img + '" alt="' + esc(pname(p) + ", " + cname(p.colour)) + '" width="680" height="680"></div>' +
      '<div class="pdp-info">' +
      "<div><h1>" + esc(pname(p)) + '</h1><p class="price">' + priceHtml(p) + '</p><p class="vat-note">' + esc(t("vat")) + "</p></div>" +
      '<p class="colour-row"><span class="colour-dot" style="background:' + COLOURS[p.colour].hex + '"></span><span><b>' + esc(t("colour")) + ":</b> " + esc(cname(p.colour)) + "</span></p>" +
      sizes +
      '<div class="buy-row" id="buyRow"><button type="button" class="btn btn-primary" id="addBtn">' + icon("i-bag") + esc(t("add_to_bag")) + "</button>" + wishBtn(p, "wish-lg") + "</div>" +
      '<div class="perks"><div>' + icon("i-truck") + "<span>" + esc(t("delivery")) + ": <b>" + esc(deliveryRange(2, 4)) + "</b><br>" + esc(t("delivery_free")) + "</span></div><div>" + icon("i-return") + "<span>" + esc(t("returns_note")) + "</span></div></div>" +
      '<div class="acc">' +
      "<details open><summary>" + esc(t("acc_desc")) + icon("i-chev-down") + '</summary><div class="acc-body"><p>' + esc(t("desc_" + p.cat)) + "</p></div></details>" +
      "<details><summary>" + esc(t("acc_mat")) + icon("i-chev-down") + '</summary><div class="acc-body"><p><b>' + esc(t("mat_label")) + ":</b> " + esc(m[0]) + "</p><p><b>" + esc(t("care_label")) + ":</b> " + esc(m[1]) + "</p></div></details>" +
      "<details><summary>" + esc(t("acc_ship")) + icon("i-chev-down") + '</summary><div class="acc-body"><p>' + esc(t("ship_text")) + '</p><p><a class="link-btn" href="#/ajuda/envios">' + esc(t("help_ship_t")) + '</a> · <a class="link-btn" href="#/ajuda/trocas">' + esc(t("help_ret_t")) + "</a></p></div></details>" +
      "</div></div></div>" +
      '<section class="related"><h2 class="sec-title">' + esc(t("related")) + '</h2><div class="grid">' + related.map(card).join("") + "</div></section>" +
      "</div>" +
      '<div class="sticky-buy" id="stickyBuy" aria-hidden="true"><div class="sb-info"><p class="sb-name">' + esc(pname(p)) + '</p><p class="sb-price">' + money(p.price) + (pdp.size && !one ? " · " + esc(pdp.size) : "") + '</p></div><button type="button" class="btn btn-primary" id="stickyAdd" tabindex="-1">' + esc(t("add_to_bag")) + "</button></div>";

    var grid = $("#sizeGrid");
    if (grid) {
      grid.addEventListener("click", function (e) { var b = e.target.closest("[data-size]"); if (b) selectSize(b.getAttribute("data-size")); });
      grid.addEventListener("keydown", function (e) {
        if (["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].indexOf(e.key) < 0) return;
        e.preventDefault();
        var bs = $$("button", grid), i = bs.indexOf(document.activeElement);
        i = (e.key === "ArrowRight" || e.key === "ArrowDown") ? (i + 1) % bs.length : (i - 1 + bs.length) % bs.length;
        bs[i].focus(); selectSize(bs[i].getAttribute("data-size"));
      });
      $("#openSg").addEventListener("click", function () { openSizeGuide(p.cat === "calcado" ? "shoes" : "clothes", this); });
    }
    $("#addBtn").addEventListener("click", tryAdd);
    $("#stickyAdd").addEventListener("click", tryAdd);

    if (stickyObs) stickyObs.disconnect();
    if ("IntersectionObserver" in window) {
      stickyObs = new IntersectionObserver(function (es) {
        var sb = $("#stickyBuy"); if (!sb) return;
        var show = !es[0].isIntersecting && es[0].boundingClientRect.top < 0;
        sb.classList.toggle("show", show); sb.setAttribute("aria-hidden", String(!show));
        $("#stickyAdd").tabIndex = show ? 0 : -1;
      });
      stickyObs.observe($("#buyRow"));
    }
  }
  function selectSize(s) {
    pdp.size = s;
    $$("#sizeGrid [data-size]").forEach(function (b) { var on = b.getAttribute("data-size") === s; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
    $("#sizeVal").textContent = s;
    $("#sizeGrid").classList.remove("need"); $("#sizeErr").hidden = true;
    var sp = $("#stickyBuy .sb-price"); if (sp) sp.textContent = money(byId(pdp.id).price) + " · " + s;
  }
  function tryAdd() {
    if (!pdp.size) {
      var g = $("#sizeGrid");
      g.classList.add("need"); $("#sizeErr").hidden = false;
      g.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      var first = $("button", g); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 300);
      return;
    }
    addToCart(pdp.id, pdp.size, 1);
  }

  /* ================= Checkout ================= */
  var COUNTRIES = ["PT", "ES", "FR", "DE", "IT", "BE", "NL", "LU", "IE", "AT"];
  var ZIP = { PT: [/^\d{4}-\d{3}$/, "4590-506"], ES: [/^\d{5}$/, "28013"], FR: [/^\d{5}$/, "75001"], DE: [/^\d{5}$/, "10115"], IT: [/^\d{5}$/, "00184"], BE: [/^\d{4}$/, "1000"], NL: [/^\d{4}\s?[A-Za-z]{2}$/, "1011 AB"], LU: [/^\d{4}$/, "1009"], IE: [/^[A-Za-z0-9]{3}\s?[A-Za-z0-9]{4}$/, "D02 X285"], AT: [/^\d{4}$/, "1010"] };
  function countryName(c) { try { return new Intl.DisplayNames([L().locale], { type: "region" }).of(c); } catch (e) { return c; } }
  function payOptions() { return co.country === "PT" ? ["mbway", "mb", "card", "paypal"] : ["card", "paypal"]; }
  function shipCost() { var sub = cartSubtotal(); return co.ship === "exp" ? SHIP_EXP : stdShipping(sub); }
  function validNif(v) {
    if (!/^\d{9}$/.test(v)) return false;
    var s = 0; for (var i = 0; i < 8; i++) s += (+v[i]) * (9 - i);
    var c = 11 - (s % 11); if (c >= 10) c = 0;
    return c === +v[8];
  }
  var touched = {};
  function fieldError(name) {
    var v = (co[name] || "").trim();
    switch (name) {
      case "email": return !v ? t("err_required") : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : t("err_email");
      case "phone":
        var d = v.replace(/[\s().-]/g, "");
        if (!d) return t("err_required");
        if (co.country === "PT") return /^(\+?351|00351)?9[1236]\d{7}$/.test(d) ? "" : t("err_phone");
        return /^\+?\d{8,15}$/.test(d) ? "" : t("err_phone");
      case "first": case "last": case "addr": case "city": return v ? "" : t("err_required");
      case "zip": var z = ZIP[co.country]; return !v ? t("err_required") : z[0].test(v) ? "" : tf("err_zip", { e: z[1] });
      case "nif": return !v || validNif(v.replace(/\s/g, "")) ? "" : t("err_nif");
    }
    return "";
  }
  var FIELDS = ["email", "phone", "first", "last", "addr", "zip", "city", "nif"];
  function field(name, label, opts) {
    opts = opts || {};
    var err = touched[name] ? fieldError(name) : "";
    return '<div class="field"' + (opts.span ? ' style="grid-column:1/-1"' : "") + '><label for="f-' + name + '">' + esc(label) + (opts.optional ? ' <span class="opt">' + esc(t("optional")) + "</span>" : "") + "</label>" +
      '<input id="f-' + name + '" name="' + name + '" value="' + esc(co[name] || "") + '"' + (opts.type ? ' type="' + opts.type + '"' : "") + (opts.ac ? ' autocomplete="' + opts.ac + '"' : "") + (opts.im ? ' inputmode="' + opts.im + '"' : "") +
      (err ? ' aria-invalid="true"' : "") + ' aria-describedby="e-' + name + (opts.hint ? " h-" + name : "") + '">' +
      (opts.hint ? '<p class="hint" id="h-' + name + '">' + esc(opts.hint) + "</p>" : "") +
      '<p class="err" id="e-' + name + '"' + (err ? "" : " hidden") + ">" + icon("i-info") + "<span>" + esc(err) + "</span></p></div>";
  }
  function summaryHtml(lines, sub, ship, collapsible) {
    var total = sub + ship;
    return '<aside class="summary' + (collapsible ? " collapsed" : "") + '" id="summary"><div class="summary-head"><h2>' + esc(t("summary")) + "</h2>" +
      (collapsible ? '<button type="button" class="summary-toggle" id="sumToggle" aria-expanded="false">' + money(total) + icon("i-chev-down") + "</button>" : "") + "</div>" +
      '<div class="summary-items">' + lines.map(function (l) {
        var p = byId(l.id);
        return '<div class="s-item"><div class="img"><img src="' + p.img + '" alt=""><span class="q">' + l.qty + '</span></div><div><p class="n">' + esc(pname(p)) + '</p><p class="m">' + esc(cname(p.colour)) + " · " + esc(sizeLabel(l.size)) + '</p></div><p class="p">' + money(p.price * l.qty) + "</p></div>";
      }).join("") + "</div>" +
      '<div class="summary-lines"><div class="tot"><span>' + esc(t("subtotal")) + "</span><span>" + money(sub) + '</span></div><div class="tot"><span>' + esc(t("shipping")) + "</span><span>" + (ship ? money(ship) : esc(t("free"))) + "</span></div>" +
      '<div class="tot grand"><span>' + esc(t("total")) + "<small>" + esc(t("vat")) + "</small></span><span>" + money(total) + "</span></div></div></aside>";
  }
  function readCheckoutForm() {
    var f = $("#coForm"); if (!f) return;
    $$("input[name], select[name]", f).forEach(function (i) { if (i.type === "radio") { if (i.checked) co[i.name] = i.value; } else co[i.name] = i.value; });
    store("ls-co", { country: co.country, ship: co.ship, pay: co.pay });
  }
  function renderCheckout(focusErr) {
    var el = $("#view-checkout");
    document.title = t("co_title") + " · La Salvezza";
    if (!cart.length) {
      el.innerHTML = '<div class="container co"><div class="panel-empty">' + icon("i-bag") + "<p><b>" + esc(t("co_empty")) + '</b></p><a class="btn btn-primary" href="#/loja">' + esc(t("explore")) + "</a></div></div>";
      return;
    }
    if (payOptions().indexOf(co.pay) < 0) co.pay = payOptions()[0];
    var sub = cartSubtotal(), ship = shipCost(), stdFree = stdShipping(sub) === 0;
    var radio = function (group, val, title, sub2, price) {
      return '<label class="radio"><input type="radio" name="' + group + '" value="' + val + '"' + (co[group] === val ? " checked" : "") + '><span class="r-main">' + esc(title) + '<span class="r-sub">' + esc(sub2) + "</span></span>" + (price !== undefined ? '<span class="r-price">' + price + "</span>" : "") + "</label>";
    };
    var payLabels = { mbway: ["pay_mbway", "pay_mbway_d"], mb: ["pay_mb", "pay_mb_d"], card: ["pay_card", "pay_card_d"], paypal: ["pay_paypal", "pay_paypal_d"] };
    el.innerHTML =
      '<div class="container co">' +
      '<div class="co-top"><h1>' + esc(t("co_title")) + '</h1><button type="button" class="back-link" id="coBack">' + icon("i-arrow-left") + esc(t("back_bag")) + "</button></div>" +
      '<p class="demo-note" role="note">' + icon("i-info") + "<span>" + esc(t("co_demo")) + "</span></p>" +
      '<div class="co-grid">' +
      '<form class="co-form" id="coForm" novalidate>' +
      '<section class="co-sec"><h2><span class="n">1</span>' + esc(t("co_contact")) + '</h2><div class="fields">' +
      field("email", t("f_email"), { type: "email", ac: "email", im: "email" }) +
      field("phone", t("f_phone"), { type: "tel", ac: "tel", im: "tel", hint: co.pay === "mbway" ? t("phone_hint_mbway") : t("phone_hint") }) +
      "</div></section>" +
      '<section class="co-sec"><h2><span class="n">2</span>' + esc(t("co_delivery")) + '</h2><div class="fields two">' +
      '<div class="field" style="grid-column:1/-1"><label for="f-country">' + esc(t("f_country")) + '</label><div class="select-wrap"><select id="f-country" name="country" autocomplete="country">' +
      COUNTRIES.map(function (c) { return '<option value="' + c + '"' + (co.country === c ? " selected" : "") + ">" + esc(countryName(c)) + "</option>"; }).join("") + "</select>" + icon("i-chev-down") + "</div></div>" +
      field("first", t("f_first"), { ac: "given-name" }) + field("last", t("f_last"), { ac: "family-name" }) +
      field("addr", t("f_addr"), { ac: "address-line1", span: true }) +
      '<div class="field" style="grid-column:1/-1"><label for="f-addr2">' + esc(t("f_addr2")) + ' <span class="opt">' + esc(t("optional")) + '</span></label><input id="f-addr2" name="addr2" autocomplete="address-line2" value="' + esc(co.addr2 || "") + '"></div>' +
      field("zip", t("f_zip"), { ac: "postal-code", im: co.country === "PT" || co.country === "ES" ? "numeric" : "" }) + field("city", t("f_city"), { ac: "address-level2" }) +
      (co.country === "PT" ? field("nif", t("f_nif"), { optional: true, im: "numeric", span: true }) : "") +
      "</div></section>" +
      '<section class="co-sec"><h2><span class="n">3</span>' + esc(t("co_method")) + '</h2><div class="radios">' +
      radio("ship", "std", t("ship_std"), t("ship_std_d") + " · " + deliveryRange(2, 4), stdFree ? esc(t("free")) : money(SHIP_STD)) +
      radio("ship", "exp", t("ship_exp"), t("ship_exp_d") + " · " + deliveryRange(1), money(SHIP_EXP)) +
      "</div></section>" +
      '<section class="co-sec"><h2><span class="n">4</span>' + esc(t("co_payment")) + '</h2><div class="radios">' +
      payOptions().map(function (k) { return radio("pay", k, t(payLabels[k][0]), t(payLabels[k][1])); }).join("") +
      "</div></section>" +
      '<div><p class="form-err" id="formErr" role="alert" hidden>' + icon("i-info") + esc(t("err_fix")) + "</p>" +
      '<button type="submit" class="btn btn-primary btn-block" style="min-height:54px;font-size:15px;margin-top:10px">' + icon("i-lock") + esc(tf("place", { x: money(sub + ship) })) + "</button>" +
      '<p class="co-legal" style="margin-top:10px">' + esc(t("co_legal")) + "</p></div>" +
      "</form>" +
      summaryHtml(cart, sub, ship, true) +
      "</div></div>";

    var form = $("#coForm");
    form.addEventListener("input", function (e) {
      var i = e.target; if (!i.name || i.type === "radio") return;
      if (i.name === "zip" && co.country === "PT") {
        var dg = i.value.replace(/\D/g, "").slice(0, 7);
        if (dg.length > 4) i.value = dg.slice(0, 4) + "-" + dg.slice(4);
      }
      co[i.name] = i.value;
      if (touched[i.name]) showFieldErr(i.name);
    });
    form.addEventListener("focusout", function (e) { var i = e.target; if (i.name && FIELDS.indexOf(i.name) >= 0 && i.value.trim()) { touched[i.name] = true; showFieldErr(i.name); } });
    form.addEventListener("change", function (e) {
      var i = e.target;
      if (i.name === "country") { co.country = i.value; touched.zip = touched.zip && !!co.zip; readCheckoutForm(); renderCheckout(); $("#f-country").focus(); return; }
      if (i.name === "ship" || i.name === "pay") { readCheckoutForm(); var y = window.scrollY; renderCheckout(); window.scrollTo(0, y); var r = $('input[name="' + i.name + '"][value="' + i.value + '"]'); if (r) r.focus({ preventScroll: true }); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); readCheckoutForm();
      var bad = FIELDS.filter(function (n) { if (n === "nif" && co.country !== "PT") return false; touched[n] = true; return !!fieldError(n); });
      FIELDS.forEach(function (n) { if (n !== "nif" || co.country === "PT") showFieldErr(n); });
      if (bad.length) { $("#formErr").hidden = false; var f = $("#f-" + bad[0]); f.focus(); f.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" }); return; }
      lastOrder = { id: "LS-" + String(Math.floor(100000 + Math.random() * 900000)), lines: cart.slice(), sub: cartSubtotal(), ship: shipCost() };
      cart = []; saveCart(); updateCounts(); touched = {};
      location.hash = "#/encomenda";
    });
    $("#coBack").addEventListener("click", openBag);
    var tg = $("#sumToggle");
    if (tg) tg.addEventListener("click", function () { var s = $("#summary"), c = s.classList.toggle("collapsed"); this.setAttribute("aria-expanded", String(!c)); });
  }
  function showFieldErr(name) {
    var i = $("#f-" + name), p = $("#e-" + name); if (!i || !p) return;
    var err = fieldError(name);
    i.setAttribute("aria-invalid", err ? "true" : "false");
    p.hidden = !err; $("span", p).textContent = err;
    if (!$$("[aria-invalid='true']", $("#coForm")).length) $("#formErr").hidden = true;
  }
  function renderDone() {
    var el = $("#view-checkout");
    if (!lastOrder) { location.hash = "#/"; return; }
    document.title = t("ok_title") + " · La Salvezza";
    el.innerHTML = '<div class="container"><div class="done"><span class="tick">' + icon("i-check") + "</span><h1>" + esc(t("ok_title")) + "</h1><p><b>" + esc(tf("ok_text", { id: lastOrder.id })) + "</b></p>" +
      '<p class="demo-note" style="text-align:left;margin:0">' + icon("i-info") + "<span>" + esc(t("ok_demo")) + "</span></p>" +
      summaryHtml(lastOrder.lines, lastOrder.sub, lastOrder.ship, false) +
      '<a class="btn btn-primary" href="#/loja">' + esc(t("ok_cta")) + "</a></div></div>";
  }

  /* ================= Ajuda ================= */
  var HELP = [["envios", "help_ship_t", "help_ship_p"], ["trocas", "help_ret_t", "help_ret_p"], ["tamanhos", "help_size_t", "help_size_p"], ["contactos", "help_contact_t", "help_contact_p"]];
  function renderHelp(sec) {
    document.title = t("help_title") + " · La Salvezza";
    $("#view-help").innerHTML = '<div class="container help"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">' + esc(t("home")) + "</a>" + icon("i-chev-right") + '<span aria-current="page">' + esc(t("help_title")) + "</span></nav>" +
      "<h1>" + esc(t("help_title")) + '</h1><div class="help-nav">' + HELP.map(function (h) { return '<a class="chip" style="display:inline-flex;align-items:center" href="#/ajuda/' + h[0] + '">' + esc(t(h[1])) + "</a>"; }).join("") + "</div>" +
      HELP.map(function (h) {
        return '<section class="help-sec" id="help-' + h[0] + '"><h2>' + esc(t(h[1])) + "</h2>" + t(h[2]).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
          (h[0] === "tamanhos" ? '<button type="button" class="btn btn-secondary" id="helpSg">' + icon("i-ruler") + esc(t("help_size_btn")) + "</button>" : "") + "</section>";
      }).join("") + "</div>";
    $("#helpSg").addEventListener("click", function () { openSizeGuide("shoes", this); });
    if (sec) { var target = $("#help-" + sec); if (target) setTimeout(function () { target.scrollIntoView({ behavior: "auto" }); }, 0); }
  }

  /* ================= Router ================= */
  function showView(name) {
    view = name;
    ["home", "product", "checkout", "help"].forEach(function (v) { $("#view-" + v).hidden = v !== name; });
    if (name !== "product") { var sb = $("#stickyBuy"); if (sb) sb.classList.remove("show"); if (stickyObs) stickyObs.disconnect(); }
  }
  var lastRoute = "";
  function render() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, "")), parts = h.split("/");
    var key = parts[0], routeChanged = h !== lastRoute;
    lastRoute = h;
    if (key === "p") {
      var id = +parts[1];
      if (routeChanged || pdp.id !== id) { pdp = { id: id, size: null }; }
      showView("product"); renderProduct();
      if (routeChanged) window.scrollTo(0, 0);
    } else if (key === "checkout") {
      showView("checkout"); renderCheckout(); if (routeChanged) window.scrollTo(0, 0);
    } else if (key === "encomenda") {
      showView("checkout"); renderDone(); if (routeChanged) window.scrollTo(0, 0);
    } else if (key === "ajuda") {
      showView("help"); renderHelp(routeChanged ? parts[1] : null); if (routeChanged && !parts[1]) window.scrollTo(0, 0);
    } else {
      document.title = "La Salvezza · " + (lang === "en" ? "Footwear and clothing made in Portugal" : lang === "es" ? "Calzado y ropa hechos en Portugal" : lang === "pt-BR" ? "Calçados e roupas feitos em Portugal" : "Calçado e roupa feitos em Portugal");
      var wasHome = view === "home";
      showView("home");
      if (key === "loja") { filter.cat = CHIPS.indexOf(parts[1]) >= 0 ? parts[1] : "all"; filter.q = ""; }
      else if (key === "pesquisa") { filter.cat = "all"; filter.q = parts.slice(1).join("/"); }
      else if (routeChanged) { filter.cat = "all"; filter.q = ""; }
      renderChips(); renderGrid();
      if (routeChanged) {
        if (key === "loja" || key === "pesquisa") {
          var shop = $("#shop");
          var go = function () { shop.scrollIntoView({ behavior: "auto" }); };
          wasHome ? go() : requestAnimationFrame(go);
        } else window.scrollTo(0, 0);
      }
    }
    renderNav();
  }
  window.addEventListener("hashchange", function () { if (layer) closeLayer(true); render(); });

  /* ================= Diversos ================= */
  $(".skip").addEventListener("click", function (e) { e.preventDefault(); $("#main").focus(); });
  $("#year").textContent = new Date().getFullYear();
  $("#copyNif").addEventListener("click", function () {
    var done = function () { toast(t("nif_copied"), { icon: "i-check" }); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("517764849").then(done, done); else done();
  });
  $("#newsForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var i = $("#newsEmail"), m = $("#newsMsg"), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim());
    i.setAttribute("aria-invalid", ok ? "false" : "true");
    m.className = "news-msg " + (ok ? "ok" : "err");
    m.textContent = ok ? t("news_ok") : t("news_err");
    if (ok) i.value = ""; else i.focus();
  });
  $("#newsEmail").addEventListener("input", function () {
    if (this.getAttribute("aria-invalid") === "true") { this.setAttribute("aria-invalid", "false"); var m = $("#newsMsg"); m.className = "news-msg"; m.textContent = t("news_note"); }
  });

  applyLang();
})();
