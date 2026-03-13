export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  manufacturer: string;
  model: string;
  year: string;
  sku: string;
  condition: string;
  price: number;
  oldPrice: number;
  discount: number;
  installments: string;
  description: string;
  specs: Record<string, string>;
  warranty: string;
  origin: string;
  traceability: string;
  images: string[];
  featured: boolean;
  popular: boolean;
  similarIds: number[];
}

// Real product images from Renova Ecopeças website
const IMG_BASE = "https://images.tcdn.com.br/img/img_prod/732709";

const realImages = {
  diferencial_dianteiro: `${IMG_BASE}/diferencial_dianteiro_volkswagen_amarok_2_0_2012_901541_1_249540986a111697a83b51faa5a4afe5.jpg`,
  diferencial_traseiro: `${IMG_BASE}/diferencial_traseiro_toyota_hilux_3_0_2015_901519_1_233892c244e4aa55941ccf7bb1ea2b10.jpg`,
  borboleta_marcha: `${IMG_BASE}/borboleta_troca_de_marcha_mitsubishi_asx_2_0_2015_901517_1_2fb77f9bc7d5a3f27feab0373e07376b.jpg`,
  semi_eixo_hyundai: `${IMG_BASE}/semi_eixo_traseiro_esquerdo_hyundai_santa_3_3_2014_865185_1_4b2823b7c49ec42a3870357cb7f4e8fd.jpg`,
  semi_eixo_ford: `${IMG_BASE}/semi_eixo_direito_ford_ka_1_0_2017_863913_6_1a0160f35ec58f5cedda0e47aa798ffb.jpg`,
  cambio_subaru: `${IMG_BASE}/cambio_automatico_cx_de_marcha_subaru_impreza_1_8_1995_1328811_1_e24d237ac2a31dc0a1157c00d48e50a5.jpg`,
  cambio_renault: `${IMG_BASE}/cambio_manual_cx_de_marcha_renault_clio_1_0_2010_1370647_1_b533b2f2ae0c30666e5e76bfb60ef883.jpg`,
  cambio_ford: `${IMG_BASE}/cambio_manual_cx_de_marcha_ford_ka_1_0_2013_1328429_1_6cfdf7f8a9fd3a0f51ede4c60d27970e.jpg`,
  modulo_farol_vw: `${IMG_BASE}/modulo_do_farol_volkswagen_touareg_4_2_2014_385403_1_430f14d90373026e76e6953eb8a04d81.jpg`,
  modulo_farol_mitsubishi: `${IMG_BASE}/modulo_do_farol_mitsubishi_pajero_2_4_2022_373979_1_462ea8be78eeb72e9cf7d8d4f6198e66.jpg`,
  modulo_farol_bmw: `${IMG_BASE}/modulo_do_farol_bmw_320_2_0_2021_368337_1_e9e0121f716bc149b93806d2d14de66d.jpg`,
  retrovisor_moto_cb: `${IMG_BASE}/retrovisor_direito_motocicleta_cb_2012_367887_1_ed44c0853b5062de3a54a4c851a83ee0.png`,
  retrovisor_moto_riva: `${IMG_BASE}/retrovisor_esquerdo_motocicleta_riva_2016_1368113_1_ed08bba2e8f68a843e0073db5e0d2ed6.jpg`,
  retrovisor_moto_intruder: `${IMG_BASE}/retrovisor_direito_motocicleta_intruder_2004_1335339_1_806178014ae8a04a6e494a895fc149d8.jpg`,
  modulo_cambio_compass: `${IMG_BASE}/modulo_cambio_compass_2022_1371295_1_ecc5ca4712bb35e126ffb20c69fa6774.jpg`,
  modulo_derivacao_palio: `${IMG_BASE}/modulo_derivacao_palio_2019_1365741_1_9a1597acdbd0e2592e7b5e1c3c2f57ba.jpg`,
  modulo_cambio_hb20: `${IMG_BASE}/modulo_cambio_hb20_2020_1357405_1_94dce0ca2e82415b48c68d3724d11328.jpg`,
};

export const products: Product[] = [
  {
    id: 1, slug: "modulo-de-injecao-gol-1999", name: "MÓDULO DE INJEÇÃO GOL 1999",
    category: "Módulo", subcategory: "Injeção Eletrônica", manufacturer: "Volkswagen", model: "Gol", year: "1999",
    sku: "MOD-INJ-001", condition: "Usado - Testado", price: 389.90, oldPrice: 549.90, discount: 29,
    installments: "6x de R$ 64,98", description: "Módulo de injeção eletrônica original retirado de veículo com procedência comprovada. Totalmente testado e com garantia Renova Ecopeças.",
    specs: { "Marca": "Bosch", "Código Original": "0 261 206 118", "Voltagem": "12V", "Compatibilidade": "Gol 1.0 MI 1997-2002" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_farol_vw, realImages.modulo_derivacao_palio], featured: true, popular: true, similarIds: [2, 5, 12]
  },
  {
    id: 2, slug: "retrovisor-manual-direito-fiat-uno-2014", name: "RETROVISOR MANUAL DIREITO FIAT UNO 2014",
    category: "Lataria e Carroceria", subcategory: "Retrovisores", manufacturer: "Fiat", model: "Uno", year: "2014",
    sku: "RET-DIR-002", condition: "Usado - Bom estado", price: 129.90, oldPrice: 189.90, discount: 32,
    installments: "3x de R$ 43,30", description: "Retrovisor manual lado direito para Fiat Uno 2014. Peça original em bom estado de conservação.",
    specs: { "Lado": "Direito", "Tipo": "Manual", "Cor": "Preto", "Compatibilidade": "Uno Vivace 2011-2016" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.retrovisor_moto_riva, realImages.retrovisor_moto_cb], featured: false, popular: true, similarIds: [1, 8, 15]
  },
  {
    id: 3, slug: "lanterna-esquerda-hyundai-hb20-2015", name: "LANTERNA ESQUERDA HYUNDAI HB20 2015",
    category: "Iluminação", subcategory: "Lanternas", manufacturer: "Hyundai", model: "HB20", year: "2015",
    sku: "LAN-ESQ-003", condition: "Usado - Testado", price: 219.90, oldPrice: 329.90, discount: 33,
    installments: "4x de R$ 54,97", description: "Lanterna traseira lado esquerdo original Hyundai HB20 2015. Sem trincas, sem danos, funcionamento perfeito.",
    specs: { "Lado": "Esquerdo", "Tipo": "LED", "Cor da Lente": "Fumê", "Compatibilidade": "HB20 Hatch 2012-2019" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_farol_mitsubishi, realImages.modulo_farol_bmw], featured: true, popular: true, similarIds: [4, 10, 20]
  },
  {
    id: 4, slug: "bomba-direcao-eletro-hidraulica-renault-logan-2015", name: "BOMBA DE DIREÇÃO ELETRO HIDRÁULICA RENAULT LOGAN 2015",
    category: "Mecânica", subcategory: "Direção", manufacturer: "Renault", model: "Logan", year: "2015",
    sku: "BOM-DIR-004", condition: "Usado - Revisado", price: 699.90, oldPrice: 999.90, discount: 30,
    installments: "10x de R$ 69,99", description: "Bomba de direção eletro-hidráulica completa para Renault Logan 2015. Revisada e testada.",
    specs: { "Tipo": "Eletro-hidráulica", "Voltagem": "12V", "Marca": "TRW", "Compatibilidade": "Logan/Sandero 2014-2019" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.diferencial_dianteiro, realImages.diferencial_traseiro], featured: true, popular: false, similarIds: [1, 7, 18]
  },
  {
    id: 5, slug: "capo-renault-megane-2009", name: "CAPÔ RENAULT MEGANE 2009",
    category: "Lataria e Carroceria", subcategory: "Capôs", manufacturer: "Renault", model: "Megane", year: "2009",
    sku: "CAP-REN-005", condition: "Usado - Bom estado", price: 459.90, oldPrice: 649.90, discount: 29,
    installments: "6x de R$ 76,65", description: "Capô original Renault Megane 2009. Em bom estado, sem amassados significativos.",
    specs: { "Material": "Aço", "Cor Original": "Prata", "Peso": "12kg", "Compatibilidade": "Megane 2006-2012" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_renault, realImages.cambio_ford], featured: false, popular: false, similarIds: [2, 9, 22]
  },
  {
    id: 6, slug: "semi-eixo-esquerdo-fiat-grand-siena-2016", name: "SEMI-EIXO ESQUERDO FIAT GRAND SIENA 2016",
    category: "Mecânica", subcategory: "Transmissão", manufacturer: "Fiat", model: "Grand Siena", year: "2016",
    sku: "SEI-ESQ-006", condition: "Usado - Revisado", price: 349.90, oldPrice: 479.90, discount: 27,
    installments: "5x de R$ 69,98", description: "Semi-eixo homocinético lado esquerdo para Fiat Grand Siena 2016. Revisado e testado.",
    specs: { "Lado": "Esquerdo", "Tipo": "Homocinético", "Estriados": "25", "Compatibilidade": "Grand Siena 2012-2020" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.semi_eixo_hyundai, realImages.semi_eixo_ford], featured: false, popular: true, similarIds: [4, 7, 30]
  },
  {
    id: 7, slug: "motor-de-partida-fiat-fastback-2023", name: "MOTOR DE PARTIDA FIAT FASTBACK 2023",
    category: "Mecânica", subcategory: "Motor de Partida", manufacturer: "Fiat", model: "Fastback", year: "2023",
    sku: "MDP-FIA-007", condition: "Usado - Testado", price: 549.90, oldPrice: 799.90, discount: 31,
    installments: "8x de R$ 68,74", description: "Motor de partida original Fiat Fastback 2023. Peça testada em bancada com garantia.",
    specs: { "Marca": "Denso", "Voltagem": "12V", "Potência": "1.4kW", "Compatibilidade": "Fastback/Pulse 2021+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.diferencial_traseiro, realImages.diferencial_dianteiro], featured: true, popular: true, similarIds: [4, 6, 12]
  },
  {
    id: 8, slug: "farol-esquerdo-toyota-corolla-2020", name: "FAROL ESQUERDO TOYOTA COROLLA 2020",
    category: "Iluminação", subcategory: "Faróis", manufacturer: "Toyota", model: "Corolla", year: "2020",
    sku: "FAR-ESQ-008", condition: "Usado - Perfeito estado", price: 899.90, oldPrice: 1399.90, discount: 36,
    installments: "10x de R$ 89,99", description: "Farol esquerdo full LED original Toyota Corolla 2020. Estado impecável.",
    specs: { "Lado": "Esquerdo", "Tipo": "Full LED", "Marca": "Koito", "Compatibilidade": "Corolla 2020-2024" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_farol_bmw, realImages.modulo_farol_vw], featured: true, popular: true, similarIds: [3, 10, 20]
  },
  {
    id: 9, slug: "porta-dianteira-direita-honda-civic-2018", name: "PORTA DIANTEIRA DIREITA HONDA CIVIC 2018",
    category: "Lataria e Carroceria", subcategory: "Portas", manufacturer: "Honda", model: "Civic", year: "2018",
    sku: "POR-DIR-009", condition: "Usado - Bom estado", price: 789.90, oldPrice: 1099.90, discount: 28,
    installments: "10x de R$ 78,99", description: "Porta dianteira lado direito Honda Civic 2018. Completa com vidro e motor.",
    specs: { "Lado": "Direito", "Posição": "Dianteira", "Cor": "Branco Perolizado", "Compatibilidade": "Civic 10ª geração 2017-2021" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_subaru, realImages.cambio_ford], featured: false, popular: false, similarIds: [5, 14, 25]
  },
  {
    id: 10, slug: "painel-instrumento-chevrolet-onix-2022", name: "PAINEL DE INSTRUMENTO CHEVROLET ONIX 2022",
    category: "Botão e Componente Elétrico", subcategory: "Painéis", manufacturer: "Chevrolet", model: "Onix", year: "2022",
    sku: "PNL-INS-010", condition: "Usado - Testado", price: 459.90, oldPrice: 649.90, discount: 29,
    installments: "6x de R$ 76,65", description: "Painel de instrumentos digital completo Chevrolet Onix 2022.",
    specs: { "Tipo": "Digital", "Marca": "Delphi", "Quilometragem": "32.450 km", "Compatibilidade": "Onix/Onix Plus 2020+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.borboleta_marcha, realImages.modulo_cambio_hb20], featured: false, popular: true, similarIds: [1, 12, 28]
  },
  {
    id: 11, slug: "radio-multimidia-jeep-compass-2021", name: "RÁDIO MULTIMÍDIA JEEP COMPASS 2021",
    category: "Rádio e Multimídia", subcategory: "Central Multimídia", manufacturer: "Jeep", model: "Compass", year: "2021",
    sku: "RAD-MUL-011", condition: "Usado - Perfeito estado", price: 1299.90, oldPrice: 1899.90, discount: 32,
    installments: "10x de R$ 129,99", description: "Central multimídia original Jeep Compass 2021 com tela de 10.1 polegadas.",
    specs: { "Tela": "10.1 polegadas", "Tipo": "Touchscreen", "Conexões": "USB, Bluetooth, CarPlay", "Compatibilidade": "Compass 2017+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_compass, realImages.modulo_derivacao_palio], featured: true, popular: false, similarIds: [10, 28, 35]
  },
  {
    id: 12, slug: "modulo-abs-volkswagen-polo-2020", name: "MÓDULO ABS VOLKSWAGEN POLO 2020",
    category: "Módulo", subcategory: "ABS", manufacturer: "Volkswagen", model: "Polo", year: "2020",
    sku: "MOD-ABS-012", condition: "Usado - Testado", price: 679.90, oldPrice: 949.90, discount: 28,
    installments: "8x de R$ 84,99", description: "Módulo ABS completo Volkswagen Polo 2020. Testado em bancada.",
    specs: { "Marca": "Bosch", "Tipo": "ABS + ESP", "Código": "2GS 614 517 A", "Compatibilidade": "Polo/Virtus 2018+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_hb20, realImages.modulo_farol_vw], featured: false, popular: true, similarIds: [1, 10, 30]
  },
  {
    id: 13, slug: "roda-aro-17-honda-hrv-2019", name: "RODA ARO 17 HONDA HR-V 2019",
    category: "Roda e Pneu", subcategory: "Rodas", manufacturer: "Honda", model: "HR-V", year: "2019",
    sku: "ROD-A17-013", condition: "Usado - Bom estado", price: 349.90, oldPrice: 499.90, discount: 30,
    installments: "5x de R$ 69,98", description: "Roda original aro 17 Honda HR-V 2019. Sem marcas de uso excessivo.",
    specs: { "Aro": "17\"", "Furação": "5x114", "Offset": "ET50", "Compatibilidade": "HR-V 2015-2022" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.diferencial_dianteiro, realImages.semi_eixo_ford], featured: false, popular: false, similarIds: [14, 25, 32]
  },
  {
    id: 14, slug: "para-choque-dianteiro-hyundai-creta-2022", name: "PARA-CHOQUE DIANTEIRO HYUNDAI CRETA 2022",
    category: "Lataria e Carroceria", subcategory: "Para-choques", manufacturer: "Hyundai", model: "Creta", year: "2022",
    sku: "PCH-DIA-014", condition: "Usado - Bom estado", price: 569.90, oldPrice: 849.90, discount: 33,
    installments: "8x de R$ 71,24", description: "Para-choque dianteiro completo Hyundai Creta 2022. Com grade e suportes.",
    specs: { "Posição": "Dianteiro", "Cor": "Preto (sem pintura)", "Acessórios": "Com grade", "Compatibilidade": "Creta 2022+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_renault, realImages.cambio_subaru], featured: true, popular: true, similarIds: [5, 9, 22]
  },
  {
    id: 15, slug: "espelho-retrovisor-eletrico-esquerdo-vw-tcross-2021", name: "ESPELHO RETROVISOR ELÉTRICO ESQUERDO VW T-CROSS 2021",
    category: "Lataria e Carroceria", subcategory: "Retrovisores", manufacturer: "Volkswagen", model: "T-Cross", year: "2021",
    sku: "RET-ELE-015", condition: "Usado - Perfeito estado", price: 289.90, oldPrice: 429.90, discount: 33,
    installments: "4x de R$ 72,47", description: "Retrovisor elétrico esquerdo VW T-Cross 2021. Com sensor de ponto cego.",
    specs: { "Lado": "Esquerdo", "Tipo": "Elétrico com rebatimento", "Sensor": "Ponto cego", "Compatibilidade": "T-Cross 2019+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.retrovisor_moto_cb, realImages.retrovisor_moto_intruder], featured: false, popular: false, similarIds: [2, 9, 14]
  },
  {
    id: 16, slug: "alternador-ford-ka-2018", name: "ALTERNADOR FORD KA 2018",
    category: "Mecânica", subcategory: "Alternadores", manufacturer: "Ford", model: "Ka", year: "2018",
    sku: "ALT-FOR-016", condition: "Usado - Revisado", price: 429.90, oldPrice: 599.90, discount: 28,
    installments: "6x de R$ 71,65", description: "Alternador original Ford Ka 2018, 90A. Revisado e testado em bancada.",
    specs: { "Amperagem": "90A", "Voltagem": "12V", "Marca": "Valeo", "Compatibilidade": "Ka/Ka+ 2014-2021" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.semi_eixo_ford, realImages.semi_eixo_hyundai], featured: false, popular: true, similarIds: [4, 7, 18]
  },
  {
    id: 17, slug: "compressor-ar-condicionado-nissan-kicks-2020", name: "COMPRESSOR AR CONDICIONADO NISSAN KICKS 2020",
    category: "Mecânica", subcategory: "Ar Condicionado", manufacturer: "Nissan", model: "Kicks", year: "2020",
    sku: "CMP-AC-017", condition: "Usado - Testado", price: 799.90, oldPrice: 1199.90, discount: 33,
    installments: "10x de R$ 79,99", description: "Compressor do ar condicionado Nissan Kicks 2020. Funcionamento perfeito.",
    specs: { "Tipo": "Scroll", "Marca": "Calsonic Kansei", "Gás": "R134a", "Compatibilidade": "Kicks 2017+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.diferencial_traseiro, realImages.diferencial_dianteiro], featured: true, popular: false, similarIds: [4, 16, 30]
  },
  {
    id: 18, slug: "caixa-cambio-automatica-chevrolet-tracker-2021", name: "CAIXA DE CÂMBIO AUTOMÁTICA CHEVROLET TRACKER 2021",
    category: "Mecânica", subcategory: "Câmbio", manufacturer: "Chevrolet", model: "Tracker", year: "2021",
    sku: "CXC-AUT-018", condition: "Usado - Revisado", price: 3999.90, oldPrice: 5999.90, discount: 33,
    installments: "10x de R$ 399,99", description: "Caixa de câmbio automática 6 marchas Chevrolet Tracker 2021.",
    specs: { "Tipo": "Automática 6 marchas", "Código": "24287420", "Tração": "Dianteira", "Compatibilidade": "Tracker 2021+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_subaru, realImages.cambio_renault, realImages.cambio_ford], featured: true, popular: false, similarIds: [6, 7, 16]
  },
  {
    id: 19, slug: "farol-de-milha-esquerdo-toyota-hilux-2019", name: "FAROL DE MILHA ESQUERDO TOYOTA HILUX 2019",
    category: "Iluminação", subcategory: "Faróis de Milha", manufacturer: "Toyota", model: "Hilux", year: "2019",
    sku: "FML-ESQ-019", condition: "Usado - Bom estado", price: 149.90, oldPrice: 219.90, discount: 32,
    installments: "3x de R$ 49,97", description: "Farol de milha lado esquerdo Toyota Hilux 2019.",
    specs: { "Lado": "Esquerdo", "Tipo": "Halógeno", "Formato": "Redondo", "Compatibilidade": "Hilux 2016-2020" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_farol_mitsubishi, realImages.modulo_farol_vw], featured: false, popular: false, similarIds: [3, 8, 20]
  },
  {
    id: 20, slug: "lanterna-traseira-direita-fiat-argo-2020", name: "LANTERNA TRASEIRA DIREITA FIAT ARGO 2020",
    category: "Iluminação", subcategory: "Lanternas", manufacturer: "Fiat", model: "Argo", year: "2020",
    sku: "LAN-DIR-020", condition: "Usado - Perfeito estado", price: 189.90, oldPrice: 279.90, discount: 32,
    installments: "3x de R$ 63,30", description: "Lanterna traseira direita Fiat Argo 2020. Sem trincas.",
    specs: { "Lado": "Direito", "Tipo": "Convencional", "Cor": "Fumê", "Compatibilidade": "Argo 2017+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_farol_bmw, realImages.modulo_farol_mitsubishi], featured: false, popular: true, similarIds: [3, 8, 19]
  },
  {
    id: 21, slug: "volante-direcao-chevrolet-cruze-2019", name: "VOLANTE DE DIREÇÃO CHEVROLET CRUZE 2019",
    category: "Acessórios", subcategory: "Volantes", manufacturer: "Chevrolet", model: "Cruze", year: "2019",
    sku: "VOL-DIR-021", condition: "Usado - Bom estado", price: 359.90, oldPrice: 529.90, discount: 32,
    installments: "5x de R$ 71,98", description: "Volante multifuncional em couro Chevrolet Cruze 2019.",
    specs: { "Material": "Couro", "Funções": "Multifuncional", "Airbag": "Não incluso", "Compatibilidade": "Cruze 2017-2021" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.borboleta_marcha, realImages.modulo_cambio_compass], featured: false, popular: false, similarIds: [10, 11, 28]
  },
  {
    id: 22, slug: "paralama-dianteiro-esquerdo-renault-duster-2020", name: "PARALAMA DIANTEIRO ESQUERDO RENAULT DUSTER 2020",
    category: "Lataria e Carroceria", subcategory: "Paralamas", manufacturer: "Renault", model: "Duster", year: "2020",
    sku: "PRL-ESQ-022", condition: "Usado - Bom estado", price: 329.90, oldPrice: 479.90, discount: 31,
    installments: "5x de R$ 65,98", description: "Paralama dianteiro lado esquerdo Renault Duster 2020.",
    specs: { "Lado": "Esquerdo", "Posição": "Dianteiro", "Material": "Aço", "Compatibilidade": "Duster 2020+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_ford, realImages.cambio_renault], featured: false, popular: false, similarIds: [5, 9, 14]
  },
  {
    id: 23, slug: "cinto-seguranca-dianteiro-direito-vw-gol-2017", name: "CINTO DE SEGURANÇA DIANTEIRO DIREITO VW GOL 2017",
    category: "Acessórios", subcategory: "Cintos", manufacturer: "Volkswagen", model: "Gol", year: "2017",
    sku: "CIN-DIR-023", condition: "Usado - Testado", price: 119.90, oldPrice: 179.90, discount: 33,
    installments: "2x de R$ 59,95", description: "Cinto de segurança dianteiro lado direito VW Gol 2017 com pré-tensionador.",
    specs: { "Lado": "Direito", "Posição": "Dianteiro", "Tipo": "Com pré-tensionador", "Compatibilidade": "Gol G7 2016-2022" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_derivacao_palio, realImages.modulo_cambio_hb20], featured: false, popular: false, similarIds: [21, 25, 28]
  },
  {
    id: 24, slug: "banco-dianteiro-esquerdo-fiat-toro-2022", name: "BANCO DIANTEIRO ESQUERDO FIAT TORO 2022",
    category: "Acessórios", subcategory: "Bancos", manufacturer: "Fiat", model: "Toro", year: "2022",
    sku: "BAN-ESQ-024", condition: "Usado - Bom estado", price: 899.90, oldPrice: 1399.90, discount: 36,
    installments: "10x de R$ 89,99", description: "Banco dianteiro lado motorista Fiat Toro 2022. Couro ecológico.",
    specs: { "Lado": "Esquerdo (motorista)", "Material": "Couro ecológico", "Ajuste": "Elétrico", "Compatibilidade": "Toro 2020+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.borboleta_marcha, realImages.retrovisor_moto_riva], featured: false, popular: false, similarIds: [21, 23, 28]
  },
  {
    id: 25, slug: "vidro-parabrisa-chevrolet-s10-2021", name: "VIDRO PARABRISA CHEVROLET S10 2021",
    category: "Lataria e Carroceria", subcategory: "Vidros", manufacturer: "Chevrolet", model: "S10", year: "2021",
    sku: "VID-PAR-025", condition: "Usado - Perfeito estado", price: 549.90, oldPrice: 849.90, discount: 35,
    installments: "8x de R$ 68,74", description: "Parabrisa original Chevrolet S10 2021. Sem trincas ou arranhões.",
    specs: { "Tipo": "Laminado", "Sensor": "Com sensor de chuva", "Cor": "Verde", "Compatibilidade": "S10 2017+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_subaru, realImages.diferencial_dianteiro], featured: false, popular: false, similarIds: [9, 14, 22]
  },
  {
    id: 26, slug: "botao-vidro-eletrico-ford-ecosport-2017", name: "BOTÃO VIDRO ELÉTRICO FORD ECOSPORT 2017",
    category: "Botão e Componente Elétrico", subcategory: "Botões", manufacturer: "Ford", model: "EcoSport", year: "2017",
    sku: "BOT-VID-026", condition: "Usado - Testado", price: 89.90, oldPrice: 139.90, discount: 36,
    installments: "2x de R$ 44,95", description: "Botão de acionamento do vidro elétrico dianteiro esquerdo Ford EcoSport.",
    specs: { "Posição": "Dianteiro esquerdo", "Tipo": "Quádruplo", "Funções": "4 vidros + trava", "Compatibilidade": "EcoSport 2013-2021" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_hb20, realImages.borboleta_marcha], featured: false, popular: true, similarIds: [10, 23, 28]
  },
  {
    id: 27, slug: "carenagem-lateral-honda-cg-160-2021", name: "CARENAGEM LATERAL HONDA CG 160 2021",
    category: "Moto", subcategory: "Carenagens", manufacturer: "Honda", model: "CG 160", year: "2021",
    sku: "CAR-LAT-027", condition: "Usado - Bom estado", price: 79.90, oldPrice: 129.90, discount: 38,
    installments: "2x de R$ 39,95", description: "Carenagem lateral direita Honda CG 160 2021.",
    specs: { "Lado": "Direito", "Cor": "Vermelha", "Material": "Plástico ABS", "Compatibilidade": "CG 160 2016+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.retrovisor_moto_cb, realImages.retrovisor_moto_intruder], featured: false, popular: false, similarIds: [29, 30, 31]
  },
  {
    id: 28, slug: "ar-condicionado-painel-controle-hyundai-tucson-2020", name: "PAINEL DE CONTROLE AR CONDICIONADO HYUNDAI TUCSON 2020",
    category: "Botão e Componente Elétrico", subcategory: "Controles", manufacturer: "Hyundai", model: "Tucson", year: "2020",
    sku: "PNL-AC-028", condition: "Usado - Perfeito estado", price: 319.90, oldPrice: 479.90, discount: 33,
    installments: "5x de R$ 63,98", description: "Painel de controle do ar condicionado digital Hyundai Tucson 2020.",
    specs: { "Tipo": "Digital", "Zona": "Dual zone", "Display": "LED", "Compatibilidade": "Tucson 2017+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_compass, realImages.modulo_derivacao_palio], featured: false, popular: false, similarIds: [10, 11, 26]
  },
  {
    id: 29, slug: "guidao-yamaha-fazer-250-2019", name: "GUIDÃO YAMAHA FAZER 250 2019",
    category: "Moto", subcategory: "Guidões", manufacturer: "Yamaha", model: "Fazer 250", year: "2019",
    sku: "GUI-YAM-029", condition: "Usado - Bom estado", price: 139.90, oldPrice: 199.90, discount: 30,
    installments: "3x de R$ 46,63", description: "Guidão original Yamaha Fazer 250 2019.",
    specs: { "Material": "Alumínio", "Tipo": "Clip-on", "Acabamento": "Escovado", "Compatibilidade": "Fazer 250 2018+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.retrovisor_moto_riva, realImages.retrovisor_moto_cb], featured: false, popular: false, similarIds: [27, 30, 31]
  },
  {
    id: 30, slug: "amortecedor-dianteiro-direito-toyota-yaris-2020", name: "AMORTECEDOR DIANTEIRO DIREITO TOYOTA YARIS 2020",
    category: "Mecânica", subcategory: "Suspensão", manufacturer: "Toyota", model: "Yaris", year: "2020",
    sku: "AMR-DIR-030", condition: "Usado - Revisado", price: 259.90, oldPrice: 389.90, discount: 33,
    installments: "4x de R$ 64,97", description: "Amortecedor dianteiro direito Toyota Yaris 2020.",
    specs: { "Lado": "Direito", "Posição": "Dianteiro", "Tipo": "Pressurizado", "Compatibilidade": "Yaris 2018+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.semi_eixo_hyundai, realImages.semi_eixo_ford], featured: false, popular: false, similarIds: [4, 6, 16]
  },
  {
    id: 31, slug: "retrovisor-esquerdo-honda-cb-300-2020", name: "RETROVISOR ESQUERDO HONDA CB 300 2020",
    category: "Moto", subcategory: "Retrovisores", manufacturer: "Honda", model: "CB 300", year: "2020",
    sku: "RET-MOT-031", condition: "Usado - Bom estado", price: 49.90, oldPrice: 79.90, discount: 37,
    installments: "1x de R$ 49,90", description: "Retrovisor esquerdo original Honda CB 300 2020.",
    specs: { "Lado": "Esquerdo", "Material": "Plástico + espelho", "Rosca": "M10", "Compatibilidade": "CB 300R 2019+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.retrovisor_moto_intruder, realImages.retrovisor_moto_riva], featured: false, popular: false, similarIds: [27, 29, 30]
  },
  {
    id: 32, slug: "pneu-205-55-r16-goodyear-usado", name: "PNEU 205/55 R16 GOODYEAR USADO",
    category: "Roda e Pneu", subcategory: "Pneus", manufacturer: "Chevrolet", model: "Cruze", year: "2019",
    sku: "PNE-205-032", condition: "Usado - Meia vida", price: 149.90, oldPrice: 249.90, discount: 40,
    installments: "3x de R$ 49,97", description: "Pneu Goodyear EfficientGrip 205/55 R16 usado com meia vida útil.",
    specs: { "Medida": "205/55 R16", "Marca": "Goodyear", "Modelo": "EfficientGrip", "Sulco restante": "4mm" },
    warranty: "30 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.diferencial_dianteiro, realImages.diferencial_traseiro], featured: false, popular: false, similarIds: [13, 25, 33]
  },
  {
    id: 33, slug: "caixa-direcao-mecanica-fiat-mobi-2019", name: "CAIXA DE DIREÇÃO MECÂNICA FIAT MOBI 2019",
    category: "Mecânica", subcategory: "Direção", manufacturer: "Fiat", model: "Mobi", year: "2019",
    sku: "CXD-MEC-033", condition: "Usado - Revisado", price: 399.90, oldPrice: 599.90, discount: 33,
    installments: "6x de R$ 66,65", description: "Caixa de direção mecânica Fiat Mobi 2019. Revisada.",
    specs: { "Tipo": "Mecânica", "Marca": "TRW", "Terminais": "Inclusos", "Compatibilidade": "Mobi 2016+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_ford, realImages.semi_eixo_hyundai], featured: false, popular: false, similarIds: [4, 6, 30]
  },
  {
    id: 34, slug: "luz-freio-adicional-vw-up-2018", name: "LUZ DE FREIO ADICIONAL VW UP 2018",
    category: "Iluminação", subcategory: "Brake Light", manufacturer: "Volkswagen", model: "Up", year: "2018",
    sku: "LUZ-FRE-034", condition: "Usado - Testado", price: 69.90, oldPrice: 109.90, discount: 36,
    installments: "1x de R$ 69,90", description: "Terceira luz de freio (brake light) VW Up 2018.",
    specs: { "Tipo": "LED", "Posição": "Traseira central", "Cor": "Vermelho", "Compatibilidade": "Up 2014+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_farol_vw, realImages.modulo_farol_bmw], featured: false, popular: false, similarIds: [3, 19, 20]
  },
  {
    id: 35, slug: "dvd-player-pioneer-avh-g228bt", name: "DVD PLAYER PIONEER AVH-G228BT",
    category: "Rádio e Multimídia", subcategory: "DVD Players", manufacturer: "Ford", model: "Fiesta", year: "2016",
    sku: "DVD-PIO-035", condition: "Usado - Perfeito estado", price: 499.90, oldPrice: 749.90, discount: 33,
    installments: "6x de R$ 83,32", description: "DVD Player Pioneer AVH-G228BT com Bluetooth. Retirado de Ford Fiesta.",
    specs: { "Marca": "Pioneer", "Modelo": "AVH-G228BT", "Tela": "6.2 polegadas", "Conexões": "USB, Bluetooth, AUX" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_compass, realImages.borboleta_marcha], featured: false, popular: false, similarIds: [11, 28, 10]
  },
  {
    id: 36, slug: "escapamento-traseiro-chevrolet-onix-2019", name: "ESCAPAMENTO TRASEIRO CHEVROLET ONIX 2019",
    category: "Mecânica", subcategory: "Escapamento", manufacturer: "Chevrolet", model: "Onix", year: "2019",
    sku: "ESC-TRA-036", condition: "Usado - Bom estado", price: 179.90, oldPrice: 269.90, discount: 33,
    installments: "3x de R$ 59,97", description: "Silencioso traseiro (abafador) Chevrolet Onix 2019.",
    specs: { "Posição": "Traseiro", "Material": "Aço inox", "Tipo": "Original", "Compatibilidade": "Onix 2013-2019" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.diferencial_traseiro, realImages.semi_eixo_ford], featured: false, popular: false, similarIds: [16, 30, 33]
  },
  {
    id: 37, slug: "chave-seta-peugeot-208-2018", name: "CHAVE DE SETA PEUGEOT 208 2018",
    category: "Botão e Componente Elétrico", subcategory: "Chaves de Seta", manufacturer: "Peugeot", model: "208", year: "2018",
    sku: "CHV-SET-037", condition: "Usado - Testado", price: 159.90, oldPrice: 239.90, discount: 33,
    installments: "3x de R$ 53,30", description: "Chave de seta e limpador combinada Peugeot 208 2018.",
    specs: { "Tipo": "Combinada (seta + limpador)", "Marca": "Valeo", "Funções": "Seta, farol, limpador", "Compatibilidade": "208/2008 2013-2019" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_hb20, realImages.modulo_derivacao_palio], featured: false, popular: false, similarIds: [10, 26, 28]
  },
  {
    id: 38, slug: "suporte-parachoque-dianteiro-jeep-renegade-2021", name: "SUPORTE PARA-CHOQUE DIANTEIRO JEEP RENEGADE 2021",
    category: "Lataria e Carroceria", subcategory: "Suportes", manufacturer: "Jeep", model: "Renegade", year: "2021",
    sku: "SUP-PCH-038", condition: "Usado - Bom estado", price: 199.90, oldPrice: 299.90, discount: 33,
    installments: "3x de R$ 66,63", description: "Suporte do para-choque dianteiro lado esquerdo Jeep Renegade 2021.",
    specs: { "Lado": "Esquerdo", "Material": "Plástico reforçado", "Posição": "Dianteiro", "Compatibilidade": "Renegade 2019+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_renault, realImages.cambio_subaru], featured: false, popular: false, similarIds: [5, 14, 22]
  },
  {
    id: 39, slug: "tanque-combustivel-renault-kwid-2020", name: "TANQUE DE COMBUSTÍVEL RENAULT KWID 2020",
    category: "Mecânica", subcategory: "Tanque", manufacturer: "Renault", model: "Kwid", year: "2020",
    sku: "TNQ-CMB-039", condition: "Usado - Bom estado", price: 289.90, oldPrice: 429.90, discount: 33,
    installments: "4x de R$ 72,47", description: "Tanque de combustível completo Renault Kwid 2020.",
    specs: { "Capacidade": "28 litros", "Material": "Plástico", "Bomba": "Não inclusa", "Compatibilidade": "Kwid 2017+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.diferencial_dianteiro, realImages.cambio_ford], featured: false, popular: false, similarIds: [4, 33, 36]
  },
  {
    id: 40, slug: "kit-airbag-completo-toyota-corolla-2019", name: "KIT AIRBAG COMPLETO TOYOTA COROLLA 2019",
    category: "Acessórios", subcategory: "Airbags", manufacturer: "Toyota", model: "Corolla", year: "2019",
    sku: "AIR-KIT-040", condition: "Usado - Testado", price: 1899.90, oldPrice: 2899.90, discount: 34,
    installments: "10x de R$ 189,99", description: "Kit airbag completo Toyota Corolla 2019 com módulo, volante e cintos.",
    specs: { "Itens": "Módulo + 2 airbags + cintos", "Marca": "Toyota/Denso", "Estado": "Não acionado", "Compatibilidade": "Corolla 2015-2019" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_compass, realImages.modulo_farol_mitsubishi], featured: true, popular: false, similarIds: [8, 21, 23]
  },
  {
    id: 41, slug: "grade-frontal-nissan-march-2018", name: "GRADE FRONTAL NISSAN MARCH 2018",
    category: "Lataria e Carroceria", subcategory: "Grades", manufacturer: "Nissan", model: "March", year: "2018",
    sku: "GRA-FRO-041", condition: "Usado - Bom estado", price: 99.90, oldPrice: 159.90, discount: 38,
    installments: "2x de R$ 49,95", description: "Grade frontal cromada Nissan March 2018.",
    specs: { "Acabamento": "Cromado", "Material": "Plástico + cromo", "Tipo": "Original", "Compatibilidade": "March 2015-2020" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_renault, realImages.diferencial_traseiro], featured: false, popular: false, similarIds: [14, 22, 38]
  },
  {
    id: 42, slug: "painel-porta-traseira-esquerda-vw-nivus-2022", name: "PAINEL PORTA TRASEIRA ESQUERDA VW NIVUS 2022",
    category: "Lataria e Carroceria", subcategory: "Painéis de Porta", manufacturer: "Volkswagen", model: "Nivus", year: "2022",
    sku: "PNP-TRE-042", condition: "Usado - Bom estado", price: 229.90, oldPrice: 349.90, discount: 34,
    installments: "4x de R$ 57,47", description: "Painel (forro) da porta traseira esquerda VW Nivus 2022.",
    specs: { "Lado": "Esquerdo", "Posição": "Traseira", "Cor": "Preto", "Compatibilidade": "Nivus 2020+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.borboleta_marcha, realImages.cambio_subaru], featured: false, popular: false, similarIds: [9, 15, 24]
  },
  {
    id: 43, slug: "motor-limpador-parabrisa-fiat-cronos-2021", name: "MOTOR LIMPADOR PARABRISA FIAT CRONOS 2021",
    category: "Botão e Componente Elétrico", subcategory: "Motores Elétricos", manufacturer: "Fiat", model: "Cronos", year: "2021",
    sku: "MLI-PAR-043", condition: "Usado - Testado", price: 179.90, oldPrice: 269.90, discount: 33,
    installments: "3x de R$ 59,97", description: "Motor do limpador de parabrisa Fiat Cronos 2021.",
    specs: { "Tipo": "12V", "Marca": "Bosch", "Velocidades": "2 + intermitente", "Compatibilidade": "Cronos/Argo 2017+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_derivacao_palio, realImages.modulo_cambio_hb20], featured: false, popular: false, similarIds: [26, 37, 28]
  },
  {
    id: 44, slug: "para-lama-traseiro-fiat-strada-2022", name: "PARA-LAMA TRASEIRO FIAT STRADA 2022",
    category: "Lataria e Carroceria", subcategory: "Para-lamas", manufacturer: "Fiat", model: "Strada", year: "2022",
    sku: "PRL-TRA-044", condition: "Usado - Bom estado", price: 489.90, oldPrice: 749.90, discount: 35,
    installments: "6x de R$ 81,65", description: "Para-lama traseiro lado direito Fiat Strada 2022.",
    specs: { "Lado": "Direito", "Posição": "Traseiro", "Material": "Aço", "Compatibilidade": "Strada 2021+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_ford, realImages.semi_eixo_hyundai], featured: false, popular: false, similarIds: [5, 22, 38]
  },
  {
    id: 45, slug: "forro-teto-honda-fit-2018", name: "FORRO DE TETO HONDA FIT 2018",
    category: "Acessórios", subcategory: "Forros", manufacturer: "Honda", model: "Fit", year: "2018",
    sku: "FOR-TET-045", condition: "Usado - Bom estado", price: 279.90, oldPrice: 429.90, discount: 35,
    installments: "4x de R$ 69,97", description: "Forro do teto completo Honda Fit 2018. Cor cinza claro.",
    specs: { "Cor": "Cinza claro", "Material": "Tecido + espuma", "Acessórios": "Com suportes", "Compatibilidade": "Fit 2015-2020" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.retrovisor_moto_riva, realImages.borboleta_marcha], featured: false, popular: false, similarIds: [21, 24, 42]
  },
  {
    id: 46, slug: "barra-estabilizadora-dianteira-citroen-c4-cactus-2020", name: "BARRA ESTABILIZADORA DIANTEIRA CITROËN C4 CACTUS 2020",
    category: "Mecânica", subcategory: "Suspensão", manufacturer: "Peugeot", model: "C4 Cactus", year: "2020",
    sku: "BAR-EST-046", condition: "Usado - Revisado", price: 199.90, oldPrice: 299.90, discount: 33,
    installments: "3x de R$ 66,63", description: "Barra estabilizadora dianteira Citroën C4 Cactus 2020.",
    specs: { "Posição": "Dianteira", "Material": "Aço", "Diâmetro": "24mm", "Compatibilidade": "C4 Cactus 2018+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.semi_eixo_ford, realImages.diferencial_dianteiro], featured: false, popular: false, similarIds: [30, 33, 6]
  },
  {
    id: 47, slug: "espelho-retrovisor-interno-chevrolet-tracker-2022", name: "ESPELHO RETROVISOR INTERNO CHEVROLET TRACKER 2022",
    category: "Acessórios", subcategory: "Espelhos", manufacturer: "Chevrolet", model: "Tracker", year: "2022",
    sku: "ESP-INT-047", condition: "Usado - Perfeito estado", price: 129.90, oldPrice: 199.90, discount: 35,
    installments: "2x de R$ 64,95", description: "Espelho retrovisor interno Chevrolet Tracker 2022 com sensor de chuva/luz.",
    specs: { "Tipo": "Com sensor", "Escurecimento": "Automático", "Marca": "Gentex", "Compatibilidade": "Tracker 2021+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.retrovisor_moto_intruder, realImages.retrovisor_moto_cb], featured: false, popular: false, similarIds: [15, 21, 47]
  },
  {
    id: 48, slug: "tampa-traseira-toyota-sw4-2020", name: "TAMPA TRASEIRA TOYOTA SW4 2020",
    category: "Lataria e Carroceria", subcategory: "Tampas Traseiras", manufacturer: "Toyota", model: "SW4", year: "2020",
    sku: "TMP-TRA-048", condition: "Usado - Bom estado", price: 1299.90, oldPrice: 1999.90, discount: 35,
    installments: "10x de R$ 129,99", description: "Tampa traseira (porta-malas) completa Toyota SW4 2020.",
    specs: { "Acessórios": "Com vidro e motor limpador", "Cor": "Prata", "Material": "Aço", "Compatibilidade": "SW4 2016+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.cambio_subaru, realImages.diferencial_traseiro], featured: true, popular: false, similarIds: [9, 25, 44]
  },
  {
    id: 49, slug: "farol-led-esquerdo-fiat-pulse-2023", name: "FAROL LED ESQUERDO FIAT PULSE 2023",
    category: "Iluminação", subcategory: "Faróis", manufacturer: "Fiat", model: "Pulse", year: "2023",
    sku: "FAR-LED-049", condition: "Usado - Perfeito estado", price: 1099.90, oldPrice: 1699.90, discount: 35,
    installments: "10x de R$ 109,99", description: "Farol full LED lado esquerdo Fiat Pulse 2023.",
    specs: { "Lado": "Esquerdo", "Tipo": "Full LED", "DRL": "Integrado", "Compatibilidade": "Pulse/Fastback 2021+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_farol_mitsubishi, realImages.modulo_farol_vw, realImages.modulo_farol_bmw], featured: true, popular: true, similarIds: [3, 8, 20]
  },
  {
    id: 50, slug: "modulo-vidro-eletrico-hyundai-hb20s-2021", name: "MÓDULO VIDRO ELÉTRICO HYUNDAI HB20S 2021",
    category: "Módulo", subcategory: "Vidro Elétrico", manufacturer: "Hyundai", model: "HB20S", year: "2021",
    sku: "MOD-VEL-050", condition: "Usado - Testado", price: 199.90, oldPrice: 299.90, discount: 33,
    installments: "3x de R$ 66,63", description: "Módulo de controle do vidro elétrico Hyundai HB20S 2021.",
    specs: { "Marca": "Mabuchi", "Tipo": "4 portas", "Voltagem": "12V", "Compatibilidade": "HB20/HB20S 2020+" },
    warranty: "90 dias", origin: "Veículo sinistrado com documentação", traceability: "Rastreado via sistema Renova",
    images: [realImages.modulo_cambio_hb20, realImages.modulo_derivacao_palio], featured: false, popular: false, similarIds: [1, 12, 26]
  }
];
