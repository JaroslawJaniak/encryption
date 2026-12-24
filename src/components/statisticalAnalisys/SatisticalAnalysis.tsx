import { useEffect, useMemo } from "react";
import ChiSquareUniform from "./chiSquare/chiSquareUniform";

import ChiSquareLanguageDistribution from "./chiSquare/chiSquareLanguageDistribution";
import KlDivergance from "./klDivergance";

interface Props {
  title: string;
  text: string;
  language: string;
  distributions: Record<string, Record<string, number>>;
}

const SatisticalAnalysis = ({ title, text, language, distributions }: Props) => {
  useEffect(() => {
    console.log("StatisticalAnalysis text:", text);
  }, [text]);

  

  const textCount = useMemo(() => {
    const counts: Record<string, number> = {}; // Initialize an empty object to store character counts
    for (let i = 0; i < text.length; i++) {
      counts[text[i]] = (counts[text[i]] || 0) + 1; // Increment the count for the character at index i
    }
    return counts; // Count the occurrences of each character in the text
  }, [text]); // Memoize the character count to avoid recalculating on every render

  const charCounts = Object.values(textCount);
  const totalChars = charCounts.reduce((sum, count) => sum + count, 0);

  // Shannon Entropy
  const entropy =
    totalChars > 0
      ? charCounts.reduce((result, count) => {
          if (count === 0) return result;

          const probability = count / totalChars;
          return result - probability * Math.log2(probability);
        }, 0)
      : 0;

  // Index of Coincidence
  const indexOfCoincidence =
    totalChars > 1
      ? charCounts.reduce((sum, count) => sum + count * (count - 1), 0) /
        (totalChars * (totalChars - 1))
      : 0;

  return (
    <section className="space-y-5 border border-neutral-700 bg-neutral-900 p-4 mb-2.5">
      {/* Header */}
      <header className="border-b border-neutral-700 pb-3">
        <h3 className="text-lg font-semibold text-neutral-100">{title}</h3>
        <p className="mt-1 text-xs text-neutral-400">
          Statistical characteristics of the analyzed text
        </p>
      </header>

      {/* Statistical Metrics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Entropy */}
        <div className="flex flex-col border border-neutral-700 bg-neutral-950 p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Shannon Entropy
          </span>
          <div className="my-3 text-2xl font-bold tabular-nums text-neutral-100">
            {entropy.toFixed(6)}
            <span className="ml-2 text-xs font-normal text-neutral-500">
              bits
            </span>
          </div>

          <p className="mt-auto border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400">
            Measures the average information content per character. Higher
            entropy indicates greater uncertainty in the character distribution.
          </p>
        </div>

        {/* Index of Coincidence */}
        <div className="flex flex-col border border-neutral-700 bg-neutral-950 p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Index of Coincidence
          </span>
          <div className="my-3 text-2xl font-bold tabular-nums text-neutral-100">
            {indexOfCoincidence.toFixed(6)}
          </div>

          <p className="mt-auto border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400">
            Measures the probability that two randomly selected characters from
            the text are identical. Higher values indicate a more concentrated
            character distribution.
          </p>
        </div>
        <div className="flex flex-col border border-neutral-700 bg-neutral-950 p-4">
          <ChiSquareUniform text={text} />
        </div>
        <div className="flex flex-col border border-neutral-700 bg-neutral-950 p-4">
          <KlDivergance
            title={`KL Divergence from ${language} distribution`}
            text={text}
            distribution={distributions[language]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex flex-col border border-neutral-700 bg-neutral-950 p-4">
          <ChiSquareLanguageDistribution
            title="Chi-square English Language Distribution"
            text={text}
            distribution={distributions[language]}
          />
        </div>
        <div className="flex flex-col border border-neutral-700 bg-neutral-950 p-4">
          <ChiSquareLanguageDistribution
            title="Chi-square Polish Language Distribution"
            text={text}
            distribution={distributions["polish"]}
          />
        </div>
        
      </div>
      
    </section>
  );
};

export default SatisticalAnalysis;
