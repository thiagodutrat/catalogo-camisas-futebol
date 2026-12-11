const BADGES = ["Mais Vendida", "Lançamento", "Oferta", "Novidade", "Esgotado"];

  const CATEGORIES = [
      { id: "all", label: "Todas", icon: "shirt" },
      { id: "bestseller", label: "Mais Vendidas", icon: "flame" },
      { id: "lancamentos", label: "Lançamentos", icon: "sparkles" },
      { id: "ofertas", label: "Ofertas", icon: "tag" },

      { id: "brasileirao", label: "Brasileirão", icon: "trophy" },
      { id: "premier_league", label: "Premier League", icon: "shield" },
      { id: "la_liga", label: "La Liga", icon: "shield" },
      { id: "serie_a", label: "Serie A", icon: "shield" },
      { id: "bundesliga", label: "Bundesliga", icon: "shield" },
      { id: "ligue_1", label: "Ligue 1", icon: "shield" },
      { id: "saudi_league", label: "Saudi Pro League", icon: "shield" },
      { id: "mls", label: "MLS", icon: "shield" },
      { id: "national", label: "Seleções", icon: "flag" },
      { id: "women", label: "Feminina", icon: "user" },
      { id: "kids", label: "Infantil", icon: "baby" },
      { id: "retro", label: "Retrô", icon: "history" },
      { id: "basketball", label: "Basquete", icon: "dribbble" },
      { id: "other", label: "Outros", icon: "plus-circle" }
  ];

  const THEMES = {
      carbon: {
          id: "carbon",
          name: "Estádio Carbono",
          isDark: true,
          bg: "linear-gradient(135deg, #090d16, #111827)",
          accent: "#10b981",
          panelBg: "rgba(17, 24, 39, 0.75)",
          panelBorder: "rgba(255, 255, 255, 0.08)",
          cardBg: "rgba(17, 24, 39, 0.5)",
          cardBorder: "rgba(255, 255, 255, 0.06)",
          textMain: "#f8fafc",
          textMuted: "#94a3b8"
      },
      emerald: {
          id: "emerald",
          name: "Gramado Verde",
          isDark: true,
          bg: "linear-gradient(135deg, #062f17, #0b4f28)",
          accent: "#facc15",
          panelBg: "rgba(6, 47, 23, 0.8)",
          panelBorder: "rgba(255, 255, 255, 0.08)",
          cardBg: "rgba(11, 79, 40, 0.5)",
          cardBorder: "rgba(255, 255, 255, 0.06)",
          textMain: "#f8fafc",
          textMuted: "#a7f3d0"
      },
      cream: {
          id: "cream",
          name: "Arena Clean",
          isDark: false,
          bg: "linear-gradient(135deg, #fdfbf7, #f3ede2)",
          accent: "#d97706",
          panelBg: "rgba(255, 255, 255, 0.85)",
          panelBorder: "rgba(0, 0, 0, 0.06)",
          cardBg: "rgba(255, 255, 255, 0.95)",
          cardBorder: "rgba(0, 0, 0, 0.05)",
          textMain: "#1c1917",
          textMuted: "#78716c"
      },
      ocean: {
          id: "ocean",
          name: "Tricolor Azul",
          isDark: true,
          bg: "linear-gradient(135deg, #0b1a30, #1e3a8a)",
          accent: "#38bdf8",
          panelBg: "rgba(15, 23, 42, 0.8)",
          panelBorder: "rgba(255, 255, 255, 0.08)",
          cardBg: "rgba(30, 41, 59, 0.5)",
          cardBorder: "rgba(255, 255, 255, 0.06)",
          textMain: "#f8fafc",
          textMuted: "#cbd5e1"
      },
      gold: {
          id: "gold",
          name: "Copa de Ouro",
          isDark: true,
          bg: "linear-gradient(135deg, #1c1917, #0c0a09)",
          accent: "#facc15",
          panelBg: "rgba(28, 25, 23, 0.8)",
          panelBorder: "rgba(255, 255, 255, 0.08)",
          cardBg: "rgba(41, 37, 36, 0.5)",
          cardBorder: "rgba(255, 255, 255, 0.06)",
          textMain: "#f5f5f4",
          textMuted: "#a8a29e"
      }
  };

  const TRANSLATIONS = {
      pt: {
          all: "Todas",
          bestseller: "Mais Vendidas",
          lancamentos: "Lançamentos",
          flamengo: "Flamengo",
          vasco: "Vasco",
          fluminense: "Fluminense",
          botafogo: "Botafogo",
          brasileirao: "Brasileirão",
          premier_league: "Premier League",
          la_liga: "La Liga",
          serie_a: "Serie A",
          bundesliga: "Bundesliga",
          ligue_1: "Ligue 1",
          saudi_league: "Saudi Pro League",
          mls: "MLS",
          national: "Seleções",
          women: "Feminina",
          kids: "Infantil",
          retro: "Retrô",
          basketball: "Basquete",
          other: "Outros",
          trustSecure: "Compra 100% Segura",
          trustShipping: "Envio para todo o Brasil",
          trustQuality: "Qualidade Garantida",
          searchPlaceholder: "Buscar por time, modelo...",
          displaying: "Exibindo",
          models: "modelo",
          modelsPlural: "modelos",
          editModeTip: " · <span style='color:var(--accent)'>Clique em um card para editar ou excluir</span>",
          sizesLabel: "Tamanhos",
          newShirt: "Nova Camisa",
          editModeBtn: "Modo Edição",
          editModeBtnOn: "Modo Edição ON",
          profileBtn: "Perfil da Loja",
          customizeBtn: "Personalizar",
          shareBtn: "Copiar Link do Cliente",
          footerText: "modelos de camisas de futebol disponíveis",
          footerLove: "Desenvolvido com ❤️",
          trustFooter: "🛡️ Catálogo Verificado & Seguro · 🚚 Envios Garantidos com Rastreamento · 💬 Suporte via WhatsApp",
          waBtn: "Falar no WhatsApp",
          detailTitle: "Detalhes do Produto",
          sizeTitle: "Escolha o Tamanho:",
          sizeSelected: "Selecionado",
          sizeRequired: "Obrigatório",
          sizeGuide: "Tabela de Medidas (Guia de Tamanhos)",
          waOrder: "Pedir pelo WhatsApp",
          secureGuarantee: "Compra segura garantida",
          tam: "Tam",
          width: "Largura",
          height: "Comprimento",
          weightMin: "Peso Mín",
          weightMax: "Peso Máx",
          sizingNote: "* As dimensões podem ter uma variação média de até 2 cm.",
          alertSize: "Por favor, selecione um tamanho antes de finalizar o pedido!",
          orderMessage: "Olá! Gostaria de fazer o pedido da camisa:\n\n👕 *{team}* ({type})\n📏 Tamanho selecionado: *{size}*\n💰 Preço: *{price}*\n\nComo finalizo o pedido e o pagamento?",
          badgeBestseller: "Mais Vendida",
          badgeNew: "Lançamento",
          badgeOffer: "Oferta",
          badgeNovelty: "Novidade",
          edit: "Editar",
          delete: "Excluir",
          addToCartBtn: "Adicionar à Sacola",
          buyNowBtn: "Comprar Agora",
          cartTitle: "Sacola de Pedidos",
          cartCheckoutBtn: "Finalizar Pedido pelo WhatsApp",
          cartEmpty: "Sua sacola está vazia. Adicione camisas para iniciar um pedido!",
          cartSubtotal: "Subtotal",
          cartItemsLabel: "Itens na Sacola",
          downloadBtn: "Baixar Catálogo (HTML)",
          outOfStockLabel: "Esgotado",
          unavailableLabel: "Indisponível",
          alertOutOfStock: "Este produto está esgotado no momento.",
          storeInfoTitle: "Informações da Loja (frete, pagamento e prazo)",
          infoPayment: "Formas de pagamento",
          infoShipping: "Frete e envio",
          infoDelivery: "Prazo de entrega",
          infoPrices: "Preços e descontos",
          infoExtra: "Outras informações",
          shareShirtBtn: "Compartilhar esta camisa",
          shareShirtOk: "✅ Link da camisa copiado! Cole no WhatsApp ou no status."
      },
      en: {
          all: "All",
          bestseller: "Best Sellers",
          lancamentos: "New Arrivals",
          flamengo: "Flamengo",
          vasco: "Vasco",
          fluminense: "Fluminense",
          botafogo: "Botafogo",
          brasileirao: "Brasileirão",
          premier_league: "Premier League",
          la_liga: "La Liga",
          serie_a: "Serie A",
          bundesliga: "Bundesliga",
          ligue_1: "Ligue 1",
          saudi_league: "Saudi Pro League",
          mls: "MLS",
          national: "National Teams",
          women: "Women",
          kids: "Kids",
          retro: "Retro",
          basketball: "Basketball",
          other: "Others",
          trustSecure: "100% Secure Purchase",
          trustShipping: "Shipping Across Brazil",
          trustQuality: "Quality Guarantee",
          searchPlaceholder: "Search by team, model...",
          displaying: "Showing",
          models: "model",
          modelsPlural: "models",
          editModeTip: " · <span style='color:var(--accent)'>Click on a card to edit or delete</span>",
          sizesLabel: "Sizes",
          newShirt: "New Jersey",
          editModeBtn: "Edit Mode",
          editModeBtnOn: "Edit Mode ON",
          profileBtn: "Store Profile",
          customizeBtn: "Customize",
          shareBtn: "Copy Client Link",
          footerText: "football jerseys available",
          footerLove: "Developed with ❤️",
          trustFooter: "🛡️ Verified & Secure Catalog · 🚀 Guaranteed Shipping with Tracking · 💬 Direct WhatsApp Support",
          waBtn: "Contact Seller on WhatsApp",
          detailTitle: "Product Details",
          sizeTitle: "Select Size:",
          sizeSelected: "Selected",
          sizeRequired: "Required",
          sizeGuide: "Size Chart (Sizing Guide)",
          waOrder: "Order via WhatsApp",
          secureGuarantee: "Secure checkout guaranteed",
          tam: "Size",
          width: "Width",
          height: "Height",
          weightMin: "Min Weight",
          weightMax: "Max Weight",
          sizingNote: "* Dimensions may vary by up to 1 inch / 2cm.",
          alertSize: "Please select a size (S, M, L...) before placing your order!",
          orderMessage: "Hello! I would like to order this jersey:\n\n👕 *{team}* ({type})\n📏 Selected Size: *{size}*\n💵 Price: *{price}*\n\nHow do I complete the purchase?",
          badgeBestseller: "Best Seller",
          badgeNew: "New Release",
          badgeOffer: "Special Offer",
          badgeNovelty: "New",
          edit: "Edit",
          delete: "Delete",
          addToCartBtn: "Add to Bag",
          buyNowBtn: "Buy Now",
          cartTitle: "Shopping Bag",
          cartCheckoutBtn: "Checkout via WhatsApp",
          cartEmpty: "Your bag is empty. Add jerseys to start an order!",
          cartSubtotal: "Subtotal",
          cartItemsLabel: "Items in Bag",
          downloadBtn: "Download Catalog (HTML)",
          outOfStockLabel: "Out of Stock",
          unavailableLabel: "Unavailable",
          alertOutOfStock: "This product is currently out of stock.",
          storeInfoTitle: "Store Info (shipping, payment and delivery)",
          infoPayment: "Payment methods",
          infoShipping: "Shipping",
          infoDelivery: "Delivery time",
          infoPrices: "Prices and discounts",
          infoExtra: "Other information",
          shareShirtBtn: "Share this jersey",
          shareShirtOk: "✅ Product link copied!"
      },
      es: {
          all: "Todas",
          bestseller: "Más Vendidas",
          lancamentos: "Novedades",
          flamengo: "Flamengo",
          vasco: "Vasco",
          fluminense: "Fluminense",
          botafogo: "Botafogo",
          brasileirao: "Brasileirão",
          premier_league: "Premier League",
          la_liga: "La Liga",
          serie_a: "Serie A",
          bundesliga: "Bundesliga",
          ligue_1: "Ligue 1",
          saudi_league: "Saudi Pro League",
          mls: "MLS",
          national: "Selecciones",
          women: "Femenina",
          kids: "Infantil",
          retro: "Retrô",
          basketball: "Baloncesto",
          other: "Otros",
          trustSecure: "Compra 100% Segura",
          trustShipping: "Envío a todo Brasil",
          trustQuality: "Garantía de Qualidade",
          searchPlaceholder: "Buscar por equipo, modelo...",
          displaying: "Mostrando",
          models: "modelo",
          modelsPlural: "modelos",
          editModeTip: " · <span style='color:var(--accent)'>Haz clic en una tarjeta para editar o eliminar</span>",
          sizesLabel: "Tallas",
          newShirt: "Nueva Camiseta",
          editModeBtn: "Modo Edición",
          editModeBtnOn: "Modo Edição ON",
          profileBtn: "Perfil de Tienda",
          customizeBtn: "Personalizar",
          shareBtn: "Copiar Enlace del Cliente",
          footerText: "modelos de camisetas de fútbol disponibles",
          footerLove: "Desarrollado con ❤️",
          trustFooter: "🛡️ Catálogo Verificado y Seguro · 🚀 Envíos Garantizados con Seguimiento · 💬 Soporte directo por WhatsApp",
          waBtn: "Contactar al Vendedor en WhatsApp",
          detailTitle: "Detalles del Producto",
          sizeTitle: "Elige la Talla:",
          sizeSelected: "Seleccionado",
          sizeRequired: "Requerido",
          sizeGuide: "Tabla de Medidas (Guia de Tallas)",
          waOrder: "Pedir por WhatsApp",
          secureGuarantee: "Compra segura garantizada",
          tam: "Talla",
          width: "Ancho",
          height: "Largo",
          weightMin: "Peso Mín",
          weightMax: "Peso Máx",
          sizingNote: "* Las dimensiones podem variar hasta 2cm.",
          alertSize: "¡Por favor, selecciona una talla (S, M, L...) antes de realizar tu pedido!",
          orderMessage: "¡Hola! Me gustaría pedir la camiseta:\n\n👕 *{team}* ({type})\n📏 Talla seleccionada: *{size}*\n💵 Preço: *{price}*\n\n¿Cómo finalizo la compra?",
          badgeBestseller: "Más Vendida",
          badgeNew: "Lanzamiento",
          badgeOffer: "Oferta",
          badgeNovelty: "Novedad",
          edit: "Editar",
          delete: "Eliminar",
          addToCartBtn: "Añadir a la Bolsa",
          buyNowBtn: "Comprar Agora",
          cartTitle: "Bolsa de Pedidos",
          cartCheckoutBtn: "Finalizar Pedido por WhatsApp",
          cartEmpty: "Tu bolsa está vacía. ¡Añade camisetas para iniciar un pedido!",
          cartSubtotal: "Subtotal",
          cartItemsLabel: "Artículos en Bolsa",
          downloadBtn: "Descargar Catálogo (HTML)",
          outOfStockLabel: "Agotado",
          unavailableLabel: "No disponible",
          alertOutOfStock: "Este produto está esgotado por el momento.",
          storeInfoTitle: "Información de la Tienda (envío, pago y plazo)",
          infoPayment: "Formas de pago",
          infoShipping: "Envío",
          infoDelivery: "Plazo de entrega",
          infoPrices: "Precios y descuentos",
          infoExtra: "Otra información",
          shareShirtBtn: "Compartir esta camiseta",
          shareShirtOk: "✅ ¡Enlace de la camiseta copiado!"
      }
  };

  const SIZE_MAPPING = {
      BR: ["P", "M", "G", "GG", "XG", "3GG", "4GG"],
      US: ["S", "M", "L", "XL", "XXL", "3XL", "4XL"],
      EU: ["S", "M", "L", "XL", "XXL", "3XL", "4XL"]
  };

  function translateSize(size, targetStandard = state.sizeStandard, sourceStandard = "BR") {
      const srcList = SIZE_MAPPING[sourceStandard] || SIZE_MAPPING["BR"];
      const targetList = SIZE_MAPPING[targetStandard] || SIZE_MAPPING["BR"];
      const idx = srcList.indexOf(size);
      if (idx !== -1) return targetList[idx];
      return size;
  }

  function translateBadge(badge) {
      if (!badge) return "";
      const lang = state.language || "pt";
      if (badge === "Mais Vendida") return TRANSLATIONS[lang].badgeBestseller;
      if (badge === "Lançamento") return TRANSLATIONS[lang].badgeNew;
      if (badge === "Oferta") return TRANSLATIONS[lang].badgeOffer;
      if (badge === "Novidade") return TRANSLATIONS[lang].badgeNovelty;
      return badge;
  }

  const defaultState = {
      theme: "carbon",
      customBg: "",
      bgImage: "",
      bgParticles: true,
      language: "pt",
      currency: "BRL",
      sizeStandard: "BR",
      exchangeRates: { USD: 0.20, EUR: 0.18 },
      seller: {
          name: "Catálogo de Camisas",
          phone: "",
          city: "Demonstração de portfólio",
          instagram: "",
          tiktok: "",
          facebook: "",
          logo: "👕",
          logoImage: "",
          whatsappGroup: "",
          // Informações da loja editáveis pelo admin (aparecem no produto e na sacola)
          storeInfo: {
              payment: "",
              shipping: "",
              deliveryTime: "",
              priceNote: "",
              extra: ""
          },
          // Textos da barra de confiança (vazio = usa o texto padrão do idioma)
          trustSecure: "",
          trustShipping: "",
          trustQuality: ""
      },
      shirts: [
          { id: 1, team: "Brasil", type: "Home Copa 2026", price: "149.90", sizes: ["P", "M", "G", "GG"], badge: "Lançamento", color: "#009C3B", img: "", category: "national" },
          { id: 2, team: "Argentina", type: "Home Copa 2026", price: "149.90", sizes: ["P", "M", "G", "GG", "XG"], badge: "Mais Vendida", color: "#74ACDF", img: "", category: "national" },
          { id: 3, team: "França", type: "Home Euro 2024", price: "149.90", sizes: ["P", "M", "G"], badge: "", color: "#002395", img: "", category: "national" },
          { id: 4, team: "Espanha", type: "Away Euro 2024", price: "149.90", sizes: ["P", "M", "G", "GG"], badge: "Oferta", color: "#C60B1E", img: "", category: "national" },
          { id: 5, team: "Real Madrid", type: "Home 25/26", price: "149.90", sizes: ["M", "G", "GG"], badge: "Novidade", color: "#FFFFFF", img: "", category: "la_liga" },
          { id: 6, team: "Barcelona", type: "Home 25/26", price: "149.90", sizes: ["P", "M", "G", "GG", "XG"], badge: "Mais Vendida", color: "#004D98", img: "", category: "la_liga" },
          { id: 7, team: "Flamengo", type: "Home 2025", price: "149.90", sizes: ["P", "M", "G", "GG"], badge: "", color: "#FF0000", img: "", category: "flamengo" },
          { id: 8, team: "Palmeiras", type: "Home 2025", price: "149.90", sizes: ["P", "M", "G", "GG"], badge: "", color: "#006437", img: "", category: "brasileirao" },
          { id: 9, team: "Brasil Retro 1994", type: "Clássico Retrô", price: "169.90", sizes: ["P", "M", "G", "GG"], badge: "Novidade", color: "#CB9224", img: "", category: "retro" },
          { id: 10, team: "Alemanha Retro 1990", type: "Clássico Retrô", price: "169.90", sizes: ["P", "M", "G", "GG"], badge: "Mais Vendida", color: "#111111", img: "", category: "retro" },
          { id: 11, team: "Vasco da Gama", type: "Home 2025", price: "149.90", sizes: ["P", "M", "G", "GG"], badge: "Novidade", color: "#000000", img: "", category: "vasco" },
          { id: 12, team: "Fluminense", type: "Home 2025", price: "149.90", sizes: ["P", "M", "G", "GG"], badge: "", color: "#800830", img: "", category: "fluminense" },
          { id: 13, team: "Botafogo", type: "Home 2025", price: "149.90", sizes: ["P", "M", "G", "GG"], badge: "", color: "#000000", img: "", category: "botafogo" }
      ]
  };

  // Estado da Aplicação
  let state = {
      theme: "carbon",
      customBg: "",
      bgImage: "",
      bgParticles: true,
      language: "pt",
      currency: "BRL",
      sizeStandard: "BR",
      exchangeRates: { USD: 0.20, EUR: 0.18 },
      seller: {},
      shirts: [],
      editMode: false,
      search: "",
      currentCategory: "all",
      activeDetailShirt: null,
      activeEditShirt: null,
      activeEditSeller: false,
      activeSettings: false,
      selectedSize: null,
      sizingGuideOpen: false,
      storeInfoOpen: false,
      stats: {},
      cart: []
  };

  /* -----------------------------------------
     FUNÇÕES AUXILIARES E ANÁLISE DE COR
     ----------------------------------------- */
  function priceToNumber(val) {
      let s = (val === null || val === undefined) ? "" : val.toString();
      s = s.replace(/R\$|\$|€/g, "").replace(/\s/g, "");
      // Formato brasileiro (1.299,90): remove o ponto de milhar e troca a vírgula por ponto
      if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
      return parseFloat(s);
  }

  function formatPrice(val) {
      if (!val) {
          if (state.currency === "USD") return "$ 0.00";
          if (state.currency === "EUR") return "€ 0,00";
          return "R$ 0,00";
      }
      const num = priceToNumber(val);
      if (isNaN(num)) return val;

      // Os preços são cadastrados em R$ (moeda base do catálogo)
      if (state.currency === "USD") {
          return (num * (state.exchangeRates.USD || 0.20)).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
      }
      if (state.currency === "EUR") {
          return (num * (state.exchangeRates.EUR || 0.18)).toLocaleString('pt-BR', { style: 'currency', currency: 'EUR' });
      }
      return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function getWhatsAppNumber() {
      let n = ((state.seller && state.seller.phone) || "").replace(/\D/g, "").replace(/^0+/, "");
      // Número brasileiro sem DDI (DDD + número = 10 ou 11 dígitos): adiciona o 55
      if (n.length === 10 || n.length === 11) n = "55" + n;
      return n;
  }

  function getWhatsAppLink(text) {
      const number = getWhatsAppNumber();
      if (!number) return "";
      const base = "https://wa.me/" + number;
      return text ? base + "?text=" + encodeURIComponent(text) : base;
  }

  function getBrightness(hex) {
      hex = hex.replace('#', '');
      if (hex.length === 3) {
          hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      }
      const r = parseInt(hex.substr(0, 2), 16);
      const g = parseInt(hex.substr(2, 2), 16);
      const b = parseInt(hex.substr(4, 2), 16);
      return (r * 299 + g * 587 + b * 114) / 1000;
  }

  function darkenColor(hex, percent) {
      hex = hex.replace('#', '');
      if (hex.length === 3) {
          hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      }
      let r = parseInt(hex.substr(0, 2), 16);
      let g = parseInt(hex.substr(2, 2), 16);
      let b = parseInt(hex.substr(4, 2), 16);

      r = Math.max(0, Math.floor(r * (100 - percent) / 100));
      g = Math.max(0, Math.floor(g * (100 - percent) / 100));
      b = Math.max(0, Math.floor(b * (100 - percent) / 100));

      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  // Retorna SVG de camisa dinâmica estilizada
  function getJerseySVG(primaryColor, secondaryColor = '#ffffff') {
      // Ajusta cor secundária para cores escuras ou brancas para contraste
      if (primaryColor.toUpperCase() === '#FFFFFF' || primaryColor.toUpperCase() === '#FFF') {
          secondaryColor = '#111827';
      }
      return `
  <svg viewBox="0 0 100 100" class="jersey-svg" style="width: 100%; height: 100%; display: block;">
    <path d="M 25,18 L 35,18 Q 50,30 65,18 L 75,18 L 88,32 L 78,42 L 74,38 L 74,88 L 26,88 L 26,38 L 22,42 L 12,32 Z" fill="${primaryColor}" stroke="rgba(0,0,0,0.12)" stroke-width="1.5" />
    <path d="M 12,32 L 22,42" stroke="${secondaryColor}" stroke-width="4.5" stroke-linecap="round" />
    <path d="M 88,32 L 78,42" stroke="${secondaryColor}" stroke-width="4.5" stroke-linecap="round" />
    <path d="M 35,18 Q 50,30 65,18" fill="none" stroke="${secondaryColor}" stroke-width="4.5" />
    <path d="M 26,86 L 74,86" stroke="${secondaryColor}" stroke-width="4" />
    <path d="M 38,30 L 38,80 M 50,32 L 50,80 M 62,30 L 62,80" stroke="rgba(255,255,255,0.18)" stroke-width="3" stroke-linecap="round" />
    <polygon points="50,42 52,47 57,47 53,50 55,55 50,52 45,55 47,50 43,47 48,47" fill="${secondaryColor}" />
  </svg>
`;
  }

  // Redimensionador de imagens para caber no localStorage com compressão otimizada
  // Otimizado com max_size=600 e quality=0.6 para reduzir drasticamente o tamanho base64 e evitar travamentos
  function compressAndSaveImage(file, callback, max_size = 600, quality = 0.6) {
      const reader = new FileReader();
      reader.onload = function (e) {
          const img = new Image();
          img.onload = function () {
              const canvas = document.createElement("canvas");
              let width = img.width;
              let height = img.height;

              if (width > height) {
                  if (width > max_size) {
                      height *= max_size / width;
                      width = max_size;
                  }
              } else {
                  if (height > max_size) {
                      width *= max_size / height;
                      height = max_size;
                  }
              }

              canvas.width = width;
              canvas.height = height;
              const ctx = canvas.getContext("2d");

              // Preenche com fundo branco para suportar PNGs com transparência sem gerar fundo preto
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, width, height);

              ctx.drawImage(img, 0, 0, width, height);

              // Salva como JPEG com compressão equilibrada de alta eficiência
              const dataUrl = canvas.toDataURL("image/jpeg", quality);
              callback(dataUrl);
          };
          img.src = e.target.result;
      };
      reader.readAsDataURL(file);
  }

  // Helper para verificar se qualquer modal de edição ou configurações está aberto
  function isAnyModalOpen() {
      const modalIds = ["edit-shirt-modal", "edit-seller-modal", "settings-modal", "detail-modal", "cart-modal", "admin-login-modal"];
      return modalIds.some(id => {
          const el = document.getElementById(id);
          return el && el.classList.contains("active");
      });
  }

  // Helper para comprimir uma imagem em Base64 antiga e pesada
  function compressBase64Image(base64Str, callback, max_size = 600, quality = 0.6) {
      if (!base64Str || !base64Str.startsWith("data:image/")) {
          callback(base64Str);
          return;
      }
      // Se o texto Base64 já for menor que ~60KB, pula para evitar recompressão desnecessária
      if (base64Str.length < 60000) {
          callback(base64Str);
          return;
      }
      const img = new Image();
      img.onload = function () {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;

          if (width > height) {
              if (width > max_size) {
                  height *= max_size / width;
                  width = max_size;
              }
          } else {
              if (height > max_size) {
                  width *= max_size / height;
                  height = max_size;
              }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          const compressed = canvas.toDataURL("image/jpeg", quality);
          callback(compressed);
      };
      img.onerror = function() {
          callback(base64Str);
      };
      img.src = base64Str;
  }

  // Otimiza todas as imagens existentes no catálogo que foram salvas sem compressão anteriormente
  function optimizeExistingImages() {
      if (isClientMode()) return;

      let tasks = [];
      let changedCount = 0;

      if (!state.shirts || !Array.isArray(state.shirts)) return;

      state.shirts.forEach((sh) => {
          // Imagem principal
          if (sh.img && sh.img.startsWith("data:image/") && sh.img.length > 60000) {
              tasks.push(new Promise((resolve) => {
                  compressBase64Image(sh.img, (compressed) => {
                      if (compressed !== sh.img) {
                          sh.img = compressed;
                          changedCount++;
                      }
                      resolve();
                  });
              }));
          }

          // Galeria de imagens
          if (sh.imgs && Array.isArray(sh.imgs)) {
              sh.imgs.forEach((imgUrl, imgIdx) => {
                  if (imgUrl && imgUrl.startsWith("data:image/") && imgUrl.length > 60000) {
                      tasks.push(new Promise((resolve) => {
                          compressBase64Image(imgUrl, (compressed) => {
                              if (compressed !== imgUrl) {
                                  sh.imgs[imgIdx] = compressed;
                                  changedCount++;
                                  if (imgIdx === 0) {
                                      sh.img = compressed;
                                  }
                              }
                              resolve();
                          });
                      }));
                  }
              });
          }
      });

      if (tasks.length > 0) {
          console.log(`[Otimizador] Encontradas ${tasks.length} imagens antigas de alta resolução. Comprimindo...`);
          showToast(`⚡ Otimizando ${tasks.length} imagens antigas para acelerar o editor...`);

          Promise.all(tasks).then(() => {
              if (changedCount > 0) {
                  console.log(`[Otimizador] Concluído! ${changedCount} imagens foram otimizadas.`);
                  showToast(`✅ Catálogo otimizado! ${changedCount} imagens comprimidas.`);
                  saveState(false); // Salva silenciosamente o novo estado super leve
                  renderGrid();
              }
          });
      }
  }

  /* -----------------------------------------
     GERENCIAMENTO DE TEMA
     ----------------------------------------- */
  function applyTheme() {
      const el = document.documentElement;
      const body = document.body;
      const themeKey = state.theme;

      // Limpa estilo de background anterior
      el.style.backgroundImage = "";
      el.style.backgroundSize = "";
      el.style.backgroundPosition = "";
      el.style.backgroundAttachment = "";
      body.style.backgroundImage = "";
      body.style.backgroundSize = "";
      body.style.backgroundPosition = "";
      body.style.backgroundAttachment = "";

      if (state.bgImage) {
          const bgVal = `url(${state.bgImage})`;
          el.style.backgroundImage = bgVal;
          el.style.backgroundSize = "cover";
          el.style.backgroundPosition = "center";
          el.style.backgroundAttachment = "fixed";
          body.style.backgroundImage = bgVal;
          body.style.backgroundSize = "cover";
          body.style.backgroundPosition = "center";
          body.style.backgroundAttachment = "fixed";
      }

      // Determina a cor de fundo sólida correspondente ao tema atual
      let solidBg = "#090d16";
      if (themeKey === "custom" && state.customBg) {
          solidBg = state.customBg;
      } else {
          const presetThemeColors = {
              carbon: "#090d16",
              emerald: "#062f17",
              cream: "#fdfbf7",
              ocean: "#0b1a30",
              gold: "#1c1917"
          };
          solidBg = presetThemeColors[themeKey] || "#090d16";
      }

      // Aplica as cores de fundo nos elementos raiz e body
      el.style.backgroundColor = solidBg;
      body.style.backgroundColor = solidBg;

      // Atualiza a meta tag para o navegador do iPhone
      const metaTheme = document.getElementById("meta-theme-color");
      if (metaTheme) {
          metaTheme.setAttribute("content", solidBg);
      }

      if (themeKey === "custom" && state.customBg) {
          const isDark = getBrightness(state.customBg) < 140;
          el.className = isDark ? "" : "light-theme";
          body.className = isDark ? "" : "light-theme";
          if (!state.bgImage) {
              const bgGrad = `linear-gradient(135deg, ${state.customBg}, ${darkenColor(state.customBg, 18)})`;
              el.style.setProperty("--bg-gradient", bgGrad);
              body.style.setProperty("--bg-gradient", bgGrad);
          }
          const setVar = (name, val) => {
              el.style.setProperty(name, val);
              body.style.setProperty(name, val);
          };
          setVar("--accent", isDark ? "#facc15" : "#d97706");

          if (isDark) {
              setVar("--panel-bg", "rgba(17, 24, 39, 0.75)");
              setVar("--panel-border", "rgba(255, 255, 255, 0.08)");
              setVar("--card-bg", "rgba(17, 24, 39, 0.5)");
              setVar("--card-border", "rgba(255, 255, 255, 0.06)");
              setVar("--text-main", "#f8fafc");
              setVar("--text-muted", "#94a3b8");
              setVar("--modal-bg", "#111827");
              setVar("--modal-overlay", "rgba(3, 7, 18, 0.85)");
              setVar("--input-bg", "rgba(3, 7, 18, 0.6)");
              setVar("--input-border", "rgba(255, 255, 255, 0.1)");
              setVar("--chip-bg", "rgba(255, 255, 255, 0.06)");
              setVar("--chip-selected-bg", "#10b981");
              setVar("--chip-selected-text", "#ffffff");
          } else {
              setVar("--panel-bg", "rgba(255, 255, 255, 0.85)");
              setVar("--panel-border", "rgba(0, 0, 0, 0.06)");
              setVar("--card-bg", "rgba(255, 255, 255, 0.95)");
              setVar("--card-border", "rgba(0, 0, 0, 0.05)");
              setVar("--text-main", "#0f172a");
              setVar("--text-muted", "#64748b");
              setVar("--modal-bg", "#ffffff");
              setVar("--modal-overlay", "rgba(15, 23, 42, 0.4)");
              setVar("--input-bg", "#f8fafc");
              setVar("--input-border", "#cbd5e1");
              setVar("--chip-bg", "#cbd5e1");
              setVar("--chip-selected-bg", "#25d366");
              setVar("--chip-selected-text", "#ffffff");
          }
          return;
      }

      const t = THEMES[themeKey] || THEMES.carbon;
      el.className = t.isDark ? "" : "light-theme";
      body.className = t.isDark ? "" : "light-theme";
      if (!state.bgImage) {
          el.style.setProperty("--bg-gradient", t.bg);
          body.style.setProperty("--bg-gradient", t.bg);
      }
      const setVar = (name, val) => {
          el.style.setProperty(name, val);
          body.style.setProperty(name, val);
      };
      setVar("--accent", t.accent);
      setVar("--panel-bg", t.panelBg);
      setVar("--panel-border", t.panelBorder);
      setVar("--card-bg", t.cardBg);
      setVar("--card-border", t.cardBorder);
      setVar("--text-main", t.textMain);
      setVar("--text-muted", t.textMuted);
      setVar("--modal-bg", t.isDark ? "#111827" : "#ffffff");
      setVar("--modal-overlay", t.isDark ? "rgba(3, 7, 18, 0.85)" : "rgba(15, 23, 42, 0.4)");
      setVar("--input-bg", t.isDark ? "rgba(3, 7, 18, 0.6)" : "#f8fafc");
      setVar("--input-border", t.isDark ? "rgba(255, 255, 255, 0.1)" : "#cbd5e1");
      setVar("--chip-bg", t.isDark ? "rgba(255, 255, 255, 0.06)" : "#cbd5e1");
      setVar("--chip-selected-bg", t.isDark ? "#10b981" : "#25d366");
      setVar("--chip-selected-text", "#ffffff");

      const canvas = document.getElementById("interactive-bg-canvas");
      if (canvas) {
          canvas.style.display = state.bgParticles !== false ? "block" : "none";
      }
  }



  /* -----------------------------------------
     FIREBASE: CONFIGURAÇÃO E SINCRONIZAÇÃO
     ----------------------------------------- */
  let firebaseApp = null;
  let firebaseDb = null;
  let _adminUnlocked = false;
  let _authListenerAttached = false;
  const FIREBASE_DB_PATH = CLIENT_CONFIG.dbPath;

  function isFirebaseConfigured(cfg) {
      if (!cfg) return false;
      const values = Object.values(cfg);
      return values.length > 0 && values.every(v => typeof v === "string" && v.trim() !== "" && !/COLE_AQUI/i.test(v));
  }

  function getFirebaseConfig() {
      return CLIENT_CONFIG.firebase;
  }

  function initFirebase(config) {
      if (!isFirebaseConfigured(config)) {
          console.warn("Firebase não configurado (CLIENT_CONFIG.firebase). Rodando apenas com armazenamento local.");
          return false;
      }
      try {
          if (!firebaseApp) {
              firebaseApp = firebase.initializeApp(config);
          }
          firebaseDb = firebase.database(firebaseApp);

          // Escuta o estado de login do Firebase Authentication: é isso que
          // libera (ou bloqueia) o modo admin, em vez de uma variável local.
          if (!_authListenerAttached) {
              _authListenerAttached = true;
              firebase.auth().onAuthStateChanged(function (user) {
                  _adminUnlocked = !!user;
                  renderHeader();
                  window.lucide?.createIcons();
              });
          }
          return true;
      } catch (e) {
          console.error("Erro ao inicializar Firebase:", e);
          return false;
      }
  }

  let _justSaved = false;

  function saveToFirebase(data, onSuccess, onError) {
      if (!firebaseDb) {
          if (onError) onError("Firebase não inicializado");
          return;
      }
      _justSaved = true;
      firebaseDb.ref(FIREBASE_DB_PATH).set(data)
          .then(() => {
              setTimeout(() => { _justSaved = false; }, 3000);
              if (onSuccess) onSuccess();
          })
          .catch(err => {
              console.error("Erro ao salvar no Firebase:", err);
              _justSaved = false;
              if (onError) onError(err);
          });
  }

  function loadFromFirebase(onSuccess) {
      if (!firebaseDb) { onSuccess(null); return; }
      if (_justSaved) { onSuccess(null); return; }
      let settled = false;
      const timer = setTimeout(function () {
          if (!settled) { settled = true; console.warn("Firebase timeout"); onSuccess(null); }
      }, 5000);
      firebaseDb.ref(FIREBASE_DB_PATH).once("value")
          .then(snapshot => { if (!settled) { settled = true; clearTimeout(timer); onSuccess(snapshot.val()); } })
          .catch(err => { if (!settled) { settled = true; clearTimeout(timer); console.error("Erro Firebase:", err); onSuccess(null); } });
  }

  /* -----------------------------------------
     PERSISTÊNCIA E NOTIFICAÇÕES
     ----------------------------------------- */
  function showLoginModal() {
      const el = document.getElementById("admin-login-modal");
      if (!el) return;
      el.classList.add("active");

      const fbConfigured = isFirebaseConfigured(getFirebaseConfig());
      const emailField = document.getElementById("login-email-field");
      const subtitleEl = document.getElementById("login-subtitle");
      if (emailField) emailField.style.display = fbConfigured ? "" : "none";
      if (subtitleEl) {
          subtitleEl.textContent = fbConfigured
              ? "Entre com o e-mail e senha cadastrados no Firebase Authentication."
              : "Digite a senha para liberar as edições do catálogo (modo local, sem nuvem).";
      }
      setTimeout(() => {
          const i = document.getElementById(fbConfigured ? "login-email" : "login-password");
          if (i) i.focus();
      }, 100);
  }

  function adminLogout() {
      if (firebaseApp && isFirebaseConfigured(getFirebaseConfig())) {
          firebase.auth().signOut().catch(e => console.error("Erro ao sair:", e));
          // onAuthStateChanged cuida de zerar _adminUnlocked e re-renderizar o header
          showToast("Sessão encerrada.");
          return;
      }
      _adminUnlocked = false;
      showToast("Sessão encerrada.");
      renderHeader();
      window.lucide?.createIcons();
  }

  async function saveState(fromAdmin) {
      // Se for modo cliente, salva apenas o carrinho localmente e sai
      // Isso evita que clientes sobrescrevam o banco de dados do vendedor ao adicionar itens ao carrinho
      if (isClientMode()) {
          try { localStorage.setItem("catalogo_cart_local", JSON.stringify(state.cart || [])); } catch (e) { }
          return;
      }

      if (fromAdmin && !_adminUnlocked) { showLoginModal(); return; }

      // Atualiza o timestamp de modificação
      state.lastUpdated = Date.now();

      const shirtsToSave = state.shirts.map(sh => {
          if (sh.video && sh.video.startsWith("blob:")) {
              const { video, _videoBlobUrl, ...rest } = sh;
              return rest;
          }
          return sh;
      });

      const data = {
          theme: state.theme,
          customBg: state.customBg,
          bgImage: state.bgImage,
          bgParticles: state.bgParticles,
          language: state.language,
          currency: state.currency,
          sizeStandard: state.sizeStandard,
          exchangeRates: state.exchangeRates,
          seller: state.seller,
          shirts: shirtsToSave,
          lastUpdated: state.lastUpdated
      };

      const lang = state.language || "pt";

      // Salva a cópia COMPLETA (incluindo imagens) no IndexedDB local de forma instantânea e sem limite de espaço
      await setLocalItem("catalogo_camisas_vendedor", data);

      // Com as regras de segurança do Firebase, só quem está autenticado pode gravar.
      // Se o Firebase está configurado mas o vendedor ainda não fez login neste
      // dispositivo/sessão, não adianta tentar sincronizar (vai ser negado pela regra),
      // então evitamos incomodar com um toast de erro numa gravação silenciosa em segundo plano.
      const canSyncToCloud = firebaseDb && (_adminUnlocked || (firebase.auth && firebase.auth().currentUser));

      if (canSyncToCloud) {
          // Mostra feedback real de salvamento em andamento
          showToast(lang === "en" ? "🔄 Syncing with cloud..." : "🔄 Sincronizando com a nuvem...");

          saveToFirebase(data,
              () => {
                  showToast(lang === "en" ? "✅ Saved & Synced!" : "✅ Salvo e sincronizado!");
              },
              (err) => {
                  showToast(lang === "en" ? "❌ Cloud sync failed! Check connection." : "❌ Erro ao sincronizar! Verifique sua conexão.");
              }
          );
      } else if (firebaseDb && fromAdmin) {
          // Ação explícita do admin, mas sessão não autenticada: avisa e pede login
          // em vez de deixar a pessoa achar que salvou na nuvem.
          showToast(lang === "en" ? "⚠️ Log in as admin to sync with the cloud." : "⚠️ Faça login como admin para sincronizar com a nuvem.");
      } else {
          showToast(lang === "en" ? "✅ Changes saved locally!" : "✅ Alterações salvas localmente!");
      }

      try { localStorage.setItem("catalogo_cart_local", JSON.stringify(state.cart || [])); } catch (e) { }
  }

  /* -----------------------------------------
     TAXAS DE CÂMBIO EM TEMPO REAL (API)
     ----------------------------------------- */
  function fetchExchangeRates() {
      // Busca taxas com base no BRL (moeda principal do catálogo)
      fetch("https://open.er-api.com/v6/latest/BRL")
          .then(res => res.json())
          .then(data => {
              if (data && data.rates) {
                  // Para conversão: os preços estão em R$; rate = quanto 1 R$ vale na moeda
                  state.exchangeRates.USD = data.rates.USD || 0.20;
                  state.exchangeRates.EUR = data.rates.EUR || 0.18;
                  console.log("Taxas de câmbio em tempo real atualizadas:", state.exchangeRates);
              }
          })
          .catch(err => {
              console.warn("Erro ao buscar taxas de câmbio (usando fallback):", err);
          });
  }

  /* -----------------------------------------
     CONTROLES DE IDIOMA, MOEDA E TAMANHO
     ----------------------------------------- */
  function changeLanguage(lang) {
      state.language = lang;
      if (lang === "en") {
          state.currency = "USD";
          state.sizeStandard = "US";
      } else if (lang === "es") {
          state.currency = "EUR";
          state.sizeStandard = "EU";
      } else {
          // PT: real e tamanhos brasileiros
          state.currency = "BRL";
          state.sizeStandard = "BR";
      }
      saveState(true);
      renderAll();
  }

  function changeCurrency(curr) {
      state.currency = curr;
      saveState(true);
      renderAll();
  }

  function changeSizeStandard(std) {
      state.sizeStandard = std;
      saveState(true);
      renderAll();
  }

  function renderClientControls() {
      const lang = state.language || "pt";
      const curr = state.currency || "BRL";
      const std = state.sizeStandard || "BR";

      const labelLang = lang === "en" ? "Language" : "Idioma";
      const labelCurr = lang === "en" ? "Currency" : "Moeda";
      const labelSize = lang === "en" ? "Sizes" : "Tamanhos";

      document.getElementById("client-controls-root").innerHTML = `
  <div class="client-controls-bar">
    <div class="control-group">
      <span class="control-label"><i data-lucide="globe"></i> ${labelLang}</span>
      <div class="control-options">
        <button class="control-opt-btn ${lang === 'pt' ? 'active' : ''}" onclick="changeLanguage('pt')">PT</button>
        <button class="control-opt-btn ${lang === 'en' ? 'active' : ''}" onclick="changeLanguage('en')">EN</button>
        <button class="control-opt-btn ${lang === 'es' ? 'active' : ''}" onclick="changeLanguage('es')">ES</button>
      </div>
    </div>
    <div class="control-group">
      <span class="control-label"><i data-lucide="coins"></i> ${labelCurr}</span>
      <div class="control-options">
        <button class="control-opt-btn ${curr === 'BRL' ? 'active' : ''}" onclick="changeCurrency('BRL')">BRL (R$)</button>
        <button class="control-opt-btn ${curr === 'USD' ? 'active' : ''}" onclick="changeCurrency('USD')">USD ($)</button>
        <button class="control-opt-btn ${curr === 'EUR' ? 'active' : ''}" onclick="changeCurrency('EUR')">EUR (€)</button>
      </div>
    </div>
    <div class="control-group">
      <span class="control-label"><i data-lucide="rulers"></i> ${labelSize}</span>
      <div class="control-options">
        <button class="control-opt-btn ${std === 'BR' ? 'active' : ''}" onclick="changeSizeStandard('BR')">BR</button>
        <button class="control-opt-btn ${std === 'US' ? 'active' : ''}" onclick="changeSizeStandard('US')">US</button>
        <button class="control-opt-btn ${std === 'EU' ? 'active' : ''}" onclick="changeSizeStandard('EU')">EU</button>
      </div>
    </div>
  </div>
`;
  }

  function showSplash() {
      const logo = state.seller && state.seller.logo;
      const name = state.seller && state.seller.name;
      const splashLogo = document.getElementById("splash-logo");
      const splashName = document.getElementById("splash-name");
      if (splashLogo && logo) splashLogo.innerHTML = `<img src="${logo}" alt="logo">`;
      // só atualiza o nome no modo vendedor
      if (splashName && name && !isClientMode()) splashName.textContent = name;
  }

  function hideSplash() {
      const splash = document.getElementById("splash-screen");
      const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth <= 768;

      // Tempos mínimos: mobile espera bem mais para garantir renderização completa
      const MIN_SPLASH_MS = isMobile ? 1200 : 600;
      // Tempo extra após imagens carregarem (mobile precisa de mais tempo para decodificar/pintar)
      const EXTRA_AFTER_LOAD = isMobile ? 600 : 150;
      // Timeout máximo de segurança
      const MAX_WAIT_MS = isMobile ? 4000 : 3000;

      const splashStart = window._splashStart || Date.now();
      let hideTriggered = false;

      function doHide() {
          if (hideTriggered) return;
          hideTriggered = true;

          requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                  // 1. Mostra o #app enquanto splash ainda cobre tudo (opaco)
                  const app = document.getElementById("app");
                  if (app) app.style.visibility = "visible";

                  // 2. Aguarda mais 2 frames para o browser PINTAR o #app na tela
                  requestAnimationFrame(() => {
                      requestAnimationFrame(() => {
                          // 3. Agora inicia o fade do splash (conteúdo já está pintado por baixo)
                          if (splash) splash.classList.add("hiding");

                          // 4. Após o fade terminar (500ms), remove o splash do DOM
                          setTimeout(() => {
                              if (splash) splash.classList.add("hide");
                              const sk = document.getElementById("skeleton-container");
                              if (sk) sk.remove();
                          }, 520);
                      });
                  });
              });
          });
      }

      function scheduleHide() {
          const elapsed = Date.now() - splashStart;
          const waitMore = Math.max(0, MIN_SPLASH_MS - elapsed);
          setTimeout(doHide, waitMore + EXTRA_AFTER_LOAD);
      }

      const imgs = Array.from(document.querySelectorAll("#grid-root img"));

      if (imgs.length === 0) {
          scheduleHide();
          return;
      }

      imgs.forEach(img => img.removeAttribute("loading"));

      let loaded = 0;
      const total = imgs.length;

      function onLoaded() {
          loaded++;
          if (loaded >= total) scheduleHide();
      }

      imgs.forEach(img => {
          if (img.complete && img.naturalWidth > 0) {
              onLoaded();
          } else {
              img.addEventListener("load", onLoaded, { once: true });
              img.addEventListener("error", onLoaded, { once: true });
          }
      });

      // Segurança: esconde no máximo após MAX_WAIT_MS
      setTimeout(doHide, MAX_WAIT_MS);
  }

  function showToast(msg) {
      const toast = document.getElementById("toast");
      document.getElementById("toast-text").innerText = msg;
      toast.classList.add("active");
      setTimeout(() => {
          toast.classList.remove("active");
      }, 2500);
  }

  /* -----------------------------------------
     SISTEMA DE CONTROLE DE MODAL
     ----------------------------------------- */
  function openModal(id, renderer) {
      renderer();
      document.getElementById(id).classList.add("active");
      window.lucide?.createIcons();
  }

  function closeModal(id) {
      document.getElementById(id).classList.remove("active");
      if (id === "detail-modal") {
          state.activeDetailShirt = null;
          state.selectedSize = null;
          state.sizingGuideOpen = false;
          state.storeInfoOpen = false;
          clearSharedShirtParam();
      } else if (id === "edit-shirt-modal") {
          state.activeEditShirt = null;
      } else if (id === "edit-seller-modal") {
          state.activeEditSeller = false;
      } else if (id === "settings-modal") {
          state.activeSettings = false;
      }
  }

  /* -----------------------------------------
     LÓGICA DE FILTRAGEM
     ----------------------------------------- */
  function getFilteredShirts() {
      let list = state.shirts;

      // Categoria
      if (state.currentCategory === "bestseller") {
          list = list.filter(sh => sh.badge === "Mais Vendida");
      } else if (state.currentCategory === "lancamentos") {
          list = list.filter(sh => sh.badge === "Lançamento" || sh.badge === "Novidade");
      } else if (state.currentCategory === "ofertas") {
          list = list.filter(sh => sh.badge === "Oferta");
      } else if (state.currentCategory !== "all") {
          list = list.filter(sh => sh.category === state.currentCategory);
      }

      // Busca
      if (state.search.trim() !== "") {
          const q = state.search.toLowerCase();
          list = list.filter(sh =>
              sh.team.toLowerCase().includes(q) ||
              sh.type.toLowerCase().includes(q)
          );
      }

      return list;
  }

  function updateSearch(v) {
      state.search = v;
      renderGrid();
      renderCountIndicator();
  }

  function setCategory(catId) {
      state.currentCategory = catId;
      renderCategories();
      renderGrid();
      renderCountIndicator();
  }

  /* -----------------------------------------
    RENDERIZADORES DE DOM PRINCIPAIS
    ----------------------------------------- */
  function renderCarousel() {
      const container = document.getElementById("carousel-root");
      if (!container) return;

      carouselScrollTarget = 0;

      const lang = state.language || "pt";

      // Só exibe se não houver filtro de categoria ativa (ou se categoria ativa for "all") e sem busca
      if ((state.currentCategory && state.currentCategory !== "all") || (state.search && state.search.trim() !== "")) {
          container.style.display = "none";
          return;
      }

      // Filtra camisas com badge "Novidade" ou "Lançamento"
      const highlightShirts = state.shirts.filter(s => s.badge === "Novidade" || s.badge === "Lançamento");

      if (highlightShirts.length === 0) {
          container.style.display = "none";
          return;
      }

      container.style.display = "block";

      const title = lang === "en" ? "Highlights & New Arrivals" : (lang === "es" ? "Destacados y Novedades" : "Destaques e Novidades");

      let cardsHTML = highlightShirts.map(sh => {
          const badgeHTML = sh.badge ? `<span class="carousel-card-badge">${sh.badge}</span>` : "";
          const imgUrl = getShirtImages(sh)[0] || "";
          const imgContent = imgUrl
              ? `<img src="${imgUrl}" alt="${sh.team}" class="carousel-card-img">`
              : `<div class="carousel-card-svg">${getJerseySVG(sh.color || "#111827")}</div>`;

          return `
              <div class="carousel-card" onclick="handleCardDetailClick(${sh.id})">
                  ${badgeHTML}
                  <div class="carousel-card-img-wrapper">
                      ${imgContent}
                  </div>
                  <div class="carousel-card-info">
                      <span class="carousel-card-type">${sh.type}</span>
                      <h4 class="carousel-card-title">${sh.team}</h4>
                      <div class="carousel-card-footer">
                          <span class="carousel-card-price">${formatPrice(sh.price)}</span>
                          <button class="carousel-card-btn"><i data-lucide="eye" style="width:14px; height:14px;"></i></button>
                      </div>
                  </div>
              </div>
          `;
      }).join("");

      container.innerHTML = `
          <div class="carousel-header">
              <h3>${title}</h3>
              <div class="carousel-nav-buttons">
                  <button class="carousel-nav-btn prev" onclick="scrollCarousel(-280)">
                      <i data-lucide="chevron-left"></i>
                  </button>
                  <button class="carousel-nav-btn next" onclick="scrollCarousel(280)">
                      <i data-lucide="chevron-right"></i>
                  </button>
              </div>
          </div>
          <div class="carousel-track-wrapper">
              <div id="carousel-track" class="carousel-track">
                  ${cardsHTML}
              </div>
          </div>
      `;

      if (window.lucide) {
          window.lucide?.createIcons();
      }
      initCardEffects();
  }

  let carouselScrollTarget = 0;
  window.scrollCarousel = (val) => {
      const track = document.getElementById("carousel-track");
      if (track) {
          const maxScrollLeft = track.scrollWidth - track.clientWidth;
          if (maxScrollLeft <= 5) return;

          if (Math.abs(track.scrollLeft - carouselScrollTarget) > 50) {
              carouselScrollTarget = track.scrollLeft;
          }

          if (val > 0) {
              if (carouselScrollTarget >= maxScrollLeft - 15) {
                  carouselScrollTarget = 0;
              } else {
                  carouselScrollTarget = Math.min(maxScrollLeft, carouselScrollTarget + val);
              }
          } else {
              if (carouselScrollTarget <= 15) {
                  carouselScrollTarget = maxScrollLeft;
              } else {
                  carouselScrollTarget = Math.max(0, carouselScrollTarget + val);
              }
          }

          track.scrollTo({ left: carouselScrollTarget, behavior: 'smooth' });
      }
  };

  function initCardEffects() {
      document.querySelectorAll('.card, .carousel-card').forEach(card => {
          if (card.dataset.tiltInit) return;
          card.dataset.tiltInit = "true";

          card.addEventListener('mousemove', e => {
              const rect = card.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const xc = rect.width / 2;
              const yc = rect.height / 2;
              const rx = -(y - yc) / (rect.height / 16);
              const ry = (x - xc) / (rect.width / 16);
              card.style.setProperty('--rx', `${rx}deg`);
              card.style.setProperty('--ry', `${ry}deg`);
              card.style.setProperty('--x', `${(x / rect.width) * 100}%`);
              card.style.setProperty('--y', `${(y / rect.height) * 100}%`);
              card.style.setProperty('--shine-opacity', '1');
          });

          card.addEventListener('mouseleave', () => {
              card.style.setProperty('--rx', '0deg');
              card.style.setProperty('--ry', '0deg');
              card.style.setProperty('--shine-opacity', '0');
          });
      });
  }

  function renderAll() {
      renderClientControls();
      renderHeader();
      renderTrustBanner();
      renderCategories();
      renderCarousel();
      renderCountIndicator();
      renderGrid();
      renderFooter();
      updateFloatingCart();
      window.lucide?.createIcons();
  }

  function renderHeader() {
      const sl = state.seller;
      document.title = sl.name ? sl.name + " · Catálogo de Camisas" : "Catálogo de Camisas";
      const hasLogoImg = sl.logoImage ? `<img src="${sl.logoImage}">` : sl.logo;
      const lang = state.language || "pt";

      // Placeholder do campo de busca traduzido
      const placeholder = TRANSLATIONS[lang].searchPlaceholder;
      const searchInput = document.getElementById("search-input");
      if (searchInput) {
          searchInput.placeholder = placeholder;
      }

      document.getElementById("header-root").innerHTML = `
  <div class="header-card">
    <div class="logo-container">
      ${hasLogoImg}
    </div>
    <h1 class="store-title">${sl.name}</h1>
    <div class="store-city">
      <i data-lucide="map-pin"></i> <span>${sl.city}</span>
    </div>
    <div class="store-socials">
      ${getWhatsAppNumber() ? `<a class="social-btn whatsapp-main" href="${getWhatsAppLink()}" target="_blank" rel="noopener">
        <i data-lucide="message-circle"></i> <span>${sl.phone}</span>
      </a>` : ""}
      ${sl.whatsappGroup ? `
        <a class="social-btn whatsapp-group" href="${sl.whatsappGroup}" target="_blank" rel="noopener" style="background: linear-gradient(135deg, #25d366, #128c7e); color: #fff; border-color: transparent;">
          <i data-lucide="users"></i> <span>Grupo do WhatsApp</span>
        </a>
      ` : ""}
      ${sl.instagram ? `
        <a class="social-btn" href="https://instagram.com/${sl.instagram.replace('@', '')}" target="_blank">
          <i data-lucide="instagram"></i> <span>${sl.instagram}</span>
        </a>
      ` : ""}
      ${sl.tiktok ? `
        <a class="social-btn" href="https://tiktok.com/@${sl.tiktok.replace('@', '')}" target="_blank">
          <i data-lucide="music-2"></i> <span>TikTok</span>
        </a>
      ` : ""}
      ${sl.facebook ? `
        <a class="social-btn" href="${sl.facebook}" target="_blank">
          <i data-lucide="facebook"></i> <span>Facebook</span>
        </a>
      ` : ""}
    </div>

    ${!isClientMode() ? `
    <div class="admin-actions">
      <button class="btn-admin" onclick="openModal('edit-seller-modal', renderEditSellerModal)">
        <i data-lucide="user"></i> ${TRANSLATIONS[lang].profileBtn}
      </button>
      <button class="btn-admin ${state.editMode ? 'active' : ''}" onclick="toggleEditMode()">
        <i data-lucide="edit-3"></i> ${state.editMode ? TRANSLATIONS[lang].editModeBtnOn : TRANSLATIONS[lang].editModeBtn}
      </button>
      <button class="btn-admin" onclick="openModal('settings-modal', renderSettingsModal)">
        <i data-lucide="settings"></i> ${TRANSLATIONS[lang].customizeBtn}
      </button>
      <button class="btn-admin" onclick="copyLink()" style="background:linear-gradient(135deg,var(--accent),var(--accent-hover));color:#fff;border-color:transparent;font-weight:700;">
        <i data-lucide="link"></i> Gerar Link do Cliente
      </button>
      ${_adminUnlocked ? `
      <button class="btn-admin" onclick="adminLogout()" style="border-color:rgba(239,68,68,0.4);color:#ef4444;">
        <i data-lucide="log-out"></i> Sair
      </button>
      ` : `
      <button class="btn-admin" onclick="showLoginModal()" style="border-color:rgba(16,185,129,0.4);color:#10b981;">
        <i data-lucide="lock"></i> Entrar como Admin
      </button>
      `}
    </div>
    ` : ""}
  </div>
`;
  }

  function renderTrustBanner() {
      const lang = state.language || "pt";
      const sl = state.seller || {};
      const t1 = (sl.trustSecure || "").trim() || TRANSLATIONS[lang].trustSecure;
      const t2 = (sl.trustShipping || "").trim() || TRANSLATIONS[lang].trustShipping;
      const t3 = (sl.trustQuality || "").trim() || TRANSLATIONS[lang].trustQuality;
      document.getElementById("trust-banner-root").innerHTML = `
  <div class="trust-item">
    <i data-lucide="shield-check"></i> <span>${escapeHtml(t1)}</span>
  </div>
  <div class="trust-item">
    <i data-lucide="truck"></i> <span>${escapeHtml(t2)}</span>
  </div>
  <div class="trust-item">
    <i data-lucide="award"></i> <span>${escapeHtml(t3)}</span>
  </div>
`;
  }

  function renderCategories() {
      const container = document.getElementById("categories-root");
      const lang = state.language || "pt";
      container.innerHTML = CATEGORIES.map(cat => {
          let count = 0;
          if (cat.id === "all") {
              count = state.shirts.length;
          } else if (cat.id === "bestseller") {
              count = state.shirts.filter(sh => sh.badge === "Mais Vendida").length;
          } else if (cat.id === "lancamentos") {
              count = state.shirts.filter(sh => sh.badge === "Lançamento" || sh.badge === "Novidade").length;
          } else if (cat.id === "ofertas") {
              count = state.shirts.filter(sh => sh.badge === "Oferta").length;
          } else {
              count = state.shirts.filter(sh => sh.category === cat.id).length;
          }

          const isActive = state.currentCategory === cat.id;
          const label = TRANSLATIONS[lang][cat.id] || cat.label;
          return `
    <button class="category-tab ${isActive ? 'active' : ''}" onclick="setCategory('${cat.id}')">
      <span>${label}</span>
      <span class="category-count">${count}</span>
    </button>
  `;
      }).join("");
      window.lucide?.createIcons();
  }

  function renderCountIndicator() {
      const filtered = getFilteredShirts();
      const lang = state.language || "pt";
      const modelWord = filtered.length !== 1 ? TRANSLATIONS[lang].modelsPlural : TRANSLATIONS[lang].models;
      const editModeTip = state.editMode ? TRANSLATIONS[lang].editModeTip : "";

      document.getElementById("count-root").innerHTML = `
  ${TRANSLATIONS[lang].displaying} <span>${filtered.length}</span> ${modelWord} ${editModeTip}
`;
  }

  function renderGrid() {
      const grid = document.getElementById("grid-root");
      const filtered = getFilteredShirts();
      const lang = state.language || "pt";

      let gridHTML = filtered.map(sh => {
          const badgeHTML = sh.badge ? getBadgeHTML(sh.badge) : "";
          const mediaList = getShirtMedia(sh);
          const images = getShirtImages(sh);

          state.cardActiveIndex = state.cardActiveIndex || {};
          const idx = (state.cardActiveIndex[sh.id] || 0) % (mediaList.length || 1);

          let imageContent = "";
          let navButtonsHTML = "";
          let dotsHTML = "";

          if (mediaList.length > 0) {
              const item = mediaList[idx];
              if (item.type === 'video') {
                  const coverImg = images[0] || "";
                  imageContent = `
        <div style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;">
          ${coverImg ? `<img class="card-img" src="${coverImg}" alt="${sh.team}">` : getJerseySVG(sh.color || "#111827")}
          <div style="position: absolute; inset: 0; background: rgba(0, 0, 0, 0.45); display: flex; align-items: center; justify-content: center;">
            <div style="background: var(--primary); color: #ffffff; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);">
              <i data-lucide="play" style="width: 20px; height: 20px; fill: currentColor; margin-left: 2px;"></i>
            </div>
          </div>
        </div>
      `;
              } else {
                  imageContent = `<img class="card-img" src="${item.url}" alt="${sh.team}">`;
              }

              if (mediaList.length > 1) {
                  navButtonsHTML = `
        <button class="card-nav-btn prev" onclick="event.stopPropagation(); changeCardImage(${sh.id}, -1)">‹</button>
        <button class="card-nav-btn next" onclick="event.stopPropagation(); changeCardImage(${sh.id}, 1)">›</button>
      `;
                  dotsHTML = `
        <div class="card-dots">
          ${mediaList.map((_, i) => `<span class="card-dot ${i === idx ? 'active' : ''}"></span>`).join("")}
        </div>
      `;
              }
          } else {
              imageContent = getJerseySVG(sh.color || "#111827");
          }

          const displaySizes = sh.sizes.map(sz => translateSize(sz, state.sizeStandard, "BR")).join(" · ");

          // Detecta esgotado: só quando há estoque cadastrado E todos os valores são 0
          const _stockVals = sh.stock ? Object.values(sh.stock) : [];
          const _isOutOfStock = _stockVals.length > 0 && _stockVals.reduce((a, b) => a + (parseInt(b) || 0), 0) === 0;

          return `
    <div class="card${_isOutOfStock && !state.editMode ? ' out-of-stock' : ''}"
         style="--shirt-accent: ${sh.color}; --shirt-accent-opacity: ${sh.color}33;"
         onclick="${state.editMode ? `handleCardEditClick(${sh.id})` : `handleCardDetailClick(${sh.id})`}">
      ${badgeHTML}
      <div class="card-img-wrap">
        ${imageContent}
        ${navButtonsHTML}
        ${dotsHTML}
      </div>
      <div class="card-body">
        <h3 class="card-team">${sh.team}</h3>
        <p class="card-type">${sh.type}</p>
        <p class="card-sizes">${TRANSLATIONS[lang].sizesLabel}: <strong>${displaySizes}</strong></p>
        <div class="card-status">
          ${(function () {
                  if (!sh.stock || Object.keys(sh.stock).length === 0) return '';
                  const total = Object.values(sh.stock).reduce((a, b) => a + (parseInt(b) || 0), 0);
                  if (total === 0) return '<span style="color:#ef4444;">⛔ Esgotado (Sob Encomenda)</span>';
                  if (total <= 5) return '<span style="color:#f97316;">⚠️ Últimas unidades</span>';
                  return '';
              })()}
        </div>
        ${state.editMode ? `
          <div style="display:flex; align-items:center; gap:12px; font-size:10.5px; font-weight:700; color:var(--text-muted); margin:4px 0 2px;">
            <span title="Visualizações">👁 ${getStat(sh.id, "views")}</span>
            <span title="Cliques para pedir no WhatsApp" style="color:var(--primary);">💬 ${getStat(sh.id, "waClicks")}</span>
          </div>
        ` : ""}
        <div class="card-footer">
          <span class="card-price">${formatPrice(sh.price)}</span>
          <div style="display:flex; align-items:center; gap:6px;">
            <button class="card-btn" title="Compartilhar esta camisa" onclick="event.stopPropagation(); shareShirtLink(${sh.id})">
              <i data-lucide="share-2"></i>
            </button>
            <button class="card-btn" onclick="event.stopPropagation(); ${state.editMode ? `handleCardEditClick(${sh.id})` : `handleCardDetailClick(${sh.id})`}">
              <i data-lucide="${state.editMode ? 'edit-2' : 'eye'}"></i>
            </button>
          </div>
        </div>
      </div>
      ${state.editMode ? `
        <div class="edit-overlay">
          <button class="btn-edit-action" onclick="event.stopPropagation(); handleCardEditClick(${sh.id})">
            <i data-lucide="edit-2"></i> ${TRANSLATIONS[lang].edit}
          </button>
          <button class="btn-edit-action delete" onclick="event.stopPropagation(); deleteShirt(${sh.id})">
            <i data-lucide="trash-2"></i> ${TRANSLATIONS[lang].delete}
          </button>
        </div>
      ` : ""}
    </div>
  `;
      }).join("");

      if (state.editMode) {
          gridHTML += `
    <div class="add-card" onclick="openNewShirtModal()">
      <i data-lucide="plus"></i>
      <span>${TRANSLATIONS[lang].newShirt}</span>
    </div>
  `;
      }

      grid.innerHTML = gridHTML;
      window.lucide?.createIcons();
      initCardEffects();
  }

  function changeCardImage(shirtId, direction) {
      const shirt = state.shirts.find(s => s.id === shirtId);
      if (!shirt) return;
      const mediaList = getShirtMedia(shirt);
      if (mediaList.length <= 1) return;

      state.cardActiveIndex = state.cardActiveIndex || {};
      let idx = state.cardActiveIndex[shirtId] || 0;
      idx = (idx + direction + mediaList.length) % mediaList.length;
      state.cardActiveIndex[shirtId] = idx;

      renderGrid();
  }

  function getBadgeHTML(badge) {
      let styles = "";
      if (badge === "Mais Vendida") {
          styles = "background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3);";
      } else if (badge === "Lançamento") {
          styles = "background: rgba(245, 158, 11, 0.2); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3);";
      } else if (badge === "Oferta") {
          styles = "background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3);";
      } else if (badge === "Novidade") {
          styles = "background: rgba(59, 130, 246, 0.2); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.3);";
      }
      return `<span class="card-badge" style="${styles}">${translateBadge(badge)}</span>`;
  }

  function renderFooter() {
      const lang = state.language || "pt";
      const helloMsg = lang === 'en'
          ? 'Hello! I came from the catalog and have some questions.'
          : (lang === 'es' ? '¡Hola! Vengo del catálogo y tengo algunas preguntas.' : 'Olá! Vim pelo catálogo e gostaria de tirar algumas dúvidas.');
      const groupLabel = lang === 'en' ? 'Join our group' : (lang === 'es' ? 'Únete a nuestro grupo' : 'Entre no nosso grupo');

      document.getElementById("footer-root").innerHTML = `
  ${state.seller.whatsappGroup ? `
  <div style="text-align:center; font-size: 13px; color: var(--text-muted); font-weight: 600; margin: 0 auto 16px; padding: 0 16px;">
    📢 ${groupLabel}: <a href="${state.seller.whatsappGroup}" target="_blank" rel="noopener" style="color: #25d366; text-decoration: none; font-weight: 800;">WhatsApp</a>
  </div>
  ` : ""}

  ${getWhatsAppNumber() ? `<a class="wa-big-btn" href="${getWhatsAppLink(helloMsg)}" target="_blank" rel="noopener">
    <i data-lucide="message-circle"></i> ${TRANSLATIONS[lang].waBtn}
  </a>` : ""}
  <p style="font-weight:700; font-size:13px; color:var(--text-muted); display:flex; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap; margin-top:8px; line-height: 1.6;">
    ${TRANSLATIONS[lang].trustFooter}
  </p>
`;
  }

  /* -----------------------------------------
     MODAL: DETALHES DA CAMISA (CLIENTE)
     ----------------------------------------- */
  function handleCardDetailClick(id) {
      state.activeDetailShirt = state.shirts.find(s => s.id === id);
      trackStat(id, "views");
      state.selectedSize = null;
      state.sizingGuideOpen = false;
      state.detailActiveIndex = 0;
      openModal("detail-modal", renderDetailModal);
  }

  function selectDetailSize(size) {
      state.selectedSize = size;
      renderDetailModal();
  }

  function toggleSizingGuide() {
      state.sizingGuideOpen = !state.sizingGuideOpen;
      renderDetailModal();
  }

  function sendWhatsAppOrder() {
      const lang = state.language || "pt";
      const sh = state.activeDetailShirt;
      if (!sh) return;

      if (!state.selectedSize) {
          alert(TRANSLATIONS[lang].alertSize);
          return;
      }

      const sizeStock = sh.stock && sh.stock[state.selectedSize] !== undefined ? parseInt(sh.stock[state.selectedSize]) : null;
      const isPreOrder = sizeStock === 0 || sh.badge === "Esgotado";

      const formattedPrice = formatPrice(sh.price);
      const displaySize = translateSize(state.selectedSize, state.sizeStandard, "BR");

      let msg = "";
      if (isPreOrder) {
          if (lang === "en") {
              msg = `Hello! I would like to pre-order (out of stock/special order) this jersey:\n\n• *${sh.team}* (${sh.type})\n  Size: *${displaySize}* (Pre-order) | Price: *${formattedPrice}*\n`;
          } else if (lang === "es") {
              msg = `¡Hola! Me gustaría encargar (bajo pedido) la camiseta:\n\n• *${sh.team}* (${sh.type})\n  Talla: *${displaySize}* (Bajo pedido) | Precio: *${formattedPrice}*\n`;
          } else {
              msg = `Olá! Gostaria de encomendar (sob encomenda) a camisa:\n\n• *${sh.team}* (${sh.type})\n  Tamanho: *${displaySize}* (Sob Encomenda) | Preço: *${formattedPrice}*\n`;
          }
      } else {
          if (lang === "en") {
              msg = `Hello! I would like to order this jersey:\n\n• *${sh.team}* (${sh.type})\n  Size: *${displaySize}* | Price: *${formattedPrice}*\n`;
          } else if (lang === "es") {
              msg = `¡Hola! Me gustaría pedir la camiseta:\n\n• *${sh.team}* (${sh.type})\n  Talla: *${displaySize}* | Precio: *${formattedPrice}*\n`;
          } else {
              msg = `Olá! Gostaria de fazer o pedido da camisa:\n\n• *${sh.team}* (${sh.type})\n  Tamanho: *${displaySize}* | Preço: *${formattedPrice}*\n`;
          }
      }
      msg += `\n`;

      if (lang === "en") {
          msg += "How do I complete the payment and shipping?";
      } else if (lang === "es") {
          msg += "¿Cómo finalizo el pago y envío?";
      } else {
          msg += "Como finalizo o pagamento e o envio?";
      }

      trackStat(sh.id, "waClicks");
      copyOrderAndOpenWhatsApp(msg);
  }

  function getSizingGuideRows() {
      const rows = [
          { size: "P", w: 50, h: 70, minW: 50, maxW: 65 },
          { size: "M", w: 52, h: 72, minW: 65, maxW: 75 },
          { size: "G", w: 54, h: 74, minW: 75, maxW: 85 },
          { size: "GG", w: 56, h: 76, minW: 85, maxW: 95 },
          { size: "XG", w: 58, h: 78, minW: 95, maxW: 110 },
          { size: "3GG", w: 62, h: 80, minW: 110, maxW: 125 },
          { size: "4GG", w: 66, h: 82, minW: 125, maxW: 140 }
      ];

      return rows.map(r => {
          let sizeLabel = translateSize(r.size, state.sizeStandard, "BR");
          let widthVal = r.w;
          let heightVal = r.h;
          let minWeightVal = r.minW;
          let maxWeightVal = r.maxW;

          let lenUnit = "cm";
          let wUnit = "kg";

          if (state.sizeStandard === "US") {
              widthVal = (r.w / 2.54).toFixed(1);
              heightVal = (r.h / 2.54).toFixed(1);
              minWeightVal = Math.round(r.minW * 2.20462);
              maxWeightVal = Math.round(r.maxW * 2.20462);
              lenUnit = "in";
              wUnit = "lbs";
          }

          return `
    <div class="sizing-cell">${sizeLabel}</div>
    <div class="sizing-cell">${widthVal} ${lenUnit}</div>
    <div class="sizing-cell">${heightVal} ${lenUnit}</div>
    <div class="sizing-cell">${minWeightVal} ${wUnit}</div>
    <div class="sizing-cell">${maxWeightVal} ${wUnit}</div>
  `;
      }).join("");
  }

  function changeDetailImage(direction) {
      const sh = state.activeDetailShirt;
      if (!sh) return;
      const mediaList = getShirtMedia(sh);
      if (mediaList.length <= 1) return;

      state.detailActiveIndex = (state.detailActiveIndex + direction + mediaList.length) % mediaList.length;
      renderDetailModal();
  }

  function selectDetailImage(idx) {
      state.detailActiveIndex = idx;
      renderDetailModal();
  }

  window.scrollThumbnails = (direction) => {
      const container = document.getElementById("detail-thumbnails-container");
      if (container) {
          container.scrollLeft += direction * 100;
      }
  };

  function renderDetailModal() {
      try {
          const sh = state.activeDetailShirt;
          if (!sh) return;

          const lang = state.language || "pt";
          const mediaList = getShirtMedia(sh);
          const images = getShirtImages(sh);
          const activeIdx = state.detailActiveIndex % (mediaList.length || 1);

          let imageContent = "";
          let navButtonsHTML = "";
          let thumbnailsHTML = "";

          // Detecta esgotado: só quando há estoque cadastrado E todos os valores são 0
          const _stockVals = sh.stock ? Object.values(sh.stock) : [];
          const _isOutOfStock = _stockVals.length > 0 && _stockVals.reduce((a, b) => a + (parseInt(b) || 0), 0) === 0;

          if (mediaList.length > 0) {
              const item = mediaList[activeIdx];
              if (item.type === 'video') {
                  const parsedVideo = parseVideoUrl(item.url);
                  if (parsedVideo) {
                      if (parsedVideo.type === 'raw') {
                          imageContent = `<video src="${parsedVideo.embedUrl}" controls autoplay muted playsinline webkit-playsinline style="width:100%;height:100%;object-fit:contain;border-radius:8px;max-height:250px;position:relative;z-index:10;pointer-events:auto;"></video>`;
                      } else if (parsedVideo.type === 'youtube' || parsedVideo.type === 'tiktok' || parsedVideo.type === 'instagram') {
                          imageContent = `<iframe src="${parsedVideo.embedUrl}" style="width:100%;height:100%;min-height:250px;border:none;border-radius:8px;position:relative;z-index:10;pointer-events:auto;" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>`;
                      } else {
                          // iframe genérico: mostra com aviso de que pode não funcionar em todos os sites
                          imageContent = `<iframe src="${parsedVideo.embedUrl}" style="width:100%;height:100%;min-height:250px;border:none;border-radius:8px;position:relative;z-index:10;pointer-events:auto;" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
                      }
                  } else {
                      imageContent = `<video src="${item.url}" controls muted playsinline webkit-playsinline style="width:100%;height:100%;object-fit:contain;border-radius:8px;max-height:250px;position:relative;z-index:10;pointer-events:auto;"></video>`;
                  }
              } else {
                  const imageOnlyIdx = images.indexOf(item.url);
                  imageContent = `<img class="detail-img" src="${item.url}" alt="${sh.team}" onclick="openLightbox(${imageOnlyIdx >= 0 ? imageOnlyIdx : 0})">`;
              }

              if (mediaList.length > 1) {
                  navButtonsHTML = `
      <button class="detail-nav-btn prev" onclick="changeDetailImage(-1)">‹</button>
      <button class="detail-nav-btn next" onclick="changeDetailImage(1)">›</button>
    `;

                  let visibleThumbnails = [];
                  if (mediaList.length <= 4) {
                      visibleThumbnails = mediaList.map((item, i) => ({ item, originalIndex: i }));
                  } else {
                      // Gera 4 índices centrados ao redor de activeIdx com loop/módulo infinito
                      for (let offset = -1; offset <= 2; offset++) {
                          const origIdx = (activeIdx + offset + mediaList.length) % mediaList.length;
                          visibleThumbnails.push({
                              item: mediaList[origIdx],
                              originalIndex: origIdx
                          });
                      }
                  }

                  thumbnailsHTML = `
      <div class="thumbnails-slider-wrapper" style="position: relative; display: flex; align-items: center; justify-content: center; width: 100%; max-width: 100%; overflow: hidden; margin-top: 12px;">
        ${mediaList.length > 4 ? `
          <button class="thumb-nav-btn prev" onclick="event.stopPropagation(); changeDetailImage(-1)" style="background: rgba(0,0,0,0.55); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 50%; color: #ffffff; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; position: absolute; left: 0; font-size: 14px; line-height: 1;">‹</button>
        ` : ""}
        <div class="detail-thumbnails" id="detail-thumbnails-container" style="display: flex; gap: 8px; justify-content: center; padding: 4px ${mediaList.length > 4 ? '30px' : '0px'}; max-width: 100%;">
          ${visibleThumbnails.map(({ item, originalIndex }) => {
                      const isVideo = item.type === 'video';
                      const thumbSrc = isVideo ? (images[0] || "") : item.url;
                      const isActive = originalIndex === activeIdx;
                      return `
              <div class="detail-thumbnail ${isActive ? 'active' : ''}"
                   onclick="selectDetailImage(${originalIndex})"
                   style="width: 50px; height: 50px; flex-shrink: 0; border-radius: 8px; border: 2px solid ${isActive ? 'var(--primary)' : 'var(--panel-border)'}; overflow: hidden; cursor: pointer; background: rgba(255,255,255,0.02); display: flex; align-items: center; justify-content: center; transition: all 0.2s ease; position: relative;">
                ${thumbSrc ? `<img src="${thumbSrc}" style="max-width: 100%; max-height: 100%; object-fit: contain;" loading="lazy">` : `<div style="color:var(--text-muted)">👕</div>`}
                ${isVideo ? `
                  <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; color: #ffffff;">
                    <i data-lucide="play" style="width: 16px; height: 16px; fill: currentColor;"></i>
                  </div>
                ` : ""}
              </div>
            `;
                  }).join("")}
        </div>
        ${mediaList.length > 4 ? `
          <button class="thumb-nav-btn next" onclick="event.stopPropagation(); changeDetailImage(1)" style="background: rgba(0,0,0,0.55); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 50%; color: #ffffff; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; position: absolute; right: 0; font-size: 14px; line-height: 1;">›</button>
        ` : ""}
      </div>
    `;
              }
          } else {
              imageContent = getJerseySVG(sh.color || "#111827");
          }

          const displaySelectedSize = state.selectedSize ? translateSize(state.selectedSize, state.sizeStandard, "BR") : "";

          document.getElementById("detail-modal-content").innerHTML = `
  <div class="modal-title">
    <i data-lucide="eye"></i> ${TRANSLATIONS[lang].detailTitle}
  </div>
  <div class="detail-grid">
    <div>
      <div class="detail-img-box" style="--detail-accent-opacity: ${sh.color}22">
        ${imageContent}
        ${navButtonsHTML}
      </div>
      ${thumbnailsHTML}
    </div>
    <div class="detail-info">
      <div>
        <span class="detail-type">${sh.type}</span>
        <h2 class="detail-team">${sh.team}</h2>
      </div>
      <div class="detail-price">${formatPrice(sh.price)}</div>

      <div>
        <div class="size-selector-title">
          <span>${TRANSLATIONS[lang].sizeTitle}</span>
          ${state.selectedSize ? `<span style="color:var(--primary); font-weight:800;">${TRANSLATIONS[lang].sizeSelected}: ${displaySelectedSize}</span>` : `<span style="color:#ef4444;">${TRANSLATIONS[lang].sizeRequired}</span>`}
        </div>
        <div class="size-chips">
          ${sh.sizes.map(sz => {
              const displaySize = translateSize(sz, state.sizeStandard, "BR");
              const sizeStock = sh.stock && sh.stock[sz] !== undefined ? parseInt(sh.stock[sz]) : null;
              const isSizeOutOfStock = sizeStock === 0;
              return `
              <button class="size-chip ${state.selectedSize === sz ? 'selected' : ''} ${isSizeOutOfStock ? 'out-of-stock-chip' : ''}"
                      onclick="selectDetailSize('${sz}')"
                      style="display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.2; padding: 6px 12px; min-width: 44px;">
                <span style="font-size:13px; font-weight:700;">${displaySize}</span>
                ${isSizeOutOfStock ? `<span style="font-size:7px; font-weight:600; opacity:0.85; margin-top:2px;">Encomendar</span>` : ''}
              </button>
            `;
          }).join("")}
        </div>
      <!-- Tabela de Medidas -->
      <div style="margin-top: 15px;">
        <div class="sizing-guide-trigger" onclick="toggleSizingGuide()">
          <span>${TRANSLATIONS[lang].sizeGuide}</span>
          <i data-lucide="${state.sizingGuideOpen ? 'chevron-up' : 'chevron-down'}"></i>
        </div>
        <div class="sizing-guide-table ${state.sizingGuideOpen ? 'active' : ''}">
          <div class="sizing-grid">
            <div class="sizing-header">${TRANSLATIONS[lang].tam}</div>
            <div class="sizing-header">${TRANSLATIONS[lang].width}</div>
            <div class="sizing-header">${TRANSLATIONS[lang].height}</div>
            <div class="sizing-header">${TRANSLATIONS[lang].weightMin}</div>
            <div class="sizing-header">${TRANSLATIONS[lang].weightMax}</div>

            ${getSizingGuideRows()}
          </div>
          <p class="sizing-note">${TRANSLATIONS[lang].sizingNote}</p>
        </div>
      </div>

      ${getStoreInfoHTML()}

      ${(function () {
                  let isCurrentSelectionOutOfStock = false;
                  if (state.selectedSize) {
                      const szStock = sh.stock && sh.stock[state.selectedSize] !== undefined ? parseInt(sh.stock[state.selectedSize]) : null;
                      if (szStock === 0) {
                          isCurrentSelectionOutOfStock = true;
                      }
                  } else {
                      isCurrentSelectionOutOfStock = _isOutOfStock;
                  }

                  const btnCartText = isCurrentSelectionOutOfStock
                      ? (lang === 'en' ? 'Pre-order (Bag)' : (lang === 'es' ? 'Encargar (Bolsa)' : 'Encomendar (Sacola)'))
                      : TRANSLATIONS[lang].addToCartBtn;

                  const btnBuyText = isCurrentSelectionOutOfStock
                      ? (lang === 'en' ? 'Pre-order via WhatsApp' : (lang === 'es' ? 'Encargar por WhatsApp' : 'Encomendar pelo WhatsApp'))
                      : TRANSLATIONS[lang].buyNowBtn;

                  return `
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 15px;">
            <button class="btn-secondary" onclick="addToCart()" style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 13px; padding: 12px; margin: 0; min-height: 44px; text-transform: none; border-radius: 10px;">
              <i data-lucide="shopping-bag" style="width: 18px; height: 18px;"></i> ${btnCartText}
            </button>
            <button class="btn-primary" onclick="sendWhatsAppOrder()" style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 13px; padding: 12px; margin: 0; min-height: 44px; text-transform: none; border-radius: 10px; box-shadow: none;">
              <i data-lucide="message-circle" style="width: 18px; height: 18px;"></i> ${btnBuyText}
            </button>
          </div>
        `;
              })()}
      <button class="btn-secondary" onclick="shareShirtLink(${sh.id})"
              style="display:flex; align-items:center; justify-content:center; gap:8px; width:100%; margin:10px 0 0; padding:11px; font-size:12.5px; font-weight:700; text-transform:none; border-radius:10px;">
        <i data-lucide="share-2" style="width:16px; height:16px;"></i> ${TRANSLATIONS[lang].shareShirtBtn}
      </button>

      <div class="trust-badge-modal">
        <i data-lucide="shield-check"></i> ${TRANSLATIONS[lang].secureGuarantee}
      </div>
    </div>
  </div>
`;
          if (window.lucide) {
              window.lucide?.createIcons();
          }
      } catch (e) {
          console.error("Erro ao renderizar modal de detalhe:", e);
      }
  }

  /* -----------------------------------------
     MODAL: EDITA CAMISA (VENDEDOR)
     ----------------------------------------- */
  function parseVideoUrl(url) {
      if (!url) return null;
      url = url.trim();
      // YouTube Shorts & Watch & Embed & Mobile
      let ytMatch = url.match(/(?:shorts\/|embed\/|watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      if (ytMatch) {
          return {
              type: 'youtube',
              id: ytMatch[1],
              embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=1&loop=1&playlist=${ytMatch[1]}`
          };
      }
      // TikTok video or share link
      let tiktokMatch = url.match(/tiktok\.com\/.*\/video\/([0-9]+)/) || url.match(/tiktok\.com\/t\/([a-zA-Z0-9]+)/);
      if (tiktokMatch) {
          return {
              type: 'tiktok',
              id: tiktokMatch[1],
              embedUrl: `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`
          };
      }
      // Instagram Reels
      let instaMatch = url.match(/instagram\.com\/(?:reel|p)\/([a-zA-Z0-9_-]+)/);
      if (instaMatch) {
          return {
              type: 'instagram',
              id: instaMatch[1],
              embedUrl: `https://www.instagram.com/p/${instaMatch[1]}/embed/`
          };
      }
      // Blob URL (upload local da galeria)
      if (url.startsWith('blob:')) {
          return { type: 'raw', embedUrl: url };
      }
      // Arquivos de vídeo diretos (mp4, webm, ogg, mov, m4v) ou data URI
      if (url.match(/\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i) || url.startsWith('data:video/')) {
          return { type: 'raw', embedUrl: url };
      }
      // Fallback: qualquer outra URL tenta como iframe (links de plataformas não mapeadas)
      if (url.startsWith('http://') || url.startsWith('https://')) {
          return { type: 'iframe', embedUrl: url };
      }
      return null;
  }

  function getShirtMedia(sh) {
      const list = [];
      const imgs = getShirtImages(sh);
      imgs.forEach(img => {
          list.push({ type: 'image', url: img });
      });
      if (sh.video) {
          let videoUrl = sh.video;
          // Se a blob URL expirou, recria a partir do File em cache
          if (videoUrl.startsWith('blob:') && _videoFileCache[sh.id]) {
              videoUrl = URL.createObjectURL(_videoFileCache[sh.id]);
              sh.video = videoUrl; // atualiza no estado
          }
          list.push({ type: 'video', url: videoUrl });
      }
      return list;
  }

  function getShirtImages(shirt) {
      if (shirt.imgs && Array.isArray(shirt.imgs) && shirt.imgs.length > 0) {
          return shirt.imgs;
      }
      if (shirt.img) {
          return [shirt.img];
      }
      return [];
  }

  function handleCardEditClick(id) {
      const shirt = state.shirts.find(s => s.id === id);
      state.activeEditShirt = JSON.parse(JSON.stringify(shirt));
      if (!state.activeEditShirt.imgs) {
          state.activeEditShirt.imgs = state.activeEditShirt.img ? [state.activeEditShirt.img] : [];
      }
      openModal("edit-shirt-modal", renderEditShirtModal);
  }

  function openNewShirtModal() {
      state.activeEditShirt = {
          id: "new",
          team: "",
          type: "Home",
          price: "",
          sizes: ["P", "M", "G", "GG"],
          badge: "",
          color: "#10b981",
          img: "",
          imgs: [],
          category: "brasileirao"
      };
      openModal("edit-shirt-modal", renderEditShirtModal);
  }

  function toggleEditSize(sz) {
      const sh = state.activeEditShirt;
      if (!sh.stock) sh.stock = {};
      sh.sizes.forEach(s => {
          const input = document.getElementById("stock-" + s);
          if (input) sh.stock[s] = parseInt(input.value) || 0;
      });
      const index = sh.sizes.indexOf(sz);
      if (index > -1) {
          sh.sizes.splice(index, 1);
      } else {
          sh.sizes.push(sz);
      }
      renderEditShirtModal();
  }

  function handleShirtImgUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      const sh = state.activeEditShirt;
      if (!sh.imgs) sh.imgs = sh.img ? [sh.img] : [];

      if (sh.imgs.length >= 8) {
          alert("Máximo de 8 fotos permitido!");
          return;
      }

      const box = document.getElementById("shirt-upload-box");
      if (box) {
          box.innerHTML = `
              <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 100%;">
                  <div style="width: 20px; height: 20px; border: 2px solid var(--text-muted); border-top-color: var(--primary); border-radius: 50%; animation: ringRotate 1s linear infinite;"></div>
                  <span style="font-size:11px; font-weight:700; color:var(--text-muted)">Otimizando imagem...</span>
              </div>
          `;
      }

      compressAndSaveImage(file, (dataUrl) => {
          sh.imgs.push(dataUrl);
          sh.img = sh.imgs[0] || "";
          renderEditShirtModal();
      });
  }

  window.removeShirtVideo = () => {
      state.activeEditShirt.video = "";
      renderEditShirtModal();
  };

  // Mapa de File objects em memória (chave: shirt id, valor: File)
  const _videoFileCache = {};

  window.handleShirtVideoUpload = (event) => {
      const file = event.target.files[0];
      if (!file) return;

      const lang = state.language || "pt";

      if (!file.type.startsWith("video/")) {
          alert(lang === "en" ? "Please select a valid video file!" : "Por favor, selecione um arquivo de vídeo válido!");
          return;
      }

      const blobUrl = URL.createObjectURL(file);

      const videoEl = document.createElement("video");
      videoEl.style.display = "none";
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.preload = "metadata";
      document.body.appendChild(videoEl);

      let durationChecked = false;

      const proceedWithVideo = () => {
          if (durationChecked) return;
          durationChecked = true;
          videoEl.remove();
          // Guarda o File no cache pelo id da camisa (usa "_new" se ainda não tem id)
          const shirtKey = state.activeEditShirt.id || "_new";
          _videoFileCache[shirtKey] = file;
          state.activeEditShirt._videoFile = file;
          state.activeEditShirt.video = blobUrl;
          renderEditShirtModal();
      };

      videoEl.onloadedmetadata = function () {
          const duration = videoEl.duration;
          if (duration > 20) {
              durationChecked = true;
              videoEl.remove();
              URL.revokeObjectURL(blobUrl);
              alert(lang === "en" ?
                  `The selected video has ${Math.round(duration)} seconds. The limit is 20 seconds!` :
                  `O vídeo selecionado tem ${Math.round(duration)} segundos. O limite máximo é de 20 segundos!`);
              return;
          }
          proceedWithVideo();
      };

      videoEl.onerror = function () {
          console.warn("Não foi possível ler metadados do vídeo, prosseguindo.");
          proceedWithVideo();
      };

      setTimeout(() => {
          if (!durationChecked) {
              console.warn("Timeout ao ler metadados, prosseguindo.");
              proceedWithVideo();
          }
      }, 2000);

      videoEl.src = blobUrl;
  };

  function removeGalleryImg(idx) {
      const sh = state.activeEditShirt;
      if (!sh.imgs) sh.imgs = sh.img ? [sh.img] : [];
      sh.imgs.splice(idx, 1);
      sh.img = sh.imgs[0] || "";
      renderEditShirtModal();
  }

  function addGalleryImgUrl() {
      const input = document.getElementById("edit-img-url-input");
      if (!input) return;
      const url = input.value.trim();
      if (!url) return;

      const sh = state.activeEditShirt;
      if (!sh.imgs) sh.imgs = sh.img ? [sh.img] : [];

      if (sh.imgs.length >= 8) {
          alert("Máximo de 8 fotos permitido!");
          return;
      }

      sh.imgs.push(url);
      sh.img = sh.imgs[0] || "";
      renderEditShirtModal();
  }

  function saveShirt() {
      console.log('saveShirt called');
      console.log('activeEditShirt before:', state.activeEditShirt);
      const sh = state.activeEditShirt;
      console.log('sh reference:', sh);
      const team = document.getElementById("edit-team").value.trim();
      const type = document.getElementById("edit-type").value.trim();
      const price = document.getElementById("edit-price").value.trim();
      const category = document.getElementById("edit-category").value;
      const badge = document.getElementById("edit-badge").value;
      const color = document.getElementById("edit-color").value;
      const videoInput = document.getElementById("edit-video") ? document.getElementById("edit-video").value.trim() : "";
      // Preserve existing blob video if no new link provided
      const video = videoInput || (sh.video && sh.video.startsWith("blob:") ? sh.video : "");


      if (!team) {
          alert("Preencha o Nome do Time!");
          return;
      }
      if (!price) {
          alert("Preencha o preço!");
          return;
      }
      if (sh.sizes.length === 0) {
          alert("Escolha pelo menos 1 tamanho disponível!");
          return;
      }

      sh.team = team;
      sh.type = type || "Home";
      sh.price = price;
      sh.category = category;
      sh.badge = badge;
      sh.color = color;
      sh.video = video;

      // Salva estoque por tamanho
      const stock = {};
      sh.sizes.forEach(sz => {
          const input = document.getElementById("stock-" + sz);
          if (input) stock[sz] = parseInt(input.value) || 0;
      });
      sh.stock = stock;

      // Se todos os tamanhos zerados, marca como esgotado automaticamente
      const totalStock = Object.values(stock).reduce((a, b) => a + b, 0);
      if (Object.keys(stock).length > 0 && totalStock === 0) {
          sh.badge = "Esgotado";
      } else if (sh.badge === "Esgotado") {
          sh.badge = ""; // Limpa o badge se agora tem estoque
      }

      if (sh.id === "new") {
          sh.id = Math.max(...state.shirts.map(s => s.id), 0) + 1;
          // Transfere o cache de vídeo do id temporário para o id real
          if (_videoFileCache["_new"]) {
              _videoFileCache[sh.id] = _videoFileCache["_new"];
              delete _videoFileCache["_new"];
          }
          state.shirts.push(sh);
      } else {
          state.shirts = state.shirts.map(s => s.id === sh.id ? sh : s);
      }

      saveState(true);
      renderCategories();
      renderCountIndicator();
      renderGrid();
      closeModal("edit-shirt-modal");
  }

  function deleteShirt(id) {
      if (confirm("Tem certeza que deseja excluir esta camisa do catálogo?")) {
          state.shirts = state.shirts.filter(s => s.id !== id);
          saveState(true);
          renderCategories();
          renderCountIndicator();
          renderGrid();
          closeModal("edit-shirt-modal");
      }
  }

  function renderEditShirtModal() {
      const sh = state.activeEditShirt;
      if (!sh) return;

      const allSizes = ["P", "M", "G", "GG", "XG", "3GG", "4GG"];
      const isNew = sh.id === "new";

      const images = getShirtImages(sh);

      let galleryHTML = "";
      if (images.length > 0) {
          galleryHTML = `
    <div class="edit-gallery-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 12px;">
      ${images.map((imgUrl, idx) => `
        <div class="edit-gallery-item" style="position: relative; aspect-ratio: 1; border: 1px solid var(--panel-border); border-radius: 8px; overflow: hidden; background: rgba(255,255,255,0.02); display: flex; align-items: center; justify-content: center;">
          <img src="${imgUrl}" style="max-width: 100%; max-height: 100%; object-fit: contain;">
          <button type="button" class="btn-remove-gallery-img" onclick="removeGalleryImg(${idx})" style="position: absolute; top: 4px; right: 4px; background: #ef4444; color: #ffffff; border: none; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; cursor: pointer; font-weight: bold; line-height: 1;">×</button>
        </div>
      `).join("")}
    </div>
  `;
      }

      const canAddMore = images.length < 8;

      const uploadBoxHTML = canAddMore ? `
  <div class="image-upload-box" id="shirt-upload-box" onclick="document.getElementById('shirt-file-input').click()" style="min-height: 80px; padding: 15px; margin-bottom: 10px;">
    <i data-lucide="image" style="width:24px; height:24px; color:var(--text-muted)"></i>
    <span style="font-size:12px; font-weight:700;">+ Adicionar Foto (Upload)</span>
    <span style="font-size:10px; color:var(--text-muted)">Até 8 fotos (${images.length}/8)</span>
  </div>
  <input type="file" id="shirt-file-input" accept="image/*" style="display:none;" onchange="handleShirtImgUpload(event)">
` : `
  <div style="font-size: 11px; color: var(--text-muted); text-align: center; margin-bottom: 10px; padding: 10px; border: 1px dashed var(--panel-border); border-radius: 8px;">
    Limite máximo de 8 fotos atingido.
  </div>
`;

      const addUrlHTML = canAddMore ? `
  <div style="display: flex; gap: 8px; margin-top: 10px;">
    <input id="edit-img-url-input" placeholder="https://exemplo.com/camisa.jpg" style="flex: 1; margin: 0; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: 10px; padding: 10px 14px; font-size: 14px; color: var(--text-main); outline: none;">
    <button class="btn-primary" type="button" onclick="addGalleryImgUrl()" style="padding: 10px 14px; font-size: 12px; border-radius: 10px; box-shadow: none; min-height: auto;">
      Adicionar URL
    </button>
  </div>
` : `
  <div style="font-size: 11px; color: var(--text-muted); text-align: center; margin-top: 10px;">
    Limite máximo atingido. Remova fotos para adicionar novas URLs.
  </div>
`;

      let videoEditorHTML = "";
      if (sh.video) {
          const isLocalVideo = sh.video.startsWith("data:video/") || sh.video.startsWith("blob:");
          videoEditorHTML = `
    <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 8px;">
      <div style="width: 100px; height: 100px; border-radius: 8px; overflow: hidden; border: 1px solid var(--panel-border); background: rgba(0,0,0,0.2); position: relative; display: flex; align-items: center; justify-content: center;">
        ${isLocalVideo ? `
          <video src="${sh.video}" style="width: 100%; height: 100%; object-fit: cover;" muted playsinline webkit-playsinline controls></video>
        ` : `
          <div style="font-size: 11px; text-align: center; padding: 4px; color: var(--text-muted); display: flex; flex-direction: column; align-items: center; gap: 4px;">
            <i data-lucide="video" style="width:16px; height:16px;"></i>
            <span>Vídeo por Link</span>
          </div>
        `}
        <button type="button" onclick="removeShirtVideo()" style="position: absolute; top: 4px; right: 4px; background: #ef4444; color: #ffffff; border: none; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; cursor: pointer; font-weight: bold; line-height: 1; z-index: 5;">×</button>
      </div>
    </div>
  `;
      } else {
          videoEditorHTML = `
    <div style="margin-top: 10px;">
      <div class="image-upload-box" onclick="document.getElementById('video-file-input').click()" style="min-height: 60px; padding: 10px; border: 1px dashed var(--panel-border); border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; background: rgba(255,255,255,0.01);">
        <i data-lucide="video" style="width: 20px; height: 20px; color: var(--text-muted);"></i>
        <span style="font-size: 12px; font-weight: 700;">+ Enviar Vídeo da Galeria (Máx 20s)</span>
      </div>
      <input type="file" id="video-file-input" accept="video/*" style="display:none;" onchange="handleShirtVideoUpload(event)">
    </div>
  `;
      }

      document.getElementById("edit-shirt-modal-content").innerHTML = `
  <div class="modal-title">
    <i data-lucide="${isNew ? 'plus-circle' : 'edit-2'}"></i> ${isNew ? 'Adicionar Nova Camisa' : 'Editar Camisa'}
  </div>

  <div class="field">
    <label>Fotos da Camisa (Máx 8)</label>
    ${galleryHTML}
    ${uploadBoxHTML}
  </div>

  <div class="field">
    <label>Ou adicione Foto por Link/URL</label>
    ${addUrlHTML}
  </div>

  <div class="field">
    <label>Vídeo do Produto (Link ou Galeria)</label>
    <input id="edit-video" value="${sh.video && !sh.video.startsWith('data:') && !sh.video.startsWith('blob:') ? sh.video : ''}" placeholder="Cole o link do TikTok, Reels ou YouTube Shorts...">
    ${videoEditorHTML}
  </div>

  <div class="field">
    <label>Nome do Clube / Time *</label>
    <input id="edit-team" value="${sh.team}" placeholder="Ex: Barcelona, Flamengo">
  </div>

  <div class="field-row">
    <div class="field">
      <label>Tipo / Modelo</label>
      <input id="edit-type" value="${sh.type}" placeholder="Ex: Home 25/26, Retrô, Treino">
    </div>
    <div class="field">
      <label>Preço (R$) *</label>
      <input id="edit-price" value="${sh.price}" placeholder="Ex: 149.90">
    </div>
  </div>

  <div class="field-row">
    <div class="field">
      <label>Liga / Categoria</label>
      <select id="edit-category">
        ${CATEGORIES.filter(c => c.id !== 'all' && c.id !== 'bestseller').map(c => `
          <option value="${c.id}" ${sh.category === c.id ? 'selected' : ''}>${c.label}</option>
        `).join("")}
      </select>
    </div>
    <div class="field">
      <label>Destaque / Badge</label>
      <select id="edit-badge">
        <option value="" ${!sh.badge ? 'selected' : ''}>Nenhum</option>
        ${BADGES.map(b => `<option value="${b}" ${sh.badge === b ? 'selected' : ''}>${b}</option>`).join("")}
      </select>
    </div>
  </div>

  <div class="field-row">
    <div class="field">
      <label>Cor Tema do Card (Hexadecimal)</label>
      <input type="color" id="edit-color" value="${sh.color || '#10b981'}" style="height:40px; padding:2px; cursor:pointer;">
    </div>
    <div class="field">
      <label>Tamanhos Disponíveis</label>
      <div class="size-toggles">
        ${allSizes.map(sz => {
          const active = sh.sizes.includes(sz);
          return `
            <button class="size-toggle-btn ${active ? 'active' : ''}" onclick="toggleEditSize('${sz}')">
              ${sz}
            </button>
          `;
      }).join("")}
      </div>
    </div>
  </div>

  <div class="field">
    <label>📦 Estoque por Tamanho (0 = Esgotado)</label>
    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">
      ${sh.sizes.map(sz => `
        <div style="display:flex; flex-direction:column; align-items:center; gap:4px;">
          <span style="font-size:11px; font-weight:700; color:var(--text-muted);">${sz}</span>
          <input type="number" id="stock-${sz}" min="0" value="${(sh.stock && sh.stock[sz] !== undefined) ? sh.stock[sz] : ''}" placeholder="0"
            style="width:58px; text-align:center; background:var(--input-bg); border:1px solid var(--input-border); border-radius:8px; padding:8px 4px; font-size:14px; color:var(--text-main); outline:none;">
        </div>
      `).join("")}
    </div>
    <p style="font-size:11px; color:var(--text-muted); margin-top:6px;">⚠️ Se todos os tamanhos chegarem a 0, aparece "Esgotado" automaticamente no card.</p>
  </div>

  <div class="dialog-btns">
    <button class="btn-secondary" onclick="closeModal('edit-shirt-modal')">Cancelar</button>
    ${!isNew ? `<button class="btn-danger" onclick="deleteShirt(${sh.id})">Excluir</button>` : ""}
    <button class="btn-primary" onclick="saveShirt()">Salvar Camisa</button>
  </div>
`;
      window.lucide?.createIcons();
  }

  /* -----------------------------------------
     MODAL: EDITAR PERFIL DO VENDEDOR
     ----------------------------------------- */
  function handleSellerLogoUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      const box = document.getElementById("seller-logo-box");
      if (box) {
          box.innerHTML = `<span style="font-size:11px; color:var(--text-muted)">Otimizando logo...</span>`;
      }

      compressAndSaveImage(file, (dataUrl) => {
          state.seller.logoImage = dataUrl;
          renderEditSellerModal();
      }, 250, 0.7);
  }

  function removeSellerLogo() {
      state.seller.logoImage = "";
      renderEditSellerModal();
  }

  function saveSeller() {
      const name = document.getElementById("edit-sl-name").value.trim();
      const phone = document.getElementById("edit-sl-phone").value.trim();
      const city = document.getElementById("edit-sl-city").value.trim();
      const instagram = document.getElementById("edit-sl-ig").value.trim();
      const tiktok = document.getElementById("edit-sl-tk").value.trim();
      const facebook = document.getElementById("edit-sl-fb").value.trim();
      const logo = document.getElementById("edit-sl-emoji").value.trim();
      const whatsappGroup = document.getElementById("edit-sl-wa-group").value.trim();

      if (!name || !phone || !city) {
          alert("Preencha Nome, WhatsApp e Cidade!");
          return;
      }

      state.seller.name = name;
      state.seller.phone = phone;
      state.seller.city = city;
      state.seller.instagram = instagram;
      state.seller.tiktok = tiktok;
      state.seller.facebook = facebook;
      state.seller.logo = logo || "👕";
      state.seller.whatsappGroup = whatsappGroup;

      const _v = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
      state.seller.storeInfo = {
          payment: _v("edit-sl-info-payment"),
          shipping: _v("edit-sl-info-shipping"),
          deliveryTime: _v("edit-sl-info-delivery"),
          priceNote: _v("edit-sl-info-prices"),
          extra: _v("edit-sl-info-extra")
      };
      state.seller.trustSecure = _v("edit-sl-trust1");
      state.seller.trustShipping = _v("edit-sl-trust2");
      state.seller.trustQuality = _v("edit-sl-trust3");

      saveState(true);
      // Re-render UI components that depend on seller info
      renderHeader();
      renderTrustBanner();
      renderFooter();
      renderSettingsModal?.(); // update settings if open
      renderEditSellerModal?.(); // keep modal preview up‑to‑date if still open
      closeModal("edit-seller-modal");
  }

  function renderEditSellerModal() {
      const sl = state.seller;
      if (!sl) return;
      const info = sl.storeInfo || (sl.storeInfo = { payment: "", shipping: "", deliveryTime: "", priceNote: "", extra: "" });

      const previewLogoHTML = sl.logoImage ? `
  <img class="image-upload-preview" src="${sl.logoImage}">
  <button class="btn-remove-img" onclick="removeSellerLogo()">Remover</button>
` : `
  <i data-lucide="image" style="width:24px; height:24px; color:var(--text-muted)"></i>
  <span style="font-size:11px; font-weight:700;">Substituir por Logotipo Customizado</span>
  <span style="font-size:10px; color:var(--text-muted)">Imagem quadrada ideal</span>
`;

      document.getElementById("edit-seller-modal-content").innerHTML = `
  <div class="modal-title">
    <i data-lucide="user"></i> Configurar Perfil do Vendedor
  </div>

  <div class="field">
    <label>Imagem do Logotipo (Opcional)</label>
    <div class="image-upload-box" id="seller-logo-box" onclick="document.getElementById('logo-file-input').click()">
      ${previewLogoHTML}
    </div>
    <input type="file" id="logo-file-input" accept="image/*" style="display:none;" onchange="handleSellerLogoUpload(event)">
  </div>

  <div class="field-row">
    <div class="field">
      <label>Nome da Loja *</label>
      <input id="edit-sl-name" value="${sl.name}" placeholder="Ex: Arena das Camisas">
    </div>
    <div class="field">
      <label>Emoji de Backup (Caso não use logo)</label>
      <input id="edit-sl-emoji" value="${sl.logo}" placeholder="Ex: 👕, ⚽">
    </div>
  </div>

  <div class="field-row">
    <div class="field">
      <label>WhatsApp (com DDD) *</label>
      <input id="edit-sl-phone" type="tel" value="${sl.phone}" placeholder="Ex: 11 99999-9999">
    </div>
    <div class="field">
      <label>Cidade e Estado *</label>
      <input id="edit-sl-city" value="${sl.city}" placeholder="Ex: São Paulo - SP">
    </div>
  </div>

  <div class="field">
    <label>Link do Grupo do WhatsApp (opcional)</label>
    <input id="edit-sl-wa-group" value="${sl.whatsappGroup || ''}" placeholder="Ex: https://chat.whatsapp.com/...">
  </div>

  <div class="field">
    <label>Instagram (Sem @ - Ex: minha_loja)</label>
    <input id="edit-sl-ig" value="${sl.instagram || ''}" placeholder="Ex: minha_loja">
  </div>

  <div class="field-row">
    <div class="field">
      <label>TikTok (Sem @)</label>
      <input id="edit-sl-tk" value="${sl.tiktok || ''}" placeholder="Ex: minha_loja">
    </div>
    <div class="field">
      <label>Página do Facebook (Link completo)</label>
      <input id="edit-sl-fb" value="${sl.facebook || ''}" placeholder="Ex: https://facebook.com/minhaloja">
    </div>
  </div>

  <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--panel-border);">
    <div style="font-weight:800; font-size:13px; color:var(--accent); display:flex; align-items:center; gap:8px; margin-bottom:4px;">
      <i data-lucide="store" style="width:16px;height:16px;"></i> Informações da Loja
    </div>
    <p style="font-size:11px; color:var(--text-muted); margin:0 0 14px; line-height:1.5;">
      Estes textos aparecem para o cliente na página do produto e na sacola. Deixe em branco para esconder o item.
    </p>

    <div class="field">
      <label>Formas de Pagamento</label>
      <textarea id="edit-sl-info-payment" rows="2" placeholder="Ex: Pix, cartão em até 12x e boleto." style="width:100%; resize:vertical; font-family:inherit;">${escapeHtml(info.payment || '')}</textarea>
    </div>

    <div class="field">
      <label>Frete e Envio</label>
      <textarea id="edit-sl-info-shipping" rows="2" placeholder="Ex: Enviamos para todo o Brasil. Frete grátis acima de R$ 300." style="width:100%; resize:vertical; font-family:inherit;">${escapeHtml(info.shipping || '')}</textarea>
    </div>

    <div class="field">
      <label>Prazo de Entrega</label>
      <textarea id="edit-sl-info-delivery" rows="2" placeholder="Ex: Postagem em 2 dias úteis. Entrega em 5 a 12 dias úteis." style="width:100%; resize:vertical; font-family:inherit;">${escapeHtml(info.deliveryTime || '')}</textarea>
    </div>

    <div class="field">
      <label>Preços e Descontos</label>
      <textarea id="edit-sl-info-prices" rows="2" placeholder="Ex: Preços à vista. 3 peças ou mais: 10% de desconto." style="width:100%; resize:vertical; font-family:inherit;">${escapeHtml(info.priceNote || '')}</textarea>
    </div>

    <div class="field">
      <label>Outras Informações (trocas, garantia, retirada...)</label>
      <textarea id="edit-sl-info-extra" rows="2" placeholder="Ex: Trocas em até 7 dias. Retirada em mãos combinada pelo WhatsApp." style="width:100%; resize:vertical; font-family:inherit;">${escapeHtml(info.extra || '')}</textarea>
    </div>

    <div style="font-weight:800; font-size:12px; color:var(--text-muted); margin:18px 0 10px;">
      Barra de confiança (topo do catálogo): deixe vazio para usar o texto padrão
    </div>
    <div class="field-row">
      <div class="field">
        <label>Selo 1</label>
        <input id="edit-sl-trust1" value="${escapeHtml(sl.trustSecure || '')}" placeholder="Ex: Compra 100% Segura">
      </div>
      <div class="field">
        <label>Selo 2</label>
        <input id="edit-sl-trust2" value="${escapeHtml(sl.trustShipping || '')}" placeholder="Ex: Envio para todo o Brasil">
      </div>
    </div>
    <div class="field">
      <label>Selo 3</label>
      <input id="edit-sl-trust3" value="${escapeHtml(sl.trustQuality || '')}" placeholder="Ex: Qualidade Garantida">
    </div>
  </div>

  <div class="dialog-btns">
    <button class="btn-secondary" onclick="closeModal('edit-seller-modal')">Cancelar</button>
    <button class="btn-primary" onclick="saveSeller()">Salvar Perfil</button>
  </div>
`;
      window.lucide?.createIcons();
  }

  /* -----------------------------------------
     MODAL: PERSONALIZAÇÃO DE TEMA E BACKUP
     ----------------------------------------- */
  function selectThemePreset(themeId) {
      state.theme = themeId;
      state.customBg = "";
      applyTheme();
      renderSettingsModal();
      saveState(true);
  }

  function handleCustomBgInput(val) {
      state.theme = "custom";
      state.customBg = val;
      applyTheme();
  }

  function handleCustomBgChange(val) {
      state.theme = "custom";
      state.customBg = val;
      applyTheme();
      saveState(true);
  }

  function handleBgImageUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      compressAndSaveImage(file, (dataUrl) => {
          state.bgImage = dataUrl;
          applyTheme();
          renderSettingsModal();
          saveState(true);
      }, 1000, 0.6);
  }

  function removeBgImage() {
      state.bgImage = "";
      applyTheme();
      renderSettingsModal();
      saveState(true);
  }

  function handleBgImageUrlInput(url) {
      state.bgImage = url;
      applyTheme();
      saveState(true);
  }

  function exportCatalog() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
          theme: state.theme,
          customBg: state.customBg,
          bgImage: state.bgImage,
          bgParticles: state.bgParticles,
          language: state.language,
          currency: state.currency,
          sizeStandard: state.sizeStandard,
          exchangeRates: state.exchangeRates,
          seller: state.seller,
          shirts: state.shirts
      }, null, 2));
      const anchor = document.createElement('a');
      anchor.setAttribute("href", dataStr);
      anchor.setAttribute("download", `catalogo_${state.seller.name.toLowerCase().replace(/\s+/g, '_')}.json`);
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      showToast("Download do backup iniciado!");
  }

  function triggerImportFile() {
      document.getElementById('import-file-input').click();
  }

  function handleImportFile(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function (e) {
          try {
              const imported = JSON.parse(e.target.result);
              if (imported.seller && imported.shirts) {
                  state.theme = imported.theme || "carbon";
                  state.customBg = imported.customBg || "";
                  state.bgImage = imported.bgImage || "";
                  state.bgParticles = imported.bgParticles !== false;
                  state.language = imported.language || "pt";
                  state.currency = imported.currency || "BRL";
                  state.sizeStandard = imported.sizeStandard || "BR";
                  state.exchangeRates = imported.exchangeRates || { USD: 0.20, EUR: 0.18 };
                  state.seller = imported.seller;
                  state.shirts = imported.shirts;

                  saveState(true);
                  applyTheme();
                  renderAll();
                  closeModal("settings-modal");
                  showToast("Catálogo restaurado!");
              } else {
                  alert("Estrutura de arquivo inválida. Use um arquivo gerado pela Exportação deste catálogo.");
              }
          } catch (err) {
              alert("Erro ao ler o arquivo JSON.");
          }
      };
      reader.readAsText(file);
  }

  function resetCatalogToDefault() {
      if (confirm("ATENÇÃO: Isso irá apagar todas as modificações atuais e reverter para as camisas originais de demonstração. Deseja continuar?")) {
          state.theme = defaultState.theme;
          state.customBg = defaultState.customBg;
          state.bgImage = defaultState.bgImage;
          state.bgParticles = true;
          state.language = defaultState.language;
          state.currency = defaultState.currency;
          state.sizeStandard = defaultState.sizeStandard;
          state.exchangeRates = JSON.parse(JSON.stringify(defaultState.exchangeRates));
          state.seller = JSON.parse(JSON.stringify(defaultState.seller));
          state.shirts = JSON.parse(JSON.stringify(defaultState.shirts));

          saveState(true);
          applyTheme();
          renderAll();
          closeModal("settings-modal");
          showToast("Catálogo resetado!");
      }
  }

  function renderSettingsModal() {
      const previewBgImgHTML = state.bgImage ? `
  <img class="image-upload-preview" src="${state.bgImage}">
  <button class="btn-remove-img" onclick="event.stopPropagation(); removeBgImage()">Remover Fundo</button>
` : `
  <i data-lucide="image" style="width:24px; height:24px; color:var(--text-muted)"></i>
  <span style="font-size:11px; font-weight:700;">Upload de Imagem de Fundo</span>
  <span style="font-size:10px; color:var(--text-muted)">Clique para selecionar</span>
`;

      document.getElementById("settings-modal-content").innerHTML = `
  <div class="modal-title">
    <i data-lucide="palette"></i> Design & Configurações do Catálogo
  </div>

  <div class="field">
    <label>Selecione um Tema de Fundo</label>
    <div class="themes-grid">
      ${Object.keys(THEMES).map(tKey => {
          const t = THEMES[tKey];
          const active = state.theme === tKey;
          return `
          <div class="theme-card ${active ? 'active' : ''}" onclick="selectThemePreset('${tKey}')">
            <div class="theme-preview-circle" style="background: ${t.bg}"></div>
            <span class="theme-name">${t.name}</span>
            ${active ? '<i data-lucide="check" style="width:12px; height:12px; color:var(--accent)"></i>' : ''}
          </div>
        `;
      }).join("")}
    </div>
  </div>

  <div class="field-row">
    <div class="field">
      <label>Ou Escolha uma Cor Personalizada</label>
      <input type="color" value="${state.customBg || '#090d16'}" oninput="handleCustomBgInput(this.value)" onchange="handleCustomBgChange(this.value)" style="height:44px; padding:2px; cursor:pointer;">
    </div>
    <div class="field">
      <label>Upload de Imagem de Fundo (opcional)</label>
      <div class="image-upload-box" style="height:80px;" onclick="document.getElementById('bg-file-input').click()">
        ${previewBgImgHTML}
      </div>
      <input type="file" id="bg-file-input" accept="image/*" style="display:none;" onchange="handleBgImageUpload(event)">
    </div>
  </div>

  <div class="field">
    <label>Ou insira Link/URL da Imagem de Fundo (opcional)</label>
    <input id="settings-bg-url" value="${state.bgImage && !state.bgImage.startsWith('data:') ? state.bgImage : ''}"
           placeholder="https://exemplo.com/fundo.jpg"
           oninput="handleBgImageUrlInput(this.value)">
   </div>

   <div class="field-row" style="margin-top:16px; border-top:1px solid var(--panel-border); padding-top:16px;">
     <div class="field">
       <label>Taxa Fallback USD ($) (Offline)</label>
       <input type="number" step="0.01" value="${state.exchangeRates.USD}" oninput="state.exchangeRates.USD = parseFloat(this.value) || 0.20; saveState(true);">
     </div>
     <div class="field">
       <label>Taxa Fallback EUR (€) (Offline)</label>
       <input type="number" step="0.01" value="${state.exchangeRates.EUR}" oninput="state.exchangeRates.EUR = parseFloat(this.value) || 0.18; saveState(true);">
     </div>
   </div>

   <div class="field" style="margin-top:16px; border-top:1px solid var(--panel-border); padding-top:16px;">
     <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; text-transform: none; font-size:13px; font-weight: 700; color: var(--text-main);">
       <input type="checkbox" id="settings-bg-particles" ${state.bgParticles !== false ? 'checked' : ''} onchange="toggleBgParticles(this.checked)" style="width: 18px; height: 18px; cursor: pointer; accent-color: var(--primary);">
       Ativar Bolhas de Fundo Interativas
     </label>
   </div>

   ${getStatsPanelHTML()}

   <div class="field" style="margin-top:16px;">
     <label>Backup do Catálogo</label>
     <div class="backup-actions">
       <button class="btn-backup" style="flex:1;" onclick="exportCatalog()">
         <i data-lucide="download"></i> Exportar JSON
       </button>
       <button class="btn-backup" style="flex:1;" onclick="triggerImportFile()">
         <i data-lucide="upload"></i> Importar JSON
       </button>
     </div>
     <input type="file" id="import-file-input" accept=".json" style="display:none;" onchange="handleImportFile(event)">
   </div>

   <div class="field" style="margin-top:20px; border-top:1px solid var(--panel-border); padding-top:16px;">
     <label style="color:#ef4444">Área de Perigo</label>
     <button class="btn-backup" style="color:#ef4444; border-color:rgba(239,68,68,0.2); background:rgba(239,68,68,0.05); width:100%; justify-content:center;" onclick="resetCatalogToDefault()">
       <i data-lucide="rotate-ccw"></i> Resetar para Camisas de Demonstração
     </button>
   </div>

   <div class="dialog-btns">
     <button class="btn-primary" onclick="closeModal('settings-modal')">Concluir</button>
   </div>
`;
      window.lucide?.createIcons();
  }

  window.toggleBgParticles = (enabled) => {
      state.bgParticles = enabled;
      saveState(true);
      const canvas = document.getElementById("interactive-bg-canvas");
      if (canvas) {
          canvas.style.display = enabled ? "block" : "none";
      }
  };

  window.scrollCategories = (amount) => {
      const container = document.getElementById("categories-root");
      if (container) {
          container.scrollLeft += amount;
      }
  };

  function initDragToScroll() {
      const slider = document.getElementById("categories-root");
      if (!slider) return;

      let isDown = false;
      let startX;
      let scrollLeft;

      slider.addEventListener("mousedown", (e) => {
          isDown = true;
          slider.classList.add("dragging");
          startX = e.pageX - slider.offsetLeft;
          scrollLeft = slider.scrollLeft;
      });

      slider.addEventListener("mouseleave", () => {
          isDown = false;
          slider.classList.remove("dragging");
      });

      slider.addEventListener("mouseup", () => {
          isDown = false;
          slider.classList.remove("dragging");
      });

      slider.addEventListener("mousemove", (e) => {
          if (!isDown) return;
          e.preventDefault();
          const x = e.pageX - slider.offsetLeft;
          const walk = (x - startX) * 1.5;
          slider.scrollLeft = scrollLeft - walk;
      });
  }

  function initInteractiveBg() {
      const canvas = document.getElementById("interactive-bg-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");

      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      window.addEventListener("resize", () => {
          width = canvas.width = window.innerWidth;
          height = canvas.height = window.innerHeight;
      });

      const particles = [];
      const particleCount = window.innerWidth < 768 ? 15 : 45;
      const colors = ["rgba(16, 185, 129, 0.08)", "rgba(250, 204, 21, 0.06)", "rgba(59, 130, 246, 0.05)"];

      for (let i = 0; i < particleCount; i++) {
          particles.push({
              x: Math.random() * width,
              y: Math.random() * height,
              radius: Math.random() * 80 + 30,
              vx: (Math.random() - 0.5) * 0.6,
              vy: (Math.random() - 0.5) * 0.6,
              color: colors[Math.floor(Math.random() * colors.length)],
          });
      }

      let mouse = { x: null, y: null, active: false };

      window.addEventListener("mousemove", (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
          mouse.active = true;
      });

      window.addEventListener("mouseleave", () => {
          mouse.active = false;
      });

      function animate() {
          // Se algum modal estiver aberto, pausa o processamento do canvas para liberar CPU/GPU e evitar lag ao digitar
          if (typeof isAnyModalOpen === "function" && isAnyModalOpen()) {
              requestAnimationFrame(animate);
              return;
          }

          ctx.clearRect(0, 0, width, height);

          particles.forEach((p) => {
              p.x += p.vx;
              p.y += p.vy;

              if (p.x - p.radius > width) p.x = -p.radius;
              else if (p.x + p.radius < 0) p.x = width + p.radius;

              if (p.y - p.radius > height) p.y = -p.radius;
              else if (p.y + p.radius < 0) p.y = height + p.radius;

              if (mouse.active) {
                  const dx = mouse.x - p.x;
                  const dy = mouse.y - p.y;
                  const dist = Math.sqrt(dx * dx + dy * dy);
                  if (dist < 300) {
                      const force = (300 - dist) / 3000;
                      p.vx += (dx / dist) * force * 0.2;
                      p.vy += (dy / dist) * force * 0.2;

                      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                      if (speed > 1.2) {
                          p.vx = (p.vx / speed) * 1.2;
                          p.vy = (p.vy / speed) * 1.2;
                      }
                  }
              }

              ctx.beginPath();
              ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
              ctx.fillStyle = p.color;
              ctx.fill();
          });

          requestAnimationFrame(animate);
      }

      animate();
  }

  /* -----------------------------------------
     OUTRAS INTERAÇÕES DO VENDEDOR
     ----------------------------------------- */
  function fallbackCopyText(text, successCallback, errorCallback) {
      try {
          const textArea = document.createElement("textarea");
          textArea.value = text;
          textArea.style.top = "0";
          textArea.style.left = "0";
          textArea.style.position = "fixed";
          textArea.style.opacity = "0";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          const successful = document.execCommand("copy");
          document.body.removeChild(textArea);
          if (successful) {
              if (successCallback) successCallback();
          } else {
              if (errorCallback) errorCallback();
          }
      } catch (err) {
          if (errorCallback) errorCallback();
      }
  }

  window.toggleEditMode = () => {
      state.editMode = !state.editMode;
      renderHeader();
      renderCountIndicator();
      renderGrid();
      if (window.lucide) {
          window.lucide?.createIcons();
      }

      const lang = state.language || "pt";
      const toastMsg = state.editMode ?
          (lang === "en" ? "Edit Mode enabled!" : (lang === "es" ? "¡Modo de Edición activado!" : "Modo de Edição ativado!")) :
          (lang === "en" ? "Edit Mode disabled." : (lang === "es" ? "Modo de Edición desactivado." : "Modo de Edição desativado."));
      showToast(toastMsg);
  };

  window.copyLink = () => {
      const lang = state.language || "pt";
      const url = new URL(window.location.href);
      url.search = "";
      url.hash = "";
      const clientUrl = url.toString() + '?mode=client';
      const successMsg = lang === "en"
          ? "✅ Client link copied!"
          : "✅ Link do cliente copiado! Cole no WhatsApp ou Instagram.";
      if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(clientUrl)
              .then(() => showToast(successMsg))
              .catch(() => fallbackCopyText(clientUrl, () => showToast(successMsg), () => showToast("Erro ao copiar.")));
      } else {
          fallbackCopyText(clientUrl, () => showToast(successMsg), () => showToast("Erro ao copiar."));
      }
  };



  /* -----------------------------------------
     SISTEMA DE SACOLA DE COMPRAS (CARRINHO) E LIGHTBOX
     ----------------------------------------- */
  function getItemImageHTML(item) {
      if (item.img) {
          return `<img class="cart-item-img" src="${item.img}" alt="${item.team}" loading="lazy">`;
      }
      const shirt = state.shirts.find(s => s.id === item.id);
      if (shirt) {
          const imgs = getShirtImages(shirt);
          if (imgs.length > 0) {
              return `<img class="cart-item-img" src="${imgs[0]}" alt="${item.team}" loading="lazy">`;
          }
          return `<div class="cart-item-img" style="display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.05);border-radius:6px;padding:4px;">${getJerseySVG(shirt.color || "#111827")}</div>`;
      }
      return `<div class="cart-item-img" style="display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.05);border-radius:6px;padding:4px;">${getJerseySVG("#111827")}</div>`;
  }

  function updateFloatingCart() {
      const btn = document.getElementById("floating-cart-btn");
      const badge = document.getElementById("cart-badge-count");
      if (!btn || !badge) return;

      state.cart = state.cart || [];
      const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
      badge.innerText = totalCount;

      if (totalCount > 0) {
          btn.classList.add("visible");
      } else {
          btn.classList.remove("visible");
      }
  }

  function openCart() {
      openModal("cart-modal", renderCartModal);
  }
  function addToCart() {
      const lang = state.language || "pt";
      const sh = state.activeDetailShirt;
      if (!sh) return;

      if (!state.selectedSize) {
          alert(TRANSLATIONS[lang].alertSize);
          return;
      }

      const sizeStock = sh.stock && sh.stock[state.selectedSize] !== undefined ? parseInt(sh.stock[state.selectedSize]) : null;
      const isPreOrder = sizeStock === 0 || sh.badge === "Esgotado";

      state.cart = state.cart || [];

      const existingItem = state.cart.find(item =>
          item.id === sh.id &&
          item.size === state.selectedSize
      );

      if (existingItem) {
          existingItem.quantity += 1;
          existingItem.isPreOrder = isPreOrder;
      } else {
          const imgs = getShirtImages(sh);
          const itemImg = imgs.length > 0 ? imgs[0] : "";
          state.cart.push({
              id: sh.id,
              team: sh.team,
              type: sh.type,
              price: sh.price,
              size: state.selectedSize,
              quantity: 1,
              img: itemImg,
              color: sh.color,
              isPreOrder: isPreOrder
          });
      }

      saveState();
      localStorage.setItem("catalogo_cart_local", JSON.stringify(state.cart));
      updateFloatingCart();
      closeModal("detail-modal");

      const successMsg = lang === "en" ? "Added to shopping bag!" : (lang === "es" ? "¡Añadido a la bolsa!" : "Adicionado à sacola!");
      showToast(successMsg);
  }
  function calculateCartTotals() {
      state.cart = state.cart || [];
      let totalQty = 0;
      let subtotalFinal = 0;

      state.cart.forEach(item => {
          const unitPrice = priceToNumber(item.price) || 0;
          totalQty += item.quantity;
          subtotalFinal += unitPrice * item.quantity;
      });

      return { totalQty, subtotalFinal };
  }

  function copyOrderAndOpenWhatsApp(message) {
      const lang = state.language || "pt";
      const successMsg = lang === "en"
          ? "✅ Order details copied to clipboard! Opening WhatsApp..."
          : (lang === "es" ? "✅ ¡Detalles del pedido copiados! Abriendo WhatsApp..." : "✅ Pedido copiado! Abrindo o WhatsApp...");

      const waUrl = getWhatsAppLink(message);
    if (!waUrl) {
        const heading = lang === "en" ? "Demo order" : lang === "es" ? "Pedido de demostración" : "Pedido de demonstração";
        window.alert(heading + "\n\n" + message);
        return;
    }

      // Tenta copiar para a área de transferência em background
      if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(message)
              .then(() => showToast(successMsg))
              .catch(() => fallbackCopyText(message, () => showToast(successMsg)));
      } else {
          fallbackCopyText(message, () => showToast(successMsg));
      }

      // Abre o WhatsApp imediatamente de forma síncrona para não ser bloqueado pelo popup blocker do Safari
      try {
          const newWin = window.open(waUrl, "_blank");
          if (!newWin || newWin.closed || typeof newWin.closed === 'undefined') {
              // Se foi bloqueado pelo navegador, redireciona na aba atual (fallback seguro para iOS)
              window.location.href = waUrl;
          }
      } catch (e) {
          window.location.href = waUrl;
      }
  }

  function updateCartItemQty(index, change) {
      const idx = parseInt(index);
      if (state.cart && state.cart[idx]) {
          const item = state.cart[idx];
          item.quantity += change;
          if (item.quantity <= 0) {
              state.cart.splice(idx, 1);
          }
          localStorage.setItem("catalogo_cart_local", JSON.stringify(state.cart));
          updateFloatingCart();
          renderCartModal();
      }
  }

  function removeCartItem(index) {
      const idx = parseInt(index);
      if (state.cart && state.cart[idx]) {
          state.cart.splice(idx, 1);
          localStorage.setItem("catalogo_cart_local", JSON.stringify(state.cart));
          updateFloatingCart();
          renderCartModal();
      }
  }

  function sendWhatsAppCartOrder() {
      const lang = state.language || "pt";
      if (!state.cart || state.cart.length === 0) return;

      const totals = calculateCartTotals();

      let message = "";
      if (lang === "en") {
          message = "Hello! I would like to order the following items from the catalog:\n\n";
      } else if (lang === "es") {
          message = "¡Hola! Me gustaría pedir los siguientes artículos del catálogo:\n\n";
      } else {
          message = "Olá! Gostaria de fazer o pedido dos seguintes itens do catálogo:\n\n";
      }

      state.cart.forEach(item => {
          const displaySize = translateSize(item.size, state.sizeStandard, "BR");
          const preOrderSuffix = item.isPreOrder
              ? (lang === 'en' ? ' (Pre-order)' : (lang === 'es' ? ' (Bajo pedido)' : ' (Sob Encomenda)'))
              : '';

          message += `• *${item.team}* (${item.type})\n`;
          const sizeLabel = lang === "en" ? "Size" : (lang === "es" ? "Talla" : "Tamanho");
          const qtyLabel = lang === "en" ? "Qty" : (lang === "es" ? "Cant" : "Qtd");
          const priceLabel = lang === "en" ? "Price" : (lang === "es" ? "Precio" : "Preço");

          message += `  ${sizeLabel}: *${displaySize}${preOrderSuffix}* | ${qtyLabel}: *${item.quantity}* | ${priceLabel}: *${formatPrice(priceToNumber(item.price))}*\n`;
          message += `\n`;
      });

      const itemsLabel = lang === "en" ? "Total items" : (lang === "es" ? "Total de artículos" : "Total de itens");
      message += `-------------------------\n`;
      message += `*${itemsLabel}:* ${totals.totalQty}\n`;
      message += `*Total:* ${formatPrice(totals.subtotalFinal)}\n\n`;

      if (lang === "en") {
          message += "How do I complete the payment and shipping?";
      } else if (lang === "es") {
          message += "¿Cómo finalizo el pago y envío?";
      } else {
          message += "Como finalizo o pagamento e o envio?";
      }

      (state.cart || []).forEach(item => trackStat(item.id, "waClicks"));
      copyOrderAndOpenWhatsApp(message);
  }

  function renderCartModal() {
      const lang = state.language || "pt";
      const modalContent = document.getElementById("cart-modal-content");
      if (!modalContent) return;

      if (!state.cart || state.cart.length === 0) {
          modalContent.innerHTML = `
    <div class="modal-title">
      <i data-lucide="shopping-bag"></i> ${TRANSLATIONS[lang].cartTitle}
    </div>
    <div class="cart-empty-state">
      <i data-lucide="shopping-bag"></i>
      <p>${TRANSLATIONS[lang].cartEmpty}</p>
    </div>
    <div class="dialog-btns">
      <button class="btn-primary" onclick="closeModal('cart-modal')">${lang === 'en' ? 'Close' : (lang === 'es' ? 'Cerrar' : 'Fechar')}</button>
    </div>
  `;
          window.lucide?.createIcons();
          return;
      }

      const totals = calculateCartTotals();

      let itemsHTML = state.cart.map((item, idx) => {
          const displaySize = translateSize(item.size, state.sizeStandard, "BR");
          const itemImageHTML = getItemImageHTML(item);
          const preOrderSuffix = item.isPreOrder
              ? (lang === 'en' ? ' (Pre-order)' : (lang === 'es' ? ' (Bajo pedido)' : ' (Sob Encomenda)'))
              : '';

          const itemPriceNum = priceToNumber(item.price);

          return `
    <div class="cart-item">
      ${itemImageHTML}
      <div class="cart-item-info">
        <span class="cart-item-title">${item.team}</span>
        <span class="cart-item-meta">${item.type} (${lang === 'en' ? 'Size' : (lang === 'es' ? 'Talla' : 'Tam')}: ${displaySize}${preOrderSuffix})</span>
        <span class="cart-item-price">${formatPrice(itemPriceNum)}</span>
      </div>
      <div class="cart-item-actions">
        <button class="cart-qty-btn" onclick="updateCartItemQty(${idx}, -1)">-</button>
        <span class="cart-item-qty">${item.quantity}</span>
        <button class="cart-qty-btn" onclick="updateCartItemQty(${idx}, 1)">+</button>
        <button class="cart-remove-btn" onclick="removeCartItem(${idx})">
          <i data-lucide="trash-2" style="width:16px; height:16px;"></i>
        </button>
      </div>
    </div>
  `;
      }).join("");

      modalContent.innerHTML = `
  <div class="modal-title">
    <i data-lucide="shopping-bag"></i> ${TRANSLATIONS[lang].cartTitle}
  </div>

  <div class="cart-items-list">
    ${itemsHTML}
  </div>

  <div class="cart-summary" style="margin-top: 16px;">
    <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:600; color:var(--text-muted); padding: 6px 0;">
      <span>${lang === 'en' ? 'Items' : (lang === 'es' ? 'Artículos' : 'Itens')}: <strong style="color:var(--text-main)">${totals.totalQty}</strong></span>
    </div>
    <div class="cart-summary-row total" style="display:flex; justify-content:space-between; font-size:16px; font-weight:800; padding: 10px 0 0; color: var(--text-main); border-top: 1px solid var(--panel-border); margin-top: 4px;">
      <span>Total</span>
      <span style="color:var(--accent);">${formatPrice(totals.subtotalFinal)}</span>
    </div>
  </div>

  ${getStoreInfoHTML()}

  <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px;">
    <button class="btn-primary" onclick="sendWhatsAppCartOrder()" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:14px; width:100%; border-radius:12px; font-weight:800; font-size:14px;">
      <i data-lucide="message-circle"></i> ${TRANSLATIONS[lang].cartCheckoutBtn}
    </button>
    <button class="btn-secondary" onclick="closeModal('cart-modal')" style="width:100%; font-size:13px; font-weight:700;">
      ${lang === 'en' ? 'Continue Shopping' : (lang === 'es' ? 'Seguir Comprando' : 'Continuar Comprando')}
    </button>
  </div>
`;
      window.lucide?.createIcons();
  }

  // Lightbox Modal Functions
  function openLightbox(idx) {
      const sh = state.activeDetailShirt;
      if (!sh) return;
      const images = getShirtImages(sh);
      if (images.length === 0) return;

      state.lightboxActiveIndex = idx;

      const lightbox = document.getElementById("lightbox-modal");
      const lightboxImg = document.getElementById("lightbox-img");
      if (!lightbox || !lightboxImg) return;

      lightboxImg.src = images[idx];
      lightboxImg.alt = sh.team;

      lightbox.classList.add("active");

      const prevBtn = lightbox.querySelector(".lightbox-nav-btn.prev");
      const nextBtn = lightbox.querySelector(".lightbox-nav-btn.next");
      if (prevBtn && nextBtn) {
          if (images.length > 1) {
              prevBtn.style.display = "flex";
              nextBtn.style.display = "flex";
          } else {
              prevBtn.style.display = "none";
              nextBtn.style.display = "none";
          }
      }

      window.addEventListener("keydown", handleLightboxKeyDown);
  }

  function closeLightbox() {
      const lightbox = document.getElementById("lightbox-modal");
      if (lightbox) {
          lightbox.classList.remove("active");
      }
      const img = document.getElementById("lightbox-img");
      if (img) {
          img.classList.remove("zoomed"); // Reseta zoom ao fechar
      }
      window.removeEventListener("keydown", handleLightboxKeyDown);
  }

  function changeLightboxImage(direction) {
      const sh = state.activeDetailShirt;
      if (!sh) return;
      const images = getShirtImages(sh);
      if (images.length <= 1) return;

      state.lightboxActiveIndex = (state.lightboxActiveIndex + direction + images.length) % images.length;

      const lightboxImg = document.getElementById("lightbox-img");
      if (lightboxImg) {
          lightboxImg.src = images[state.lightboxActiveIndex];
          lightboxImg.classList.remove("zoomed"); // Reseta zoom ao navegar
      }
  }

  window.toggleLightboxZoom = () => {
      const img = document.getElementById("lightbox-img");
      if (img) {
          img.classList.toggle("zoomed");
      }
  };




  function handleLightboxKeyDown(event) {
      if (event.key === "Escape") {
          closeLightbox();
      } else if (event.key === "ArrowLeft") {
          changeLightboxImage(-1);
      } else if (event.key === "ArrowRight") {
          changeLightboxImage(1);
      }
  }

  let touchStartX = 0;
  let touchEndX = 0;

  function handleLightboxTouchStart(e) {
      touchStartX = e.changedTouches[0].screenX;
  }

  function handleLightboxTouchEnd(e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipeGesture();
  }

  function handleSwipeGesture() {
      const threshold = 50;
      if (touchEndX < touchStartX - threshold) {
          changeLightboxImage(1);
      }
      if (touchEndX > touchStartX + threshold) {
          changeLightboxImage(-1);
      }
  }

  /* -----------------------------------------
     INFORMAÇÕES DA LOJA (FRETE / PAGAMENTO / PRAZO)
     ----------------------------------------- */
  function escapeHtml(str) {
      return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
  }

  function infoToHtml(str) {
      return escapeHtml(str).replace(/\n/g, "<br>");
  }

  function getStoreInfoRows() {
      const lang = state.language || "pt";
      const info = (state.seller && state.seller.storeInfo) || {};
      return [
          { icon: "credit-card", label: TRANSLATIONS[lang].infoPayment, value: info.payment },
          { icon: "truck", label: TRANSLATIONS[lang].infoShipping, value: info.shipping },
          { icon: "clock", label: TRANSLATIONS[lang].infoDelivery, value: info.deliveryTime },
          { icon: "tag", label: TRANSLATIONS[lang].infoPrices, value: info.priceNote },
          { icon: "info", label: TRANSLATIONS[lang].infoExtra, value: info.extra }
      ].filter(r => r.value && String(r.value).trim());
  }

  function getStoreInfoHTML() {
      const lang = state.language || "pt";
      const rows = getStoreInfoRows();
      if (!rows.length) return "";
      return `
  <div style="margin-top: 15px;">
    <div class="sizing-guide-trigger" onclick="toggleStoreInfo()">
      <span>${TRANSLATIONS[lang].storeInfoTitle}</span>
      <i data-lucide="${state.storeInfoOpen ? 'chevron-up' : 'chevron-down'}"></i>
    </div>
    <div class="sizing-guide-table ${state.storeInfoOpen ? 'active' : ''}">
      ${rows.map(r => `
        <div style="display:flex; gap:10px; align-items:flex-start; padding:7px 0; border-bottom:1px solid var(--panel-border);">
          <i data-lucide="${r.icon}" style="width:15px; height:15px; flex-shrink:0; margin-top:2px; color:var(--primary);"></i>
          <div style="line-height:1.5;">
            <div style="font-weight:800; font-size:11.5px; color:var(--text-main);">${escapeHtml(r.label)}</div>
            <div style="font-size:11.5px; color:var(--text-muted);">${infoToHtml(r.value)}</div>
          </div>
        </div>
      `).join("")}
    </div>
  </div>
`;
  }

  function toggleStoreInfo() {
      state.storeInfoOpen = !state.storeInfoOpen;
      const cartEl = document.getElementById("cart-modal");
      if (cartEl && cartEl.classList.contains("active")) {
          renderCartModal();
      } else if (state.activeDetailShirt) {
          renderDetailModal();
      }
      window.lucide?.createIcons();
  }

  /* -----------------------------------------
     LINK DIRETO DE CADA CAMISA (?p=ID)
     ----------------------------------------- */
  function getShirtLink(id) {
      const url = new URL(window.location.href);
      url.search = "";
      url.hash = "";
      return url.toString() + "?mode=client&p=" + encodeURIComponent(id);
  }

  function shareShirtLink(id) {
      const sh = state.shirts.find(s => String(s.id) === String(id));
      if (!sh) return;
      const lang = state.language || "pt";
      const link = getShirtLink(id);
      const okMsg = TRANSLATIONS[lang].shareShirtOk;
      const errMsg = lang === "en" ? "Could not copy the link." : (lang === "es" ? "No se pudo copiar el enlace." : "Não foi possível copiar o link.");
      const text = `👕 *${sh.team}* · ${sh.type}\n💰 ${formatPrice(sh.price)}\n\n${link}`;

      if (navigator.share) {
          navigator.share({
              title: `${sh.team} · ${sh.type}`,
              text: `${sh.team} · ${sh.type} · ${formatPrice(sh.price)}`,
              url: link
          }).catch(() => { });
          return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text)
              .then(() => showToast(okMsg))
              .catch(() => fallbackCopyText(text, () => showToast(okMsg), () => showToast(errMsg)));
      } else {
          fallbackCopyText(text, () => showToast(okMsg), () => showToast(errMsg));
      }
  }

  let _sharedShirtOpened = false;
  function maybeOpenSharedShirt() {
      if (_sharedShirtOpened) return;
      const pid = new URLSearchParams(window.location.search).get("p");
      if (!pid) return;
      const sh = (state.shirts || []).find(s => String(s.id) === String(pid));
      if (!sh) return;
      _sharedShirtOpened = true;
      // Espera o splash sair antes de abrir o modal do produto
      const startedAt = Date.now();
      (function waitSplash() {
          const splash = document.getElementById("splash-screen");
          const gone = !splash || splash.classList.contains("hide") || splash.classList.contains("hiding");
          if (gone || Date.now() - startedAt > 6000) {
              setTimeout(() => { handleCardDetailClick(sh.id); }, 350);
          } else {
              setTimeout(waitSplash, 200);
          }
      })();
  }

  function clearSharedShirtParam() {
      try {
          const url = new URL(window.location.href);
          if (!url.searchParams.has("p")) return;
          url.searchParams.delete("p");
          window.history.replaceState({}, "", url.toString());
      } catch (e) { }
  }

  /* -----------------------------------------
     PRÉVIA DO LINK (OPEN GRAPH)
     ----------------------------------------- */
  function setMetaContent(id, value) {
      const el = document.getElementById(id);
      if (el && value) el.setAttribute("content", value);
  }

  function applySeoTags() {
      const seo = CLIENT_CONFIG.seo || {};
      const url = seo.url || (window.location.origin + window.location.pathname);

      if (seo.title) document.title = seo.title;
      setMetaContent("meta-description", seo.description);
      setMetaContent("meta-og-site", seo.siteName || seo.title);
      setMetaContent("meta-og-title", seo.title);
      setMetaContent("meta-og-description", seo.description);
      setMetaContent("meta-og-image", seo.image);
      setMetaContent("meta-og-url", url);
      setMetaContent("meta-tw-title", seo.title);
      setMetaContent("meta-tw-description", seo.description);
      setMetaContent("meta-tw-image", seo.image);

      // Avisa quando o <head> e o CLIENT_CONFIG.seo saíram de sincronia.
      // Vale lembrar: o WhatsApp lê SOMENTE as tags escritas no <head>.
      const headTitle = document.getElementById("meta-og-title");
      if (seo.title && headTitle && !headTitle.dataset.synced) {
          headTitle.dataset.synced = "1";
      }
      if (!seo.image) {
          console.warn("[Prévia do link] CLIENT_CONFIG.seo.image está vazio, o link vai aparecer sem imagem no WhatsApp.");
      }
  }

  /* -----------------------------------------
     CONTADOR POR PRODUTO (VISUALIZAÇÕES E CLIQUES)
     ----------------------------------------- */
  const FIREBASE_STATS_PATH = CLIENT_CONFIG.statsPath || (CLIENT_CONFIG.dbPath + "_stats");
  const LOCAL_STATS_KEY = "catalogo_stats_local";

  function getLocalStats() {
      try { return JSON.parse(localStorage.getItem(LOCAL_STATS_KEY) || "{}"); }
      catch (e) { return {}; }
  }

  function getStat(shirtId, field) {
      const row = state.stats && state.stats[shirtId];
      return (row && parseInt(row[field])) || 0;
  }

  function trackStat(shirtId, field) {
      if (shirtId === undefined || shirtId === null) return;
      // Não conta a navegação do próprio vendedor
      if (_adminUnlocked || state.editMode) return;

      // Visualização conta uma vez por produto por sessão
      if (field === "views") {
          try {
              const seenKey = "catalogo_seen_" + shirtId;
              if (sessionStorage.getItem(seenKey)) return;
              sessionStorage.setItem(seenKey, "1");
          } catch (e) { }
      }

      // Espelho local: garante o contador mesmo sem Firebase
      try {
          const local = getLocalStats();
          local[shirtId] = local[shirtId] || { views: 0, waClicks: 0 };
          local[shirtId][field] = (parseInt(local[shirtId][field]) || 0) + 1;
          localStorage.setItem(LOCAL_STATS_KEY, JSON.stringify(local));
          if (!firebaseDb) {
              state.stats = local;
          }
      } catch (e) { }

      if (!firebaseDb) return;
      try {
          const ref = firebaseDb.ref(FIREBASE_STATS_PATH + "/" + shirtId + "/" + field);
          if (firebase.database.ServerValue && firebase.database.ServerValue.increment) {
              ref.set(firebase.database.ServerValue.increment(1)).catch(() => { });
          } else {
              ref.transaction(v => (parseInt(v) || 0) + 1);
          }
      } catch (e) {
          console.warn("[Estatísticas] Não foi possível registrar:", e);
      }
  }

  function initStats() {
      if (!firebaseDb) {
          state.stats = getLocalStats();
          return;
      }
      try {
          firebaseDb.ref(FIREBASE_STATS_PATH).on("value", function (snap) {
              state.stats = snap.val() || {};
              if (state.editMode) renderGrid();
              const settingsEl = document.getElementById("settings-modal");
              if (settingsEl && settingsEl.classList.contains("active")) renderSettingsModal();
          });
      } catch (e) {
          console.warn("[Estatísticas] Leitura indisponível:", e);
          state.stats = getLocalStats();
      }
  }

  function getStatsRanking() {
      return (state.shirts || [])
          .map(sh => ({
              id: sh.id,
              team: sh.team,
              type: sh.type,
              views: getStat(sh.id, "views"),
              waClicks: getStat(sh.id, "waClicks")
          }))
          .filter(r => r.views > 0 || r.waClicks > 0)
          .sort((a, b) => (b.views + b.waClicks * 3) - (a.views + a.waClicks * 3));
  }

  function getStatsPanelHTML() {
      const ranking = getStatsRanking();
      const totalViews = ranking.reduce((a, r) => a + r.views, 0);
      const totalClicks = ranking.reduce((a, r) => a + r.waClicks, 0);

      if (!ranking.length) {
          return `
    <div class="field" style="margin-top:20px; border-top:1px solid var(--panel-border); padding-top:16px;">
      <label>Desempenho das Camisas</label>
      <p style="font-size:11.5px; color:var(--text-muted); line-height:1.6; margin:0;">
        Ainda não há dados. Assim que os clientes abrirem o catálogo, você vai ver aqui
        quais camisas são mais visualizadas e quais mais levam a pedidos no WhatsApp.
      </p>
    </div>
  `;
      }

      const top = ranking.slice(0, 10);
      return `
  <div class="field" style="margin-top:20px; border-top:1px solid var(--panel-border); padding-top:16px;">
    <label>Desempenho das Camisas</label>
    <div style="display:flex; gap:10px; margin-bottom:12px;">
      <div style="flex:1; background:rgba(0,0,0,0.15); border:1px solid var(--panel-border); border-radius:10px; padding:10px; text-align:center;">
        <div style="font-size:18px; font-weight:800; color:var(--text-main);">${totalViews}</div>
        <div style="font-size:10px; font-weight:700; color:var(--text-muted);">VISUALIZAÇÕES</div>
      </div>
      <div style="flex:1; background:rgba(0,0,0,0.15); border:1px solid var(--panel-border); border-radius:10px; padding:10px; text-align:center;">
        <div style="font-size:18px; font-weight:800; color:var(--primary);">${totalClicks}</div>
        <div style="font-size:10px; font-weight:700; color:var(--text-muted);">PEDIDOS NO WHATS</div>
      </div>
    </div>
    <div style="background:rgba(0,0,0,0.15); border:1px solid var(--panel-border); border-radius:12px; padding:10px 12px;">
      ${top.map((r, i) => {
          const conv = r.views > 0 ? Math.round((r.waClicks / r.views) * 100) : 0;
          return `
          <div style="display:flex; align-items:center; gap:10px; padding:7px 0; ${i < top.length - 1 ? 'border-bottom:1px solid var(--panel-border);' : ''}">
            <span style="font-size:11px; font-weight:800; color:var(--text-muted); width:18px;">${i + 1}º</span>
            <div style="flex:1; min-width:0;">
              <div style="font-size:12px; font-weight:700; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(r.team)}</div>
              <div style="font-size:10px; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(r.type)}</div>
            </div>
            <div style="text-align:right; font-size:11px; font-weight:700; color:var(--text-muted); white-space:nowrap;">
              👁 ${r.views} · 💬 ${r.waClicks}
              <div style="font-size:9.5px; color:${conv >= 15 ? 'var(--primary)' : 'var(--text-muted)'};">${conv}% de interesse</div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
    <button class="btn-backup" style="width:100%; justify-content:center; margin-top:10px; font-size:11.5px;" onclick="resetStats()">
      <i data-lucide="rotate-ccw"></i> Zerar Estatísticas
    </button>
  </div>
`;
  }

  function resetStats() {
      if (!confirm("Zerar todas as visualizações e cliques? Não dá para desfazer.")) return;
      try { localStorage.removeItem(LOCAL_STATS_KEY); } catch (e) { }
      state.stats = {};
      if (firebaseDb) {
          firebaseDb.ref(FIREBASE_STATS_PATH).remove().catch(() => { });
      }
      renderSettingsModal();
      if (state.editMode) renderGrid();
      showToast("Estatísticas zeradas.");
  }

  function isClientMode() {
      const urlParams = new URLSearchParams(window.location.search);
      const mode = urlParams.get('mode');
      if (mode === 'vendor') return false; // link gerado por "Abrir editor em outro dispositivo"
      return mode === 'client' || window.location.hash === '#client';
  }

  /* -----------------------------------------
     EXPOSIÇÃO GLOBAL DAS FUNÇÕES (onclick inline)
     ----------------------------------------- */
  window.saveShirt = saveShirt;
  window.deleteShirt = deleteShirt;
  window.saveSeller = saveSeller;
  window.openNewShirtModal = openNewShirtModal;
  window.handleCardEditClick = handleCardEditClick;
  window.toggleEditSize = toggleEditSize;
  window.handleShirtImgUpload = handleShirtImgUpload;
  window.removeGalleryImg = removeGalleryImg;
  window.addGalleryImgUrl = addGalleryImgUrl;
  window.closeModal = closeModal;
  window.openModal = openModal;
  window.handleCardDetailClick = handleCardDetailClick;
  window.selectDetailSize = selectDetailSize;
  window.toggleSizingGuide = toggleSizingGuide;
  window.sendWhatsAppOrder = sendWhatsAppOrder;
  window.changeDetailImage = changeDetailImage;
  window.selectDetailImage = selectDetailImage;
  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;
  window.changeLightboxImage = changeLightboxImage;
  window.changeCardImage = changeCardImage;
  window.handleSellerLogoUpload = handleSellerLogoUpload;
  window.removeSellerLogo = removeSellerLogo;
  window.selectThemePreset = selectThemePreset;
  window.handleCustomBgInput = handleCustomBgInput;
  window.handleCustomBgChange = handleCustomBgChange;
  window.handleBgImageUpload = handleBgImageUpload;
  window.removeBgImage = removeBgImage;
  window.handleBgImageUrlInput = handleBgImageUrlInput;
  window.exportCatalog = exportCatalog;
  window.triggerImportFile = triggerImportFile;
  window.handleImportFile = handleImportFile;
  window.resetCatalogToDefault = resetCatalogToDefault;
  window.updateSearch = updateSearch;
  window.setCategory = setCategory;
  window.changeLanguage = changeLanguage;
  window.changeCurrency = changeCurrency;
  window.changeSizeStandard = changeSizeStandard;
  window.addToCart = addToCart;
  window.openCart = openCart;
  window.updateCartItemQty = updateCartItemQty;
  window.removeCartItem = removeCartItem;
  window.sendWhatsAppCartOrder = sendWhatsAppCartOrder;
  window.toggleStoreInfo = toggleStoreInfo;
  window.resetStats = resetStats;
  window.trackStat = trackStat;
  window.shareShirtLink = shareShirtLink;
  window.getShirtLink = getShirtLink;
  window.scrollCategories = window.scrollCategories || function () { };
  window.scrollThumbnails = function (dir) {
      const container = document.getElementById("detail-thumbnails-container");
      if (container) container.scrollLeft += dir * 120;
  };

  /* -----------------------------------------
     INICIALIZAÇÃO DO SISTEMA
     ----------------------------------------- */
  // Dispara inicialização
  window.onload = () => initialize();

  const CACHE_KEY = "catalogo_cache_cliente";

  // IndexedDB Wrapper para armazenamento ilimitado e sem travamentos
  const DB_NAME = CLIENT_CONFIG.localDbName;
  const STORE_NAME = "catalog_state";
  const DB_VERSION = 1;

  function getDB() {
      return new Promise((resolve, reject) => {
          const request = indexedDB.open(DB_NAME, DB_VERSION);
          request.onupgradeneeded = (e) => {
              const db = e.target.result;
              if (!db.objectStoreNames.contains(STORE_NAME)) {
                  db.createObjectStore(STORE_NAME);
              }
          };
          request.onsuccess = (e) => resolve(e.target.result);
          request.onerror = (e) => reject(e.target.error);
      });
  }

  async function setLocalItem(key, value) {
      try {
          const db = await getDB();
          return new Promise((resolve, reject) => {
              const transaction = db.transaction(STORE_NAME, "readwrite");
              const store = transaction.objectStore(STORE_NAME);
              const request = store.put(value, key);
              request.onsuccess = () => resolve();
              request.onerror = () => reject(request.error);
          });
      } catch (e) {
          console.error("IndexedDB set error, falling back to localStorage", e);
          try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {}
      }
  }

  async function getLocalItem(key) {
      try {
          const db = await getDB();
          return new Promise((resolve, reject) => {
              const transaction = db.transaction(STORE_NAME, "readonly");
              const store = transaction.objectStore(STORE_NAME);
              const request = store.get(key);
              request.onsuccess = () => {
                  if (request.result !== undefined && request.result !== null) {
                      resolve(request.result);
                  } else {
                      // Se não achar no IndexedDB, tenta migrar do antigo localStorage
                      try {
                          const val = localStorage.getItem(key);
                          if (val) {
                              const parsed = JSON.parse(val);
                              // Salva no IndexedDB de forma definitiva
                              setLocalItem(key, parsed);
                              resolve(parsed);
                          } else {
                              resolve(null);
                          }
                      } catch (err) {
                          resolve(null);
                      }
                  }
              };
              request.onerror = () => reject(request.error);
          });
      } catch (e) {
          console.error("IndexedDB get error, falling back to localStorage", e);
          try {
              const val = localStorage.getItem(key);
              return val ? JSON.parse(val) : null;
          } catch (err) {
              return null;
          }
      }
  }

  async function initialize() {
      if (isClientMode()) {
          state.editMode = false;
      }

      const urlParams = new URLSearchParams(window.location.search);
      const urlData = urlParams.get('d');

      function applyData(d) {
          state.theme = d.theme || "carbon";
          state.customBg = d.customBg || "";
          state.bgImage = d.bgImage || "";
          state.bgParticles = d.bgParticles !== false;
          state.language = d.language || "pt";
          state.currency = d.currency || "BRL";
          state.sizeStandard = (d.sizeStandard && SIZE_MAPPING[d.sizeStandard]) ? d.sizeStandard : "BR";
          state.exchangeRates = d.exchangeRates || { USD: 0.20, EUR: 0.18 };
          state.seller = d.seller || defaultState.seller;
          if (!state.seller.whatsappGroup) {
              state.seller.whatsappGroup = "";
          }
          // Compatibilidade com catálogos salvos antes das "Informações da Loja"
          state.seller.storeInfo = Object.assign(
              { payment: "", shipping: "", deliveryTime: "", priceNote: "", extra: "" },
              state.seller.storeInfo || {}
          );
          if (state.seller.trustSecure === undefined) state.seller.trustSecure = "";
          if (state.seller.trustShipping === undefined) state.seller.trustShipping = "";
          if (state.seller.trustQuality === undefined) state.seller.trustQuality = "";
          let shirts = d.shirts || defaultState.shirts;
          if (shirts && !Array.isArray(shirts)) {
              shirts = Object.values(shirts).filter(Boolean);
          }
          state.shirts = shirts;
          state.lastUpdated = d.lastUpdated || 0;
          try {
              const savedCart = localStorage.getItem("catalogo_cart_local");
              state.cart = savedCart ? JSON.parse(savedCart) : [];
          } catch (e) { state.cart = []; }
      }

      function finalize() {
          fetchExchangeRates(); applyTheme(); renderAll();
          initDragToScroll(); initInteractiveBg();
          const appEl = document.getElementById("app");
          if (appEl) appEl.style.visibility = "visible";
          hideSplash();

          // Executa a otimização de imagens antigas em segundo plano 2 segundos após inicializar
          applySeoTags();
          initStats();
          maybeOpenSharedShirt();

          setTimeout(() => {
              if (typeof optimizeExistingImages === "function") {
                  optimizeExistingImages();
              }
          }, 2000);
      }

      // Inicializa Firebase sempre
      const fbConfig = getFirebaseConfig();
      const fbOk = initFirebase(fbConfig);

      // ── URL com dados embutidos (só usa se sem Firebase) ──
      if (urlData && !fbOk) {
          try {
              applyData(JSON.parse(decodeURIComponent(escape(atob(urlData)))));
              finalize();
              return;
          } catch (e) { console.warn('URL param error', e); }
      }

      if (isClientMode()) {
          // ── Modo Cliente ──
          // Carrega do cache local IndexedDB primeiro de forma instantânea
          const cached = await getLocalItem(CACHE_KEY);
          if (cached) {
              applyData(cached);
              finalize();
          }

          if (fbOk) {
              loadFromFirebase(function (remoteData) {
                  if (remoteData) {
                      const localTime = cached ? (cached.lastUpdated || 0) : 0;
                      const remoteTime = remoteData.lastUpdated || 0;
                      const hasLocalTimestamp = cached && cached.lastUpdated && cached.lastUpdated > 0;

                      // Se não houver cache local, se o local não tiver timestamp, ou o remoto for mais recente (ou se ambos forem 0), atualiza
                      if (!cached || !hasLocalTimestamp || remoteTime > localTime) {
                          try {
                              applyData(remoteData);
                              renderAll();
                              maybeOpenSharedShirt();
                              setLocalItem(CACHE_KEY, remoteData);
                          } catch (e) { }
                      }
                  }
                  if (!cached) finalize();
              });
              return;
          }

          if (!cached) {
              applyData(defaultState);
              finalize();
          }
          return;
      }

      // ── Modo Vendedor ──
      // Carrega o catálogo completo (com fotos) instantaneamente do IndexedDB (sem travar)
      const savedLocal = await getLocalItem("catalogo_camisas_vendedor");
      if (savedLocal) {
          try { applyData(savedLocal); } catch (e) { applyData(defaultState); }
      } else {
          applyData(defaultState);
          state.seller = JSON.parse(JSON.stringify(defaultState.seller));
          state.shirts = JSON.parse(JSON.stringify(defaultState.shirts));
      }
      finalize();

      if (fbOk) {
          loadFromFirebase(function (remoteData) {
              if (remoteData) {
                  const localTime = state.lastUpdated || 0;
                  const remoteTime = remoteData.lastUpdated || 0;
                  const hasLocalTimestamp = state.lastUpdated && state.lastUpdated > 0;

                  // Se não tiver timestamp local (primeiro carregamento após migração) ou se o remoto for estritamente mais recente
                  if (!hasLocalTimestamp || remoteTime > localTime) {
                      try {
                          applyData(remoteData);
                          renderAll();
                          maybeOpenSharedShirt();
                          setLocalItem("catalogo_camisas_vendedor", remoteData);
                      } catch (e) { }
                  } else if (localTime > remoteTime) {
                      // Banco de dados local é mais recente (sinal de salvamento anterior pendente ou interrompido).
                      // Sincroniza o Firebase silenciosamente em segundo plano para autorrecuperar e evitar perda de dados!
                      console.log("[Sincronizador] Sincronizando alterações locais pendentes com a nuvem...");
                      saveToFirebase(state);
                  }
              }
          });
      }
  }

  // Proteção contra cópia não autorizada do catálogo e inspeção de dados/código
  (function () {
      // Impede clique com botão direito
      document.addEventListener("contextmenu", e => e.preventDefault());

      // Impede atalhos comuns de inspeção e salvamento de arquivo
      document.addEventListener("keydown", e => {
          // F12
          if (e.keyCode === 123) {
              e.preventDefault();
              return false;
          }
          // Ctrl+S (Salvar), Ctrl+U (Ver Código Fonte)
          if (e.ctrlKey && (e.key === 's' || e.key === 'S' || e.key === 'u' || e.key === 'U')) {
              e.preventDefault();
              return false;
          }
          // Ctrl+Shift+I / J / C (DevTools)
          if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
              e.preventDefault();
              return false;
          }
      });
  })();
