import { FaLeaf, FaPrint, FaShippingFast, FaHeadset, FaPallet, FaBox } from "react-icons/fa"

import type { IconType } from "react-icons/lib";

interface MaterialProps {
    icon: IconType;
    title: string;
    description: string;
}

export const materialData: MaterialProps[] = [
    {
        icon: FaLeaf,
        title: "Algodon 100% peinado premium",
        description: "Algodón suave y duradero que ofrece comodidad y calidad superior para tus prendas personalizadas."
    },
    {
        icon: FaPrint,
        title: "Impresión DTG de alta calidad",
        description: "Tecnología de impresión directa a la prenda que garantiza colores vibrantes y detalles nítidos en cada diseño."
    },
    {
        icon: FaShippingFast,
        title: "Tiempos de entrega rápidos",
        description: "Procesamos y enviamos tus pedidos con rapidez para que recibas tus productos personalizados en el menor tiempo posible."
    },
    {
        icon: FaHeadset,
        title: "Atención al cliente excepcional",
        description: "Nuestro equipo está siempre disponible para ayudarte y asegurarse de que tengas la mejor experiencia de compra."
    },
    {
        icon: FaPallet,
        title: "Variedad de tallas y colores",
        description: "Ofrecemos una amplia gama de tallas y colores para que encuentres la opción perfecta que se adapte a tu estilo."
    },
    {
        icon: FaBox,
        title: "Sostenibilidad y responsabilidad",
        description: "Nos comprometemos con prácticas sostenibles para minimizar nuestro impacto ambiental y promover la responsabilidad social."
    }
]
