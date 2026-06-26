import { HiOutlineXMark } from "react-icons/hi2";

import { TSHIRT_SIZES } from "@/Editor/constants/design.constants";

interface Props {
  onClose: () => void;
}

export function SizeGuideModal({ onClose }: Props) {
  return (
    <div className="animate-in fade-in fixed inset-0 z-200 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm duration-200">
      <div className="relative w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer rounded-full bg-slate-100 p-1 text-slate-400 transition-colors hover:text-slate-600 dark:bg-slate-800 dark:hover:text-slate-200"
        >
          <HiOutlineXMark className="h-5 w-5" />
        </button>
        <h2 className="mb-2 text-xl font-black tracking-tight text-slate-900 uppercase dark:text-white">
          Guía de Tallas
        </h2>
        <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          Medidas en centímetros (Camisetas). Tolerancia +/- 1.5 cm.
        </p>

        <div className="mb-6 flex justify-center">
          <div className="relative h-24 w-24 opacity-80">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="h-full w-full text-slate-700 dark:text-slate-300"
            >
              <path d="M4 6c0-1.1.9-2 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8H6a2 2 0 0 1-2-2V6z" />
            </svg>
            <div className="absolute top-12 right-8 -left-4 ml-1 w-30 border-b border-dashed border-sky-500/50">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded bg-white px-1 py-0.5 text-[10px] leading-none font-bold text-sky-500 dark:bg-slate-900">
                Ancho
              </span>
            </div>
            <div className="absolute top-6 bottom-4 left-1/2 -ml-0.5 h-15 border-l border-dashed border-sky-500/50">
              <span className="absolute top-1/2 -left-10 rounded bg-white px-1 py-0.5 text-[10px] leading-none font-bold text-sky-500 dark:bg-slate-900">
                Largo
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-center text-sm">
            <thead className="bg-slate-50 font-bold text-slate-600 dark:bg-slate-800/50 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">Talla</th>
                <th className="px-4 py-3">Ancho (pecho)</th>
                <th className="px-4 py-3">Largo total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {TSHIRT_SIZES.map(t => (
                <tr
                  key={t.size}
                  className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 font-black text-slate-900 dark:text-white">{t.size}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{t.width} cm</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{t.length} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-xl bg-slate-900 py-3 text-sm font-bold text-white uppercase transition-transform hover:opacity-90 active:scale-95 dark:bg-white dark:text-slate-900"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}
