import Modal from "react-modal";
import React, { useEffect, useState } from "react";

interface PanelProps {
  title: string;
  isOpen: boolean;
  close: () => void;
  children?: React.ReactNode;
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

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={close}
      className="flex items-center justify-center min-h-screen p-4"
      overlayClassName="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      ariaHideApp={false}
    >
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
        {/* Header del modal */}
        <header className="bg-gradient-to-r from-chile-blue to-chile-blue-light px-6 py-4 flex items-center justify-between">
          <h2
            className="text-xl font-display font-bold text-white tracking-wide"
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
    </Modal>
  );
}
