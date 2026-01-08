import { useTranslation } from "react-i18next";
import { formatDistance } from "../../domain/geography";
import { getStatsData } from "../../domain/stats";
import { Panel } from "./Panel";
import type { ReactNode } from "react";

interface StatsProps {
  isOpen: boolean;
  close: () => void;
  distanceUnit: "km" | "miles";
}

export function Stats({ isOpen, close, distanceUnit }: StatsProps) {
  const { t } = useTranslation();
  const {
    played,
    winRatio,
    currentStreak,
    maxStreak,
    averageBestDistance,
    guessDistribution,
  } = getStatsData();

  const maxDistribution = Math.max(...Object.values(guessDistribution), 1);

  return (
    <Panel title={t("stats.title")} isOpen={isOpen} close={close}>
      {/* Grid de estadísticas principales */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <StatsTile
          value={played}
          label={t("stats.played")}
          icon={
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
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
        <StatsTile
          value={Math.round(winRatio * 100)}
          label={t("stats.win")}
          suffix="%"
          highlight={winRatio >= 0.5}
          icon={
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
                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
              />
            </svg>
          }
        />
        <StatsTile
          value={currentStreak}
          label={t("stats.currentStreak")}
          highlight={currentStreak > 0}
          icon={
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
                d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
              />
            </svg>
          }
        />
        <StatsTile
          value={maxStreak}
          label={t("stats.maxStreak")}
          icon={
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
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          }
        />
      </div>

      {/* Distancia promedio */}
      <div className="bg-gradient-to-r from-chile-blue/10 to-chile-blue-light/10 dark:from-chile-blue/20 dark:to-chile-blue-light/20 rounded-xl p-5 mb-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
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
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <p className="text-3xl font-display font-bold text-chile-blue dark:text-blue-400">
            {formatDistance(averageBestDistance, distanceUnit)}
          </p>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t("stats.averageBestDistance")}
        </p>
      </div>

      {/* Distribución de intentos */}
      <div>
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
          {t("stats.guessDistribution")}
        </h3>
        <div className="space-y-2">
          {Object.entries(guessDistribution).map(([index, count]) => {
            const percentage =
              maxDistribution > 0
                ? Math.round((count / maxDistribution) * 100)
                : 0;
            const isHighest = count === maxDistribution && count > 0;

            return (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                    {index}
                  </span>
                </div>
                <div className="flex-1 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                  <div
                    className={`h-full flex items-center justify-end pr-3 transition-all duration-500 ${
                      isHighest
                        ? "bg-gradient-to-r from-emerald-400 to-green-500"
                        : "bg-gradient-to-r from-chile-blue to-chile-blue-light"
                    }`}
                    style={{
                      width: `${Math.max(percentage, count > 0 ? 15 : 0)}%`,
                    }}
                  >
                    {count > 0 && (
                      <span className="text-sm font-bold text-white">
                        {count}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  );
}

interface StatsTileProps {
  value: number;
  label: string;
  suffix?: string;
  highlight?: boolean;
  icon?: ReactNode;
}

function StatsTile({
  value,
  label,
  suffix = "",
  highlight = false,
  icon,
}: StatsTileProps) {
  return (
    <div
      className={`rounded-xl p-4 text-center transition-all ${
        highlight
          ? "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border border-emerald-200 dark:border-emerald-800"
          : "bg-slate-50 dark:bg-slate-800/50"
      }`}
    >
      <div
        className={`flex items-center justify-center mb-2 ${
          highlight
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-slate-400 dark:text-slate-500"
        }`}
      >
        {icon}
      </div>
      <p
        className={`text-2xl font-display font-bold ${
          highlight
            ? "text-emerald-600 dark:text-emerald-400"
            : "text-slate-800 dark:text-slate-200"
        }`}
      >
        {value}
        {suffix}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-tight">
        {label}
      </p>
    </div>
  );
}
