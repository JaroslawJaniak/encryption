interface Props {
  text?: string;
  title?: string;
  totalChars: number;
  alphabetSize: number;
  textCount: Record<string, number>;
  alphabet?: string[];
}

export default function chiSquareEng({
  
  totalChars,
  alphabetSize,
  textCount,
}: Props) {
  // Chi-square (English language)

  const stdEnglishLetterFrequency: Record<string, number> = {
    A: 0.08167,
    B: 0.01492,
    C: 0.02782,
    D: 0.04253,
    E: 0.12702,
    F: 0.02228,
    G: 0.02015,
    H: 0.06094,
    I: 0.06966,
    J: 0.00153,
    K: 0.00772,
    L: 0.04025,
    M: 0.02406,
    N: 0.06749,
    O: 0.07507,
    P: 0.01929,
    Q: 0.00095,
    R: 0.05987,
    S: 0.06327,
    T: 0.09056,
    U: 0.02758,
    V: 0.00978,
    W: 0.0236,
    X: 0.0015,
    Y: 0.01974,
    Z: 0.00074,
  };

  const textNormalized = Object.entries(textCount).reduce((acc, [char, count]) => {
    const upperChar = char.toUpperCase();
    acc[upperChar] = (acc[upperChar] || 0) + count;
    return acc;
  }, {} as Record<string, number>);

  // const dataViewNormalized = Object.entries(textNormalized).map(([char, count]) => ({
  //   char,
  //   count,
  // }));

  const calculateChiSquare = (
    dataView: { char: string; count: number }[],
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
 
  const chiSquare =
    totalChars > 0 && alphabetSize > 0
      ? calculateChiSquare(
          Object.entries(textNormalized).map(([char, count]) => ({
            char,
            count,
          })),
          stdEnglishLetterFrequency,
        )
      : 0;

      

  return (
    <div className="flex flex-col border border-neutral-700 bg-neutral-950 p-4">
      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        Chi-square English Language Distribution VVV
      </span>

      <div className="my-3 text-2xl font-bold tabular-nums text-neutral-100">
        {chiSquare.toFixed(4)}
      </div>

      <p className="mt-auto border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400">
        Measures the deviation between observed and expected character
        frequencies. Higher values indicate a greater discrepancy from the
        assumed distribution.
      </p>
    </div>
  );
}
