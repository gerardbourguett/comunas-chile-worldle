import type { Guess } from "../domain/guess";
import { GuessRow } from "./GuessRow";
import type { RefObject } from "react";
import type { SettingsData } from "../hooks/useSettings";

interface GuessesProps {
  rowCount: number;
  guesses: Guess[];
  settingsData: SettingsData;
  countryInputRef?: RefObject<HTMLInputElement | null>;
}

export function Guesses({
  rowCount,
  guesses,
  settingsData,
  countryInputRef,
}: GuessesProps) {
  return (
    <div className="space-y-2">
      {Array.from(Array(rowCount).keys()).map((index) => (
        <GuessRow
          key={index}
          guess={guesses[index]}
          settingsData={settingsData}
          countryInputRef={countryInputRef}
        />
      ))}
    </div>
  );
}
