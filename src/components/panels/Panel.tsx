import { useEffect, useState, type ReactNode } from "react";

interface PanelProps {
  title: string;
  isOpen: boolean;
  close: () => void;
  children?: ReactNode;
  debugAction?: () => void;
}

export function Panel({
  title,
  isOpen,
  close,
  children,
  debugAction,
}: PanelProps) {
  const [debug, setDebug] = useState(5);

  useEffect(() => {
    setDebug(5);
  }, [isOpen]);

  useEffect(() => {
    if (debug === 0 && debugAction != null) {
      debugAction();
    }
  }, [debug, debugAction]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        close();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, close]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden"
        style={{ animation: "slideUp 400ms ease-out forwards" }}
      >
        {/* Header del modal */}
        <header
          className="px-6 py-4 flex items-center justify-between"
          style={{
            background:
              "linear-gradient(to right, var(--color-chile-blue), var(--color-chile-blue-light))",
          }}
        >
          <h2
            className="text-xl font-display font-bold text-white tracking-wide cursor-pointer"
            onClick={() => setDebug((prev) => prev - 1)}
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={close}
            className="p-2 rounded-full hover:bg-white/20 transition-colors duration-200"
            aria-label="Cerrar"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </header>
        {/* Contenido del modal */}
        <div className="px-6 py-5 max-h-[70vh] overflow-y-auto text-slate-700 dark:text-slate-200">
          {children}
        </div>
      </div>
    </div>
  );
}
