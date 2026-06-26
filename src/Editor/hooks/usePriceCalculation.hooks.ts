import type { Design } from "@/Editor/types/design.types";
import type { SizeConfig } from "@/Editor/types/product.types";

const FREE_AREA_CM2 = 3175;
const EXTRA_PRICE_PER_M2 = 25000;

export const usePriceCalculation = (
  basePrice: number,
  frontDesigns: Design[],
  backDesigns: Design[],
  currentConfig: SizeConfig,
  printAreaRef: React.RefObject<HTMLDivElement>
) => {
  const calculateCmArea = (designs: Design[]) => {
    if (!printAreaRef.current) return 0;
    const pw = printAreaRef.current.offsetWidth;
    const ph = printAreaRef.current.offsetHeight;
    if (pw === 0 || ph === 0) return 0;
    return designs.reduce((sum, d) => {
      const wCm = (d.pos.width / pw) * currentConfig.printW;
      const hCm = (d.pos.height / ph) * currentConfig.printH;
      return sum + wCm * hCm;
    }, 0);
  };

  const frontAreaCm2 = calculateCmArea(frontDesigns);
  const backAreaCm2 = calculateCmArea(backDesigns);
  const totalAreaCm2 = frontAreaCm2 + backAreaCm2;
  const extraCm2 = Math.max(0, totalAreaCm2 - FREE_AREA_CM2);
  const finalPrice = basePrice + (extraCm2 / 10000) * EXTRA_PRICE_PER_M2;

  return { frontAreaCm2, backAreaCm2, totalAreaCm2, finalPrice };
};
