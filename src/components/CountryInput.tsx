import { useCallback, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { getCountryName, sanitizeCountryName } from "../domain/countries";
import { countries } from "../domain/countries.position";
import { Autocomplete } from "./Autocomplete";

interface CountryInputProps {
  inputRef: RefObject<HTMLInputElement | null>;
  currentGuess: string;
  setCurrentGuess: (guess: string) => void;
}

export function CountryInput({
  inputRef,
  currentGuess,
  setCurrentGuess,
}: CountryInputProps) {
  const { t, i18n } = useTranslation();

  const getSuggestions = useCallback(
    (value: string) => {
      const lang = i18n.resolvedLanguage ?? "es";
      return countries
        .map((c) => getCountryName(lang, c).toUpperCase())
        .filter((countryName) =>
          sanitizeCountryName(countryName).includes(sanitizeCountryName(value))
        )
        .slice(0, 8);
    },
    [i18n.resolvedLanguage]
  );

  return (
    <div className="relative">
      <Autocomplete
        inputRef={inputRef}
        value={currentGuess}
        onChange={setCurrentGuess}
        getSuggestions={getSuggestions}
        placeholder={t("placeholder")}
      />
    </div>
  );
}
