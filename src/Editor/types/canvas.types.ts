import type React from "react";
import type { View } from "./common.types";
import type { Design } from "./design.types";
import type { SizeConfig } from "./product.types";

export interface PreviewCanvasProps {
  designs: Design[];
  view: View;
  productType: { id: string; name: string };
  shirtColor: { hex: string };
  currentConfig: SizeConfig;
  printAreaRef: React.RefObject<HTMLDivElement>;
  onDesignMove: (id: string, x: number, y: number) => void;
  onDesignResize: (id: string, width: number, height: number, x: number, y: number) => void;
  onDesignUpdate: (id: string, props: Partial<Design>) => void;
}
