import { useMemo, useState } from "react";

interface Props {
  text: string;
  title: string;
}

interface NgramData {
  ngram: string;
  count: number;
  frequency: number;
  positions: number[];
  intervals: number[];
}

const NgramAnalysis = ({ text }: Props) => {
  const [displayLimit, setDisplayLimit] = useState(10);
  const [ngramLimit, setNgramLimit] = useState(3);

  // Generowanie n-gramów
  const ngramCount = useMemo(() => {
    const counts: Record<string, number> = {};

    for (let i = 0; i <= text.length - ngramLimit; i++) {
      const ngram = text.slice(i, i + ngramLimit);

      counts[ngram] = (counts[ngram] || 0) + 1;
    }

    return counts;
  }, [text, ngramLimit]);

  // Sortowanie n-gramów
  const sortedNgrams = useMemo(
    () => Object.entries(ngramCount).sort((a, b) => b[1] - a[1]),
    [ngramCount],
  );

  // Ograniczenie liczby renderowanych elementów
  const displayedNgrams = sortedNgrams.slice(0, displayLimit);

  // Całkowita liczba wystąpień n-gramów
  const totalNgrams =
    text.length >= ngramLimit ? text.length - ngramLimit + 1 : 0;

  const calculateIntervals = (positions: number[]) => {
    return positions
      .slice(1)
      .map((position, index) => position - positions[index]);
  };

  return (
    <section className="space-y-4 rounded border border-neutral-700 bg-neutral-600 p-4 mb-2.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-neutral-100">
          {ngramLimit}-gram Analysis
        </h3>

        {/* Ngram Limit */}
        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-2">
            <button
              onClick={() => setNgramLimit((prev) => Math.max(2, prev - 1))}
              disabled={ngramLimit <= 2}
              className="flex-1 rounded  bg-neutral-800 px-4 py-2 text-sm font-semibold text-slate-400 transition hover:border-emerald-300 hover:bg-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-500"
            >
              -1
            </button>

            <span className="text-xs text-neutral-200 whitespace-nowrap">
              N-gram limit: {ngramLimit}
            </span>

            <button
              onClick={() => setNgramLimit((prev) => Math.min(12, prev + 1))}
              disabled={ngramLimit >= 12}
              className="flex-1 rounded  bg-neutral-800 px-4 py-2 text-sm font-semibold text-slate-400 transition hover:border-emerald-300 hover:bg-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-500"
            >
              +1
            </button>

            
          </div>
        </div>

        {/* Display Limit */}
        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200 whitespace-nowrap">
              Display Limit
            </span>

            <select
              value={displayLimit}
              onChange={(e) => setDisplayLimit(Number(e.target.value))}
              className="h-9 w-full bg-neutral-950 px-2 text-sm text-neutral-200 outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={250}>250</option>
              <option value={500}>500</option>
            </select>
          </div>
        </div>

        {/* Total Ngrams */}
        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200 whitespace-nowrap">
              Unique {ngramLimit}-grams
            </span>

            <div className="text-xl font-bold tabular-nums text-neutral-400">
              {Object.keys(ngramCount).length.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-neutral-800 overflow-y-auto max-h-75">
        <table className="w-full border-collapse text-sm bg-neutral-500">
          <thead className="bg-neutral-900 sticky top-0 z-10">
            <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
              <th className="px-4 py-3 text-center">{ngramLimit}-gram</th>
              <th className="px-4 py-3 text-center">Count</th>
              <th className="px-4 py-3 text-center">Positions</th>
              <th className="px-4 py-3 text-center">Intervals</th>
              <th className="px-4 py-3 text-right">Frequency</th>
            </tr>
          </thead>

          <tbody>
            {displayedNgrams.map(([ngram, count]) => {
              const positions = Array.from(
                { length: totalNgrams },
                (_, index) => index,
              ).filter(
                (index) => text.slice(index, index + ngramLimit) === ngram,
              );
              const ngramData: NgramData = {
                ngram,
                count,
                frequency: totalNgrams > 0 ? (count / totalNgrams) * 100 : 0,
                positions,
                intervals: calculateIntervals(positions),
              };

              return (
                <tr
                  key={ngram}
                  className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
                >
                  <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                    {ngram}
                  </td>

                  <td className="px-4 py-3 font-mono text-center text-neutral-300">
                    {count}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <span className="font-mono font-semibold tabular-nums text-amber-400">
                      [{ngramData.positions.join(", ")}]
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="font-mono font-semibold tabular-nums text-cyan-400">
                      [{ngramData.intervals.join(", ")}]
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-mono font-semibold tabular-nums text-violet-400">
                      {ngramData.frequency.toFixed(2)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default NgramAnalysis;
