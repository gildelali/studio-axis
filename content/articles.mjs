/*
  Blog articles. Each entry becomes blog/<slug>.html
  (see scripts/generate-pages.mjs). Written for a fictional studio
  as part of a portfolio project.
  `figure` is an optional image shown after the second section.
*/

export const articles = [
  {
    slug: "luz-natural-espacios-interiores",
    title: "Cómo la luz natural da forma a los espacios interiores",
    category: "Arquitectura",
    date: "2026-07-12",
    readTime: 5,
    author: "Mikel Olano",
    image: "mainblog.webp",
    alt: "Dormitorio luminoso con grandes ventanales",
    excerpt:
      "La orientación, el acristalamiento y los materiales deciden cómo se percibe un espacio a lo largo del día. Analizamos cómo unas pocas decisiones bien pensadas convierten la luz natural en protagonista.",
    figure: { src: "studiohero.webp", alt: "Escalera de madera bañada por la luz de un lucernario", caption: "Un lucernario sobre la escalera lleva la luz hasta el centro de la planta." },
    body: `
<p>Antes de dibujar una sola pared, pasamos tiempo en el solar observando el sol. Dónde amanece, a qué hora entra la luz más dura, qué estancias recibirán la luz fría del norte. Esa observación decide más sobre la calidad final de una casa que cualquier acabado.</p>
<h2>La orientación, primera decisión</h2>
<p>En la Península, una fachada sur bien protegida es el mejor aliado de una vivienda: recibe sol bajo en invierno, que calienta y alegra, y sol alto en verano, fácil de controlar con un simple voladizo. Por eso solemos situar allí el salón y la cocina, las estancias en las que pasamos más horas despiertos.</p>
<p>El norte, en cambio, ofrece una luz constante y difusa, ideal para estudios, bibliotecas o talleres. El este acompaña bien a los dormitorios y los desayunos; el oeste exige más cuidado, porque su sol bajo de la tarde deslumbra y sobrecalienta.</p>
<h2>El tamaño y la posición de los huecos</h2>
<p>Una ventana más grande no siempre significa más luz útil. Una ventana alta ilumina mucho más profundo que una ventana ancha a media altura, y un hueco junto a una pared lateral la convierte en una superficie luminosa que reparte la luz por toda la habitación.</p>
<ul>
  <li><strong>Huecos altos</strong> para llevar la luz al fondo de plantas profundas.</li>
  <li><strong>Lucernarios</strong> en pasillos, escaleras y baños interiores.</li>
  <li><strong>Ventanas en esquina</strong> para abrir vistas diagonales y ganar sensación de amplitud.</li>
</ul>
<h2>Los materiales también iluminan</h2>
<p>Las superficies claras y mates reflejan la luz sin brillos molestos. Un suelo de madera clara o un muro encalado pueden aumentar de forma notable la luminosidad percibida de una estancia. Los materiales oscuros no están prohibidos, pero funcionan mejor como acentos en zonas bien iluminadas.</p>
<blockquote>La luz natural es el único material de construcción que cambia cada minuto del día. Diseñar con ella es diseñar el tiempo.</blockquote>
<h2>Por qué tantos proyectos la subestiman</h2>
<p>Con frecuencia, la luz se trata como un resultado y no como un punto de partida. Se distribuyen las estancias según los metros cuadrados y, al final, se abren ventanas donde quedan. Invertir ese orden, pensando primero en la luz y después en la distribución, es una de las decisiones que más diferencia un proyecto ordinario de uno memorable.</p>`,
  },
  {
    slug: "patio-como-sala-de-estar",
    title: "Diseñando el patio como una sala de estar",
    category: "Arquitectura",
    date: "2026-07-28",
    readTime: 5,
    author: "Daniel Mora",
    image: "salablog.webp",
    alt: "Patio exterior acondicionado como sala de estar",
    excerpt:
      "Por qué el espacio entre los edificios merece la misma atención que los espacios interiores.",
    figure: { src: "gal5.webp", alt: "Patio mediterráneo con mobiliario de mimbre", caption: "Patio Mediterráneo, Ibiza: una pérgola ligera convierte el exterior en el salón principal." },
    body: `
<p>En buena parte de España, el clima permite vivir al aire libre durante más de la mitad del año. Sin embargo, muchas viviendas siguen tratando el exterior como un sobrante: un trozo de jardín al que se sale de vez en cuando. Nosotros preferimos pensarlo como una habitación más, con suelo, paredes y techo.</p>
<h2>Un suelo continuo</h2>
<p>La forma más sencilla de unir interior y exterior es eliminar el escalón y prolongar el mismo pavimento, o uno muy parecido, a ambos lados de la carpintería. Cuando el suelo no cambia, el cerebro entiende que sigue en la misma estancia.</p>
<h2>Paredes que protegen</h2>
<p>Un patio funciona cuando se siente resguardado. Un muro encalado, un seto alto o una celosía de madera dan intimidad frente a vecinos y viento, y además reflejan la luz y el calor de forma agradable.</p>
<h2>Un techo que filtra</h2>
<p>La sombra es el elemento más importante de un patio habitable. Una pérgola con vegetación caduca, un toldo tensado o una cubierta de lamas orientables permiten graduar la luz según la estación.</p>
<ul>
  <li>Las plantas de hoja caduca dan sombra en verano y dejan pasar el sol en invierno.</li>
  <li>Las lamas orientables permiten adaptar la sombra a cada hora del día.</li>
  <li>Una lámina de agua cercana refresca el aire por evaporación.</li>
</ul>
<h2>Equipar el exterior</h2>
<p>Una cocina exterior sencilla, una mesa grande y una buena iluminación nocturna multiplican el uso de un patio. Recomendamos siempre prever tomas eléctricas y un punto de agua desde el principio: añadirlos después es caro y casi nunca queda bien.</p>
<p>Cuando el patio está bien diseñado, la casa crece sin añadir un solo metro construido. Es, probablemente, la inversión con mejor retorno de toda la vivienda.</p>`,
  },
  {
    slug: "planos-planta-abierta",
    title: "Plantas abiertas: todo lo que debes saber",
    category: "Arquitectura",
    date: "2026-06-18",
    readTime: 6,
    author: "Daniel Mora",
    image: "blog3.webp",
    alt: "Espacio diáfano de hormigón con ventanal corrido",
    excerpt:
      "Cuándo un espacio abierto funciona realmente, cuándo no y cómo diseñar transiciones armoniosas entre las diferentes zonas.",
    figure: { src: "blogimage6.webp", alt: "Salón abierto con chimenea y estanterías", caption: "Un cambio de nivel en el techo basta para separar el salón del comedor sin levantar paredes." },
    body: `
<p>La planta abierta se ha convertido casi en una norma en la vivienda contemporánea. Bien resuelta, aporta luz, amplitud y convivencia. Mal resuelta, genera ruido, olores y la sensación de vivir en un gran pasillo.</p>
<h2>Cuándo funciona</h2>
<p>Una planta abierta tiene sentido cuando quienes viven en ella comparten rutinas: cocinar mientras alguien hace los deberes, recibir a amigos mientras se termina la cena. También es muy útil en viviendas pequeñas, donde los tabiques roban luz y superficie.</p>
<h2>Cuándo no</h2>
<p>Si en la casa conviven horarios muy distintos, alguien teletrabaja a diario o se cocina con frecuencia comida de olores intensos, conviene replantearla. A veces la mejor solución es una planta <em>semiabierta</em>: espacios conectados visualmente, pero que pueden cerrarse cuando hace falta.</p>
<h2>Zonificar sin paredes</h2>
<p>Existen muchas herramientas para definir zonas dentro de un espacio único:</p>
<ul>
  <li><strong>Cambios de altura</strong> en techo o suelo.</li>
  <li><strong>Iluminación</strong> diferente para cada zona: una lámpara baja sobre la mesa, luz indirecta en el salón.</li>
  <li><strong>Alfombras</strong> que delimitan el área de estar.</li>
  <li><strong>Muebles exentos</strong>, como una estantería pasante o una isla de cocina.</li>
</ul>
<h2>Acústica y ventilación</h2>
<p>Los dos grandes olvidados. En una planta abierta conviene incorporar materiales absorbentes, como textiles, madera o paneles acústicos, y una buena campana extractora silenciosa. Sin ellos, el espacio resulta ruidoso y cansado aunque sea precioso.</p>
<p>La clave no es abrir o cerrar, sino decidir con intención qué espacios deben estar juntos y cuáles necesitan su propia intimidad.</p>`,
  },
  {
    slug: "el-poder-de-la-luz-natural",
    title: "El poder de la luz natural",
    category: "Arquitectura",
    date: "2026-05-20",
    readTime: 4,
    author: "Ainhoa Allende",
    image: "blog4.webp",
    alt: "Salón cálido iluminado por luz natural",
    excerpt:
      "Por qué la luz natural, más que la iluminación artificial, debería ser el punto de partida en cualquier proyecto de diseño de interiores.",
    figure: { src: "homehero.webp", alt: "Salón con iluminación indirecta y ventanales", caption: "La luz artificial, en capas, debe complementar la natural, no sustituirla." },
    body: `
<p>Cuando diseñamos un interior, la primera pregunta no es qué lámparas vamos a usar, sino cómo se comporta la luz del día en cada estancia. La iluminación artificial llega después, para completar lo que el sol no alcanza.</p>
<h2>Luz y bienestar</h2>
<p>Nuestro reloj biológico se regula con la luz natural. Las estancias bien iluminadas durante el día favorecen la concentración, el estado de ánimo y un descanso de mejor calidad por la noche. Por eso situamos los espacios de trabajo y de estar donde la luz es más generosa.</p>
<h2>Leer la luz de cada estancia</h2>
<p>Antes de elegir colores y materiales, recomendamos observar cada habitación a tres horas distintas: por la mañana, a mediodía y al atardecer. Un blanco que parece perfecto con la luz del norte puede volverse amarillento con el sol de poniente.</p>
<h2>Diseñar la luz artificial en capas</h2>
<p>Una vez entendida la luz natural, planteamos la artificial en tres niveles:</p>
<ul>
  <li><strong>Luz general</strong>, suave y regulable, que sustituye a la luz del día.</li>
  <li><strong>Luz de tarea</strong>, precisa, sobre la encimera, el escritorio o la zona de lectura.</li>
  <li><strong>Luz de ambiente</strong>, indirecta y cálida, que da profundidad a la estancia por la noche.</li>
</ul>
<p>Con temperaturas de color cálidas, entre 2.700 y 3.000 K, en las zonas de descanso y un buen sistema de regulación, la casa acompaña el ritmo del día en lugar de contradecirlo.</p>
<blockquote>Una buena iluminación no se nota. Simplemente, uno se siente bien en la habitación.</blockquote>`,
  },
  {
    slug: "espacios-pequenos-grandes-ideas",
    title: "Espacios pequeños, grandes ideas",
    category: "Arquitectura",
    date: "2026-04-22",
    readTime: 5,
    author: "Sofía Reyes",
    image: "blog5.webp",
    alt: "Pasillo estrecho con carpintería de madera y luz natural",
    excerpt:
      "Cómo lograr que una vivienda de dimensiones reducidas transmita amplitud mediante decisiones inteligentes de diseño.",
    figure: { src: "urbano.webp", alt: "Loft con altillo y escalera ligera", caption: "Loft Urbano, Donostia: un altillo ligero duplica el uso de la doble altura." },
    body: `
<p>En las ciudades españolas, cada vez más personas viven en pisos de menos de 60 m². Un espacio pequeño no tiene por qué sentirse pequeño: la percepción de amplitud depende mucho más de la luz, las vistas y el orden que de los metros cuadrados.</p>
<h2>Liberar el suelo</h2>
<p>Cuanto más suelo vemos, más grande parece una estancia. Los muebles suspendidos, las patas finas y el almacenamiento integrado en las paredes liberan superficie visual y facilitan la limpieza.</p>
<h2>Pensar en vertical</h2>
<p>Si la altura lo permite, un altillo para dormir o almacenar puede liberar toda la planta principal. Las estanterías hasta el techo aprovechan un espacio que, de otro modo, quedaría vacío.</p>
<h2>Muebles que hacen dos cosas</h2>
<ul>
  <li>Una mesa de comedor que funciona como escritorio.</li>
  <li>Un banco con almacenamiento bajo el asiento.</li>
  <li>Una cama abatible integrada en un armario.</li>
  <li>Puertas correderas en lugar de abatibles, que no roban espacio de paso.</li>
</ul>
<h2>Una paleta contenida</h2>
<p>Pocos materiales y pocos colores, repetidos en toda la vivienda, hacen que el espacio se lea como un conjunto continuo. Los contrastes fuertes fragmentan; la continuidad amplía.</p>
<p>La clave final es el orden. En una casa pequeña, cada objeto necesita un lugar asignado. Diseñar ese almacenamiento desde el principio es lo que permite que el espacio respire.</p>`,
  },
  {
    slug: "disenando-espacios-tranquilos",
    title: "Diseñando espacios tranquilos para vivir",
    category: "Interiorismo",
    date: "2026-03-30",
    readTime: 5,
    author: "Ainhoa Allende",
    image: "blog1.webp",
    alt: "Salón tranquilo en tonos neutros con iluminación indirecta",
    excerpt:
      "Una mirada a la madera, la piedra y el cobre, y por qué el paso del tiempo puede convertirse en una virtud.",
    figure: { src: "bloghero.webp", alt: "Salón sereno con estantería de madera", caption: "Materiales honestos que mejoran con el uso." },
    body: `
<p>Un espacio tranquilo no es necesariamente un espacio vacío. La calma nace de materiales honestos, de una luz suave y de objetos que no compiten por nuestra atención.</p>
<h2>Materiales que envejecen bien</h2>
<p>La madera maciza, la piedra natural y metales como el cobre o el latón tienen algo en común: mejoran con el uso. Las pequeñas marcas, la pátina y los cambios de tono cuentan la historia de quienes viven en la casa.</p>
<ul>
  <li><strong>Madera</strong>: aceitada mejor que barnizada, para poder renovarla sin lijar todo.</li>
  <li><strong>Piedra</strong>: con acabados apomazados o envejecidos, que disimulan el desgaste.</li>
  <li><strong>Cobre y latón</strong>: sin lacar, para que desarrollen su pátina natural.</li>
</ul>
<h2>La textura antes que el color</h2>
<p>En los interiores tranquilos solemos trabajar con una paleta corta y muchas texturas: lino, lana, madera cepillada, cal. La variedad táctil aporta riqueza sin el ruido visual de demasiados colores.</p>
<h2>El sonido también cuenta</h2>
<p>Un espacio tranquilo debe sonar tranquilo. Alfombras, cortinas gruesas y estanterías llenas de libros absorben el sonido y reducen la reverberación, algo especialmente importante en viviendas con suelos de piedra o techos altos.</p>
<blockquote>Elegir materiales que envejecen bien es una forma de sostenibilidad: no hay que sustituirlos cuando dejan de estar de moda.</blockquote>`,
  },
  {
    slug: "calma-interiores-minimalistas",
    title: "Creando calma a través de interiores minimalistas",
    category: "Interiorismo",
    date: "2026-03-04",
    readTime: 4,
    author: "Sofía Reyes",
    image: "blogimage4.webp",
    alt: "Patio interior minimalista con palmeras",
    excerpt:
      "Menos elementos, mejor elegidos: cómo un interior reducido a lo esencial puede sentirse más cálido, no más frío.",
    figure: { src: "gal4.webp", alt: "Sala minimalista con sofá blanco y mesa baja", caption: "Sala Minimalista, Barcelona: tres tonos, dos materiales y mucha luz." },
    body: `
<p>El minimalismo arrastra una fama injusta de frialdad: paredes blancas, muebles duros, ningún objeto personal. El minimalismo que nos interesa es otro: reducir el ruido para que lo importante destaque.</p>
<h2>Editar, no vaciar</h2>
<p>No se trata de tener pocas cosas, sino de que cada una tenga sentido. Empezamos cada proyecto preguntando a los clientes qué objetos aman de verdad. Esas piezas, como un sillón heredado, una colección de cerámica o una obra de arte, son las que deben quedar a la vista.</p>
<h2>Almacenamiento invisible</h2>
<p>Un interior minimalista solo es sostenible si el almacenamiento está bien resuelto. Armarios del suelo al techo con frentes lisos, muebles a medida en huecos aprovechados y cajones interiores permiten que todo lo cotidiano desaparezca.</p>
<h2>Calidez a través de la materia</h2>
<ul>
  <li>Madera natural en suelos y muebles.</li>
  <li>Textiles de lino y lana en tonos tierra.</li>
  <li>Luz cálida e indirecta por la noche.</li>
  <li>Plantas, que aportan vida y cambian con las estaciones.</li>
</ul>
<p>Cuando hay menos elementos, la calidad de cada uno se nota más. Por eso un interior minimalista exige más cuidado en los detalles, no menos.</p>`,
  },
  {
    slug: "acabados-sostenibles",
    title: "Cómo elegir acabados sostenibles",
    category: "Sostenibilidad",
    date: "2026-02-10",
    readTime: 7,
    author: "Mikel Olano",
    image: "blogimage6.webp",
    alt: "Salón cálido con materiales naturales y chimenea",
    excerpt:
      "Una guía práctica sobre materiales de bajo impacto ambiental que mantienen la calidad y el acabado propios de un diseño de alto nivel.",
    figure: { src: "footer2.webp", alt: "Fachada revestida de lamas de madera", caption: "La madera certificada almacena carbono durante toda la vida del edificio." },
    body: `
<p>Elegir acabados sostenibles no significa renunciar a la belleza ni a la durabilidad. Al contrario: los mejores materiales sostenibles suelen ser también los que mejor envejecen.</p>
<h2>Tres preguntas antes de elegir</h2>
<ol>
  <li><strong>¿De dónde viene?</strong> Los materiales locales reducen el transporte y suelen adaptarse mejor al clima.</li>
  <li><strong>¿Cuánto durará?</strong> Un suelo que dura cincuenta años es más sostenible que uno ecológico que hay que cambiar a los diez.</li>
  <li><strong>¿Qué pasará al final de su vida?</strong> Priorizamos materiales reutilizables, reciclables o biodegradables.</li>
</ol>
<h2>Nuestros materiales de referencia</h2>
<ul>
  <li><strong>Madera certificada (FSC o PEFC)</strong> para suelos, carpinterías y mobiliario.</li>
  <li><strong>Cal y pinturas minerales</strong>, transpirables y libres de compuestos orgánicos volátiles.</li>
  <li><strong>Corcho</strong> como aislante y revestimiento acústico.</li>
  <li><strong>Cerámica y barro locales</strong>, con una huella de transporte mínima.</li>
  <li><strong>Piedra recuperada</strong> de demoliciones cercanas.</li>
</ul>
<h2>Cuidado con el «greenwashing»</h2>
<p>Muchos productos se anuncian como ecológicos sin pruebas reales. Recomendamos pedir siempre la Declaración Ambiental de Producto (DAP), que cuantifica el impacto de un material a lo largo de todo su ciclo de vida.</p>
<h2>La calidad del aire interior</h2>
<p>Pasamos cerca del 90 % del tiempo en interiores. Barnices, colas y pinturas convencionales pueden emitir compuestos nocivos durante meses. Elegir productos con bajas emisiones mejora directamente la salud de quienes viven en la casa.</p>
<p>La sostenibilidad empieza por una pregunta sencilla: ¿necesitamos realmente este material? A veces, el acabado más sostenible es el que ya existe y podemos conservar.</p>`,
  },
  {
    slug: "principios-diseno-pasivo",
    title: "Principios del diseño pasivo",
    category: "Sostenibilidad",
    date: "2026-01-21",
    readTime: 7,
    author: "Daniel Mora",
    image: "blog6.webp",
    alt: "Fachada moderna con criterios de diseño pasivo",
    excerpt:
      "Orientación, masa térmica y protección solar: los fundamentos que permiten reducir la dependencia de sistemas mecánicos de climatización.",
    figure: { src: "homefooter2.webp", alt: "Vivienda con lamas de madera y grandes voladizos", caption: "Los voladizos y las lamas controlan el sol sin necesidad de energía." },
    body: `
<p>El diseño pasivo consiste en aprovechar el clima, en lugar de combatirlo, para mantener una vivienda confortable con el mínimo consumo de energía. No es una tecnología: es una forma de pensar el proyecto desde el primer boceto.</p>
<h2>1. Orientación</h2>
<p>Situar las estancias principales al sur, con huecos generosos, permite captar el sol de invierno. Las fachadas este y oeste, más difíciles de proteger, deben tener huecos más contenidos.</p>
<h2>2. Protección solar</h2>
<p>En verano, el sol debe quedarse fuera. Voladizos dimensionados según la latitud, lamas exteriores y vegetación caduca bloquean la radiación antes de que llegue al vidrio, que es cuando resulta realmente eficaz.</p>
<h2>3. Masa térmica</h2>
<p>Los materiales pesados, como el hormigón, la piedra o el ladrillo macizo, almacenan calor durante el día y lo liberan por la noche. Bien combinados con el aislamiento, suavizan los picos de temperatura.</p>
<h2>4. Aislamiento y hermeticidad</h2>
<p>Un buen aislamiento continuo, sin puentes térmicos, y una envolvente hermética son la base de cualquier edificio de bajo consumo. Es la parte menos visible del proyecto y una de las más rentables.</p>
<h2>5. Ventilación natural</h2>
<p>La ventilación cruzada, con huecos en fachadas opuestas, y el efecto chimenea de patios y dobles alturas refrescan la vivienda en las noches de verano sin consumir energía.</p>
<blockquote>El kilovatio más barato es el que no hace falta consumir.</blockquote>
<p>Aplicados juntos, estos principios pueden reducir la demanda de climatización de una vivienda en más de un 70 %, con un sobrecoste inicial que suele recuperarse en pocos años.</p>`,
  },
  {
    slug: "restaurando-caracter-sin-perder-funcion",
    title: "Restaurando el carácter sin perder la función",
    category: "Renovación",
    date: "2025-12-09",
    readTime: 6,
    author: "Mikel Olano",
    image: "blog2.webp",
    alt: "Cocina con barra de madera en una vivienda reformada",
    excerpt:
      "Cómo conservar los elementos originales de una vivienda antigua mientras se resuelven sus limitaciones más reales.",
    figure: { src: "gal3.webp", alt: "Buhardilla reformada con vigas de madera originales", caption: "Ático Bohemio, Bilbao: las vigas originales se restauraron y quedaron vistas." },
    body: `
<p>Reformar una vivienda antigua es un equilibrio delicado entre memoria y vida contemporánea. Queremos conservar lo que le da carácter, pero también que la casa sea cómoda, eficiente y segura.</p>
<h2>Primero, entender la casa</h2>
<p>Antes de proponer cambios, documentamos el estado actual: estructura, instalaciones, humedades y, sobre todo, los elementos de valor, como suelos hidráulicos, molduras, carpinterías, vigas o escaleras. Muchas veces aparecen tesoros escondidos bajo falsos techos o suelos superpuestos.</p>
<h2>Qué conservar</h2>
<ul>
  <li><strong>Elementos estructurales vistos</strong>, como vigas y muros de piedra o ladrillo.</li>
  <li><strong>Suelos originales</strong>, que casi siempre pueden restaurarse.</li>
  <li><strong>Carpinterías de madera</strong>, que pueden mejorarse con vidrios nuevos y burletes.</li>
  <li><strong>Molduras y rosetones</strong>, que dan escala y proporción a los techos altos.</li>
</ul>
<h2>Qué cambiar sin miedo</h2>
<p>Las instalaciones eléctricas y de fontanería, el aislamiento y la distribución de cocinas y baños casi siempre deben renovarse por completo. Hacerlo de forma discreta, sin romper los elementos que queremos conservar, es donde está el verdadero oficio.</p>
<h2>Lo nuevo debe parecer nuevo</h2>
<p>No intentamos imitar lo antiguo. Las intervenciones contemporáneas deben ser reconocibles, sencillas y reversibles, de modo que dialoguen con lo existente sin falsearlo.</p>
<p>El resultado ideal es una casa en la que lo original y lo nuevo se distinguen a simple vista, pero conviven con naturalidad y todo funciona.</p>`,
  },
  {
    slug: "celebrando-80-proyectos",
    title: "Celebrando 80 proyectos completados",
    category: "Noticias del estudio",
    date: "2026-09-15",
    readTime: 3,
    author: "Raúl Vidal",
    image: "blogimage1.webp",
    alt: "Buhardilla luminosa con lucernarios",
    excerpt:
      "Un repaso a catorce años de trabajo y lo que este hito significa para el equipo que hace posible cada proyecto.",
    figure: { src: "architt.webp", alt: "Maqueta urbana de un proyecto del estudio", caption: "Maquetas, bocetos y muchas conversaciones: así empieza cada uno de nuestros proyectos." },
    body: `
<p>Este mes hemos entregado las llaves de nuestro proyecto número ochenta. Es un buen momento para mirar atrás y dar las gracias.</p>
<h2>De una mesa de cocina a un estudio</h2>
<p>Studio Axis nació en 2012 en la mesa de una cocina de Donostia, con dos arquitectos, un ordenador y muchas ganas de hacer las cosas de otra manera. Catorce años después somos un equipo de cinco personas que trabaja en toda España y Portugal.</p>
<h2>Algunas cifras</h2>
<ul>
  <li>80 proyectos completados, de ellos 52 residenciales.</li>
  <li>Más de 120 clientes que han confiado en nosotros.</li>
  <li>11 ciudades en las que hemos trabajado.</li>
  <li>Un único principio: escuchar antes de diseñar.</li>
</ul>
<h2>Lo que hemos aprendido</h2>
<p>Que los mejores proyectos nacen de clientes que se implican. Que la luz y la proporción importan más que cualquier acabado. Que una buena obra depende tanto del equipo de construcción como del proyecto. Y que la arquitectura de calidad no tiene por qué ser cara si se piensa bien desde el principio.</p>
<h2>Lo que viene</h2>
<p>Seguiremos creciendo despacio, eligiendo proyectos en los que podamos aportar de verdad. Gracias a cada cliente, colaborador y constructor que ha formado parte de estos ochenta proyectos. Vamos a por los siguientes.</p>`,
  },
];
