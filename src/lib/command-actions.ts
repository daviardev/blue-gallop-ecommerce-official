import { type CommandAction } from "@/types/pagefind";

export const commandActions: CommandAction[] = [
  {
    id: "go-home",
    title: "Ir al Inicio",
    description: "Navegar a la página principal",
    icon: "🏠",
    category: "navigation",
    keywords: ["home", "inicio", "principal"],
    action: () => {
      window.location.href = "/";
    },
  },
  {
    id: "go-products",
    title: "Ver Productos",
    description: "Explorar nuestro catálogo completo",
    icon: "🛍️",
    category: "navigation",
    keywords: ["productos", "catalog", "tienda", "shop"],
    action: () => {
      window.location.href = "/products";
    },
  },
  {
    id: "go-editor",
    title: "Ir al Editor",
    description: "Personaliza y crea diseños únicos",
    icon: "🎨",
    category: "navigation",
    keywords: ["editor", "personalizar", "diseño", "crear"],
    action: () => {
      window.location.href = "/crear-camiseta";
    },
  },
  {
    id: "go-help",
    title: "Centro de Ayuda",
    description: "Encuentra respuestas a tus preguntas",
    icon: "❓",
    category: "navigation",
    keywords: ["ayuda", "help", "soporte", "preguntas"],
    action: () => {
      window.location.href = "/atencion-al-cliente/ayuda";
    },
  },
  {
    id: "go-faq",
    title: "Preguntas Frecuentes",
    description: "Respuestas a las dudas más comunes",
    icon: "💬",
    category: "navigation",
    keywords: ["faq", "preguntas", "frecuentes", "dudas"],
    action: () => {
      window.location.href = "/atencion-al-cliente/preguntas-frecuentes";
    },
  },
  {
    id: "go-about",
    title: "Sobre Nosotros",
    description: "Conoce más sobre Blue Gallop",
    icon: "🌟",
    category: "navigation",
    keywords: ["sobre", "nosotros", "about", "empresa"],
    action: () => {
      window.location.href = "/sobre-nosotros/";
    },
  },

  // Acciones del carrito
  {
    id: "view-cart",
    title: "Ver Carrito",
    description: "Revisar productos en tu carrito",
    icon: "🛒",
    category: "cart",
    keywords: ["carrito", "cart", "compras"],
    action: () => {
      window.location.href = "/cart";
    },
  },
  {
    id: "checkout",
    title: "Finalizar Compra",
    description: "Proceder al checkout",
    icon: "💳",
    category: "cart",
    keywords: ["checkout", "pagar", "comprar", "finalizar"],
    action: () => {
      window.location.href = "/checkout";
    },
  },
  {
    id: "clear-cart",
    title: "Vaciar Carrito",
    description: "Eliminar todos los productos del carrito",
    icon: "🗑️",
    category: "cart",
    keywords: ["vaciar", "limpiar", "clear", "eliminar"],
    action: () => {
      if (confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
        localStorage.removeItem("cart");
        window.location.reload();
      }
    },
  },

  // Contacto y soporte
  {
    id: "contact-info",
    title: "Información de Contacto",
    description: "Ver nuestros datos de contacto",
    icon: "📞",
    category: "contact",
    keywords: ["contacto", "telefono", "direccion"],
    action: () => {}, // Se manejará en el componente
  },
  {
    id: "send-email",
    title: "Enviar Mensaje",
    description: "Contactanos directamente por email",
    icon: "📧",
    category: "contact",
    keywords: ["email", "mensaje", "contactar", "soporte"],
    action: () => {}, // Se manejará en el componente
  },
  {
    id: "call-us",
    title: "Llamar Ahora",
    description: "Contacto telefónico directo",
    icon: "☎️",
    category: "contact",
    keywords: ["llamar", "telefono", "call"],
    action: () => {
      window.open("tel:+5573012345678");
    },
  },

  // Ayuda
  {
    id: "help-guide",
    title: "Guía de Ayuda",
    description: "Aprende a usar todas las funcionalidades",
    icon: "❓",
    category: "help",
    keywords: ["ayuda", "help", "guia", "tutorial"],
    action: () => {}, // Se manejará en el componente
  },
  {
    id: "keyboard-shortcuts",
    title: "Atajos de Teclado",
    description: "Ver todos los atajos disponibles",
    icon: "⌨️",
    category: "help",
    keywords: ["atajos", "shortcuts", "teclado", "comandos"],
    action: () => {}, // Se manejará en el componente
  },

  // Legal
  {
    id: "privacy-policy",
    title: "Política de Privacidad",
    description: "Conoce cómo protegemos tus datos",
    icon: "🔒",
    category: "navigation",
    keywords: ["privacidad", "privacy", "datos", "legal"],
    action: () => {
      window.location.href = "/legal/politica-de-privacidad";
    },
  },
  {
    id: "terms-conditions",
    title: "Términos y Condiciones",
    description: "Condiciones de uso del servicio",
    icon: "📋",
    category: "navigation",
    keywords: ["terminos", "conditions", "legal", "condiciones"],
    action: () => {
      window.location.href = "/legal/terminos-y-condiciones";
    },
  },
  {
    id: "cookies-policy",
    title: "Política de Cookies",
    description: "Información sobre el uso de cookies",
    icon: "🍪",
    category: "navigation",
    keywords: ["cookies", "politica", "datos"],
    action: () => {
      window.location.href = "/legal/politica-de-cookies";
    },
  },
  {
    id: "returns-policy",
    title: "Política de Devoluciones",
    description: "Conoce nuestras políticas de devolución",
    icon: "↩️",
    category: "navigation",
    keywords: ["devoluciones", "returns", "cambios"],
    action: () => {
      window.location.href = "/legal/politica-de-devoluciones";
    },
  },
];

export const contactInfo = {
  phone: "+57 (301) 234-5678",
  email: "hola@bluegallop.com",
  address: "Calle de la Innovación 123, Bogotá, Colombia",
  hours: "Lunes a Viernes: 9:00 AM - 6:00 PM",
  whatsapp: "+57 301 234 5678",
};

export const keyboardShortcuts = [
  { key: "/ o Ctrl+K", description: "Abrir command palette" },
  { key: "Esc", description: "Cerrar command palette" },
  { key: "↑↓", description: "Navegar entre opciones" },
  { key: "Enter", description: "Ejecutar acción seleccionada" },
  { key: "Tab", description: "Cambiar entre categorías" },
  { key: "Ctrl+/", description: "Ver ayuda rápida" },
];
