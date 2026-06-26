export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  title: string;
  icon: string;
  items: FAQItem[];
}

export const faqData: FAQCategory[] = [
  {
    title: "Sobre los productos",
    icon: "🛒",
    items: [
      {
        question: "¿Qué tipo de camisetas ofrecen?",
        answer: "Ofrecemos camisetas estampadas tipo oversize de diseño personalizado.",
      },
      {
        question: "¿De qué material están hechas las camisetas?",
        answer: "Nuestras camisetas están confeccionadas en algodón 100% de alta calidad de 265gm (tela pesada), lo que garantiza durabilidad y una caída perfecta.",
      },
      {
        question: "¿Qué tallas están disponibles?",
        answer: 'Manejamos tallas desde la S hasta la XL en nuestro corte Oversize estándar. Puedes consultar las medidas exactas en nuestra <a href="/atencion-al-cliente/tamaños-y-guia-de-tallas" class="text-blue-400 underline italic">Guía de Tallas</a>.',
      },
      {
        question: "¿Cómo sé qué talla elegir?",
        answer: 'Recomendamos consultar nuestra <a href="/atencion-al-cliente/tamaños-y-guia-de-tallas" class="text-blue-400 underline italic">Guía de Tallas</a> donde encontrarás las medidas exactas en centímetros para cada talla.',
      },
      {
        question: "¿Las camisetas encogen al lavarlas?",
        answer: "Utilizamos telas pre-lavadas de alta calidad, por lo cual el encogimiento es mínimo (menos del 2%) si se siguen las instrucciones de cuidado recomendadas.",
      },
      {
        question: "¿Puedo elegir el color de la camiseta?",
        answer: "Contamos con una amplia variedad de colores disponibles para personalizar su camiseta dentro de nuestro editor.",
      },
      {
        question: "¿Puedo pedir una camiseta sin estampado?",
        answer: "Actualmente, nos enfocamos en prendas personalizadas, por lo que no es posible solicitar camisetas sin estampado a través de la web.",
      },
      {
        question: "¿Hay pedido mínimo o máximo?",
        answer: "El pedido mínimo permitido es de una (1) unidad por compra. El pedido máximo permitido a través del sitio web es de cincuenta (50) unidades por usuario.",
      },
    ],
  },
  {
    title: "Personalización y Editor",
    icon: "🎨",
    items: [
      {
        question: "¿Cómo funciona el editor?",
        answer: "Nuestro editor 3D te permite subir tus propios diseños o crear unos nuevos usando nuestras herramientas de figuras, colores, pinceles e imágenes. Puedes previsualizar cómo quedará la prenda en tiempo real antes de realizar la compra.",
      },
      {
        question: "¿Qué resolución o formatos deben tener mis imágenes?",
        answer: "Para asegurar un estampado nítido, recomendamos imágenes en alta resolución (mínimo 300 DPI) y preferiblemente en formato PNG con fondo transparente. También aceptamos formatos JPG estándar.",
      },
      {
        question: "¿Se pueden personalizar ambas caras de la camiseta?",
        answer: "Sí, es posible personalizar tanto el frente como la espalda de la camiseta dentro del editor.",
      },
      {
        question: "¿Hay un límite de colores o detalles en el diseño?",
        answer: "No existen límites creativos establecidos; tú tienes libertad plena para diseñar tu camiseta con tantos colores y detalles como desees.",
      },
      {
        question: "¿Puedo guardar mi diseño y editarlo después?",
        answer: 'El diseño se guarda automáticamente en tu navegador. Puedes retomarlo más tarde siempre y cuando no borres las cookies del sitio.',
      },
      {
        question: "¿Revisan los diseños antes de imprimir?",
        answer: "Sí, todo diseño pasa por un proceso de revisión técnica. Si detectamos que la calidad de la imagen es insuficiente o hay algún error evidente, nos pondremos en contacto contigo antes de iniciar la producción.",
      },
    ],
  },
  {
    title: "Pagos y Seguridad",
    icon: "💳",
    items: [
      {
        question: "¿Qué métodos de pago aceptan?",
        answer: "Aceptamos todas las tarjetas de crédito, PSE (que integra la mayoría de bancos), transferencias bancarias, Efecty, Daviplata y Mercado Pago.",
      },
      {
        question: "¿Es seguro comprar en este sitio?",
        answer: "Absolutamente. Nuestra plataforma cuenta con certificados de seguridad SSL y utilizamos pasarelas de pago cifradas de última tecnología para proteger tus datos financieros.",
      },
      {
        question: "¿Puedo pagar en efectivo a la entrega?",
        answer: "Por el momento, no ofrecemos pagos contra entrega; todas las órdenes deben ser pagadas a través de la plataforma para iniciar el proceso de personalización.",
      },
      {
        question: "¿Puedo pagar en cuotas?",
        answer: "Las opciones de pago en cuotas dependen de las condiciones ofrecidas por su entidad bancaria al pagar con tarjeta de crédito a través de nuestras pasarelas.",
      },
      {
        question: "¿Emiten factura por mi compra?",
        answer: "Sí, al completar la compra recibirás una confirmación y los detalles de tu facturación al correo electrónico registrado.",
      },
    ],
  },
  {
    title: "Envíos y Entregas",
    icon: "🚚",
    items: [
      {
        question: "¿Hacen envíos a todo el país? ¿Y al extranjero?",
        answer: "Realizamos envíos a todo el territorio colombiano. Actualmente no disponemos de envíos internacionales automatizados en la web.",
      },
      {
        question: "¿Cuánto tarda en llegar mi pedido?",
        answer: "Al ser productos personalizados, el tiempo de producción y envío es de 3 a 5 días hábiles para ciudades principales. Envíos en Barranquilla pueden llegar en 1-2 días hábiles.",
      },
      {
        question: "¿Cómo puedo rastrear mi envío?",
        answer: "Una vez despachado, recibirás un correo y/o SMS con el número de guía de Servientrega o Coordinadora para que puedas seguirlo en tiempo real.",
      },
      {
        question: "¿Cuánto cuesta el envío?",
        answer: "El costo varía según la ubicación: Barranquilla y su área metropolitana $8.000, ciudades principales $12.000 y otras ciudades $15.000. También ofrecemos envíos express en Barranquilla por $15.000.",
      },
      {
        question: "¿Puedo recoger mi pedido en persona?",
        answer: "No disponemos de tienda física o punto de retiro; operamos exclusivamente mediante envíos a domicilio.",
      },
      {
        question: "¿Qué pasa si no estoy en casa al momento de la entrega?",
        answer: "La transportadora realizará hasta dos intentos de entrega. Si no logran entregarlo, el paquete será devuelto a nuestras instalaciones y coordinaremos un nuevo envío (podría generar costos adicionales).",
      },
    ],
  },
  {
    title: "Devoluciones y Cambios",
    icon: "🔄",
    items: [
      {
        question: "¿Puedo devolver una camiseta personalizada?",
        answer: 'Debido a la naturaleza personalizada del producto, solo se aceptan devoluciones por defectos de fábrica o errores en el estampado por nuestra parte. Consulta nuestra <a href="/atencion-al-cliente/envios-y-devoluciones" class="text-blue-400 underline italic">Política de Devoluciones</a> para más detalles.',
      },
      {
        question: "¿Qué hago si mi pedido llega dañado o con un error?",
        answer: 'Debe contactarnos inmediatamente a través de nuestra <a href="/atencion-al-cliente/contacto" class="text-blue-400 underline italic">página de contacto</a> o soporte, adjuntando fotografías del producto recibido.',
      },
      {
        question: "¿Hay plazo límite para pedir un cambio o devolución?",
        answer: "El plazo para reportar cualquier novedad es de cinco (5) días hábiles tras recibir el producto.",
      },
    ],
  },
  {
    title: "Otras Dudas",
    icon: "💡",
    items: [
      {
        question: "¿Ofrecen descuentos por compras al por mayor?",
        answer: "Para pedidos superiores a 50 unidades, por favor contáctanos directamente para ofrecerte una cotización especial para empresas o eventos.",
      },
      {
        question: "¿Cómo puedo contactar con atención al cliente?",
        answer: 'Puedes escribirnos al correo <a href="mailto:info@bluegallop.co" class="text-blue-400 underline italic">info@bluegallop.co</a> o a través de nuestra página de contacto.',
      },
      {
        question: "¿Tienen atención por chat?",
        answer: "Estamos trabajando para implementar un chat en vivo. Por ahora, el soporte principal es por correo electrónico y redes sociales.",
      },
    ],
  },
];
