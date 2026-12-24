import { useEffect, useMemo, useState } from "react";

interface Props {
  text: string;
  title: string;
}

const TrigramAnalisys = ({ title, text }: Props) => {
  // const trigramCount: Record<string, number> = {};
  // for (let i = 0; i < text.length - 2; i++) {
  //   const trigram = text.slice(i, i + 3);
  //   trigramCount[trigram] = (trigramCount[trigram] || 0) + 1;
  // }

  // const sortTrigramsByFrequency = () => {
  //   const sortedTrigrams = Object.entries(trigramCount).sort(
  //     (a, b) => b[1] - a[1],
  //   );
  //   const sortedTrigramCount: Record<string, number> = {};
  //   for (const [trigram, count] of sortedTrigrams) {
  //     sortedTrigramCount[trigram] = count;
  //   }

  //   return sortedTrigramCount;
  // };

  useEffect(() => {
    console.log("BigramAnalisys text:", text);
  }, [text]);

  const [displayLimit, setDisplayLimit] = useState(100);

  const trigramCount = useMemo(() => {
    const counts: Record<string, number> = {};
    for (let i = 0; i < text.length - 2; i++) {
      const trigram = text.slice(i, i + 3);
      counts[trigram] = (counts[trigram] || 0) + 1;
    }
    return counts;
  }, [text]);

  const sortedTrigrams = useMemo(
    () => Object.entries(trigramCount).sort((a, b) => b[1] - a[1]),
    [trigramCount],
  );

  const displayedTrigrams = sortedTrigrams.slice(0, displayLimit);

  return (
    <section className="space-y-4 rounded border border-neutral-700 bg-neutral-600 p-4 mb-2.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-neutral-100">{title}</h3>
        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200 w-full">
              Display Limit
            </span>{" "}
            <select
              value={displayLimit}
              onChange={(e) => setDisplayLimit(Number(e.target.value))}
              className="w-full bg-neutral-950 text-neutral-200 focus:outline-none h-3.5"
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={250}>250</option>
              <option value={500}>500</option>
            </select>
          </div>
        </div>
        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200">Total trigrams</span>
            <div className="text-xl font-bold tabular-nums text-neutral-400">
              {Object.keys(trigramCount).length.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto border border-neutral-800 overflow-y-auto max-h-75">
        <table className="w-full border-collapse text-sm bg-neutral-500">
          <thead className="bg-neutral-900 sticky top-0 z-10">
            <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
              <th className="px-4 py-3 text-center">Trigram</th>
              <th className="px-4 py-3 text-center">Count</th>
              <th className="px-4 py-3 text-right">Frequency</th>
            </tr>
          </thead>

          <tbody>
            {displayedTrigrams.map(([trigram, count]) => (
              <tr
                key={trigram}
                className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
              >
                <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                  {trigram}
                </td>
                <td className="px-4 py-3 font-mono  text-center text-neutral-300">
                  {count}
                </td>

                <td className="px-4 py-3 text-right">
                  <span className="font-mono font-semibold tabular-nums text-amber-400">
                    {(
                      (count /
                        Object.values(trigramCount).reduce(
                          (a, b) => a + b,
                          0,
                        )) *
                      100
                    ).toFixed(2)}
                    %
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default TrigramAnalisys;
