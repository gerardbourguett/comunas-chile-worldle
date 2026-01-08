import { Guess } from "../domain/guess";
import { GuessRow } from "./GuessRow";
import React from "react";
import { SettingsData } from "../hooks/useSettings";

interface GuessesProps {
  rowCount: number;
  guesses: Guess[];
  settingsData: SettingsData;
  countryInputRef?: React.RefObject<HTMLInputElement>;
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
