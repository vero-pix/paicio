// Versión y novedades de PAICIO.
// Actualizar acá cada vez que haya un cambio que los testers deban notar.
// La entrada [0] es la versión actual (se muestra como "v" + version).

export const APP_VERSION = '0.41.1'

export const NOVEDADES = [
  {
    version: '0.41.1',
    fecha: '29 dic 2026',
    cambios: [
      '⭐ El resultado de cada partida ahora refleja cómo jugaste de verdad: varios episodios (Orígenes, Chile, El Norte) mostraban "Paicio en ruinas" aunque ganaras, y los puntajes salían en cero.',
      '🎯 "La Cueca del Cobre" ya se puede ganar, y "La Línea de Montaje" dejó de ganarse sola. En Keynes y Friedman las barras muestran la inflación y el desempleo reales (antes salían al revés).',
      '🗺️ El mapa muestra las estrellas que llevas en cada episodio y cuántos has jugado por línea. Los episodios de Microeconomía ya tienen su ícono.',
      '🧹 Pulido general: el objetivo queda a la vista durante la partida, las explicaciones ya no se abren solas encima del juego, textos más legibles y correcciones de redacción.',
    ],
  },
  {
    version: '0.41.0',
    fecha: '13 jul 2026',
    cambios: [
      '🖨️ Rediseñamos "La Gran Quema" (Bolivia) para que enganche más: ahora decides CUÁNTO imprimir cada ronda (tanda corta, media o todo a la máquina), y un gran manómetro muestra la presión de reventón subiendo hacia el rojo. A mitad de partida caen shocks (sube el petróleo, vence la deuda) o rescates (crédito del FMI) que mueven la presión solos: hay que leer el manómetro y decidir.',
      '💥 Cortar a tiempo se siente mejor (alivio + jugo) y reventar ahora es un colapso de verdad: billetes sin valor cayendo. La lección es la misma — imprimir alivia hoy y revienta mañana.',
    ],
  },
  {
    version: '0.40.1',
    fecha: '11 jul 2026',
    cambios: [
      '🔊 Se arregló la música que se encimaba (sonaban dos pistas a la vez al entrar a las crisis). Ahora suena una sola, con transición suave.',
      '🖨️ "La Gran Quema" (Bolivia) rebalanceada: antes casi siempre reventabas hagas lo que hagas. Ahora imprimir unas 3 veces y cortar a tiempo te deja ganar — pero pasarte sigue haciendo reventar la imprenta.',
    ],
  },
  {
    version: '0.40.0',
    fecha: '11 jul 2026',
    cambios: [
      '📈 Medición anónima del juego: registramos cuándo se empieza y se termina una partida (por episodio, con el resultado) para saber qué engancha y qué pulir. Es 100% anónimo — el mismo identificador de navegador del buzón, sin datos personales. Además dejamos afinada y lista la línea Microeconomía.',
    ],
  },
  {
    version: '0.39.0',
    fecha: '11 jul 2026',
    cambios: [
      '⚖️ ¡Nueva línea: Microeconomía! 5 episodios, cada uno con su propia mecánica, para entender la pieza mínima antes de gobernar un país: La Elección (tu plata no alcanza para todo → costo de oportunidad), El Precio Justo (oferta y demanda en la feria), El Único Vendedor (el monopolio y su precio), La Cuenta de Todos (contaminar/sobrepescar → externalidades) y El Dilema (coludir o competir → teoría de juegos).',
    ],
  },
  {
    version: '0.38.0',
    fecha: '11 jul 2026',
    cambios: [
      '📊 Ahora medimos cuánta gente entra y juega (visitas anónimas, sin cookies ni datos personales). Sirve para saber qué episodios enganchan y mejorar PAICIO con datos reales.',
    ],
  },
  {
    version: '0.37.0',
    fecha: '10 jul 2026',
    cambios: [
      '🌐 PAICIO tiene dominio propio: paicio.economics.cl (el de lanzamiento). El link de siempre (paicio.vercel.app) sigue funcionando como respaldo. Actualizamos los enlaces para compartir el Reto Diario y tus resultados.',
    ],
  },
  {
    version: '0.36.0',
    fecha: '10 jul 2026',
    cambios: [
      '💬 Afinado el circuito de comentarios: leo y respondo tu feedback más fácil, así que si dejas un comentario con la nube, revisa después — te respondo ahí mismo.',
    ],
  },
  {
    version: '0.35.0',
    fecha: '10 jul 2026',
    cambios: [
      '👋 Nueva bienvenida de tester: en una pantalla te cuenta qué es Paicio, que tu opinión moldea el juego, cómo usar la nube 💬 (te respondo ahí mismo) y el sello ✦ (Actualizar para traer lo último). Se puede reabrir cuando quieras desde el botón de Ayuda (?).',
    ],
  },
  {
    version: '0.34.0',
    fecha: '10 jul 2026',
    cambios: [
      '⚖️ Nueva línea: Microeconomía — "Cómo funcionan los mercados". Arranca con "El Precio Justo": pones el precio de tu puesto en la feria y ves en vivo cómo se cruzan oferta y demanda. Irá creciendo con más episodios.',
    ],
  },
  {
    version: '0.33.0',
    fecha: '10 jul 2026',
    cambios: [
      '🎨 Retratos reales de los economistas de Orígenes: Adam Smith, Marx, Ford, Keynes y Friedman estrenan sus ilustraciones (antes reusaban caras de otros episodios).',
      '🖼️ Íconos ilustrados nuevos (lote Orígenes) para las cartas de evento: ludismo y el manifiesto (Marx), la huelga (Ford/Keynes), presión electoral y shock petrolero (Friedman), y el respaldo del Congreso (Brasil). Adiós emojis.',
    ],
  },
  {
    version: '0.32.2',
    fecha: '10 jul 2026',
    cambios: [
      '🎨 Íconos ilustrados nuevos (lote Mercado de diseño) para México (magnicidio, Tesobonos, rescate FMI), Chile/cobre (auge de China, el sustituto) y pensiones (retiro anticipado, crisis de mercado, envejecimiento). Antes caían a emoji.',
      '⚖️ La línea Microeconomía (aún oculta) estrena su emblema de balanza y su paleta teal/menta.',
    ],
  },
  {
    version: '0.32.1',
    fecha: '9 jul 2026',
    cambios: [
      '📱 Arreglos para iPhone: la barra de navegación y los botones ya no quedan bajo el notch (respetan el área segura), y ahora hay botón ⌂ Inicio también en el mapa de episodios.',
      '📌 "La Fábrica de Alfileres" (Adam Smith): al elegir, ahora ves la consecuencia (la reacción de Smith y cuánto cambió la producción) y avanzas tocando "Continuar" — antes se cerraba solo sin dejarte leer.',
    ],
  },
  {
    version: '0.32.0',
    fecha: '9 jul 2026',
    cambios: [
      '⚖️ Prototipo (oculto): nueva línea Microeconomía y su primer episodio, "El Precio Justo". Mueves el precio de tu puesto en la feria y ves en vivo cómo se cruzan oferta y demanda: si sobra, si falta, o si vacías el mercado justo. Aún no aparece en el mapa — se prueba con ?proto=1.',
    ],
  },
  {
    version: '0.31.1',
    fecha: '9 jul 2026',
    cambios: [
      '🎵 "La Cueca del Cobre" (Chile) y "La Cuenta que Crece" (pensiones) estrenan su propio ambiente musical: antes caían al sonido del menú.',
    ],
  },
  {
    version: '0.31.0',
    fecha: '9 jul 2026',
    cambios: [
      '❓ Nuevo botón de Ayuda (?) siempre a mano, en todas las pantallas. Dentro de una partida abre "Cómo se juega esta crisis": qué haces con el dedo, qué miden los medidores, la meta y cuántos turnos tienes. Se abre sin perder tu progreso.',
      '👋 Un solo onboarding, y ahora sí cuenta el juego completo: sus 4 líneas (Crisis, Orígenes, Chile y El Norte), no solo "cinco crisis". Adiós a las dos bienvenidas que se contradecían.',
    ],
  },
  {
    version: '0.30.0',
    fecha: '9 jul 2026',
    cambios: [
      '🎚️ Nuevo verbo en "La Demanda Agregada" (Keynes): REPARTIR. En vez de tocar botones, arrastras las fronteras de una barra para dividir un presupuesto fijo entre obra pública, transferencias y baja de impuestos. El multiplicador se ve en vivo: la misma plata rinde más donde circula y se fuga donde se ahorra.',
    ],
  },
  {
    version: '0.29.0',
    fecha: '9 jul 2026',
    cambios: [
      '🖨️ Nueva mecánica en "La Gran Quema" (Bolivia): La Imprenta. Imprime por alivio hoy… pero cada vez sube el riesgo de reventar. ¿Sigues imprimiendo o cortas y estabilizas antes del colapso? La seducción de la máquina de imprimir, hecha juego.',
    ],
  },
  {
    version: '0.28.0',
    fecha: '9 jul 2026',
    cambios: [
      '🃏 Swipe en todas las crisis: ahora deslizas las cartas de decisión de cualquier episodio (derecha una opción, izquierda la otra). Los botones siguen ahí si prefieres tocar.',
    ],
  },
  {
    version: '0.26.2',
    fecha: '9 jul 2026',
    cambios: [
      '🃏 Nuevo (prototipo, solo en "El Corralito"): desliza las cartas de decisión para elegir — derecha una opción, izquierda la otra. También puedes seguir tocando los botones.',
    ],
  },
  {
    version: '0.26.1',
    fecha: '9 jul 2026',
    cambios: [
      '🇨🇱 Textos en chileno: se sacó el voseo argentino de "La Cueca del Cobre", "La Cuenta que Crece" y las mecánicas nuevas. Además, arreglados typos (Noruega, commodity, Ford).',
      '💰 "La Cuenta que Crece" (pensiones) ahora tiene puntaje, combo y jugo como los demás episodios.',
      '💬 Las cartas de evento vuelven a mostrar su historia (antes solo salía el título).',
    ],
  },
  {
    version: '0.26.0',
    fecha: '9 jul 2026',
    cambios: [
      '🔓 ¡Los 14 episodios desbloqueados! Crisis, Orígenes, Chile y El Norte, todos jugables de punta a punta.',
      '🐛 Fix: "La Cueca del Cobre" (Chile) y "La Cuenta que Crece" (pensiones) ya no se caen — arreglado el crash de las cartas de evento.',
      '🗺️ Mapa de cada línea rediseñado: los nodos ya no se solapan y salen en orden correcto (hasta 7 por línea).',
    ],
  },
  {
    version: '0.25.0',
    fecha: '9 jul 2026',
    cambios: [
      '🗺️ Mapa de crisis rediseñado: muestra solo los episodios jugables (5 crisis LatAm base).',
      '🔒 Nuevos episodios (México, Perú, Orígenes, Chile, El Norte) bloqueados como "Próximamente" hasta que estén listos.',
      '🐛 Fix: nodos del mapa ya no se solapan con 14 episodios — el layout usa solo los disponibles.',
    ],
  },
  {
    version: '0.23.0',
    fecha: '8 jul 2026',
    cambios: [
      '🇨🇱 Nueva línea: "Chile" — el país como laboratorio económico.',
      '🪙 Episodio 13: "La Cueca del Cobre" — un rhythm game donde bailas con el precio del cobre. Vende en el momento exacto, invierte en Codelco y aguanta la volatilidad.',
      '🎮 Mecánica NUEVA: volatilityDance. Una barra oscila como el precio del cobre; clic en la zona dorada para vender al mejor precio. Primera mecánica de reflejos en PAICIO.',
    ],
  },
  {
    version: '0.22.0',
    fecha: '8 jul 2026',
    cambios: [
      '🏛️ Orígenes completo: 5 episodios de historia del pensamiento económico.',
      '📏 Episodio 12: "La Regla Monetaria" — Milton Friedman, Estocolmo 1976. Controla la inflación con política monetaria y expectativas.',
      '📐 Mecánica nueva: monetaryRule. Oferta de dinero, credibilidad y la famosa regla k% de Friedman.',
    ],
  },
  {
    version: '0.21.1',
    fecha: '8 jul 2026',
    cambios: [
      '🔄 Orígenes reordenado cronológicamente: Smith 1776 → Marx 1867 → Ford 1913 → Keynes 1936.',
      '🎵 Humor musical propio para episodios 6–11: cada crisis suena distinto (urgente, áspero, sereno, mecánico, tenso, melancólico).',
      '🇨🇱 Todo el texto del juego corregido a español chileno neutral (sin voseo argentino).',
    ],
  },
  {
    version: '0.21.0',
    fecha: '8 jul 2026',
    cambios: [
      '📖 Dos episodios nuevos en Orígenes: Marx y Keynes completan el arco de historia del pensamiento económico.',
      '⚒️ Episodio 10: "La Plusvalía" — Karl Marx, Manchester 1867. Equilibra la explotación y la estabilidad en una fábrica textil. Acumula capital sin que los obreros se rebelen.',
      '📈 Episodio 11: "La Demanda Agregada" — John M. Keynes, Cambridge 1936. Reactiva la economía con gasto público, tasas de interés y confianza. Sal de la Gran Depresión sin disparar la inflación.',
      '🏠 Portada rediseñada: selector de líneas con hero, animaciones y mejor navegación. Botones "← Mapa" e "⌂ Inicio" durante el juego.',
    ],
  },
  {
    version: '0.20.0',
    fecha: '8 jul 2026',
    cambios: [
      '🏭 Nuevo episodio en Orígenes: "La Línea de Montaje". Henry Ford, Highland Park 1913. Lleva el Model T de 12 horas a 93 minutos.',
      '🚗 Aprende producción en masa, economías de escala e integración vertical mientras diriges la fábrica más productiva del mundo.',
      '👷 El salario de $5 al día, la línea móvil y la estandarización de piezas — cada innovación tiene su costo y su recompensa.',
    ],
  },
  {
    version: '0.19.0',
    fecha: '8 jul 2026',
    cambios: [
      '📜 Nueva línea: "Orígenes" — viaja a 1776 con Adam Smith y descubre la fábrica de alfileres. La división del trabajo, en vivo.',
      '📌 Episodio 8: "La Fábrica de Alfileres" — demostración interactiva. Aprende por qué la especialización multiplica la producción.',
      '⭐ Sistema de progresión: cada episodio te da 1-3 estrellas. Acumula 6 para desbloquear la línea "Orígenes".',
      '🗺️ Selector de líneas: el mapa de crisis ahora es parte de un menú más grande con múltiples líneas de contenido.',
    ],
  },
  {
    version: '0.18.0',
    fecha: '8 jul 2026',
    cambios: [
      '🇵🇪 Nuevo episodio: Perú 1990 — El Fujishock. Mecánica nueva de "Terapia de Shock": eliges la intensidad del ajuste para matar la hiperinflación sin que la sociedad reviente. Sendero Luminoso, cólera, dólar paralelo y el rescate del FMI.',
      '🇲🇽 México 1994 — El Efecto Tequila ya disponible en el mapa de crisis.',
    ],
  },
  {
    version: '0.17.0',
    fecha: '8 jul 2026',
    cambios: [
      '🇲🇽 Nuevo episodio: México 1994 — El Efecto Tequila. Defiende la paridad del peso ante la fuga de capitales, el magnicidio de Colosio, la insurgencia en Chiapas y los Tesobonos. Reintroduce el rescate internacional más grande de la historia.',
    ],
  },
  {
    version: '0.16.0',
    fecha: '3 jul 2026',
    cambios: [
      'Música nueva por crisis, según su país y época: aires andinos en Bolivia y Chile, tango en Argentina, bossa en Brasil, piano para el Plan Real y una intro de cine en el menú.',
    ],
  },
  {
    version: '0.15.0',
    fecha: '3 jul 2026',
    cambios: [
      'Música nueva en la pantalla de decisión: una pista lounge suave y agradable reemplaza a la anterior. Puedes silenciarla o cambiarla desde el panel 🔊 sin tocar los efectos.',
    ],
  },
  {
    version: '0.14.0',
    fecha: '3 jul 2026',
    cambios: [
      'Las cartas de evento de todas las crisis estrenan íconos ilustrados (adiós emojis): el cacerolazo y el blindaje en el corralito, el cobre y la Fed en la paridad, los remarcajes y la prensa en la inercia, y más.',
    ],
  },
  {
    version: '0.13.0',
    fecha: '3 jul 2026',
    cambios: [
      'Sonido más a tu gusto: ahora puedes silenciar la música sin apagar los efectos, y la pista tensa de las decisiones viene apagada por defecto (la activas si quieres, en el panel 🔊).',
      'Interfaz más luminosa: el botón de sonido, el de comentarios 💬 y los tooltips "¿por qué?" pasaron a la paleta clara, en línea con el resto del juego.',
    ],
  },
  {
    version: '0.12.0',
    fecha: '3 jul 2026',
    cambios: [
      '¡Reto Diario! Una misma crisis para todos cada día, con un solo intento, y una tarjeta de resultado para compartir (estilo Wordle). Entra desde “🗓️ Reto” en el mapa.',
      'Fracaso barato: si pierdes una crisis, ahora puedes reintentar al instante (“¡un intento más!”) sin volver al mapa, y ves tu mejor puntaje.',
      'La versión y las novedades ahora están siempre a mano: un sello fijo (✦ v…) visible en cualquier pantalla, con el botón de actualizar adentro.',
    ],
  },
  {
    version: '0.11.0',
    fecha: '3 jul 2026',
    cambios: [
      'La capa de juego de Bolivia llegó a las otras crisis: el corralito, la defensa de la paridad y la inercia ahora tienen cartas de evento, rachas y jugo de recompensa.',
      'Cartas de "shock" al azar en cada crisis: cacerolazos y blindajes en el corralito, la Fed y el cobre en la paridad, remarcajes y rebotes en la inercia.',
      'Telegrafiado: cada acción muestra su efecto estimado antes de confirmar, para que decidas con más información.',
      'Puntaje corrido, combos por rachas de buenos turnos y monedas de celebración, ahora en las cuatro crisis por turnos.',
      'Onboarding guiado también en el corralito, la paridad, la inercia y el Plan Real: coach-marks, chip de meta y primer turno sugerido.',
    ],
  },
  {
    version: '0.10.0',
    fecha: '1 jul 2026',
    cambios: [
      'Nueva dirección visual (rediseño LatAm): más luminosa, cálida y táctil, tipo juego casual.',
      'El selector ahora es un "Mapa de crisis": un camino de niveles con cada episodio como su propia moneda de color.',
      'Cada crisis parte con un briefing luminoso: el dato clave del momento, tu misión y la provocación de quien te deja el cargo.',
      'La pantalla de decisión estrena look: medidores tipo barra de vida, el precio del pan como cifra protagonista y botones táctiles con relieve.',
      'El desenlace se rediseñó como veredicto compartible: estrellas, tus puntajes y la comparación entre lo que pasó de verdad y tu partida.',
      'Nueva bienvenida y onboarding con la moneda-$ de marca, y toda la navegación al mismo estilo claro.',
      'Las cinco crisis ya se juegan en el estilo nuevo: la corrida bancaria, la defensa de la paridad, la inercia y el puzzle del Plan Real estrenan medidores, botones táctiles y tarjetas claras.',
    ],
  },
  {
    version: '0.9.0',
    fecha: '1 jul 2026',
    cambios: [
      'Rediseño visual: cada crisis tiene su escena protagonista — el pan que arde en Weimar, la fila y el corralito en Argentina, la paridad bajo ataque en Chile, la espiral de la inflación en Brasil y el puente de la URV en el Plan Real.',
      'Medidores con vida: la inflación como llama, el pueblo como multitud, las reservas como bóveda.',
      'El mundo se enrarece cuando la crisis empeora, y cada episodio estrena su viñeta en el menú.',
      'Música nueva: tensión para la Década Perdida de Brasil y ambiente de época en el menú de inicio.',
    ],
  },
  {
    version: '0.8.0',
    fecha: '1 jul 2026',
    cambios: [
      'Música de época real por episodio: cabaret 1920s en Weimar, tango en Argentina, aires andinos en Chile, bossa en Brasil.',
    ],
  },
  {
    version: '0.7.0',
    fecha: '30 jun 2026',
    cambios: [
      'Más vida en pantalla: los indicadores se animan, el periódico cae y el titular se escribe solo.',
      'El desenlace suena distinto según cómo te fue (triunfo o colapso).',
      'Control de volumen en el botón de sonido 🔊.',
    ],
  },
  {
    version: '0.6.0',
    fecha: '30 jun 2026',
    cambios: [
      '¡PAICIO ahora suena! Música ambiente por episodio y efectos de sonido en las decisiones.',
      'Botón 🔊 arriba a la derecha para silenciar/activar cuando quieras.',
    ],
  },
  {
    version: '0.5.0',
    fecha: '30 jun 2026',
    cambios: [
      'El Episodio 1 (hiperinflación de Weimar) tiene mecánica nueva: manejas "La Imprenta" mes a mes. Imprimir paga hoy pero dispara los precios; la salida es el Rentenmark a tiempo.',
      'Intro renovada y más clara sobre el objetivo del juego.',
      'Botón "Actualizar" para traer siempre la última versión sin caché.',
    ],
  },
  {
    version: '0.4.0',
    fecha: '30 jun 2026',
    cambios: [
      'Cada episodio tiene ahora su propia mecánica de crisis: corrida bancaria, defender la paridad, romper la inercia inflacionaria…',
      'Botón 💬 para dejar comentarios: escríbeme qué mejorarías y te respondo ahí mismo.',
      'Introducción nueva, más clara sobre de qué se trata el juego.',
      'Carga más rápida (imágenes optimizadas) y botón de inicio en todas las pantallas.',
    ],
  },
  {
    version: '0.3.0',
    fecha: '30 jun 2026',
    cambios: [
      'Los 5 episodios ya son jugables (Weimar, Argentina, Chile, Brasil x2).',
      'Gráficos de tendencia con cifras históricas reales en cada desenlace.',
    ],
  },
  {
    version: '0.2.0',
    fecha: '30 jun 2026',
    cambios: ['Juego publicado online para testers.'],
  },
]
