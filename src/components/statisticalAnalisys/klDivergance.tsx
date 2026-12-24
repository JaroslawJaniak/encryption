interface Props {
  title?: string;
  text?: string; // the normalized text to analyze
  distribution: Record<string, number>;
}

const calculateCharCounts = (text: string): Record<string, number> => {
  const counts: Record<string, number> = {};
  for (const char of text.toUpperCase()) {
    if (char >= "A" && char <= "Z") {
      counts[char] = (counts[char] || 0) + 1;
    }
  }
  return counts;
};

const calculateKLDivergence = (
  counts: Record<string, number>,
  validLength: number,
  referenceDistribution: Record<string, number>,
): number => {
  if (validLength === 0) return 0;

  let klDivergence = 0;

  for (const [letter, qProb] of Object.entries(referenceDistribution)) {
    const count = counts[letter] || 0;
    if (count === 0) continue; // 0 * log2(0) = 0

    const pProb = count / validLength;
    if (qProb > 0) {
      klDivergence += pProb * Math.log2(pProb / qProb);
    }
  }
  return klDivergence;
};

export default function KlDivergance({
  title,
  text = "",
  distribution,
}: Props) {
  const klDivergenceValue = calculateKLDivergence(
    calculateCharCounts(text),
    text.length,
    distribution,
  );

  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        {title || "Kullback-Leibler Divergence"}
      </span>

      <div className="my-3 text-2xl font-bold tabular-nums text-neutral-100">
        {klDivergenceValue.toFixed(6)}
      </div>

      <p className="mt-auto border-t border-neutral-800 pt-3 text-xs leading-relaxed text-neutral-400">
        Measures the divergence between the observed character distribution and
        a uniform distribution. Higher values indicate greater divergence from
        the expected distribution.
      </p>
    </div>
  );
}
