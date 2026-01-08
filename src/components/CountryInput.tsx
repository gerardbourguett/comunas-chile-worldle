import { t } from "i18next";
import React, { useState } from "react";
import Autosuggest from "react-autosuggest";
import { useTranslation } from "react-i18next";
import { getCountryName, sanitizeCountryName } from "../domain/countries";
import { countries } from "../domain/countries.position";

interface CountryInputProps {
  inputRef: React.RefObject<HTMLInputElement>;
  currentGuess: string;
  setCurrentGuess: (guess: string) => void;
}

export function CountryInput({
  inputRef,
  currentGuess,
  setCurrentGuess,
}: CountryInputProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const { i18n } = useTranslation();

  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-slate-400"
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
      </div>
      <Autosuggest
        suggestions={suggestions}
        onSuggestionsFetchRequested={({ value }) =>
          setSuggestions(
            countries
              .map((c) =>
                getCountryName(i18n.resolvedLanguage, c).toUpperCase()
              )
              .filter((countryName) =>
                sanitizeCountryName(countryName).includes(
                  sanitizeCountryName(value)
                )
              )
              .slice(0, 8) // Limitar a 8 sugerencias
          )
        }
        onSuggestionsClearRequested={() => setSuggestions([])}
        getSuggestionValue={(suggestion) => suggestion}
        renderSuggestion={(suggestion, { isHighlighted }) => (
          <div
            className={`px-4 py-3 cursor-pointer transition-colors duration-150 flex items-center gap-3 ${
              isHighlighted
                ? "bg-chile-blue/10 dark:bg-chile-blue/20"
                : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ${
                isHighlighted ? "text-chile-blue" : "text-slate-400"
              }`}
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
            <span
              className={`font-medium ${
                isHighlighted
                  ? "text-chile-blue dark:text-blue-400"
                  : "text-slate-700 dark:text-slate-200"
              }`}
            >
              {suggestion}
            </span>
          </div>
        )}
        containerProps={{
          className: "relative",
        }}
        inputProps={{
          ref: inputRef,
          className:
            "input pl-12 pr-4 text-lg font-medium uppercase tracking-wide",
          placeholder: t("placeholder"),
          value: currentGuess,
          onChange: (_e, { newValue }) => setCurrentGuess(newValue),
          autoComplete: "off",
          autoCorrect: "off",
          autoCapitalize: "characters",
          spellCheck: false,
        }}
        renderSuggestionsContainer={({ containerProps, children }) => (
          <div
            {...containerProps}
            className={`${containerProps.className} absolute z-50 w-full bottom-full mb-2 rounded-xl shadow-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden max-h-80 overflow-y-auto`}
          >
            {children}
          </div>
        )}
        highlightFirstSuggestion={true}
      />
    </div>
  );
}
