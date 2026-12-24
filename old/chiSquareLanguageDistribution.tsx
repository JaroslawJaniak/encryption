interface Props {
  text?: string;
  title?: string;
  distribution: Record<string, number>;
}

interface LetterChiSquareStats {
  observed: number;
  expected: number;
  difference: number;
  squaredDifference: number;
  chiSquare: number;
}

export default function ChiSquareLanguageDistribution({title, text, distribution }: Props) {
  // Chi-square (English language)


  // const normalizedTextRecordsFromString = (
  //   text: string,
  // ): Record<string, number> => {
  //   const normalizedTextObject: Record<string, number> = {};
  //   for (const char of text) {
  //     const upperChar = char.toUpperCase();
  //     normalizedTextObject[upperChar] =
  //       (normalizedTextObject[upperChar] || 0) + 1;
  //   }
  //   return normalizedTextObject;
  // };

  const analyzeChiSquareEnglish = (text: string, languageDistribution: Record<string, number>) => {
    const counts: Record<string, number> = {};
    let validLength = 0;

    // 1. Zliczamy litery tylko RAZ i ignorujemy znaki spoza A-Z
    for (const char of text.toUpperCase()) {
      if (char >= "A" && char <= "Z") {
        counts[char] = (counts[char] || 0) + 1;
        validLength++;
      }
    }

    // Zabezpieczenie dla pustego tekstu (lub braku liter A-Z)
    if (validLength === 0) {
      return { perLetter: {}, totalChiSquare: 0 };
    }

    let totalChiSquare = 0;

    // 2. Liczymy statystyki dla każdej z 26 liter
    const perLetter = Object.fromEntries(
      Object.entries(distribution).map(([letter, prob]) => {
        const observed = counts[letter] || 0;
        const expected = prob * validLength;
        const difference = observed - expected;
        const squaredDifference = difference * difference;
        const chiSquare = squaredDifference / expected;

        totalChiSquare += chiSquare;

        return [
          letter,
          {
            observed,
            expected,
            difference,
            squaredDifference,
            chiSquare,
          } satisfies LetterChiSquareStats,
        ];
      }),
    );

    return {
      perLetter, // Szczegóły dla każdej litery (różnica, kwadrat, cząstkowe chi2)
      totalChiSquare, // Suma wszystkich wartości cząstkowych (do porównania z wzorcem)
    };
  };

  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        {title}
      </span>

      <div className="my-3 text-2xl font-bold tabular-nums text-neutral-100">
        {analyzeChiSquareEnglish(text || "", distribution).totalChiSquare.toFixed(5)}
      </div>

      {/* <div>
        {Object.entries(analyzeChiSquareEnglish(text || "").perLetter)
          .map(([letter, stats]) => `${letter}: ${stats.chiSquare.toFixed(5)}`)
          .join(", ")}
      </div> */}

      <p className="mt-auto border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400">
        Measures the deviation between observed and expected character
        frequencies. Higher values indicate a greater discrepancy from the
        assumed distribution.
      </p>
    </div>
  );
}
