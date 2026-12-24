interface Props {
  text?: string; // the normalized text to analyze
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const calculateUniformChiSquare = (text: string): number => {
  const counts: Record<string, number> = {};
  let validLength = 0;

  // Poprawne zliczanie wystąpień każdej litery A-Z
  for (const char of text.toUpperCase()) {
    if (char >= "A" && char <= "Z") {
      counts[char] = (counts[char] || 0) + 1;
      validLength++;
    }
  }

  if (validLength === 0) return 0;

  const expected = validLength / 26;

  return ALPHABET.reduce((sum, letter) => {
    const observed = counts[letter] || 0;
    const diff = observed - expected;
    return sum + (diff * diff) / expected;
  }, 0);
};

export default function ChiSquareUniform({ text = "" }: Props) {
  const chiSquareValue = calculateUniformChiSquare(text);

  return (
    < >
      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        Chi-square Uniform Distribution
      </span>

      <div className="my-3 text-2xl font-bold tabular-nums text-neutral-100">
        {chiSquareValue.toFixed(4)}
      </div>

      <p className="mt-auto border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400">
        Measures the deviation between observed and expected character
        frequencies. Higher values indicate a greater discrepancy from the
        assumed distribution.
      </p>
    </>
  );
}
