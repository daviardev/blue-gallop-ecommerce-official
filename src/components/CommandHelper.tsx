import { useEffect, useMemo, useRef, useState } from "react";

import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "cmdk";

import { commandActions, contactInfo } from "@/lib/command-actions";
import { pagefindSearch } from "@/lib/page-find";
import { type ContactFormData, type PagefindSearchData } from "@/types/pagefind";

type ViewMode = "main" | "contact" | "help" | "shortcuts" | "email-form";

export default function CommandHelper() {
  const [search, setSearch] = useState("");
  const [selectedValue, setSelectedValue] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const [viewMode, setViewMode] = useState<ViewMode>("main");

  const [searchResults, setSearchResults] = useState<PagefindSearchData[]>([]);
  const [emailForm, setEmailForm] = useState<ContactFormData>({ email: "", message: "" });

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (search.length > 1 && viewMode === "main") {
      setIsLoading(true);

      const searchTimeout = setTimeout(async () => {
        try {
          if (!window.pagefind && window.reinitPagefind) {
            await window.reinitPagefind();
          }

          const results = await pagefindSearch(search, 8, true, true);

          const searchData: PagefindSearchData[] = [];
          for (let i = 0; i < results.length; i++) {
            const result = results[i];

            try {
              const data = await result.data();

              const transformedResult = {
                id: result.id,
                score: result.score,
                ...data,
              };

              searchData.push(transformedResult);
            } catch (error) {
              console.error("Error loading result data:", error);
            }
          }

          setSearchResults(searchData);
        } catch (error) {
          setSearchResults([]);
        } finally {
          setIsLoading(false);
        }
      }, 300);

      return () => {
        clearTimeout(searchTimeout);
        setIsLoading(false);
      };
    } else {
      setSearchResults([]);
      setIsLoading(false);
    }
  }, [search, viewMode]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (viewMode !== "main") {
          resetView();
        }
        return;
      }

      if (event.key === "ArrowUp" || event.key === "ArrowDown") event.stopPropagation();

      if (event.metaKey || event.ctrlKey) {
        switch (event.key) {
          case "h":
            event.preventDefault();
            setViewMode("help");
            setSearch("");
            break;
          case "c":
            event.preventDefault();
            if (viewMode === "email-form") {
              setViewMode("contact");
            } else {
              setViewMode("contact");
            }
            setSearch("");
            break;
          case "k":
            event.preventDefault();
            setViewMode("shortcuts");
            setSearch("");
            break;
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [viewMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [viewMode]);

  const filteredActions = useMemo(() => {
    if (!search) return commandActions;
    return commandActions.filter(
      action =>
        action.title.toLowerCase().includes(search.toLowerCase()) ||
        action.description?.toLowerCase().includes(search.toLowerCase()) ||
        action.keywords?.some(keyword => keyword.toLowerCase().includes(search.toLowerCase()))
    );
  }, [search]);

  const handleAction = (actionId: string) => {
    const action = commandActions.find(a => a.id === actionId);
    if (!action) return;

    switch (actionId) {
      case "contact-info":
        setViewMode("contact");
        setSearch("");
        break;
      case "send-email":
        setViewMode("email-form");
        setSearch("");
        break;
      case "help-guide":
        setViewMode("help");
        setSearch("");
        break;
      case "keyboard-shortcuts":
        setViewMode("shortcuts");
        setSearch("");
        break;
      default:
        action.action();
    }
  };

  const resetView = () => {
    setViewMode("main");
    setSearch("");
    setSearchResults([]);
    setEmailForm({ email: "", message: "" });
  };

  const handleEmailSubmit = async () => {
    if (!emailForm.email || !emailForm.message) return;

    const subject = encodeURIComponent("Contacto desde Blue Gallop - Centro de Ayuda");
    const body = encodeURIComponent(`
      Mensaje: ${emailForm.message}

      Enviado desde: ${emailForm.email}
      Fecha: ${new Date().toLocaleString()}
      Página: Centro de Ayuda
`);

    window.open(`mailto:${contactInfo.email}?subject=${subject}&body=${body}`);
    alert("Se abrirá tu cliente de correo para enviar el mensaje");
    resetView();
  };

  const renderMainView = () => {
    return (
      <>
        <CommandInput
          ref={inputRef}
          placeholder="Buscar páginas, productos o ejecutar acciones..."
          value={search}
          onValueChange={setSearch}
          aria-label="Buscar páginas, productos o ejecutar acciones..."
          autoFocus
        />

        {isLoading && search.length > 2 && <hr cmdk-raycast-loader="" />}

        <CommandList>
          <CommandEmpty>
            {search.length > 1
              ? `No se encontraron resultados para "${search}". Intenta con otros términos.`
              : "Escribe para buscar productos, páginas o ejecutar acciones..."}
          </CommandEmpty>

          {searchResults.length > 0 && (
            <CommandGroup heading="🔍 Resultados de Búsqueda">
              {searchResults.map(result => (
                <CommandItem
                  key={result.id}
                  value={result.url}
                  onSelect={() => {
                    window.location.href = result.url;
                  }}
                >
                  <div className="flex w-full flex-col items-start">
                    <div className="font-medium">{result.meta?.title || "Sin título"}</div>
                    {result.excerpt && (
                      <div
                        className="mt-1 line-clamp-2 text-sm opacity-70"
                        dangerouslySetInnerHTML={{ __html: result.excerpt }}
                      />
                    )}
                    <div className="mt-1 text-xs opacity-50">{result.url}</div>
                  </div>
                  <span cmdk-raycast-meta="">Página</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {(search === "" || filteredActions.length > 0) && (
            <CommandGroup heading={search === "" ? "Acciones Disponibles" : "⚡ Acciones Rápidas"}>
              {filteredActions.slice(0, 10).map(action => (
                <CommandItem
                  key={action.id}
                  value={action.title}
                  keywords={action.keywords}
                  onSelect={() => handleAction(action.id)}
                >
                  <span className="mr-2">{action.icon}</span>
                  {action.title}
                  <span cmdk-raycast-meta="">Acción</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>

        <div cmdk-raycast-footer="">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9,22 9,12 15,12 15,22" />
          </svg>

          <button cmdk-raycast-open-trigger="">
            Ejecutar Acción
            <kbd>↵</kbd>
          </button>

          <hr />

          <button cmdk-raycast-subcommand-trigger="" onClick={() => setViewMode("help")}>
            Ayuda
            <kbd>⌘</kbd>
            <kbd>H</kbd>
          </button>
        </div>
      </>
    );
  };

  const renderContactView = () => (
    <>
      <CommandInput
        ref={inputRef}
        placeholder="Información de contacto de Blue Gallop..."
        value=""
        onValueChange={() => {}}
        readOnly
        autoFocus
      />

      <CommandList>
        <CommandGroup heading="📞 Información de Contacto">
          <CommandItem onSelect={() => window.open(`mailto:${contactInfo.email}`)}>
            <span className="mr-2">📧</span>
            Email: {contactInfo.email}
            <span cmdk-raycast-meta="">Contacto</span>
          </CommandItem>

          <CommandItem onSelect={() => window.open(`tel:${contactInfo.phone.replace(/\s+/g, "")}`)}>
            <span className="mr-2">📞</span>
            Teléfono: {contactInfo.phone}
            <span cmdk-raycast-meta="">Contacto</span>
          </CommandItem>

          <CommandItem
            onSelect={() =>
              window.open(
                `https://wa.me/${contactInfo.whatsapp.replace(/\s+/g, "").replace("+", "")}`
              )
            }
          >
            <span className="mr-2">💬</span>
            WhatsApp: {contactInfo.whatsapp}
            <span cmdk-raycast-meta="">Contacto</span>
          </CommandItem>

          <CommandItem>
            <span className="mr-2">📍</span>
            Dirección: {contactInfo.address}
            <span cmdk-raycast-meta="">Info</span>
          </CommandItem>

          <CommandItem>
            <span className="mr-2">🕒</span>
            Horarios: {contactInfo.hours}
            <span cmdk-raycast-meta="">Info</span>
          </CommandItem>

          <CommandItem onSelect={() => setViewMode("email-form")}>
            <span className="mr-2">📧</span>
            Enviar Mensaje Personalizado
            <span cmdk-raycast-meta="">Acción</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>

      <div cmdk-raycast-footer="">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>

        <button cmdk-raycast-open-trigger="" onClick={() => setViewMode("main")}>
          Volver al Inicio
          <kbd>↵</kbd>
        </button>
      </div>
    </>
  );

  const renderHelpView = () => (
    <>
      <CommandInput
        ref={inputRef}
        placeholder="Centro de ayuda y guías de Blue Gallop..."
        value=""
        onValueChange={() => {}}
        readOnly
        autoFocus
      />

      <CommandList>
        <CommandGroup heading="❓ Centro de Ayuda">
          <CommandItem onSelect={() => setViewMode("shortcuts")}>
            <span className="mr-2">⌨️</span>
            Ver Todos los Comandos
            <span cmdk-raycast-meta="">Guía</span>
          </CommandItem>

          <CommandItem
            onSelect={() => (window.location.href = "/atencion-al-cliente/preguntas-frecuentes")}
          >
            <span className="mr-2">💬</span>
            Preguntas Frecuentes
            <span cmdk-raycast-meta="">Página</span>
          </CommandItem>

          <CommandItem onSelect={() => setViewMode("contact")}>
            <span className="mr-2">📞</span>
            Información de Contacto
            <span cmdk-raycast-meta="">Acción</span>
          </CommandItem>

          <CommandItem onSelect={() => (window.location.href = "/")}>
            <span className="mr-2">🏠</span>
            Ir al Inicio
            <span cmdk-raycast-meta="">Navegación</span>
          </CommandItem>
        </CommandGroup>

        <CommandGroup heading="💡 Guías Rápidas">
          <CommandItem>
            <span className="mr-2">🔍</span>
            Usa la búsqueda para encontrar cualquier contenido
            <span cmdk-raycast-meta="">Tip</span>
          </CommandItem>

          <CommandItem>
            <span className="mr-2">⚡</span>
            Escribe palabras clave como "carrito", "productos"
            <span cmdk-raycast-meta="">Tip</span>
          </CommandItem>

          <CommandItem>
            <span className="mr-2">🎯</span>
            Usa las flechas ↑↓ o ⌘J/⌘K para navegar entre opciones
            <span cmdk-raycast-meta="">Tip</span>
          </CommandItem>

          <CommandItem>
            <span className="mr-2">⌨️</span>
            Presiona Esc para volver al inicio desde cualquier vista
            <span cmdk-raycast-meta="">Tip</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>

      <div cmdk-raycast-footer="">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>

        <button cmdk-raycast-open-trigger="" onClick={() => setViewMode("main")}>
          Volver al Inicio
          <kbd>↵</kbd>
        </button>
      </div>
    </>
  );

  const renderShortcutsView = () => (
    <>
      <CommandInput
        ref={inputRef}
        placeholder="Todos los comandos disponibles..."
        value=""
        onValueChange={() => {}}
        readOnly
        autoFocus
      />

      <CommandList>
        <CommandGroup heading="⌨️ Todos los Comandos">
          {commandActions.map((action, index) => (
            <CommandItem key={index} value={action.title} onSelect={() => handleAction(action.id)}>
              <span className="mr-2">{action.icon}</span>
              {action.title}
              <span cmdk-raycast-meta="">
                {action.category === "navigation"
                  ? "Navegación"
                  : action.category === "cart"
                    ? "Carrito"
                    : action.category === "contact"
                      ? "Contacto"
                      : action.category === "help"
                        ? "Ayuda"
                        : "Acción"}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>

      <div cmdk-raycast-footer="">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>

        <button cmdk-raycast-open-trigger="" onClick={() => setViewMode("help")}>
          Volver a Ayuda
          <kbd>↵</kbd>
        </button>
      </div>
    </>
  );

  const renderEmailForm = () => (
    <>
      <CommandInput
        ref={inputRef}
        placeholder="Formulario de contacto..."
        value=""
        onValueChange={() => {}}
        readOnly
        autoFocus
      />

      <CommandList>
        <div className="space-y-4 p-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Tu Email</label>
            <input
              type="email"
              value={emailForm.email}
              onChange={e => setEmailForm(prev => ({ ...prev, email: e.target.value }))}
              placeholder="tu@email.com"
              className="w-full rounded-full border border-gray-300 p-2 text-gray-900"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Mensaje</label>
            <textarea
              value={emailForm.message}
              onChange={e => setEmailForm(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Escribe tu mensaje aquí..."
              rows={4}
              className="w-full resize-none rounded-lg border border-gray-300 bg-white p-3 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </CommandList>

      <div cmdk-raycast-footer="">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>

        <button
          cmdk-raycast-open-trigger=""
          onClick={handleEmailSubmit}
          disabled={!emailForm.email || !emailForm.message}
        >
          Enviar Mensaje
          <kbd>↵</kbd>
        </button>

        <hr />

        <button cmdk-raycast-subcommand-trigger="" onClick={() => setViewMode("contact")}>
          Cancelar
          <kbd>⌘</kbd>
          <kbd>C</kbd>
        </button>
      </div>
    </>
  );

  return (
    <div className="raycastContainer">
      <Command
        value={selectedValue}
        onValueChange={setSelectedValue}
        loop={true}
        filter={(value, search) => {
          if (!search) return 1;
          const searchTerms = search.toLowerCase().split(" ");
          const valueText = value.toLowerCase();
          return searchTerms.every(term => valueText.includes(term)) ? 1 : 0;
        }}
      >
        <div cmdk-raycast-top-shine="" />
        {viewMode === "main" && renderMainView()}
        {viewMode === "contact" && renderContactView()}
        {viewMode === "email-form" && renderEmailForm()}
        {viewMode === "help" && renderHelpView()}
        {viewMode === "shortcuts" && renderShortcutsView()}
      </Command>
    </div>
  );
}
