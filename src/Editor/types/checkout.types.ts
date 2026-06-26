import type React from "react";
import type { View } from "./common.types";
import type { Design } from "./design.types";

export interface CheckoutButtonProps {
  size: string;
  color: string;
  frontDesigns: Design[];
  backDesigns: Design[];
  price: number;
  totalArea: number;
  printW: number;
  printH: number;
  view: View;
  setView: React.Dispatch<React.SetStateAction<View>>;
}
