import {
  HiOutlinePhoto,
  HiOutlineTrash,
  HiOutlineInformationCircle,
  HiOutlineChevronDown,
} from "react-icons/hi2";

import { PRODUCTS, SHIRT_COLORS, FONTS } from "@/Editor/constants/design.constants";

import { CheckoutButton } from "./CheckoutButton";

import type { Design } from "@/Editor/types/design.types";
import type { View, Size, DesignSource } from "@/Editor/types/common.types";
import type { ShirtColor, Product } from "@/Editor/types/product.types";

interface Props {
  size: Size;
  setSize: (s: Size) => void;
  onOpenSizeGuide: () => void;
  view: View;
  setView: React.Dispatch<React.SetStateAction<View>>;
  productType: Product;
  setProductType: (p: Product) => void;
  shirtColor: ShirtColor;
  setShirtColor: (c: ShirtColor) => void;
  activeDesigns: Design[];
  designSource: DesignSource;
  setDesignSource: (s: DesignSource) => void;
  pendingOriginal: unknown | null;
  setPendingOriginal: (v: unknown | null) => void;
  showGuide: boolean;
  setShowGuide: (v: boolean) => void;
  originals: unknown[];
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddText: () => void;
  onUpdateDesign: (id: string, props: Partial<Design>) => void;
  onDeleteDesign: (id: string) => void;
  onAddOriginalOption: (orig: any, mode: "both" | "front" | "back") => void;
  frontDesigns: Design[];
  backDesigns: Design[];
  price: number;
  totalAreaCm2: number;
  currentConfig: { printW: number; printH: number };
}

export function EditorToolbar({
  size,
  setSize,
  onOpenSizeGuide,
  view,
  setView,
  productType,
  setProductType,
  shirtColor,
  setShirtColor,
  activeDesigns,
  designSource,
  setDesignSource,
  pendingOriginal,
  setPendingOriginal,
  showGuide,
  setShowGuide,
  originals,
  onImageUpload,
  onAddText,
  onUpdateDesign,
  onDeleteDesign,
  onAddOriginalOption,
  frontDesigns,
  backDesigns,
  price,
  totalAreaCm2,
  currentConfig,
}: Props) {
  const freeAreaCm2 = 3175;

  return (
    <div className="z-30 order-2 flex w-full flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl lg:sticky lg:top-24 lg:order-1 lg:w-1/3 dark:border-slate-700 dark:bg-slate-800">
      <div className="-mx-2 -mt-2 -mb-4 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
        <h2 className="flex items-center gap-2 text-xl font-black text-slate-800 dark:text-white">
          <div className="flex items-center justify-center">
            <img
              src="/logo.svg"
              alt="Blue Gallop Logo"
              className="h-8 w-8 object-contain dark:hidden"
            />
            <img
              src="/logo-white.svg"
              alt="Blue Gallop Logo"
              className="hidden h-8 w-8 object-contain dark:block"
            />
          </div>
          Editor Pro
        </h2>
      </div>

      <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-800 shadow-sm dark:border-sky-800 dark:bg-sky-900/20 dark:text-sky-200">
        <h3
          className="flex cursor-pointer items-center justify-between gap-2 text-[10px] font-black tracking-wider uppercase transition-colors hover:text-sky-950 dark:hover:text-sky-50"
          onClick={() => setShowGuide(!showGuide)}
        >
          <div className="flex items-center gap-2">
            <HiOutlineInformationCircle className="h-4 w-4" />
            Guía Técnica del Editor
          </div>
          <HiOutlineChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${showGuide ? "rotate-180" : ""}`}
          />
        </h3>
        {showGuide && (
          <ul className="animate-in fade-in slide-in-from-top-2 mt-4 space-y-2 text-[11px] leading-relaxed duration-300">
            <li>
              🎨 <strong className="text-sky-950 dark:text-sky-50">Colores Reales:</strong>{" "}
              Selecciona el tono de tu prenda. La previsualización usa sombras reales sobre el color
              elegido.
            </li>
            <li>
              🔄 <strong className="text-sky-950 dark:text-sky-50">Rotación 360°:</strong> Usa el
              deslizador en cada diseño subido para ajustar el ángulo exacto.
            </li>
            <li>
              📏 <strong className="text-sky-950 dark:text-sky-50">Límite de Impresión:</strong> El
              recuadro azul marca el área máxima (70x40cm). Mantén tus diseños dentro para no ser
              cortados.
            </li>
            <li>
              ✨ <strong className="text-sky-950 dark:text-sky-50">Originales:</strong> En el paso
              3, elige diseños de nuestra marca y aplícalos automáticamente en frente, espalda o
              ambos.
            </li>
          </ul>
        )}
      </div>

      <div className="border-b border-slate-100 pb-6 dark:border-slate-700">
        <h3 className="mb-3 text-lg font-bold text-slate-800 dark:text-slate-100">
          Prenda a personalizar
        </h3>
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
          {PRODUCTS.map(p => (
            <button
              key={p.id}
              onClick={() => !p.disabled && setProductType(p)}
              disabled={p.disabled}
              className={`flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition-all ${
                p.disabled
                  ? "cursor-not-allowed bg-slate-200 text-slate-400 opacity-50 dark:bg-slate-800"
                  : productType.id === p.id
                    ? "bg-white text-sky-600 shadow-sm dark:bg-slate-700 dark:text-sky-400"
                    : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {p.name.split(" (")[0]}
              {p.disabled && (
                <span className="rounded bg-slate-200 px-1 text-[8px] dark:bg-slate-700">
                  Próximamente
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            1. Selecciona tu talla
          </h3>
          <button
            onClick={onOpenSizeGuide}
            className="cursor-pointer text-xs font-bold text-sky-500 transition-colors hover:text-sky-600 hover:underline"
          >
            📏 Ver Guía de Tallas
          </button>
        </div>
        <div className="flex gap-2">
          {(["S", "M", "L", "XL"] as Size[]).map(s => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`flex-1 rounded-lg border-2 py-2 font-bold transition-colors ${
                size === s
                  ? "border-sky-500 bg-sky-500/10 text-sky-600 dark:text-sky-400"
                  : "border-slate-200 text-slate-500 hover:border-sky-500/50 dark:border-slate-700 dark:text-slate-400"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Área máxima de estampado ({size}): {currentConfig.printW}cm x {currentConfig.printH}cm
        </p>
      </div>

      <div className="border-t border-slate-100 pt-6 dark:border-slate-700">
        <h3 className="mb-3 text-lg font-bold text-slate-800 dark:text-slate-100">
          2. Lado a personalizar
        </h3>
        <div className="flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
          <button
            onClick={() => setView("front")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition-all ${
              view === "front"
                ? "bg-white text-sky-600 shadow-sm dark:bg-slate-700 dark:text-sky-400"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Frente
          </button>
          <button
            onClick={() => setView("back")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition-all ${
              view === "back"
                ? "bg-white text-sky-600 shadow-sm dark:bg-slate-700 dark:text-sky-400"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            Reverso
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-6 dark:border-slate-700">
        <h3 className="mb-3 text-lg font-bold text-slate-800 dark:text-slate-100">
          Color de Prenda
        </h3>
        <div className="flex flex-wrap gap-2">
          {SHIRT_COLORS.map(c => (
            <button
              key={c.id}
              onClick={() => setShirtColor(c)}
              className={`h-8 w-8 rounded-full border-2 transition-all ${shirtColor.id === c.id ? "scale-110 border-sky-500 shadow-md" : "border-slate-300 hover:scale-105 dark:border-slate-600"}`}
              style={{ backgroundColor: c.hex }}
              title={c.name}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100 pt-6 dark:border-slate-700">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            3. Sube tus diseños
          </h3>
          <span className="rounded-md bg-sky-100 px-2 py-1 text-xs font-semibold text-sky-600 dark:bg-sky-900/50 dark:text-sky-400">
            {activeDesigns.length} {activeDesigns.length === 1 ? "diseño" : "diseños"}
          </span>
        </div>

        <div className="mb-4 flex gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
          {(["upload", "text", "originals"] as DesignSource[]).map(src => (
            <button
              key={src}
              onClick={() => setDesignSource(src)}
              className={`flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[10px] font-semibold transition-all ${
                designSource === src
                  ? "bg-white text-sky-600 shadow-sm dark:bg-slate-700 dark:text-sky-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {src === "upload" ? "Imágenes" : src === "text" ? "Texto" : "Originales"}
            </button>
          ))}
        </div>

        <div className="custom-scrollbar flex max-h-[40vh] flex-col gap-4 overflow-y-auto pr-2">
          {activeDesigns.map(design => (
            <div
              key={design.id}
              className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50"
            >
              <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
                {design.type === "text" ? (
                  <span
                    style={{ fontFamily: design.fontFamily, color: design.color }}
                    className="truncate px-2 text-xl font-bold"
                  >
                    {design.text}
                  </span>
                ) : (
                  <img
                    src={design.url}
                    alt="Preview"
                    className="max-h-full max-w-full object-contain p-2"
                  />
                )}
              </div>
              {design.type === "text" && (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={design.text}
                    onChange={e => onUpdateDesign(design.id, { text: e.target.value })}
                    className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-sm outline-none focus:border-sky-500 dark:border-slate-600 dark:bg-slate-700"
                  />
                  <div className="flex gap-2">
                    <select
                      value={design.fontFamily}
                      onChange={e => onUpdateDesign(design.id, { fontFamily: e.target.value })}
                      className="flex-1 rounded-md border border-slate-200 bg-white px-1 py-1 text-[10px] outline-none dark:border-slate-600 dark:bg-slate-700"
                    >
                      {FONTS.map(f => (
                        <option key={f.name} value={f.family}>
                          {f.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="color"
                      value={design.color}
                      onChange={e => onUpdateDesign(design.id, { color: e.target.value })}
                      className="h-8 w-8 cursor-pointer rounded border-none bg-transparent"
                    />
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 px-1 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <span>Rotación: {design.rotation || 0}°</span>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={design.rotation || 0}
                  onChange={e => onUpdateDesign(design.id, { rotation: Number(e.target.value) })}
                  className="flex-1 cursor-pointer accent-sky-500"
                />
              </div>
              <button
                onClick={() => onDeleteDesign(design.id)}
                className="flex items-center justify-center gap-2 rounded-lg bg-red-50 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
              >
                <HiOutlineTrash className="h-4 w-4" />
                Remover
              </button>
            </div>
          ))}

          {designSource === "upload" && (
            <label className="flex h-24 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-sky-400 bg-sky-50 transition-colors hover:bg-sky-100 dark:bg-sky-500/5 dark:hover:bg-sky-500/10">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <HiOutlinePhoto className="mb-2 h-6 w-6 text-sky-500" />
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Click para subir foto
                </p>
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/png, image/jpeg, image/webp"
                onChange={onImageUpload}
              />
            </label>
          )}

          {designSource === "originals" && (
            <div className="flex flex-col gap-3">
              {!!pendingOriginal && (
                <div className="flex flex-col gap-2 rounded-xl border border-sky-200 bg-sky-50 p-3 dark:border-sky-800 dark:bg-sky-900/30">
                  <p className="text-center text-xs font-bold text-sky-800 dark:text-sky-200">
                    ¿Dónde quieres aplicar &quot;{(pendingOriginal as any).name}&quot;?
                  </p>
                  <div className="grid grid-cols-3 gap-1">
                    <button
                      onClick={() => onAddOriginalOption(pendingOriginal, "front")}
                      className="rounded bg-white py-1 text-[10px] font-bold transition-colors hover:text-sky-500 dark:bg-slate-800"
                    >
                      Frontal
                    </button>
                    <button
                      onClick={() => onAddOriginalOption(pendingOriginal, "back")}
                      className="rounded bg-white py-1 text-[10px] font-bold transition-colors hover:text-sky-500 dark:bg-slate-800"
                    >
                      Trasera
                    </button>
                    <button
                      onClick={() => onAddOriginalOption(pendingOriginal, "both")}
                      className="rounded bg-sky-500 py-1 text-[10px] font-bold text-white transition-colors hover:bg-sky-600"
                    >
                      Ambos
                    </button>
                  </div>
                  <button
                    onClick={() => setPendingOriginal(null)}
                    className="mt-1 text-center text-[10px] text-slate-500 underline"
                  >
                    Cancelar
                  </button>
                </div>
              )}
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(originals as any[]).map(orig => (
                  <button
                    key={orig.id}
                    onClick={() => setPendingOriginal(orig)}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-2 transition-colors ${
                      (pendingOriginal as any)?.id === orig.id
                        ? "border-sky-500 bg-sky-50 dark:bg-sky-900/20"
                        : "border-slate-200 bg-slate-50 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-500"
                    }`}
                  >
                    <div className="flex h-16 w-full items-center justify-center overflow-hidden rounded-md border border-slate-100 bg-white p-1 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                      <img
                        src={orig.url}
                        alt={orig.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="w-full truncate px-1 text-[10px] font-semibold text-slate-600 dark:text-slate-400">
                      {orig.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {designSource === "text" && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 py-6 dark:border-slate-700 dark:bg-slate-800/50">
              <button
                onClick={onAddText}
                className="rounded-xl bg-slate-900 px-6 py-3 font-bold text-white shadow-lg transition-transform hover:scale-105 dark:bg-white dark:text-slate-900"
              >
                Añadir Texto al Diseño
              </button>
              <p className="px-4 text-center text-[10px] text-slate-500">
                Puedes cambiar el contenido, color y fuente en el listado de arriba.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto border-t border-slate-100 pt-6 dark:border-slate-700">
        <div className="relative mb-4 flex flex-col gap-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-sm font-medium text-slate-600 dark:text-slate-400">
            <span>Área Total Usada:</span>
            <span>{(totalAreaCm2 / 10000).toFixed(4)} m²</span>
          </div>
          <div className="flex items-center justify-between text-sm font-medium text-slate-600 dark:text-slate-400">
            <span>Incluye hasta (sin contar marquilla):</span>
            <span>0.3175 m²</span>
          </div>
          {totalAreaCm2 > freeAreaCm2 && (
            <div className="flex items-center justify-between rounded-lg bg-yellow-50 p-2 text-xs font-semibold text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400">
              <span>Área Adicional:</span>
              <span>+{((totalAreaCm2 - freeAreaCm2) / 10000).toFixed(4)} m²</span>
            </div>
          )}
          <div className="my-1 h-px bg-slate-200 dark:bg-slate-700" />
          <div className="flex items-center justify-between text-xl font-black text-slate-900 dark:text-white">
            <span>Total:</span>
            <span>${Math.round(price).toLocaleString("es-CO")} COP</span>
          </div>
        </div>

        <CheckoutButton
          size={size}
          color={shirtColor.name}
          frontDesigns={frontDesigns}
          backDesigns={backDesigns}
          price={price}
          totalArea={totalAreaCm2}
          printW={currentConfig.printW}
          printH={currentConfig.printH}
          view={view}
          setView={setView}
        />
      </div>
    </div>
  );
}
