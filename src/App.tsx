import { ToastContainer, Flip } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Game } from "./components/Game";
import React, { useEffect, useMemo, useState } from "react";
import { Infos } from "./components/panels/Infos";
import { useTranslation } from "react-i18next";
import { InfosFr } from "./components/panels/InfosFr";
import { Settings } from "./components/panels/Settings";
import { useSettings } from "./hooks/useSettings";
import { Worldle } from "./components/Worldle";
import { Stats } from "./components/panels/Stats";
import { useReactPWAInstall } from "@teuteuf/react-pwa-install";
import { InstallButton } from "./components/InstallButton";
import { getDayString, useTodays } from "./hooks/useTodays";

const supportLink: Record<string, string> = {
  UA: "https://donate.redcrossredcrescent.org/ua/donate/~my-donation?_cv=1",
};

function App() {
  const { t, i18n } = useTranslation();

  const dayString = useMemo(getDayString, []);
  const [{ country }] = useTodays(dayString);

  const { pwaInstall, supported, isInstalled } = useReactPWAInstall();

  const [infoOpen, setInfoOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);

  const [settingsData, updateSettings] = useSettings();

  useEffect(() => {
    if (settingsData.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [settingsData.theme]);

  return (
    <>
      <ToastContainer
        hideProgressBar
        position="top-center"
        transition={Flip}
        theme={settingsData.theme}
        autoClose={2000}
        bodyClassName="font-semibold text-center"
        toastClassName="!rounded-xl !shadow-lg"
      />
      {i18n.resolvedLanguage === "fr" ? (
        <InfosFr
          isOpen={infoOpen}
          close={() => setInfoOpen(false)}
          settingsData={settingsData}
        />
      ) : (
        <Infos
          isOpen={infoOpen}
          close={() => setInfoOpen(false)}
          settingsData={settingsData}
        />
      )}
      <Settings
        isOpen={settingsOpen}
        close={() => setSettingsOpen(false)}
        settingsData={settingsData}
        updateSettings={updateSettings}
      />
      <Stats
        isOpen={statsOpen}
        close={() => setStatsOpen(false)}
        distanceUnit={settingsData.distanceUnit}
      />
      <div className="flex justify-center flex-auto min-h-screen">
        <div className="w-full max-w-lg flex flex-col px-4">
          {/* Header moderno */}
          <header className="py-4 mb-2">
            <div className="glass-card px-4 py-3">
              <div className="flex items-center justify-between">
                {/* Botón de ayuda */}
                <button
                  className="btn-icon text-2xl"
                  type="button"
                  onClick={() => setInfoOpen(true)}
                  aria-label="Ayuda"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-chile-blue dark:text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </button>

                {supported() && !isInstalled() && (
                  <InstallButton pwaInstall={pwaInstall} />
                )}

                {/* Logo central */}
                <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-center flex-auto">
                  <span className="text-chile-blue dark:text-blue-400">
                    COMUNAS
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {" "}
                    DE{" "}
                  </span>
                  <span className="text-slate-800 dark:text-white">CHI</span>
                  <span className="text-chile-red">L</span>
                  <span className="text-slate-800 dark:text-white">E</span>
                </h1>

                {/* Botones derecha */}
                <div className="flex items-center gap-1">
                  <button
                    className="btn-icon text-2xl"
                    type="button"
                    onClick={() => setStatsOpen(true)}
                    aria-label="Estadísticas"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </button>
                  <button
                    className="btn-icon text-2xl"
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    aria-label="Configuración"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-slate-600 dark:text-slate-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Contenido principal */}
          <main className="flex-grow">
            <Game settingsData={settingsData} updateSettings={updateSettings} />
          </main>

          {/* Footer moderno */}
          <footer className="py-6 mt-auto">
            <div className="flex flex-col items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span>Hecho con</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-chile-red animate-pulse"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>inspirado en</span>
                <Worldle />
              </div>
              {country && supportLink[country.code] != null ? (
                <a
                  className="text-chile-blue hover:text-chile-blue-light transition-colors underline-offset-2 hover:underline"
                  href={supportLink[country.code]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(`support.${country.code}`)}
                </a>
              ) : (
                <a
                  className="text-chile-blue hover:text-chile-blue-light transition-colors underline-offset-2 hover:underline"
                  href="https://creativecommons.org/licenses/by-sa/2.5/deed.es"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("buyMeACoffee")}
                </a>
              )}
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
