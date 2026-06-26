import { HiOutlineSun } from "react-icons/hi2";

interface Props {
  onRestore: () => void;
  onDiscard: () => void;
}

export function RestoreDraftModal({ onRestore, onDiscard }: Props) {
  return (
    <div className="animate-in fade-in fixed inset-0 z-100 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm duration-200">
      <div className="animate-in zoom-in-95 relative w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl duration-300 dark:bg-slate-900">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
          <HiOutlineSun className="h-8 w-8" />
        </div>
        <h2 className="mb-2 text-xl font-black text-slate-900 dark:text-white">
          ¡Diseño Pendiente!
        </h2>
        <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          Hemos encontrado un diseño que no terminaste. ¿Deseas recuperarlo o empezar de cero?
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onRestore}
            className="w-full rounded-xl bg-sky-500 py-4 font-bold text-white shadow-lg transition-all hover:bg-sky-600 active:scale-95"
          >
            Recuperar diseño
          </button>
          <button
            onClick={onDiscard}
            className="w-full rounded-xl bg-slate-100 py-4 font-bold text-slate-600 transition-all hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            Empezar de cero
          </button>
        </div>
      </div>
    </div>
  );
}
