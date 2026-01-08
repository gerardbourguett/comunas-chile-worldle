import React, {
  ReactText,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "react-toastify";
import { getCountryName, sanitizeCountryName } from "../domain/countries";
import { CountryInput } from "./CountryInput";
import * as geolib from "geolib";
import { Share } from "./Share";
import { Guesses } from "./Guesses";
import { useTranslation } from "react-i18next";
import { SettingsData } from "../hooks/useSettings";
import { useMode } from "../hooks/useMode";
import { getDayString, useTodays } from "../hooks/useTodays";
import { countries } from "../domain/countries.position";
import { useNewsNotifications } from "../hooks/useNewsNotifications";

const MAX_TRY_COUNT = 6;

interface GameProps {
  settingsData: SettingsData;
  updateSettings: (newSettings: Partial<SettingsData>) => void;
}

export function Game({ settingsData, updateSettings }: GameProps) {
  const { t, i18n } = useTranslation();
  const dayString = useMemo(
    () => getDayString(settingsData.shiftDayCount),
    [settingsData.shiftDayCount]
  );

  useNewsNotifications(dayString);

  const countryInputRef = useRef<HTMLInputElement>(null);

  const [todays, addGuess, randomAngle, imageScale] = useTodays(dayString);
  const { country, guesses } = todays;
  const countryName = useMemo(
    () => (country ? getCountryName(i18n.resolvedLanguage, country) : ""),
    [country, i18n.resolvedLanguage]
  );

  const [currentGuess, setCurrentGuess] = useState("");
  const [hideImageMode, setHideImageMode] = useMode(
    "hideImageMode",
    dayString,
    settingsData.noImageMode
  );
  const [rotationMode, setRotationMode] = useMode(
    "rotationMode",
    dayString,
    settingsData.rotationMode
  );

  const gameEnded =
    guesses.length === MAX_TRY_COUNT ||
    guesses[guesses.length - 1]?.distance === 0;

  const hasWon = guesses[guesses.length - 1]?.distance === 0;

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      if (country == null) {
        return;
      }
      e.preventDefault();
      const guessedCountry = countries.find(
        (country) =>
          sanitizeCountryName(
            getCountryName(i18n.resolvedLanguage, country)
          ) === sanitizeCountryName(currentGuess)
      );

      if (guessedCountry == null) {
        toast.error(t("unknownCountry"));
        return;
      }

      const newGuess = {
        name: currentGuess,
        distance: geolib.getDistance(guessedCountry, country),
        direction: geolib.getCompassDirection(
          guessedCountry,
          country,
          (origin, dest) =>
            Math.round(geolib.getRhumbLineBearing(origin, dest) / 45) * 45
        ),
      };

      addGuess(newGuess);
      setCurrentGuess("");

      if (newGuess.distance === 0) {
        toast.success(t("welldone"), { delay: 2000 });
      }
    },
    [addGuess, country, currentGuess, i18n.resolvedLanguage, t]
  );

  useEffect(() => {
    let toastId: ReactText;
    const { country, guesses } = todays;
    if (
      country &&
      guesses.length === MAX_TRY_COUNT &&
      guesses[guesses.length - 1].distance > 0
    ) {
      toastId = toast.info(
        getCountryName(i18n.resolvedLanguage, country).toUpperCase(),
        {
          autoClose: false,
          delay: 2000,
        }
      );
    }

    return () => {
      if (toastId != null) {
        toast.dismiss(toastId);
      }
    };
  }, [todays, i18n.resolvedLanguage]);

  return (
    <div className="flex-grow flex flex-col gap-4">
      {/* Botón para mostrar imagen oculta */}
      {hideImageMode && !gameEnded && (
        <button
          className="btn-secondary w-full flex items-center justify-center gap-2"
          type="button"
          onClick={() => setHideImageMode(false)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          <span className="font-medium">{t("showCountry")}</span>
        </button>
      )}

      {/* Contenedor de la imagen del país */}
      <div className="relative">
        <div className="flex items-center justify-center">
          {/* Botón día anterior */}
          {settingsData.allowShiftingDay && settingsData.shiftDayCount > 0 && (
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  shiftDayCount: Math.max(0, settingsData.shiftDayCount - 1),
                })
              }
              className="btn-icon absolute left-0 z-10"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-chile-blue"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          {/* Imagen del país */}
          <div
            className={`country-image-container w-full transition-all duration-500 ${
              hideImageMode && !gameEnded
                ? "opacity-0 h-0 p-0 overflow-hidden"
                : "opacity-100"
            }`}
          >
            <img
              className={`pointer-events-none max-h-52 w-auto transition-all duration-700 ease-out ${
                hasWon ? "drop-shadow-lg" : ""
              } ${settingsData.theme === "dark" ? "invert" : ""}`}
              alt="Comuna a adivinar"
              src={`images/countries/${country?.code.toLowerCase()}/vector.svg`}
              style={
                rotationMode && !gameEnded
                  ? {
                      transform: `rotate(${randomAngle}deg) scale(${imageScale})`,
                    }
                  : {}
              }
            />
            {hasWon && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-2xl" />
              </div>
            )}
          </div>

          {/* Botón día siguiente */}
          {settingsData.allowShiftingDay && settingsData.shiftDayCount < 7 && (
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  shiftDayCount: Math.min(7, settingsData.shiftDayCount + 1),
                })
              }
              className="btn-icon absolute right-0 z-10"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-chile-blue"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Botón cancelar rotación */}
      {rotationMode && !hideImageMode && !gameEnded && (
        <button
          className="btn-secondary w-full flex items-center justify-center gap-2"
          type="button"
          onClick={() => setRotationMode(false)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          <span className="font-medium">{t("cancelRotation")}</span>
        </button>
      )}

      {/* Grid de intentos */}
      <div className="glass-card p-4">
        <Guesses
          rowCount={MAX_TRY_COUNT}
          guesses={guesses}
          settingsData={settingsData}
          countryInputRef={countryInputRef}
        />
      </div>

      {/* Área de input o resultados */}
      <div className="mt-2">
        {gameEnded && country ? (
          <div className="space-y-4 animate-slideUp">
            {/* Mensaje de resultado */}
            <div
              className={`text-center p-4 rounded-xl ${
                hasWon
                  ? "bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20"
                  : "bg-gradient-to-r from-slate-500/10 to-slate-400/10 border border-slate-500/20"
              }`}
            >
              <p
                className={`font-display font-bold text-lg ${
                  hasWon
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {hasWon
                  ? "🎉 ¡Felicitaciones!"
                  : `La respuesta era: ${countryName.toUpperCase()}`}
              </p>
            </div>

            {/* Botón compartir */}
            <Share
              guesses={guesses}
              dayString={dayString}
              settingsData={settingsData}
              hideImageMode={hideImageMode}
              rotationMode={rotationMode}
            />

            {/* Links adicionales */}
            <div className="flex flex-col sm:flex-row gap-2">
              <a
                className="btn-secondary flex-1 flex items-center justify-center gap-2 text-center"
                href={`https://www.openstreetmap.org/relation/${country.relacion}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
                <span>{t("showOnGoogleMaps")}</span>
              </a>
              <a
                className="btn-secondary flex-1 flex items-center justify-center gap-2 text-center"
                href={`https://${i18n.resolvedLanguage}.wikipedia.org/wiki/${countryName}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                <span>{t("showOnWikipedia")}</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <CountryInput
              inputRef={countryInputRef}
              currentGuess={currentGuess}
              setCurrentGuess={setCurrentGuess}
            />
            <button
              className="btn-primary w-full flex items-center justify-center gap-2"
              type="submit"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span className="font-semibold">{t("guess")}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
