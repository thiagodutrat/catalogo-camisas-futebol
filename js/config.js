// A demonstração usa armazenamento local e nenhuma ligação com uma loja real.
const CLIENT_CONFIG = {
    firebase: {},
    dbPath: "catalogo_data",
    statsPath: "catalogo_stats",
    localDbName: "CatalogoCamisasDemoDB",
    seo: {
        title: "Catálogo de Camisas de Futebol",
        description: "Catálogo demonstrativo de camisas de futebol com busca, filtros, tamanhos e sacola.",
        siteName: "Catálogo de Camisas",
        url: "",
        image: ""
    },
    // Código público da demonstração. Desbloqueia edições apenas neste navegador.
    adminPassword: "demo"
};
