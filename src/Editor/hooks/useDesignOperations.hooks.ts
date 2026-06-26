import { toast } from "react-toastify";

import { compressImage } from "@/Editor/services/image-compresion.services";

import { FONTS } from "@/Editor/constants/design.constants";

import type { Design } from "@/Editor/types/design.types";
import type { View } from "@/Editor/types/common.types";

const generateId = () => Math.random().toString(36).substring(2, 11);

export const useDesignOperations = () => {
  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setActiveDesigns: React.Dispatch<React.SetStateAction<Design[]>>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const loadingToast = toast.loading("Procesando imagen...");
    try {
      const compressedFile = await compressImage(file);
      const reader = new FileReader();
      reader.onload = event => {
        const base64 = event.target?.result as string;
        const newDesign: Design = {
          id: generateId(),
          type: "image",
          url: base64,
          pos: { x: 50, y: 50, width: 150, height: 150 },
        };
        setActiveDesigns(prev => [...prev, newDesign]);
        toast.update(loadingToast, {
          render: "Imagen lista",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
      };
      reader.readAsDataURL(compressedFile);
    } catch {
      toast.update(loadingToast, {
        render: "Error al procesar la imagen",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
    e.target.value = "";
  };

  const handleAddText = (setActiveDesigns: React.Dispatch<React.SetStateAction<Design[]>>) => {
    const newDesign: Design = {
      id: generateId(),
      type: "text",
      text: "TU TEXTO AQUÍ",
      fontFamily: FONTS[0].family,
      fontSize: 40,
      color: "#000000",
      pos: { x: 50, y: 150, width: 250, height: 60 },
    };
    setActiveDesigns(prev => [...prev, newDesign]);
  };

  const handleUpdateDesignProp = (
    id: string,
    newProps: Partial<Design>,
    setActiveDesigns: React.Dispatch<React.SetStateAction<Design[]>>
  ) => {
    setActiveDesigns(prev => prev.map(d => (d.id === id ? { ...d, ...newProps } : d)));
  };

  const handleDeleteDesign = (
    id: string,
    setActiveDesigns: React.Dispatch<React.SetStateAction<Design[]>>
  ) => {
    setActiveDesigns(prev => prev.filter(d => d.id !== id));
  };

  const handleAddOriginalOption = (
    orig: { frontUrl?: string; backUrl?: string; url?: string },
    mode: "both" | "front" | "back",
    setFrontDesigns: React.Dispatch<React.SetStateAction<Design[]>>,
    setBackDesigns: React.Dispatch<React.SetStateAction<Design[]>>,
    view: View,
    setView: React.Dispatch<React.SetStateAction<View>>
  ) => {
    if (mode === "both" || mode === "front") {
      setFrontDesigns(prev => [
        ...prev,
        {
          id: generateId(),
          type: "image" as const,
          url: orig.frontUrl || orig.url,
          pos: { x: 190, y: 30, width: 80, height: 80 },
          rotation: 0,
          isOriginal: true,
        },
      ]);
    }
    if (mode === "both" || mode === "back") {
      setBackDesigns(prev => [
        ...prev,
        {
          id: generateId(),
          type: "image" as const,
          url: orig.backUrl || orig.url,
          pos: { x: 30, y: 60, width: 200, height: 250 },
          rotation: 0,
          isOriginal: true,
        },
      ]);
      if (mode === "back" && view === "front") setView("back");
    }
  };

  return {
    handleImageUpload,
    handleAddText,
    handleUpdateDesignProp,
    handleDeleteDesign,
    handleAddOriginalOption,
  };
};
