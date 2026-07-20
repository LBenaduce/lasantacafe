export const navigation = [
  ["Início", "#inicio"],
  ["Cardápio", "#cardapio"],
  ["Unidades", "#unidades"],
  ["Eventos", "#eventos"],
  ["Galeria", "#galeria"],
  ["Contato", "#contato"],
] as const;

export const LA_SANTA_WHATSAPP = "555530288855";

export const highlights = [
  { icon: "☕", title: "Cafés especiais", text: "Métodos e sabores para descobrir no seu tempo." },
  { icon: "✦", title: "Doces & salgados", text: "Receitas que transformam uma pausa em um momento." },
  { icon: "⌂", title: "Ambiente acolhedor", text: "Espaço pensado para encontros, trabalho e celebrações." },
  { icon: "♡", title: "Encomendas", text: "Opções personalizadas para presentear e compartilhar." },
  { icon: "◌", title: "Eventos", text: "Coffee breaks e experiências sob medida para cada ocasião." },
];

export const menu = {
  "Cafés": [
    { name: "Espresso da casa", detail: "Intenso, aromático e equilibrado", price: "R$ 8" },
    { name: "Cappuccino cremoso", detail: "Espresso, leite e finalização especial", price: "R$ 15" },
    { name: "Coado especial", detail: "Preparo individual, com notas delicadas", price: "R$ 13" },
  ],
  "Bebidas geladas": [
    { name: "Cold brew cítrico", detail: "Café extraído a frio e toque de laranja", price: "R$ 16" },
    { name: "Latte gelado", detail: "Espresso, leite e gelo", price: "R$ 15" },
    { name: "Chocolate cremoso", detail: "Chocolate, leite e finalização da casa", price: "R$ 17" },
  ],
  "Doces": [
    { name: "Fatia de bolo", detail: "Sabor do dia, servido com afeto", price: "R$ 14" },
    { name: "Brownie da casa", detail: "Chocolate intenso e centro macio", price: "R$ 13" },
    { name: "Torta delicada", detail: "Receita sazonal com frutas", price: "R$ 16" },
  ],
  "Salgados": [
    { name: "Croissant artesanal", detail: "Massa folhada e recheio do dia", price: "R$ 17" },
    { name: "Quiche do bistrô", detail: "Receita cremosa e salada fresca", price: "R$ 22" },
    { name: "Tostado especial", detail: "Pão artesanal e combinação da casa", price: "R$ 21" },
  ],
  "Combos": [
    { name: "Pausa da manhã", detail: "Café coado e croissant", price: "R$ 25" },
    { name: "Doce encontro", detail: "Dois cafés e uma fatia de bolo", price: "R$ 34" },
    { name: "Brunch La Santa", detail: "Bebida, tostado e doce", price: "R$ 42" },
  ],
} as const;

export const units = [
  {
    name: "La Santa Centro",
    address: [
      "Rua Serafim Valandro, 1750 — Centro",
      "Santa Maria — RS",
      "CEP 97015-630",
    ],
    mapUrl:
      "https://www.google.com/maps?q=Rua%20Serafim%20Valandro%201750%20Santa%20Maria%20RS&output=embed",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Serafim+Valandro+1750+Santa+Maria+RS",
    wazeUrl:
      "https://www.waze.com/ul?q=Rua%20Serafim%20Valandro%201750%20Santa%20Maria%20RS&navigate=yes",
    whatsappMessage:
      "Olá! Gostaria de receber informações sobre a unidade La Santa Centro.",
  },
  {
    name: "La Santa Royal Plaza Shopping",
    address: [
      "Av. Nossa Senhora das Dores, 305 — Nossa Senhora das Dores",
      "Royal Plaza Shopping — térreo",
      "Santa Maria — RS",
      "CEP 97050-531",
    ],
    mapUrl:
      "https://www.google.com/maps?q=Royal%20Plaza%20Shopping%20Santa%20Maria%20RS&output=embed",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Royal+Plaza+Shopping+Santa+Maria+RS",
    wazeUrl:
      "https://www.waze.com/ul?q=Royal%20Plaza%20Shopping%20Santa%20Maria%20RS&navigate=yes",
    whatsappMessage:
      "Olá! Gostaria de receber informações sobre a unidade La Santa no Royal Plaza Shopping.",
  },
];

export const events = [
  { title: "Aniversários", text: "Doces, salgados e bolos para celebrar com personalidade." },
  { title: "Coffee breaks", text: "Composições práticas e elegantes para equipes e empresas." },
  { title: "Eventos", text: "Um menu pensado para receber bem em diferentes ocasiões." },
  { title: "Kits personalizados", text: "Presentes afetivos para clientes, equipes e pessoas especiais." },
];

export const gallery = [
  { src: "/images/la-santa/cafe-interior.jpg", alt: "Mesa de café em um ambiente iluminado e cercado por plantas", label: "Pausas com aconchego" },
  { src: "/images/la-santa/cafe-especial.jpg", alt: "Três pessoas brindando com bebidas de café", label: "Encontros que ficam" },
  { src: "/images/la-santa/doces.jpg", alt: "Sobremesa de chocolate com sorvete e calda", label: "Receitas para celebrar" },
  { src: "/images/la-santa/mesa-cafe.jpg", alt: "Café especial sendo preparado no método filtrado", label: "Cuidado em cada preparo" },
  { src: "/images/la-santa/padaria-artesanal.jpg", alt: "Pães artesanais sobre uma mesa escura", label: "Sabores artesanais" },
];
