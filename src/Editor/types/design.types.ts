import type { Position } from "./common.types";

export interface Design {
  id: string;
  type: "image" | "text";
  url?: string;
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  color?: string;
  pos: Position;
  rotation?: number;
  isOriginal?: boolean;
}

export interface ApiDesign {
  id: string;
  status?: string;
  nombre?: string;
  name?: string;
  image_url?: string;
  image?: string;
  image_back_url?: string;
  back_image_url?: string;
  mockup_urls?: string[];
}

export interface OriginalDesign {
  id: string;
  name: string;
  url: string;
  frontUrl?: string;
  backUrl?: string;
}

export interface Font {
  name: string;
  family: string;
}
