import type { Size } from "./common.types";

export interface ShirtColor {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  disabled: boolean;
}

export interface TShirtSize {
  size: Size;
  width: number;
  length: number;
}

export interface SizeConfig {
  shirtW: number;
  shirtH: number;
  printW: number;
  printH: number;
}
