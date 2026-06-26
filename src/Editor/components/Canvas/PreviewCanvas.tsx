import { Rnd } from "react-rnd";
import { HiOutlineArrowsRightLeft } from "react-icons/hi2";
import type { Design } from "../../types/design.types";
import type { View } from "../../types/common.types";
import type { SizeConfig } from "../../types/product.types";

interface Props {
  designs: Design[];
  view: View;
  productType: { id: string; name: string };
  shirtColor: { hex: string };
  currentConfig: SizeConfig;
  printAreaRef: React.RefObject<HTMLDivElement>;
  onDesignUpdate: (id: string, props: Partial<Design>) => void;
}

export function PreviewCanvas({
  designs,
  view,
  productType,
  shirtColor,
  currentConfig,
  printAreaRef,
  onDesignUpdate,
}: Props) {
  const mockupName = productType.id === "buzo" ? "buzo" : "shirt";

  return (
    <div className="z-0 order-1 flex w-full items-center justify-center self-start overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-10 shadow-xl md:px-10 lg:sticky lg:top-24 lg:order-2 lg:w-2/3 dark:border-slate-700 dark:bg-slate-800">
      <div
        id="mockup-capture-area"
        className="group relative overflow-hidden rounded-2xl shadow-lg drop-shadow-md transition-all duration-500"
        style={{ width: "100%", maxWidth: "500px", aspectRatio: "1/1" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[#f4f4f5] dark:bg-slate-900" />
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            backgroundColor: shirtColor.hex,
            WebkitMaskImage: `url('/mockup/${mockupName}_${view}.png')`,
            maskImage: `url('/mockup/${mockupName}_${view}.png')`,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            WebkitMaskSize: "contain",
            maskPosition: "center",
            maskSize: "contain",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-no-repeat transition-opacity duration-300"
          style={{
            backgroundImage: `url('/mockup/${mockupName}_${view}.png')`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            mixBlendMode: "multiply",
            opacity: 0.9,
            isolation: "isolate",
          }}
        />
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-bold text-slate-800 shadow-md backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
          <HiOutlineArrowsRightLeft className="h-4 w-4 text-sky-500 dark:text-sky-400" />
          Vista {view === "front" ? "Delantera" : "Trasera"}
        </div>
        <div
          ref={printAreaRef}
          id="print-area"
          className="pointer-events-none absolute z-10 flex flex-col items-center justify-center border-2 border-dashed border-sky-400 bg-sky-500/5 transition-all duration-500 group-hover:bg-sky-500/10 dark:border-sky-500"
          style={{
            top: view === "front" ? "22%" : "18%",
            left: "49.5%",
            transform: "translateX(-50%)",
            width: `${Math.min(46 * (currentConfig.shirtW / 52), 46)}%`,
            height: `${Math.min(66 * (currentConfig.shirtH / 75), 66)}%`,
          }}
        >
          <div className="pointer-events-auto absolute -top-8 left-1/2 -translate-x-1/2 rounded-md border border-sky-200 bg-sky-100 px-3 py-1 text-xs font-bold whitespace-nowrap text-sky-700 shadow-sm dark:border-sky-700 dark:bg-sky-900/80 dark:text-sky-300">
            Límite ({currentConfig.printW}x{currentConfig.printH} cm)
          </div>
          {designs.length === 0 && (
            <p className="w-full px-4 text-center font-semibold text-slate-400 dark:text-slate-500">
              Sube un diseño para verlo aquí
            </p>
          )}
        </div>
        {designs.map(design => (
          <Rnd
            key={design.id}
            bounds="#print-area"
            position={{ x: design.pos.x, y: design.pos.y }}
            size={{ width: design.pos.width, height: design.pos.height }}
            onDragStop={(_e, d) =>
              onDesignUpdate(design.id, { pos: { ...design.pos, x: d.x, y: d.y } })
            }
            onResizeStop={(_e, _dir, ref, _delta, position) => {
              onDesignUpdate(design.id, {
                pos: {
                  width: parseInt(ref.style.width, 10),
                  height: parseInt(ref.style.height, 10),
                  x: position.x,
                  y: position.y,
                },
              });
            }}
            lockAspectRatio
            className="group/rnd pointer-events-auto z-20 cursor-move"
          >
            <div className="relative flex h-full w-full items-center justify-center rounded-md border-2 border-dashed border-transparent shadow-sm group-hover/rnd:border-sky-500 hover:border-sky-500">
              {design.type === "text" ? (
                <div
                  style={{
                    fontFamily: design.fontFamily,
                    color: design.color,
                    fontSize: `${design.fontSize}px`,
                    transform: `rotate(${design.rotation || 0}deg)`,
                    lineHeight: 1,
                  }}
                  className="wrap-break-words flex h-full w-full items-center justify-center text-center transition-transform select-none"
                >
                  {design.text}
                </div>
              ) : (
                <img
                  src={design.url}
                  alt="Diseño"
                  style={{ transform: `rotate(${design.rotation || 0}deg)` }}
                  className="pointer-events-none h-full w-full object-contain drop-shadow-md transition-transform"
                />
              )}
              <div className="absolute -right-2 -bottom-2 hidden h-5 w-5 rounded-full border-2 border-sky-500 bg-white shadow-md group-hover/rnd:block dark:bg-slate-800" />
            </div>
          </Rnd>
        ))}
      </div>
    </div>
  );
}
