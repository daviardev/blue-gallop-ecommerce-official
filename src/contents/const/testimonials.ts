interface TestimonialsProps {
    name: string;
    role?: string;
    initial: string;
    quote: string;
    rating: number;
}

export const testimonials: TestimonialsProps[] = [
    {
        name: "Maria Garcia",
        role: "CEO at FashionHub",
        initial: "MG",
        quote: "El editor es muy sencillo de usar y me permitió crear diseños increíbles para mis camisetas personalizadas en muy poco tiempo.",
        rating: 5
    },
    {
        name: "John Smith",
        role: "Freelance Designer",
        initial: "JS",
        quote: "La variedad de plantillas y herramientas de diseño disponibles en el editor es impresionante. Pude crear diseños únicos que realmente destacaron.",
        rating: 4
    },
    {
        name: "Sofia Martinez",
        role: "Marketing Manager at TrendyTees",
        initial: "SM",
        quote: "El editor de camisetas personalizadas ha sido una herramienta invaluable para nuestra estrategia de marketing. Nos ha ayudado a crear productos atractivos que nuestros clientes adoran.",
        rating: 5
    },
    {
        name: "David Lee",
        role: "Small Business Owner",
        initial: "DL",
        quote: "Como propietario de una pequeña empresa, el editor de camisetas personalizadas me ha permitido ofrecer productos únicos sin necesidad de contratar a un diseñador. Es fácil de usar y muy eficiente.",
        rating: 4
    },
    {
        name: "Emma Johnson",
        role: "Graphic Designer",
        initial: "EJ",
        quote: "El editor de camisetas personalizadas es una herramienta fantástica para cualquier diseñador gráfico. Me ha permitido llevar mis ideas a la vida de una manera rápida y sencilla.",
        rating: 5
    },
    {
        name: "Carlos Rodriguez",
        role: "Event Organizer",
        initial: "CR",
        quote: "Utilicé el editor de camisetas personalizadas para crear camisetas para un evento benéfico y el resultado fue increíble. Los asistentes adoraron las camisetas y recibimos muchos elogios por el diseño.",
        rating: 5
    }
]