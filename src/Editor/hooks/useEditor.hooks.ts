import { useState, useRef } from "react";

import { PRODUCTS, SHIRT_COLORS } from "@/Editor/constants/design.constants";

import type { Design } from "@/Editor/types/design.types";
import type { View, Size, DesignSource } from "@/Editor/types/common.types";

export const useEditor = () => {
  const [size, setSize] = useState<Size>("M");
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [view, setView] = useState<View>("front");
  const [productType, setProductType] = useState(PRODUCTS[0]);
  const [shirtColor, setShirtColor] = useState(SHIRT_COLORS[0]);
  const [frontDesigns, setFrontDesigns] = useState<Design[]>([]);
  const [backDesigns, setBackDesigns] = useState<Design[]>([]);
  const [designSource, setDesignSource] = useState<DesignSource>("upload");
  const [pendingOriginal, setPendingOriginal] = useState<unknown | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [originals, setOriginals] = useState<unknown[]>([]);
  const printAreaRef = useRef<HTMLDivElement>(null);

  const activeDesigns = view === "front" ? frontDesigns : backDesigns;
  const setActiveDesigns = view === "front" ? setFrontDesigns : setBackDesigns;

  return {
    size,
    setSize,
    showSizeGuide,
    setShowSizeGuide,
    view,
    setView,
    productType,
    setProductType,
    shirtColor,
    setShirtColor,
    frontDesigns,
    setFrontDesigns,
    backDesigns,
    setBackDesigns,
    activeDesigns,
    setActiveDesigns,
    designSource,
    setDesignSource,
    pendingOriginal,
    setPendingOriginal,
    showGuide,
    setShowGuide,
    originals,
    setOriginals,
    printAreaRef,
  };
};
