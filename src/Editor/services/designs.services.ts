import type { ApiDesign, OriginalDesign } from "../types/design.types";

const ACTIVE_STATUS = ["activo", "aprobado"];

const parseSource = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  if (value.startsWith("[") || value.startsWith("{")) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed[0] ?? null;
    } catch {
      return null;
    }
  }
  return value;
};

const getPreviewImage = (item: ApiDesign): string | null => {
  const front = parseSource(item.image_url) ?? parseSource(item.image);
  const back = parseSource(item.image_back_url) ?? parseSource(item.back_image_url);
  const mockup = item.mockup_urls?.[0] ?? null;
  return front ?? back ?? mockup;
};

const isActive = (item: ApiDesign): boolean => {
  if (!item.status) return true;
  return ACTIVE_STATUS.includes(item.status.toLowerCase() as (typeof ACTIVE_STATUS)[number]);
};

const mapToOriginalDesign = (item: ApiDesign): OriginalDesign | null => {
  const frontUrl = parseSource(item.image_url) ?? parseSource(item.image);
  const backUrl = parseSource(item.image_back_url) ?? parseSource(item.back_image_url);
  const preview = getPreviewImage(item);
  if (!preview) return null;
  return {
    id: String(item.id),
    name: item.nombre ?? item.name ?? `Diseño ${String(item.id).slice(0, 4)}`,
    url: preview,
    frontUrl: frontUrl ?? undefined,
    backUrl: backUrl ?? undefined,
  };
};

export const fetchOriginalDesigns = async (
  endpoint = "/api/designs"
): Promise<OriginalDesign[]> => {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error(`Failed to fetch designs (${response.status})`);
  const data = (await response.json()) as ApiDesign[];
  return data.filter(isActive).map(mapToOriginalDesign).filter(Boolean) as OriginalDesign[];
};
