import type { IconType } from "react-icons/lib";

import { FaCheck } from "react-icons/fa";
import { FiShield, FiZap } from "react-icons/fi";

interface FeatureProps {
    icon?: IconType;
    title?: string;
    description?: string;
}

export const features: FeatureProps[] = [
    {
        icon: FaCheck,
        title: "Diseño Ilimitado",
        description: "Crea tantos diseños como quieras, sin restricciones."
    },
    {
        icon: FiZap,
        title: "Rendimiento Rápido",
        description: "Optimizado para cargar rápidamente y ofrecer una experiencia fluida."
    },
    {
        icon: FiShield,
        title: "Seguridad Avanzada",
        description: "Protege tus datos con las últimas tecnologías de seguridad."
    }
]

export const stats = [
    { value: "10K+", label: "Usuarios Satisfechos" },
    { value: "500+", label: "Proyectos Completados" },
    { value: "99.9%", label: "Tiempo de Actividad" }
]