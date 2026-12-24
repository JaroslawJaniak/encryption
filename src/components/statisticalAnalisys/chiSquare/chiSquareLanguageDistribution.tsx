import { analyzeChiSquareLanguageDistribution } from "@/utils/analyzeChiSquareLanguageDistribution";

interface Props {
  text?: string;
  title?: string;
  distribution: Record<string, number>;
}

export default function ChiSquareLanguageDistribution({title, text, distribution }: Props) {
  

  // const analyzeChiSquareLanguageDistribution = (text: string, distribution: Record<string, number>) => {
  //   const counts: Record<string, number> = {};
  //   let validLength = 0;

    
  //   // 1. Zliczamy litery tylko RAZ i ignorujemy znaki spoza A-Z
  //   for (const char of text.toUpperCase()) {
  //      if (char>= "A" && char<= "Z") { // Check if the character is in the distribution) {
  //       counts[char] = (counts[char] || 0) + 1;
  //       validLength++;
  //     }
  //   }

  //   // Zabezpieczenie dla pustego tekstu (lub braku liter A-Z)
  //   if (validLength === 0) {
  //     return { perLetter: {}, totalChiSquare: 0 };
  //   }

  //   let totalChiSquare = 0;

  //   // 2. Liczymy statystyki dla każdej z 26 liter
  //   const perLetter = Object.fromEntries(
  //     Object.entries(distribution).map(([letter, prob]) => {
  //        console.log("counts[letter]:", counts[letter], letter);
  //       const observed = counts[letter] || 0;
  //       console.log("observed:", observed);
  //       const expected = prob * validLength;
  //       console.log("expected:", expected);
  //       const difference = observed - expected;
  //       const squaredDifference = difference * difference;
  //       const chiSquare = squaredDifference / expected;

  //       totalChiSquare += chiSquare;

  //       return [
  //         letter,
  //         {
  //           observed,
  //           expected,
  //           difference,
  //           squaredDifference,
  //           chiSquare,
  //         } satisfies LetterChiSquareStats,
  //       ];
  //     }),
  //   );

  //   return {
  //     perLetter, // Szczegóły dla każdej litery (różnica, kwadrat, cząstkowe chi2)
  //     totalChiSquare, // Suma wszystkich wartości cząstkowych (do porównania z wzorcem)
  //   };
  // };

  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        {title}
      </span>

      <div className="my-3 text-2xl font-bold tabular-nums text-neutral-100">
        {analyzeChiSquareLanguageDistribution(text || "", distribution).totalChiSquare.toFixed(5)}
      </div>

      <p className="mt-auto border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400">
       {`N = ${text?.length || 0}`}
      </p>

      {/* <div>
        {Object.entries(analyzeChiSquareEnglish(text || "", distribution).perLetter)
          .map(([letter, stats]) => `${letter}: ${stats.chiSquare.toFixed(5)}`)
          .join(", ")}
      </div> */}

      
    </div>
  );
}
