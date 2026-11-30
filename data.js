const ADVENT_DAYS = [
  {
    day: 1,
    title: "❤️‍🩹 ¡Arranca diciembre!",
    message: "Hoy empieza este calendario pensado para ti. Cada día tiene un pequeño detalle para acompañarte durante diciembre.",
    image: "img/foto1.jpeg",
    coupon: "Vale por un abrazo largo y un plan tranquilo juntos",
    link: ""
  },
  {
    day: 2,
    title: "Lo que me gusta de ti",
    message: "Me encanta tu forma de ser y cómo haces que los planes sencillos se vuelvan especiales.",
    image: "img/foto2.jpeg",
    coupon: "Vale por una tarde de películas o serie: Tú eliges qué vemos hoy (aunque me toque ver algo súper romántico).",
    link: ""
  },
  {
    day: 3,
    title: "Antojo pendiente",
    message: "Ya tengo en mente algo rico para compartir cuando nos veamos.",
    image: "img/foto3.jpeg",
    coupon: "Vale por un dulce o antojo a tu elección",
    link: ""
  },
  {
    day: 4,
    title: "Una canción para hoy",
    message: "Puse este espacio para una canción que te dedique o que me haga pensar en ti.",
    image: "img/foto4.jpeg",
    coupon: "Vale por ganar una discusión automáticamente: Úsalo cuando quieras tener la razón sin que yo alegue nada.",
    link: ""
  },
  {
    day: 5,
    title: "Recuerdo favorito",
    message: "Escribe aquí un momento bonito o gracioso que hayan vivido juntos.",
    image: "img/foto5.jpeg",
    coupon: "Vale por cumplirte un capricho sencillo: Algo que tengas ganas de hacer o tener y esté en mis manos dártelo.",
    link: ""
  },
  {
    day: 6,
    title: "Tarde de películas",
    message: "Hoy el control y la elección del plan son tuyos.",
    image: "img/foto6.jpeg",
    coupon: "Vale por elegir la película o serie de hoy",
    link: ""
  },
  {
    day: 7,
    title: "Foto del baúl",
    message: "Pon aquí una foto especial de ustedes o de ella y cuéntale por qué te gusta tanto.",
    image: "img/foto7.jpeg",
    coupon: "Vale por una carta escrita a mano: De puño y letra, para que la guardes junto a tus recuerdos favoritos.",
    link: ""
  },
  {
    day: 8,
    title: "Pequeño detalle",
    message: "A veces no hace falta nada enorme; una charla o coincidir ya me alegra el día.",
    image: "img/foto8.jpeg",
    coupon: "Vale por elegir la música todo el día: Hoy suena únicamente lo que tú pongas, sin quejas.",
    link: ""
  },
  {
    day: 9,
    title: "Salida pendiente",
    message: "Guardemos este cupón para salir a pasear o comer algo rico.",
    image: "img/foto9.jpeg",
    coupon: "Vale por una salida juntos",
    link: ""
  },
  {
    day: 10,
    title: "Diez días de diciembre",
    message: "Ya vamos por la primera parte del mes y me sigue encantando compartir esto contigo.",
    image: "img/foto10.jpeg",
    coupon: "Vale por un siempre juntos: Válido por toda la vida, porque pase lo que pase seguimos siendo tú y yo hasta el final ❤️‍🩹",
    link: ""
  },
  {
    day: 11,
    title: "Pregunta del día",
    message: "¿Cuál ha sido tu momento favorito del año hasta ahora? Cuéntame cuando abramos esto.",
    image: "img/foto11.jpeg",
    coupon: "Vale por ir a ver o jugar algo juntos: Un rato en la cancha o donde quieras, pero en modo equipo Carreño Jiménez.",
    link: ""
  },
  {
    day: 12,
    title: "Mitad de camino",
    message: "Llegamos a la mitad del calendario. Gracias por estar, por tu cariño y por cada momento.",
    image: "img/foto12.jpeg",
    coupon: "Vale por decidir tú el plan del día sin que yo opine",
    link: ""
  },
  {
    day: 13,
    title: "Un toque Hello Kitty",
    message: "Porque este calendario no podía faltar un guiño a lo que te gusta.",
    image: "img/foto13.jpeg",
    coupon: "Vale por un reto o juego de nosotros dos",
    link: ""
  },
  {
    day: 14,
    title: "Sin prisas",
    message: "Hoy es para bajarle al ritmo, conversar tranquilos y disfrutar el momento.",
    image: "img/foto14.jpeg",
    coupon: "Vale por un día de full mimos y cero afán",
    link: ""
  },
  {
    day: 15,
    title: "Quince de diciembre",
    message: "Ya se siente más cerca la Navidad. Escribe aquí un deseo que tengas para ustedes.",
    image: "img/foto15.jpeg",
    coupon: "Vale por un masajito en la cabeza o en la espalda",
    link: ""
  },
  {
    day: 16,
    title: "Lo que admiro de ti",
    message: "Pon aquí algo de su carácter, su esfuerzo o su forma de ser que admires de verdad.",
    image: "img/foto16.jpeg",
    coupon: "Vale por una salida al centro comercial: Para caminar, reírnos de nuestras bobadas y pasar un rato bien melo",
    link: ""
  },
  {
    day: 17,
    title: "Comodín especial",
    message: "Este vale lo guardas y lo usas cuando tú quieras.",
    image: "img/foto17.jpeg",
    coupon: "Vale por un plan de fotos bien chistosos",
    link: ""
  },
  {
    day: 18,
    title: "Banda sonora",
    message: "Otro espacio para compartir música o un video especial.",
    image: "img/foto18.jpeg",
    coupon: "Vale por ir a enseñarte a manejar (con paciencia y muchas risas)",
    link: ""
  },
  {
    day: 19,
    title: "Cuenta regresiva",
    message: "Cada vez falta menos para Nochebuena y para seguir sumando recuerdos.",
    image: "img/foto19.jpeg",
    coupon: "Vale comodín (tú decides qué pedir)",
    link: ""
  },
  {
    day: 20,
    title: "Día 20: Recta final",
    message: "Ya casi terminamos el calendario. ¿Qué día de todos te ha gustado más?",
    image: "img/foto20.jpeg",
    coupon: "Vale por un postre o algo dulce",
    link: ""
  },
  {
    day: 21,
    title: "Un recuerdo más",
    message: "Agrega aquí otra foto o anécdota que les saque una sonrisa.",
    image: "img/foto21.jpeg",
    coupon: "Vale por ir a comer algo rico juntos",
    link: ""
  },
  {
    day: 22,
    title: "Casi Navidad",
    message: "Un mensaje corto de cariño antes de los días más movidos del mes.",
    image: "img/foto22.jpeg",
    coupon: "Vale por un paseo sin rumbo: Salir a caminar juntos, hablar de la vida y disfrutar nuestra compañía.",
    link: ""
  },
  {
    day: 23,
    title: "Un día antes",
    message: "Mañana ya es 24. Gracias por hacer este diciembre tan especial para mí.",
    image: "img/foto23.jpeg",
    coupon: "Vale por un plan especial juntos",
    link: ""
  },
  {
    day: 24,
    title: "❤️‍🩹 ¡Feliz Nochebuena!",
    message: "Llegamos al último día del calendario. Te deseo una Navidad llena de paz, alegría y muchos momentos bonitos juntos.",
    image: "img/foto24.jpeg",
    coupon: "Vale por el mejor abrazo de la noche",
    link: ""
  }
];