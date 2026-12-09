/* =========================================================
   NOMAKIT · Datos de la tienda (estructura provisional)
   Árbol de categorías + productos de ejemplo.
   Para añadir una categoría o producto basta con editar este archivo.
   ========================================================= */

const BRAND = {
  name: "NOMAKIT",
  claim: "Todo lo que cabe en tu furgo. Nada que sobre.",
  propuesta: "Equipamiento plegable y compacto para vivir o viajar en furgoneta.",
};

/* Categorías principales (nivel 1) y subcategorías (nivel 2).
   Se organizan por NECESIDAD / ZONA de la furgo, no por material ni marca.
   Los atributos compartidos (medidas, peso, compatibilidad...) van como FILTROS. */
const CATEGORIES = [
  {
    slug: "mobiliario",
    img: "assets/img/mobiliario",
    pos: "30% 50%",
    name: "Mobiliario plegable",
    short: "Mobiliario",
    icon: "🪑",
    desc: "Mesas, sillas y camas que se pliegan en segundos y ocupan lo mínimo.",
    seo: "Mobiliario plegable para furgonetas camper: mesas, sillas, taburetes y camas que se guardan en el mínimo espacio.",
    subs: [
      { slug: "mesas", name: "Mesas plegables" },
      { slug: "sillas", name: "Sillas y taburetes" },
      { slug: "camas", name: "Camas y colchones plegables" },
      { slug: "toldos", name: "Toldos y sombra" },
    ],
    filters: ["precio", "peso", "medidas", "material", "compatibilidad", "color"],
  },
  {
    slug: "ducha-higiene",
    img: "assets/img/ducha-higiene",
    pos: "50% 40%",
    name: "Ducha e higiene",
    short: "Ducha",
    icon: "🚿",
    desc: "Duchas portátiles, agua y todo lo necesario para la higiene en ruta.",
    seo: "Duchas portátiles para camper, depósitos de agua, inodoros portátiles y tiendas ducha para vivir en furgoneta.",
    subs: [
      { slug: "duchas", name: "Duchas portátiles" },
      { slug: "agua", name: "Depósitos y bidones de agua" },
      { slug: "inodoros", name: "Inodoros portátiles" },
      { slug: "tiendas-ducha", name: "Tiendas ducha y vestidor" },
      { slug: "aseo", name: "Aseo y toallas compactas" },
    ],
    filters: ["precio", "capacidad", "alimentacion", "peso", "compatibilidad"],
  },
  {
    slug: "cocina",
    img: "assets/img/cocina",
    pos: "40% 50%",
    name: "Cocina compacta",
    short: "Cocina",
    icon: "🍳",
    desc: "Utensilios apilables, hornillos y neveras pensados para cocinas de 60 cm.",
    seo: "Utensilios de cocina compactos y plegables para camper: menaje apilable, hornillos, neveras portátiles y filtros de agua.",
    subs: [
      { slug: "menaje", name: "Menaje plegable y apilable" },
      { slug: "hornillos", name: "Hornillos y cocinas" },
      { slug: "neveras", name: "Neveras portátiles" },
      { slug: "despensa", name: "Despensa y conservación" },
      { slug: "agua-potable", name: "Filtros y agua potable" },
    ],
    filters: ["precio", "capacidad", "alimentacion", "material", "peso"],
  },
  {
    slug: "almacenamiento",
    img: "assets/img/almacenamiento",
    pos: "30% 60%",
    name: "Almacenamiento y orden",
    short: "Almacenamiento",
    icon: "📦",
    desc: "Cajas, organizadores y soluciones para aprovechar cada centímetro.",
    seo: "Accesorios de almacenamiento para furgoneta camper: cajas apilables, organizadores colgantes, bolsas estancas y portaequipajes.",
    subs: [
      { slug: "cajas", name: "Cajas y contenedores apilables" },
      { slug: "organizadores", name: "Organizadores colgantes" },
      { slug: "bolsas", name: "Bolsas estancas y de compresión" },
      { slug: "techo", name: "Techo y portaequipajes" },
      { slug: "fijaciones", name: "Fijaciones, ganchos e imanes" },
    ],
    filters: ["precio", "capacidad", "medidas", "material", "compatibilidad"],
  },
  {
    slug: "energia-luz",
    img: "assets/img/energia-luz",
    pos: "40% 60%",
    name: "Energía e iluminación",
    short: "Energía",
    icon: "🔋",
    desc: "Baterías portátiles, placas solares plegables y luz LED de bajo consumo.",
    seo: "Estaciones de energía portátiles, paneles solares plegables y luces LED para furgoneta camper.",
    subs: [
      { slug: "baterias", name: "Estaciones de energía portátiles" },
      { slug: "solar", name: "Paneles solares plegables" },
      { slug: "luces", name: "Iluminación LED" },
      { slug: "cargadores", name: "Cargadores y adaptadores 12 V" },
    ],
    filters: ["precio", "alimentacion", "capacidad", "peso"],
  },
];

/* Entradas transversales (no son categorías de producto, son "colecciones"). */
const COLLECTIONS = [
  { slug: "novedades", name: "Novedades", tag: "Nuevo" },
  { slug: "mas-vendidos", name: "Top Sellers", tag: "Top Seller" },
  { slug: "kits", name: "Kits ahorro", tag: "Kit" },
  { slug: "ofertas", name: "Ofertas", tag: "Oferta" },
];

/* Definición de filtros (facetas) reutilizables en las PLP. */
const FILTERS = {
  precio: { name: "Precio", options: ["Menos de 25 €", "25 – 75 €", "75 – 150 €", "Más de 150 €"] },
  peso: { name: "Peso", options: ["Menos de 1 kg", "1 – 3 kg", "3 – 6 kg", "Más de 6 kg"] },
  medidas: { name: "Medidas plegado", options: ["Ultracompacto (< 40 cm)", "Compacto (40–70 cm)", "Estándar (> 70 cm)"] },
  material: { name: "Material", options: ["Aluminio", "Silicona", "Madera", "Acero inox.", "Tela técnica"] },
  compatibilidad: { name: "Compatible con", options: ["Universal", "VW T5 / T6 / California", "Ford Transit Custom", "Fiat Ducato / Peugeot Boxer", "Mercedes Vito / Sprinter"] },
  capacidad: { name: "Capacidad", options: ["Menos de 10 L", "10 – 20 L", "20 – 40 L", "Más de 40 L"] },
  alimentacion: { name: "Alimentación", options: ["Sin electricidad", "USB / batería", "12 V", "Solar", "Gas"] },
  color: { name: "Color", options: ["Arena", "Verde bosque", "Negro", "Gris"] },
};

/* Colores disponibles (variantes). Clave = color, valor = muestra hex. */
const COLORS = { "Verde bosque": "#2f4a3a", "Arena": "#d8c3a1", "Negro": "#222", "Gris": "#9a9a95", "Terracota": "#c4622d", "Plata": "#c9ccce" };

const SORTS = ["Relevancia", "Más vendidos", "Novedades", "Precio: de menor a mayor", "Precio: de mayor a menor", "Mejor valorados"];

/* Productos de ejemplo (placeholder) para visualizar las PLP. */
const PRODUCTS = [
  // Mobiliario
  { id: 1, desc: "Se enrolla como una esterilla, cabe detrás del asiento y se monta en menos tiempo del que tardas en discutir dónde aparcar.", long: "Tablero de lamas de aluminio que se enrolla sobre sí mismo y patas en tijera que se despliegan de un tirón. Aguanta el desayuno, la cena, la partida de cartas y el portátil de quien dice que «teletrabaja desde la playa». No se oxida con el salitre ni se queja cuando la usas de tabla de cortar (aunque mejor no).", specs: ["Abierta: 70 × 70 × 70 cm", "Plegada: 70 × 14 × 14 cm", "Peso: 2,4 kg", "Material: aluminio anodizado", "Carga máxima: 30 kg"], img: "assets/img/productos/p1", cat: "mobiliario", sub: "mesas", name: "Mesa enrollable de aluminio 70 cm", price: 59.9, rating: 4.7, reviews: 128, colors: ["Plata","Negro"], tags: ["Top Seller"] },
  { id: 2, cat: "mobiliario", sub: "mesas", name: "Mesa abatible de pared para furgo", price: 89, rating: 4.5, reviews: 41, tags: [] },
  { id: 3, desc: "Pesa menos que la bolsa de patatas que te vas a comer sentado en ella.", long: "Estructura de aluminio con cordón elástico que casi se monta sola y tela ripstop con malla transpirable, para que el sudor de la subida al mirador no se quede a vivir contigo. Se guarda en una bolsa del tamaño de una botella de agua. Perfecta para ver atardeceres con cara de anuncio de coches.", specs: ["Altura del asiento: 30 cm", "Plegada: 35 × 10 × 12 cm", "Peso: 900 g", "Material: aluminio y poliéster ripstop", "Carga máxima: 120 kg"], img: "assets/img/productos/p3", cat: "mobiliario", sub: "sillas", name: "Silla ultraligera 900 g", price: 49.9, rating: 4.8, reviews: 212, colors: ["Verde bosque","Arena","Negro"], tags: ["Top Seller"] },
  { id: 4, desc: "De posavasos a taburete en dos segundos. El truco de magia favorito de quien no tiene sitio para nada.", long: "Anillos de aluminio que se despliegan al girar el asiento. Plegado ocupa lo mismo que un bote de garbanzos y desplegado aguanta a tu cuñado. Ideal para la cocina de fuera, para atarte las botas o para sentarte a esperar a que alguien saque la basura.", specs: ["Altura: 45 cm", "Plegado: Ø 28 × 7 cm", "Peso: 1,1 kg", "Material: aluminio y polipropileno", "Carga máxima: 150 kg"], img: "assets/img/productos/p4", cat: "mobiliario", sub: "sillas", name: "Taburete telescópico apilable", price: 24.9, rating: 4.3, reviews: 66, colors: ["Verde bosque","Arena","Gris"], tags: ["Nuevo"] },
  { id: 5, cat: "mobiliario", sub: "camas", name: "Colchón plegable 3 piezas 190×120", price: 149, oldPrice: 179, rating: 4.6, reviews: 93, tags: ["Oferta"] },
  { id: 6, cat: "mobiliario", sub: "toldos", name: "Toldo lateral magnético 2,5 m", price: 129, rating: 4.4, reviews: 37, colors: ["Arena","Gris"], tags: ["Limited Edition"] },
  // Ducha e higiene
  { id: 7, desc: "Para que «vivir en libertad» no signifique «oler a libertad».", long: "Mete la bomba en un cubo o en un bidón, enciende y dúchate con presión de verdad. Se carga por USB-C y da para unas tres duchas por carga, o para una de esas largas en las que replanteas tu vida. Incluye manguera de 2 m y gancho para colgarla de la puerta trasera, que es donde se ducha todo vanlifer que se precie.", specs: ["Batería: 4.400 mAh (USB-C)", "Autonomía: unas 3 duchas", "Caudal: 3 L/min", "Manguera: 2 m", "Resistencia al agua: IPX7", "Peso: 450 g"], img: "assets/img/productos/p7", cat: "ducha-higiene", sub: "duchas", name: "Ducha portátil recargable USB", price: 39.9, rating: 4.6, reviews: 301, colors: ["Verde bosque","Negro"], tags: ["Top Seller"] },
  { id: 8, cat: "ducha-higiene", sub: "duchas", name: "Ducha solar plegable 20 L", price: 22.5, rating: 4.2, reviews: 88, tags: [] },
  { id: 9, cat: "ducha-higiene", sub: "agua", name: "Bidón plegable 15 L con grifo", price: 18.9, rating: 4.5, reviews: 140, tags: [] },
  { id: 10, desc: "Nadie lo enseña en Instagram. Todo el mundo lo tiene.", long: "El elefante en la furgo. Depósito de 10 L con cierre hermético (hermético de verdad), cisterna de pistón y asa para vaciarlo con dignidad en el punto de vaciado. Cabe debajo del banco y te ahorra el paseo nocturno con linterna buscando un arbusto libre.", specs: ["Medidas: 38 × 33 × 31 cm", "Depósito de residuos: 10 L", "Depósito de agua limpia: 10 L", "Peso en vacío: 4 kg", "Material: polietileno de alta densidad"], img: "assets/img/productos/p10", cat: "ducha-higiene", sub: "inodoros", name: "Inodoro portátil compacto 10 L", price: 79, rating: 4.3, reviews: 54, tags: ["Nuevo"] },
  { id: 11, cat: "ducha-higiene", sub: "tiendas-ducha", name: "Tienda ducha pop-up 2 m", price: 54.9, oldPrice: 64.9, rating: 4.4, reviews: 72, tags: ["Oferta"] },
  { id: 12, cat: "ducha-higiene", sub: "aseo", name: "Pack 3 toallas microfibra secado rápido", price: 29.9, rating: 4.7, reviews: 119, colors: ["Terracota","Verde bosque","Arena"], tags: [] },
  // Cocina
  { id: 13, desc: "Cuatro ollas que ocupan lo que una. Las matrioskas de la cocina camper.", long: "Aluminio anodizado duro, antiadherente y con asas plegables recubiertas de silicona para que no te quemes por quinta vez. Encajan una dentro de otra y caben en ese hueco que reservaste para «algo de cocina». Sirven para pasta para cuatro, café para dos o para lavar calcetines en una emergencia (no lo recomendamos, pero no te juzgamos).", specs: ["Capacidades: 0,8 / 1,2 / 1,8 / 2,5 L", "Apiladas: Ø 20 × 14 cm", "Peso total: 1,3 kg", "Material: aluminio anodizado antiadherente", "Apto para gas y hornillo"], img: "assets/img/productos/p13", cat: "cocina", sub: "menaje", name: "Set ollas apilables 4 piezas", price: 69, rating: 4.8, reviews: 176, tags: ["Top Seller"] },
  { id: 14, cat: "cocina", sub: "menaje", name: "Kit vajilla de silicona plegable", price: 34.9, rating: 4.5, reviews: 98, colors: ["Verde bosque","Terracota","Arena"], tags: [] },
  { id: 15, desc: "Cabe en un bolsillo y te hace unos huevos fritos como los de casa de tu madre. Bueno, casi.", long: "Quemador de latón de 3.000 W, patas plegables y soportes de acero para ollas de hasta 22 cm. La manguera trenzada mantiene la bombona lejos del fuego, que es exactamente donde la quieres. Con encendido piezoeléctrico, porque los mecheros siempre desaparecen cuando más falta hacen.", specs: ["Potencia: 3.000 W", "Plegado: 11 × 9 × 7 cm", "Peso: 340 g", "Material: acero inoxidable y latón", "Cartucho de rosca EN417 (no incluido)"], img: "assets/img/productos/p15", cat: "cocina", sub: "hornillos", name: "Hornillo de gas plegable 1 fuego", price: 44.9, rating: 4.6, reviews: 63, tags: ["Nuevo"] },
  { id: 16, cat: "cocina", sub: "neveras", name: "Nevera de compresor 12 V · 25 L", price: 249, rating: 4.7, reviews: 85, tags: ["Limited Edition"] },
  { id: 17, cat: "cocina", sub: "despensa", name: "Botes herméticos encajables (pack 6)", price: 27.9, rating: 4.4, reviews: 51, tags: [] },
  { id: 18, cat: "cocina", sub: "agua-potable", name: "Filtro de agua por gravedad 4 L", price: 59, rating: 4.5, reviews: 33, tags: [] },
  // Almacenamiento
  { id: 19, cat: "almacenamiento", sub: "cajas", name: "Caja plegable apilable 30 L", price: 21.9, rating: 4.6, reviews: 207, colors: ["Verde bosque","Arena","Terracota"], tags: ["Top Seller"] },
  { id: 20, desc: "Ese hueco debajo de la cama donde «algún día pondré algo». Hoy es ese día.", long: "Cajón de roble macizo con ruedas silenciosas y asa integrada. Se desliza bajo la cama de la camper y guarda zapatos, ropa de abrigo o esa colección de imanes de pueblos que te niegas a admitir que tienes. Cantos redondeados para no dejarte las espinillas a las seis de la mañana.", specs: ["Medidas: 70 × 50 × 15 cm", "Capacidad: 30 L", "Peso: 5,5 kg", "Material: roble macizo con acabado al aceite", "Ruedas de goma silenciosas"], img: "assets/img/productos/p20", cat: "almacenamiento", sub: "cajas", name: "Cajón bajo cama con ruedas", price: 64.9, rating: 4.3, reviews: 29, tags: ["Nuevo"] },
  { id: 21, cat: "almacenamiento", sub: "organizadores", name: "Organizador colgante para asiento", price: 26.9, rating: 4.5, reviews: 112, colors: ["Arena","Verde bosque"], tags: [] },
  { id: 22, cat: "almacenamiento", sub: "bolsas", name: "Set 3 bolsas estancas 5/10/20 L", price: 32.9, oldPrice: 39.9, rating: 4.7, reviews: 84, colors: ["Terracota","Verde bosque","Arena"], tags: ["Oferta"] },
  { id: 23, cat: "almacenamiento", sub: "techo", name: "Cofre de techo blando 400 L", price: 139, rating: 4.2, reviews: 18, tags: [] },
  { id: 24, cat: "almacenamiento", sub: "fijaciones", name: "Ganchos magnéticos de carga 20 kg (x6)", price: 16.9, rating: 4.6, reviews: 156, tags: [] },
  // Energía
  { id: 25, cat: "energia-luz", sub: "baterias", name: "Estación de energía 500 Wh", price: 399, rating: 4.8, reviews: 74, tags: ["Top Seller"] },
  { id: 26, cat: "energia-luz", sub: "solar", name: "Panel solar plegable 100 W", price: 179, oldPrice: 209, rating: 4.5, reviews: 47, tags: ["Oferta"] },
  { id: 27, cat: "energia-luz", sub: "luces", name: "Tira LED regulable 5 m 12 V", price: 19.9, rating: 4.4, reviews: 133, tags: [] },
  { id: 28, cat: "energia-luz", sub: "cargadores", name: "Cargador USB-C 12 V doble 65 W", price: 24.9, rating: 4.6, reviews: 59, tags: ["Nuevo"] },
  // Kits
  { id: 29, cat: "kits", sub: "kits", name: "Kit Fin de Semana (mesa + 2 sillas + ducha)", price: 169, oldPrice: 199, rating: 4.8, reviews: 22, tags: ["Kit"] },
  { id: 30, cat: "kits", sub: "kits", name: "Kit Cocina Nómada (ollas + hornillo + vajilla)", price: 129, oldPrice: 149, rating: 4.7, reviews: 15, tags: ["Kit"] },
];
