export const SHIRT_COLORS = [
  { id: "blanco", name: "Blanco", hex: "#FFFFFF" },
  { id: "marfil", name: "Marfil", hex: "#FDF6E3" },
  { id: "vainilla", name: "Vainilla", hex: "#F3E5AB" },
  { id: "nude", name: "Nude", hex: "#E3BC9A" },
  { id: "arena", name: "Arena", hex: "#D2B48C" },
  { id: "gris-oscuro", name: "Gris Oscuro", hex: "#696969" },
  { id: "gris-medio", name: "Gris Medio", hex: "#808080" },
  { id: "negro", name: "Negro", hex: "#222222" },
  { id: "rojo", name: "Rojo", hex: "#E63946" },
  { id: "palo-rosa", name: "Palo de Rosa", hex: "#FFB6C1" },
  { id: "lila", name: "Lila", hex: "#C8A2C8" },
  { id: "azul-bebe", name: "Azul Bebé", hex: "#89CFF0" },
  { id: "verde-botella", name: "Verde Botella", hex: "#006A4E" },
  { id: "cafe", name: "Café", hex: "#3B2F2F" },
  { id: "cocoa", name: "Cocoa", hex: "#4A2E15" },
];

export const PRODUCTS = [
  {
    id: "camiseta",
    name: "Camiseta Prewmium",
    price: 99900,
    category: "camiseta",
    disabled: false,
  },
  {
    id: "buzo",
    name: "Buzo (Hoodie)",
    price: 129900,
    category: "buzo",
    disabled: true,
  },
];

export const FONTS = [
  { name: "Montserrat", family: "'Montserrat', sans-serif" },
  { name: "Oswald", family: "'Oswald', sans-serif" },
  { name: "Pacifico", family: "'Pacifico', cursive" },
  { name: "Permanent Marker", family: "'Permanent Marker', cursive" },
  { name: "Playfair Display", family: "'Playfair Display', serif" },
  { name: "Outfit", family: "'Outfit', sans-serif" },
  { name: "Bebas Neue", family: "'Bebas Neue', sans-serif" },
  { name: "Roboto Mono", family: "'Roboto Mono', monospace" },
];

export const TSHIRT_SIZES = [
  { size: "S", width: 50, length: 70 },
  { size: "M", width: 52, length: 72 },
  { size: "L", width: 54, length: 74 },
  { size: "XL", width: 56, length: 76 },
];

export const SIZE_CONFIGS = {
  S: { shirtW: 51, shirtH: 70.5, printW: 39, printH: 66 },
  M: { shirtW: 52, shirtH: 75, printW: 40, printH: 70 },
  L: { shirtW: 54.5, shirtH: 75.5, printW: 42, printH: 70.5 },
  XL: { shirtW: 56, shirtH: 77.5, printW: 43, printH: 72 },
};
