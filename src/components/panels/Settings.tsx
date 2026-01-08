import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { SettingsData } from "../../hooks/useSettings";
import { Panel } from "./Panel";

interface SettingsProps {
  isOpen: boolean;
  close: () => void;
  settingsData: SettingsData;
  updateSettings: (newSettings: Partial<SettingsData>) => void;
}

// Componente Toggle Switch
function Toggle({
  checked,
  onChange,
  id,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id: string;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`toggle ${checked ? "toggle-enabled" : "toggle-disabled"}`}
    >
      <span
        className={`toggle-handle ${
          checked ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  );
}

// Componente para una fila de configuración
function SettingRow({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <div className="flex-1 pr-4">
        <p className="font-medium text-slate-800 dark:text-slate-200">
          {label}
        </p>
        {description && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {description}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

export function Settings({
  isOpen,
  close,
  settingsData,
  updateSettings,
}: SettingsProps) {
  const { t } = useTranslation();
  const [debugEnabled, setDebugEnabled] = useState(false);

  return (
    <Panel
      title={t("settings.title")}
      isOpen={isOpen}
      close={close}
      debugAction={() => setDebugEnabled(true)}
    >
      {/* Sección de preferencias generales */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
          Preferencias
        </h3>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl px-4">
          <SettingRow
            label={t("settings.distanceUnit")}
            description="Unidad para mostrar distancias"
          >
            <select
              id="setting-distanceUnit"
              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-chile-blue/50"
              value={settingsData.distanceUnit}
              onChange={(e) =>
                updateSettings({
                  distanceUnit: e.target.value as "km" | "miles",
                })
              }
            >
              <option value="km">Kilómetros</option>
              <option value="miles">Millas</option>
            </select>
          </SettingRow>

          <SettingRow
            label={t("settings.theme")}
            description="Apariencia de la aplicación"
          >
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
              <button
                onClick={() => updateSettings({ theme: "light" })}
                className={`p-2 rounded-md transition-all ${
                  settingsData.theme === "light"
                    ? "bg-white dark:bg-slate-600 shadow-sm"
                    : "hover:bg-slate-200 dark:hover:bg-slate-600"
                }`}
                aria-label="Tema claro"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-amber-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </button>
              <button
                onClick={() => updateSettings({ theme: "dark" })}
                className={`p-2 rounded-md transition-all ${
                  settingsData.theme === "dark"
                    ? "bg-white dark:bg-slate-600 shadow-sm"
                    : "hover:bg-slate-200 dark:hover:bg-slate-600"
                }`}
                aria-label="Tema oscuro"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-indigo-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              </button>
            </div>
          </SettingRow>
        </div>
      </div>

      {/* Sección de modificadores de dificultad */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
          {t("settings.difficultyModifiers")}
        </h3>
        <p className="text-sm text-slate-400 dark:text-slate-500 mb-3">
          {t("settings.startingNextDay")}
        </p>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl px-4">
          <SettingRow
            label={t("settings.noImageMode")}
            description="Juega sin ver la silueta de la comuna"
          >
            <Toggle
              id="setting-noImage"
              checked={settingsData.noImageMode}
              onChange={(checked) => updateSettings({ noImageMode: checked })}
            />
          </SettingRow>

          <SettingRow
            label={t("settings.rotationMode")}
            description="La imagen aparece rotada aleatoriamente"
          >
            <Toggle
              id="setting-rotationMode"
              checked={settingsData.rotationMode}
              onChange={(checked) => updateSettings({ rotationMode: checked })}
            />
          </SettingRow>
        </div>
      </div>

      {/* Menú de debug (oculto) */}
      {debugEnabled && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-3">
            Debug Menu
          </h3>
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl px-4 border border-amber-200 dark:border-amber-800">
            <SettingRow label="Allow shifting day">
              <Toggle
                id="setting-allowShiftingDay"
                checked={settingsData.allowShiftingDay}
                onChange={(checked) =>
                  updateSettings({ allowShiftingDay: checked })
                }
              />
            </SettingRow>

            <SettingRow label="Shift day count">
              <select
                id="setting-shiftDayCount"
                className="px-3 py-2 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-chile-blue/50"
                value={settingsData.shiftDayCount}
                onChange={(e) =>
                  updateSettings({ shiftDayCount: parseInt(e.target.value) })
                }
              >
                {Array.from(Array(8).keys()).map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </SettingRow>
          </div>
        </div>
      )}
    </Panel>
  );
}
