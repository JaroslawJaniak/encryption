import { useEffect, useMemo } from "react";

interface Props {
  text: string;
  title: string;
}

interface CharData {
  char: string;
  count: number;
}

const SatisticalAnalysis = ({ title, text }: Props) => {
  useEffect(() => {
    console.log("StatisticalAnalysis text:", text);
  }, [text]);

  const textCount = useMemo(() => {
    const counts: Record<string, number> = {}; // Initialize an empty object to store character counts
    for (let i = 0; i < text.length; i++) {
      counts[text[i]] = (counts[text[i]] || 0) + 1;
    }
    return counts; // Count the occurrences of each character in the text
  }, [text]); // Memoize the character count to avoid recalculating on every render

  const calculateChiSquare = (
    dataView: CharData[],
    expectedFrequency: Record<string, number>,
  ): number => {
    const total = dataView.reduce((sum, item) => sum + item.count, 0);

    if (total === 0) return 0;

    return dataView.reduce((chiSquare, item) => {
      const expectedProbability = expectedFrequency[item.char];

      if (expectedProbability === undefined || expectedProbability <= 0) {
        return chiSquare;
      }

      const observed = item.count;
      const expected = total * expectedProbability;

      return chiSquare + Math.pow(observed - expected, 2) / expected;
    }, 0);
  };

  return (
    <section className="space-y-4 rounded border border-neutral-700 bg-neutral-600 p-4 mb-2.5">
      <div className="">
        <h3 className="text-lg font-semibold text-neutral-100">{title}</h3>
        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200 w-full">Entropy</span>
            <div className="text-xl font-bold tabular-nums text-neutral-400">
              {Object.values(textCount)
                .reduce((entropy, count) => {
                  const probability =
                    count / Object.values(textCount).reduce((a, b) => a + b, 0);
                  return entropy - probability * Math.log2(probability);
                }, 0)
                .toFixed(4)}
            </div>
          </div>
        </div>
        <div className="flex h-16 items-center ">
          <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
            <div className="flex w-full items-center justify-between gap-3">
              <span className="text-xs text-neutral-200">
                Index of Coincidence
              </span>
              <div className="text-xl font-bold tabular-nums text-neutral-400">
                {(
                  Object.values(textCount).reduce(
                    (sum, count) => sum + count * (count - 1),
                    0,
                  ) /
                  (text.length * (text.length - 1))
                ).toFixed(4)}
              </div>
            </div>
            <span className="text-xs text-neutral-400 ml-2">
              The Index of Coincidence (IC) is a statistical measure that
              quantifies the likelihood of two randomly selected letters from
              the text being the same. It is calculated by summing the products
              of each character's frequency and its frequency minus one, divided
              by the total number of characters in the text multiplied by one
              less than that total. A higher IC value suggests a greater
              likelihood of repeated characters, which can indicate patterns or
              non-randomness in the text.
            </span>
          </div>
        </div>

        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200">Kullback-Leibler</span>
            <div className="text-xl font-bold tabular-nums text-neutral-400">
              {Object.entries(textCount)
                .reduce((kl, [_char, count]) => {
                  const probability = count / text.length;
                  const expectedProbability = 1 / Object.keys(textCount).length;
                  return (
                    kl +
                    probability * Math.log2(probability / expectedProbability)
                  );
                }, 0)
                .toFixed(4)}
            </div>
          </div>
        </div>
        <div className="flex h-16 items-center ">
          <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
            <div className="flex w-full items-center justify-between gap-3">
              <span className="text-xs text-neutral-200">chi-square</span>
              <div className="text-xl font-bold tabular-nums text-neutral-400">
                {calculateChiSquare(
                  Object.entries(textCount).map(([char, count]) => ({
                    char,
                    count,
                  })),
                  Object.fromEntries(
                    Object.keys(textCount).map((char) => [
                      char,
                      1 / Object.keys(textCount).length,
                    ]),
                  ),
                ).toFixed(4)}
              </div>
            </div>
          </div>
          <span className="text-xs text-neutral-400 ml-2">
            {" "}
            Uniform Distribution (Equal Letter Counts). Chi-square test compares
            the observed character frequencies in the text with the expected
            frequencies based on a uniform distribution. A higher chi-square
            value indicates a greater deviation from the expected distribution,
            suggesting that the text may not be random.
          </span>
        </div>
      </div>

      <div className="overflow-x-auto border border-neutral-800 overflow-y-auto max-h-75"></div>
    </section>
  );
};

export default SatisticalAnalysis;
