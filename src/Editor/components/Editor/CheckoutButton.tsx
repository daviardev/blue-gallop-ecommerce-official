import { useState, useEffect } from "react";

import {
  HiOutlineShoppingBag,
  HiOutlineArrowPath,
  HiOutlineXMark,
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineEnvelope,
} from "react-icons/hi2";

import { toast } from "react-toastify";
import { domToBlob } from "modern-screenshot";

import type { Design } from "@/Editor/types/design.types";
import type { CheckoutButtonProps } from "@/Editor/types/checkout.types";

export function CheckoutButton({
  size,
  color,
  frontDesigns,
  backDesigns,
  price,
  printW,
  printH,
  view,
  setView,
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (showForm) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showForm]);

  const hasDesigns = frontDesigns.length > 0 || backDesigns.length > 0;

  const handleCheckoutClick = () => {
    if (!hasDesigns) {
      toast.error("Sube al menos un diseño para poder comprar tu producto personalizado.");
      return;
    }
    setShowForm(true);
  };

  const processPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      toast.error("Por favor completa todos tus datos de envío");
      return;
    }

    setLoading(true);
    setShowForm(false);
    const loadingToast = toast.loading("Capturando tu diseño y preparando archivos...");

    try {
      const canvasEl = document.getElementById("mockup-capture-area");
      let mockupBlob: Blob | null = null;
      if (canvasEl) {
        mockupBlob = await domToBlob(canvasEl, {
          quality: 0.7,
          backgroundColor: "transparent",
          scale: 1.5,
        });
      }

      const finalFormData = new FormData();
      finalFormData.append("title", "Camiseta Oversized Personalizada");
      finalFormData.append("color", color);
      finalFormData.append("size", size);
      finalFormData.append("price", price.toString());
      finalFormData.append("email", formData.email);
      finalFormData.append("customer_name", formData.name);
      finalFormData.append("customer_phone", formData.phone);
      finalFormData.append("customer_address", formData.address);
      if (mockupBlob) finalFormData.append("mockup_image", mockupBlob, "mockup.jpg");

      const captureMockupView = async () => {
        return new Promise<Blob | null>(resolve => {
          requestAnimationFrame(() => {
            requestAnimationFrame(async () => {
              const el = document.getElementById("mockup-capture-area");
              if (!el) return resolve(null);
              try {
                const blob = await domToBlob(el, {
                  quality: 0.7,
                  backgroundColor: "transparent",
                  scale: 1.5,
                });
                resolve(blob);
              } catch {
                resolve(null);
              }
            });
          });
        });
      };

      const originalView = view;
      let frontPreviewBlob: Blob | null = null;
      let backPreviewBlob: Blob | null = null;

      if (frontDesigns.length > 0) {
        setView("front");
        await new Promise(r => setTimeout(r, 200));
        frontPreviewBlob = await captureMockupView();
      }
      if (backDesigns.length > 0) {
        setView("back");
        await new Promise(r => setTimeout(r, 200));
        backPreviewBlob = await captureMockupView();
      }
      setView(originalView);

      if (frontPreviewBlob)
        finalFormData.append("preview_front", frontPreviewBlob, "preview_front.png");
      if (backPreviewBlob)
        finalFormData.append("preview_back", backPreviewBlob, "preview_back.png");

      const printArea = document.getElementById("print-area");
      const printAreaW = printArea?.offsetWidth || 1;
      const printAreaH = printArea?.offsetHeight || 1;

      const appendDesigns = async (designs: Design[], prefix: string) => {
        const metadata: any[] = [];
        for (let i = 0; i < designs.length; i++) {
          const d = designs[i];
          if (d.type === "image" && d.url) {
            const res = await fetch(d.url);
            const blob = await res.blob();
            finalFormData.append(`${prefix}_image_${i}`, blob, `file_${i}.png`);
          }
          const widthCm = (d.pos.width / printAreaW) * printW;
          const heightCm = (d.pos.height / printAreaH) * printH;
          metadata.push({
            id: d.id,
            type: d.type,
            text: d.text,
            fontFamily: d.fontFamily,
            color: d.color,
            pos: d.pos,
            rotation: d.rotation || 0,
            widthCm: widthCm.toFixed(2),
            heightCm: heightCm.toFixed(2),
          });
        }
        finalFormData.append(`${prefix}_metadata`, JSON.stringify(metadata));
      };

      await appendDesigns(frontDesigns, "front");
      await appendDesigns(backDesigns, "back");

      const response = await fetch("/api/checkout", {
        method: "POST",
        body: finalFormData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        if (response.status === 413) {
          toast.update(loadingToast, {
            render:
              "Los archivos son demasiado pesados para el servidor. Intenta con imágenes más pequeñas o menos diseños.",
            type: "error",
            isLoading: false,
            autoClose: 7000,
          });
        } else {
          toast.update(loadingToast, {
            render: "Error en el servidor al procesar el pago.",
            type: "error",
            isLoading: false,
            autoClose: 5000,
          });
        }
        return;
      }

      const data = await response.json();
      if (data.id && data.init_point) {
        toast.update(loadingToast, {
          render: "¡Listo! Redirigiendo al pago seguro...",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
        window.location.href = data.init_point;
      } else {
        toast.update(loadingToast, {
          render: data.error || "Ocurrió un error al generar el pago.",
          type: "error",
          isLoading: false,
          autoClose: 5000,
        });
      }
    } catch (error: any) {
      console.error(error);
      toast.update(loadingToast, {
        render: "Error de conexión al procesar el pago.",
        type: "error",
        isLoading: false,
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800">
        <div className="mt-0.5">
          <input
            type="checkbox"
            className="h-4 w-4 cursor-pointer rounded border-gray-300 bg-white text-sky-600 focus:ring-sky-500"
            checked={isAgreed}
            onChange={e => setIsAgreed(e.target.checked)}
          />
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Acepto los{" "}
          <a
            href="/terminos"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-sky-600 underline hover:text-sky-700 dark:text-sky-400"
          >
            Términos y Condiciones
          </a>{" "}
          y entiendo que los productos personalizados no tienen reembolso una vez iniciada su
          producción.
        </p>
      </label>

      <button
        onClick={handleCheckoutClick}
        disabled={loading || !isAgreed || !hasDesigns}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-sky-500 to-sky-600 py-4 text-lg font-bold text-white shadow-lg transition-all hover:from-sky-600 hover:to-sky-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <HiOutlineArrowPath className="h-6 w-6 animate-spin" />
        ) : (
          <>
            <HiOutlineShoppingBag className="h-6 w-6" />
            Comprar ${price.toLocaleString("es-CO")}
          </>
        )}
      </button>

      {showForm && (
        <div className="animate-in fade-in fixed inset-0 z-9999 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm duration-200">
          <div className="animate-in zoom-in-95 relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl duration-300 dark:bg-slate-900">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-6 right-6 text-slate-400 transition-colors hover:text-slate-600"
            >
              <HiOutlineXMark className="h-6 w-6" />
            </button>
            <h2 className="mb-2 text-xl font-black tracking-tight text-slate-900 uppercase dark:text-white">
              Datos de Envío
            </h2>
            <p className="mb-6 text-sm text-slate-500">
              Necesitamos saber a quién y a dónde enviar tu diseño personalizado.
            </p>
            <form onSubmit={processPayment} className="space-y-4 text-left">
              <div className="relative">
                <HiOutlineUser className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  placeholder="Nombre Completo"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pr-4 pl-10 text-sm outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
              <div className="relative">
                <HiOutlineEnvelope className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="Email de contacto"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pr-4 pl-10 text-sm outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
              <div className="relative">
                <HiOutlinePhone className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  placeholder="WhatsApp / Celular"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pr-4 pl-10 text-sm outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
              <div className="relative">
                <HiOutlineMapPin className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  placeholder="Dirección de envío completa"
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pr-4 pl-10 text-sm outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-800"
                />
              </div>
              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-emerald-500 py-4 font-bold text-white uppercase shadow-lg transition-all hover:bg-emerald-600 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Procesando..." : `Confirmar y Pagar $${price.toLocaleString("es-CO")}`}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
