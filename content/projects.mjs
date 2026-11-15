/*
  Project case studies. Each entry becomes proyectos/<slug>.html
  (see scripts/generate-pages.mjs). Studio Axis is a fictional
  studio - all projects, clients and figures are invented for a
  portfolio piece.
*/

export const projects = [
  {
    slug: "villa-moderna",
    title: "Villa Moderna",
    category: "Residencial",
    location: "Barcelona",
    year: "2026",
    area: "410 m²",
    duration: "14 meses",
    client: "Familia privada",
    image: "villa.webp",
    alt: "Villa Moderna en Barcelona, volumen blanco con piscina",
    summary:
      "Una vivienda unifamiliar que se cierra a la calle y se abre por completo a un patio interior lleno de luz.",
    challenge:
      "Una parcela estrecha en una ladera de Sant Gervasi, con vistas privilegiadas hacia el mar pero rodeada de vecinos por tres lados. La familia quería privacidad total sin renunciar a la luz natural.",
    solution:
      "Giramos la casa hacia el interior, alrededor de un patio que filtra el sol de la tarde y protege el salón principal de las miradas. Hacia la calle, la fachada es casi ciega; hacia el patio, todo es vidrio.",
    result:
      "Una vivienda que se abre por completo hacia dentro y apenas insinúa su presencia desde fuera, exactamente lo que sus propietarios pidieron el primer día.",
    body: [
      "La planta baja se organiza como una secuencia continua: entrada, cocina, comedor y salón se suceden alrededor del patio sin puertas intermedias. Las carpinterías correderas desaparecen dentro de los muros, de modo que en verano el patio se convierte en una habitación más.",
      "En la planta superior, los dormitorios se orientan hacia el mar a través de una celosía de madera de iroko que tamiza la luz y garantiza la intimidad. La cubierta acoge una pequeña terraza y los paneles solares que cubren buena parte del consumo eléctrico de la casa.",
    ],
    materials: ["Hormigón blanco visto", "Madera de iroko", "Piedra caliza local", "Carpintería de aluminio con rotura de puente térmico"],
    gallery: [
      { src: "modern.webp", alt: "Fachada blanca de la Villa Moderna con jardín" },
      { src: "homefooter1.webp", alt: "Volúmenes superpuestos de la villa al atardecer" },
    ],
  },
  {
    slug: "residencia-frente-al-mar",
    title: "Residencia Frente al Mar",
    category: "Residencial",
    location: "Donostia",
    year: "2026",
    area: "380 m²",
    duration: "16 meses",
    client: "Familia privada",
    image: "gal1.webp",
    alt: "Residencia blanca frente al mar en Donostia",
    summary:
      "Una casa escalonada sobre el Cantábrico que trata el viento, la lluvia y el horizonte como parte del proyecto.",
    challenge:
      "Una parcela expuesta al viento del norte y a la humedad constante del Cantábrico. Los clientes querían ver el mar desde todas las estancias sin vivir dentro de una caja de cristal.",
    solution:
      "Escalonamos la vivienda en tres terrazas que siguen la pendiente natural del terreno. Cada nivel tiene su propio frente acristalado, protegido por voladizos profundos que cortan la lluvia y el sol bajo de poniente.",
    result:
      "Una casa que se siente resguardada incluso en los días de temporal, y en la que el horizonte aparece en cada habitación como un cuadro distinto.",
    body: [
      "Elegimos materiales capaces de envejecer con dignidad junto al mar: revoco de cal transpirable, carpinterías de aluminio anodizado y suelos de piedra arenisca que se prolongan hacia las terrazas exteriores.",
      "La piscina, alineada con el borde de la última terraza, refleja el cielo y difumina el límite entre la casa y el agua. Un sistema de recogida de lluvia alimenta el riego del jardín de especies autóctonas.",
    ],
    materials: ["Revoco de cal", "Aluminio anodizado", "Piedra arenisca", "Vidrio de control solar"],
    gallery: [
      { src: "footer5.webp", alt: "Vivienda con piscina y terrazas escalonadas" },
      { src: "projectshero.webp", alt: "Salón con ventanales abiertos al mar" },
    ],
  },
  {
    slug: "loft-urbano",
    title: "Loft Urbano",
    category: "Interiorismo",
    location: "Donostia",
    year: "2025",
    area: "210 m²",
    duration: "8 meses",
    client: "Pareja de profesionales creativos",
    image: "urbano.webp",
    alt: "Loft Urbano en Donostia con escalera abierta y doble altura",
    summary:
      "Un antiguo taller del barrio de Gros reconvertido en vivienda, con líneas limpias, texturas crudas y mucha luz.",
    challenge:
      "Un taller de los años cincuenta con una sola fachada, cerchas metálicas originales y una planta profunda que apenas recibía luz en el fondo.",
    solution:
      "Abrimos una doble altura junto a la fachada y colocamos una escalera ligera de acero y madera que deja pasar la luz hacia el interior. Los dormitorios se sitúan en un altillo que no llega a tocar los muros.",
    result:
      "Un espacio continuo donde se puede trabajar, cocinar y descansar sin perder la memoria industrial del edificio.",
    body: [
      "Conservamos y limpiamos las cerchas originales, que ahora definen el ritmo del techo. Los muros de ladrillo se dejaron vistos y se protegieron con un tratamiento mineral transparente.",
      "El mobiliario a medida, en roble y chapa lacada, resuelve el almacenamiento sin cerrar el espacio. La cocina se integra en un único bloque que funciona también como mesa de trabajo.",
    ],
    materials: ["Ladrillo original visto", "Acero lacado", "Roble macizo", "Microcemento"],
    gallery: [
      { src: "blog3.webp", alt: "Espacio diáfano de hormigón con ventanal corrido" },
      { src: "chooseus.webp", alt: "Zona de estar luminosa con mobiliario de cuero" },
    ],
  },
  {
    slug: "hotel-boutique",
    title: "Hotel Boutique",
    category: "Comercial",
    location: "Ibiza",
    year: "2024",
    area: "2.400 m²",
    duration: "22 meses",
    client: "Grupo hotelero independiente",
    image: "hotel.webp",
    alt: "Terraza del Hotel Boutique en Ibiza con vistas a las montañas",
    summary:
      "Veinticuatro habitaciones sobre una ladera del norte de Ibiza, pensadas como pequeñas casas encaladas.",
    challenge:
      "Construir un hotel en un paisaje protegido sin que pareciera un hotel: el cliente quería escala doméstica, silencio y una relación directa con el paisaje.",
    solution:
      "Fragmentamos el programa en volúmenes bajos y encalados que siguen las curvas de nivel, unidos por caminos de piedra seca y patios con sombra.",
    result:
      "Un conjunto que se lee como una aldea ibicenca contemporánea, con una ocupación media del 87 % en su primera temporada.",
    body: [
      "Cada habitación tiene su propia terraza orientada a poniente y una ducha exterior protegida por muros de piedra. Los interiores, en tonos arena, dejan que el paisaje sea el protagonista.",
      "Las cubiertas ajardinadas reducen el impacto visual desde la carretera y mejoran el comportamiento térmico en verano. El agua de lluvia se recoge en un aljibe que abastece el riego.",
    ],
    materials: ["Cal tradicional", "Piedra seca local", "Sabina", "Barro cocido artesanal"],
    gallery: [
      { src: "blogimage5.webp", alt: "Salón con chimenea y vistas al mar" },
      { src: "lastimage.webp", alt: "Volúmenes blancos con pérgola al atardecer" },
    ],
  },
  {
    slug: "refugio-costero",
    title: "Refugio Costero",
    category: "Residencial",
    location: "Valencia",
    year: "2025",
    area: "340 m²",
    duration: "12 meses",
    client: "Familia privada",
    image: "costero.webp",
    alt: "Refugio Costero en Valencia sobre la playa",
    summary:
      "Una casa de vacaciones minimalista pensada para maximizar las vistas al mar y la brisa en cada estancia.",
    challenge:
      "Una casa de los setenta junto a la playa, con estancias pequeñas, poca ventilación y una relación pobre con el exterior.",
    solution:
      "Vaciamos el interior y lo reorganizamos alrededor de un eje de ventilación cruzada. Ampliamos los huecos hacia el mar y añadimos un porche profundo que protege del sol de mediodía.",
    result:
      "Una vivienda que se mantiene fresca sin aire acondicionado durante casi todo el verano y que vive volcada hacia la playa.",
    body: [
      "Los suelos de terrazo claro y las paredes encaladas reflejan la luz y reducen la ganancia térmica. Las contraventanas de madera permiten graduar la luz y la brisa a lo largo del día.",
      "El mobiliario es mínimo y resistente a la arena y la sal: piezas de madera maciza, lino y fibras naturales que envejecen bien con el uso.",
    ],
    materials: ["Terrazo claro", "Cal blanca", "Pino tratado", "Lino y fibras naturales"],
    gallery: [
      { src: "blog1.webp", alt: "Salón blanco y cálido con iluminación indirecta" },
      { src: "blogimage4.webp", alt: "Patio con palmeras y césped" },
    ],
  },
  {
    slug: "cocina-de-autor",
    title: "Cocina de Autor",
    category: "Interiorismo",
    location: "Madrid",
    year: "2024",
    area: "65 m²",
    duration: "4 meses",
    client: "Chef y su familia",
    image: "gal2.webp",
    alt: "Cocina de Autor en Madrid con acabados en mármol",
    summary:
      "Una cocina doméstica con exigencias profesionales, diseñada junto a un chef que cocina a diario en casa.",
    challenge:
      "El cliente necesitaba una cocina profesional en un piso del barrio de Salamanca, sin que el espacio pareciera la trastienda de un restaurante.",
    solution:
      "Ocultamos todo el equipamiento técnico detrás de frentes continuos de roble ahumado y concentramos la actividad en una isla de mármol de cuatro metros.",
    result:
      "Una cocina que funciona como un obrador cuando hace falta y como el salón de la casa el resto del tiempo.",
    body: [
      "La isla integra zona de preparación, placa de inducción y una barra para seis personas. Las encimeras de mármol Calacatta tienen un acabado apomazado que disimula el uso diario.",
      "La iluminación se resolvió en tres capas: una luz de trabajo precisa sobre la isla, una luz general regulable y tiras ocultas que dibujan los muebles por la noche.",
    ],
    materials: ["Mármol Calacatta apomazado", "Roble ahumado", "Acero inoxidable", "Latón envejecido"],
    gallery: [
      { src: "blog2.webp", alt: "Cocina oscura con barra y taburetes" },
      { src: "homehero.webp", alt: "Salón contiguo con panel de mármol" },
    ],
  },
  {
    slug: "oficina-skyline",
    title: "Oficina Skyline",
    category: "Comercial",
    location: "Madrid",
    year: "2025",
    area: "1.200 m²",
    duration: "10 meses",
    client: "Consultora tecnológica",
    image: "oficina.webp",
    alt: "Oficina Skyline en Madrid con mamparas de vidrio",
    summary:
      "Una planta completa de oficinas en el Paseo de la Castellana, diseñada para equipos híbridos.",
    challenge:
      "Una empresa en pleno crecimiento que necesitaba menos puestos fijos y más espacios para reunirse, concentrarse y recibir a clientes.",
    solution:
      "Sustituimos la planta de puestos tradicional por una secuencia de ambientes: zona social junto a la entrada, salas de proyecto acristaladas y una biblioteca silenciosa en la fachada más tranquila.",
    result:
      "Un espacio que la plantilla elige usar: la ocupación media ha pasado del 35 % al 70 % desde la inauguración.",
    body: [
      "Las mamparas de vidrio con perfilería negra mantienen la luz natural en toda la planta y aportan una acústica controlada a cada sala.",
      "Los acabados cálidos, como la madera de roble, la moqueta de lana y las plantas, compensan la escala corporativa del edificio y hacen que la oficina se parezca más a una casa que a una sede.",
    ],
    materials: ["Vidrio acústico", "Perfilería de acero negro", "Roble", "Moqueta de lana"],
    gallery: [
      { src: "blogimage2.webp", alt: "Zona de trabajo con doble altura y estanterías" },
      { src: "blogimage3.webp", alt: "Planta de oficinas con mesas y ventanales" },
    ],
  },
  {
    slug: "atico-bohemio",
    title: "Ático Bohemio",
    category: "Renovación",
    location: "Bilbao",
    year: "2024",
    area: "95 m²",
    duration: "6 meses",
    client: "Ilustradora y músico",
    image: "gal3.webp",
    alt: "Ático Bohemio en Bilbao con techos abuhardillados",
    summary:
      "La reforma de una buhardilla en el Casco Viejo, donde cada viga y cada rincón inclinado se convirtió en una oportunidad.",
    challenge:
      "Una buhardilla oscura, con alturas muy variables y una estructura de madera que no podía tocarse sin permiso municipal.",
    solution:
      "Abrimos lucernarios entre las vigas existentes y diseñamos muebles bajos a medida que aprovechan cada centímetro bajo la cubierta inclinada.",
    result:
      "Un hogar cálido y luminoso que conserva su carácter centenario y donde dos personas creativas pueden vivir y trabajar.",
    body: [
      "Restauramos las vigas de roble originales y aislamos la cubierta por el exterior para no perder altura interior. Los lucernarios se abren de forma automática cuando sube la temperatura.",
      "La paleta de colores, con terracota, ocre y verde oliva, nace de la colección de cerámica y textiles de los propios clientes.",
    ],
    materials: ["Vigas de roble restauradas", "Aislamiento de fibra de madera", "Cerámica artesanal", "Pintura a la cal"],
    gallery: [
      { src: "blogimage1.webp", alt: "Buhardilla luminosa con lucernarios" },
      { src: "formpic.webp", alt: "Rincón de lectura con arco de color terracota" },
    ],
  },
  {
    slug: "sala-minimalista",
    title: "Sala Minimalista",
    category: "Interiorismo",
    location: "Barcelona",
    year: "2025",
    area: "120 m²",
    duration: "5 meses",
    client: "Profesional independiente",
    image: "gal4.webp",
    alt: "Sala Minimalista en Barcelona en tonos neutros",
    summary:
      "Un piso del Eixample reducido a lo esencial, donde la calma no depende de que haya pocos objetos sino de que cada uno tenga su lugar.",
    challenge:
      "Un piso modernista con techos altos y mucha luz, pero saturado de muebles, tabiques y colores que competían entre sí.",
    solution:
      "Eliminamos dos tabiques, integramos todo el almacenamiento en un gran mueble continuo y limitamos la paleta a tres tonos y dos materiales.",
    result:
      "Un espacio sereno en el que los mosaicos hidráulicos originales y las molduras recuperan todo el protagonismo.",
    body: [
      "El mueble continuo recorre toda la pared del salón y esconde biblioteca, equipo audiovisual y escritorio. Cuando está cerrado, se lee como una pared más.",
      "Las cortinas de lino del suelo al techo suavizan la luz del mediodía y dan al salón un aire casi textil durante todo el día.",
    ],
    materials: ["Mosaico hidráulico restaurado", "Roble blanqueado", "Lino natural", "Pintura mineral"],
    gallery: [
      { src: "bloghero.webp", alt: "Salón neutro con estantería integrada" },
      { src: "mainblog.webp", alt: "Dormitorio sereno con luz natural" },
    ],
  },
  {
    slug: "restaurante-origen",
    title: "Restaurante Origen",
    category: "Comercial",
    location: "Granada",
    year: "2026",
    area: "180 m²",
    duration: "7 meses",
    client: "Restaurante de cocina de temporada",
    image: "restaurante-origen.webp",
    alt: "Comedor del Restaurante Origen en Granada con luz cálida",
    summary:
      "Un restaurante de producto local en el Realejo, donde la arquitectura habla el mismo idioma que la cocina.",
    challenge:
      "Un local largo y estrecho con poca fachada, que debía albergar cocina vista, comedor para cuarenta comensales y una pequeña barra.",
    solution:
      "Dividimos el local en tres estancias encadenadas por arcos de ladrillo, cada una con una intensidad de luz distinta, desde la barra luminosa hasta el comedor íntimo del fondo.",
    result:
      "Un restaurante con lista de espera desde su apertura y una atmósfera que los clientes describen como estar en casa de alguien.",
    body: [
      "Los materiales vienen de un radio de cien kilómetros: barro de Guadix, madera de nogal de la Alpujarra y lana de oveja segureña en los tapizados.",
      "La iluminación es exclusivamente indirecta y cálida, oculta en hornacinas y estanterías, para que la luz caiga sobre las mesas y no sobre las personas.",
    ],
    materials: ["Ladrillo artesanal", "Nogal local", "Barro cocido de Guadix", "Lana segureña"],
    gallery: [
      { src: "salablog.webp", alt: "Comedor acristalado con plantas y luz natural" },
      { src: "blog2.webp", alt: "Barra con estantes de madera y taburetes" },
    ],
  },
  {
    slug: "patio-mediterraneo",
    title: "Patio Mediterráneo",
    category: "Residencial",
    location: "Ibiza",
    year: "2023",
    area: "210 m²",
    duration: "9 meses",
    client: "Familia privada",
    image: "gal5.webp",
    alt: "Patio Mediterráneo en Ibiza con mobiliario de mimbre",
    summary:
      "Una casa de campo ibicenca organizada alrededor de un patio que se usa como salón durante ocho meses al año.",
    challenge:
      "Los clientes pasaban casi todo el día fuera, pero la casa original daba la espalda al jardín y no tenía ningún espacio exterior protegido.",
    solution:
      "Construimos un patio cubierto en parte por una pérgola de madera, con cocina exterior, chimenea y suelo continuo con el interior.",
    result:
      "El patio se ha convertido en el corazón de la casa: allí se come, se trabaja y se recibe a los amigos.",
    body: [
      "La pérgola de madera de pino tratado y caña da una sombra cambiante a lo largo del día. En invierno, la chimenea exterior prolonga el uso del patio hasta bien entrada la noche.",
      "Los muros encalados reflejan el calor y el suelo de baldosa de barro mantiene la frescura incluso en agosto.",
    ],
    materials: ["Cal blanca", "Baldosa de barro", "Pino y caña", "Mimbre y fibras naturales"],
    gallery: [
      { src: "patio.webp", alt: "Exterior de la vivienda con volúmenes de madera y ladrillo" },
      { src: "footer2.webp", alt: "Fachada de lamas de madera bajo el cielo" },
    ],
  },
  {
    slug: "atico-con-vistas",
    title: "Ático con Vistas",
    category: "Renovación",
    location: "Sevilla",
    year: "2023",
    area: "150 m²",
    duration: "8 meses",
    client: "Pareja jubilada",
    image: "atico.webp",
    alt: "Ático con Vistas en Sevilla con terraza y piscina",
    summary:
      "La transformación de un ático de los ochenta en una vivienda abierta a la terraza y a los tejados de Sevilla.",
    challenge:
      "Un ático compartimentado, con ventanas pequeñas y una terraza enorme a la que solo se accedía desde la cocina.",
    solution:
      "Sustituimos la fachada hacia la terraza por grandes correderas, ampliamos el voladizo para protegerla del sol sevillano y añadimos una piscina estrecha junto al borde.",
    result:
      "Una vivienda que duplica su superficie útil durante gran parte del año y que se mantiene fresca gracias a la sombra y al agua.",
    body: [
      "El suelo de piedra continúa del interior al exterior sin escalones, una decisión clave para unos clientes que quieren seguir viviendo aquí muchos años.",
      "El voladizo de madera, de casi tres metros, filtra el sol de verano y deja entrar el de invierno, reduciendo de forma notable el consumo de climatización.",
    ],
    materials: ["Piedra caliza continua", "Madera de cedro", "Vidrio de control solar", "Gresite artesanal"],
    gallery: [
      { src: "footer3.webp", alt: "Fachada con lamas verticales de madera" },
      { src: "moderna.webp", alt: "Fachada contemporánea iluminada al anochecer" },
    ],
  },
];
