import imageCompression from "browser-image-compression";

interface CompressionOptions {
  maxSizeMB?: number;
  maxWidthOrHeight?: number;
  useWebWorker?: boolean;
}

const DEFAULT_OPTIONS: Required<CompressionOptions> = {
  maxSizeMB: 1,
  maxWidthOrHeight: 1600,
  useWebWorker: true,
};

export const compressImage = async (
  file: File,
  options: CompressionOptions = {}
): Promise<File> => {
  if (typeof window === "undefined") return file;
  try {
    return await imageCompression(file, { ...DEFAULT_OPTIONS, ...options });
  } catch (err) {
    console.error("[compressImage]", err);
    return file;
  }
};
