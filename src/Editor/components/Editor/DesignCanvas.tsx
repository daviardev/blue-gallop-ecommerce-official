import { useEffect, useCallback } from "react";

import { ToastContainer } from "react-toastify";

import { useEditor } from "@/Editor/hooks/useEditor.hooks";
import { useDraft } from "@/Editor/hooks/useDraft.hooks";
import { usePriceCalculation } from "@/Editor/hooks/usePriceCalculation.hooks";
import { useDesignOperations } from "@/Editor/hooks/useDesignOperations.hooks";

import { fetchOriginalDesigns } from "@/Editor/services/designs.services";

import { PRODUCTS, SIZE_CONFIGS } from "@/Editor/constants/design.constants";

import { PreviewCanvas } from "@/Editor/components/Canvas/PreviewCanvas";
import { EditorToolbar } from "@/Editor/components/Editor/EditorToolbar";
import { SizeGuideModal } from "@/Editor/components/Modals/SizeGuideModal";
import { RestoreDraftModal } from "@/Editor/components/Modals/RestoreDraftModal";

export function DesignCanvas() {
  const {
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
  } = useEditor();

  const draft = useDraft(size, shirtColor, productType, frontDesigns, backDesigns, view);
  const currentConfig = SIZE_CONFIGS[size];
  const { totalAreaCm2, finalPrice } = usePriceCalculation(
    productType.price,
    frontDesigns,
    backDesigns,
    currentConfig,
    printAreaRef
  );
  const {
    handleImageUpload,
    handleAddText,
    handleUpdateDesignProp,
    handleDeleteDesign,
    handleAddOriginalOption,
  } = useDesignOperations();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get("type");
    if (typeParam) {
      const match = PRODUCTS.find(p => p.id === typeParam.toLowerCase());
      if (match && !match.disabled) setProductType(match);
    }
  }, [setProductType]);

  useEffect(() => {
    fetchOriginalDesigns("/api/admin/designs")
      .then(setOriginals)
      .catch(() => {});
  }, [setOriginals]);

  const handleRestoreDraft = useCallback(() => {
    draft.restoreDraft((draftData: any) => {
      if (draftData.size) setSize(draftData.size);
      if (draftData.shirtColor) setShirtColor(draftData.shirtColor);
      if (draftData.productType) setProductType(draftData.productType);
      setFrontDesigns(draftData.frontDesigns || []);
      setBackDesigns(draftData.backDesigns || []);
      if (draftData.view) setView(draftData.view);
    });
  }, [draft, setSize, setShirtColor, setProductType, setFrontDesigns, setBackDesigns, setView]);

  const handleAddOrigOption = useCallback(
    (orig: any, mode: "both" | "front" | "back") => {
      handleAddOriginalOption(orig, mode, setFrontDesigns, setBackDesigns, view, setView);
    },
    [handleAddOriginalOption, setFrontDesigns, setBackDesigns, view, setView]
  );

  return (
    <div className="flex w-full flex-col items-start justify-center gap-8 px-4 pb-20 lg:flex-row lg:px-8 lg:pb-0 dark:bg-slate-900">
      <EditorToolbar
        size={size}
        setSize={setSize}
        onOpenSizeGuide={() => setShowSizeGuide(true)}
        view={view}
        setView={setView}
        productType={productType}
        setProductType={setProductType}
        shirtColor={shirtColor}
        setShirtColor={setShirtColor}
        activeDesigns={activeDesigns}
        designSource={designSource}
        setDesignSource={setDesignSource}
        pendingOriginal={pendingOriginal}
        setPendingOriginal={setPendingOriginal}
        showGuide={showGuide}
        setShowGuide={setShowGuide}
        originals={originals}
        onImageUpload={e => handleImageUpload(e, setActiveDesigns)}
        onAddText={() => handleAddText(setActiveDesigns)}
        onUpdateDesign={(id, props) => handleUpdateDesignProp(id, props, setActiveDesigns)}
        onDeleteDesign={id => handleDeleteDesign(id, setActiveDesigns)}
        onAddOriginalOption={handleAddOrigOption}
        frontDesigns={frontDesigns}
        backDesigns={backDesigns}
        price={finalPrice}
        totalAreaCm2={totalAreaCm2}
        currentConfig={currentConfig}
      />
      <PreviewCanvas
        designs={activeDesigns}
        view={view}
        productType={productType}
        shirtColor={shirtColor}
        currentConfig={currentConfig}
        printAreaRef={printAreaRef}
        onDesignUpdate={(id, props) => handleUpdateDesignProp(id, props, setActiveDesigns)}
      />
      {showSizeGuide && <SizeGuideModal onClose={() => setShowSizeGuide(false)} />}
      {draft.showRestoreModal && (
        <RestoreDraftModal onRestore={handleRestoreDraft} onDiscard={draft.discardDraft} />
      )}
      <ToastContainer position="bottom-right" autoClose={3000} theme="dark" />
    </div>
  );
}
