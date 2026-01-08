import {
  computeProximityPercent,
  formatDistance,
  getDirectionEmoji,
} from "../domain/geography";
import type { Guess } from "../domain/guess";
import { useCallback, useEffect, useState, type RefObject } from "react";
import CountUp from "react-countup";
import type { SettingsData } from "../hooks/useSettings";

const SQUARE_ANIMATION_LENGTH = 200;
type AnimationState = "NOT_STARTED" | "RUNNING" | "ENDED";

interface GuessRowProps {
  guess?: Guess;
  settingsData: SettingsData;
  countryInputRef?: RefObject<HTMLInputElement | null>;
}

// Función para obtener el color de proximidad
function getProximityClass(proximity: number): string {
  if (proximity === 100) return "proximity-perfect";
  if (proximity >= 80) return "proximity-close";
  if (proximity >= 50) return "proximity-medium";
  return "proximity-far";
}

// Función para generar los cuadros de proximidad
function getProximitySquares(proximity: number): {
  filled: number;
  partial: boolean;
} {
  const filled = Math.floor(proximity / 20);
  const partial = proximity % 20 >= 10;
  return { filled, partial };
}

// Componente para el indicador de dirección
function DirectionIndicator({ direction }: { direction: string }) {
  const directionMap: Record<string, { rotation: number; label: string }> = {
    N: { rotation: 0, label: "Norte" },
    NE: { rotation: 45, label: "Noreste" },
    E: { rotation: 90, label: "Este" },
    SE: { rotation: 135, label: "Sureste" },
    S: { rotation: 180, label: "Sur" },
    SW: { rotation: 225, label: "Suroeste" },
    W: { rotation: 270, label: "Oeste" },
    NW: { rotation: 315, label: "Noroeste" },
  };

  const { rotation, label } = directionMap[direction] || {
    rotation: 0,
    label: "",
  };

  if (direction === "") {
    return (
      <div
        className="direction-arrow bg-emerald-500 text-white"
        title="¡Correcto!"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="direction-arrow"
      style={{ transform: `rotate(${rotation}deg)` }}
      title={label}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-chile-blue dark:text-blue-400"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );
}

export function GuessRow({
  guess,
  settingsData,
  countryInputRef,
}: GuessRowProps) {
  const { distanceUnit } = settingsData;
  const proximity = guess != null ? computeProximityPercent(guess.distance) : 0;
  const { filled, partial } = getProximitySquares(proximity);

  const [animationState, setAnimationState] =
    useState<AnimationState>("NOT_STARTED");

  useEffect(() => {
    setAnimationState("NOT_STARTED");

    if (guess == null) {
      return;
    }

    setAnimationState("RUNNING");
    const timeout = setTimeout(() => {
      setAnimationState("ENDED");
    }, SQUARE_ANIMATION_LENGTH * 6);

    return () => {
      clearTimeout(timeout);
    };
  }, [guess]);

  const handleClickOnEmptyRow = useCallback(() => {
    if (countryInputRef?.current != null) {
      countryInputRef?.current.focus();
    }
  }, [countryInputRef]);

  // Estado vacío
  if (animationState === "NOT_STARTED") {
    return (
      <div
        onClick={handleClickOnEmptyRow}
        className="guess-row-empty h-14 flex items-center justify-center"
      >
        <span className="text-slate-400 dark:text-slate-500 text-sm">
          Ingresa una comuna...
        </span>
      </div>
    );
  }

  // Estado de animación
  if (animationState === "RUNNING") {
    return (
      <div className="guess-row-filled h-14 flex items-center px-4 gap-3">
        {/* Cuadros animados */}
        <div className="flex gap-1 flex-1">
          {[0, 1, 2, 3, 4].map((index) => {
            const isFilled = index < filled;
            const isPartial = index === filled && partial;
            return (
              <div
                key={index}
                className={`w-8 h-8 rounded-lg opacity-0 animate-reveal ${
                  isFilled
                    ? "bg-emerald-500"
                    : isPartial
                    ? "bg-amber-500"
                    : "bg-slate-200 dark:bg-slate-700"
                }`}
                style={{
                  animationDelay: `${SQUARE_ANIMATION_LENGTH * index}ms`,
                }}
              />
            );
          })}
        </div>
        {/* Porcentaje animado */}
        <div className="min-w-[60px] text-right">
          <span className="font-bold text-lg text-chile-blue dark:text-blue-400">
            <CountUp
              end={proximity}
              suffix="%"
              duration={(SQUARE_ANIMATION_LENGTH * 5) / 1000}
            />
          </span>
        </div>
      </div>
    );
  }

  // Estado final
  const isCorrect = guess?.distance === 0;

  return (
    <div
      className={`guess-row-filled h-14 flex items-center px-4 gap-3 animate-reveal ${
        isCorrect
          ? "ring-2 ring-emerald-500 ring-offset-2 dark:ring-offset-slate-900"
          : ""
      }`}
    >
      {/* Nombre de la comuna */}
      <div className="flex-1 min-w-0">
        <p
          className={`font-semibold truncate ${
            isCorrect
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-slate-800 dark:text-slate-200"
          }`}
        >
          {guess?.name.toUpperCase()}
        </p>
      </div>

      {/* Distancia */}
      <div className="flex items-center gap-1 text-sm">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <span className="font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
          {guess && formatDistance(guess.distance, distanceUnit)}
        </span>
      </div>

      {/* Dirección */}
      {guess && (
        <DirectionIndicator
          direction={getDirectionEmoji(guess) === "🎉" ? "" : guess.direction}
        />
      )}

      {/* Porcentaje */}
      <div
        className={`min-w-[50px] py-1 px-2 rounded-lg text-center font-bold text-sm ${getProximityClass(
          proximity
        )}`}
      >
        {proximity}%
      </div>
    </div>
  );
}
