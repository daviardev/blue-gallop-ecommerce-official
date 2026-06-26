import { useState, useEffect, useCallback } from "react";

const DRAFT_KEY = "blue-gallop-draft";

export const useDraft = (
  size: string,
  shirtColor: { id: string; name: string; hex: string },
  productType: { id: string; name: string; price: number; category: string; disabled: boolean },
  frontDesigns: unknown[],
  backDesigns: unknown[],
  view: string
) => {
  const [cachedDraft, setCachedDraft] = useState<unknown | null>(null);
  const [showRestoreModal, setShowRestoreModal] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.frontDesigns?.length > 0 || parsed.backDesigns?.length > 0) {
          setCachedDraft(parsed);
          setShowRestoreModal(true);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (frontDesigns.length === 0 && backDesigns.length === 0) return;
    const draft = {
      size,
      shirtColor,
      productType,
      frontDesigns,
      backDesigns,
      view,
      lastUpdated: Date.now(),
    };
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // storage full
    }
  }, [size, shirtColor, productType, frontDesigns, backDesigns, view]);

  const restoreDraft = useCallback(
    (apply: (draft: any) => void) => {
      if (cachedDraft) apply(cachedDraft);
      setShowRestoreModal(false);
    },
    [cachedDraft]
  );

  const discardDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY);
    setShowRestoreModal(false);
  }, []);

  return { cachedDraft, showRestoreModal, setShowRestoreModal, restoreDraft, discardDraft };
};
