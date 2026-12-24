import textSingleCharacterDataAnalyzer from "../../utils/textSingleCharacterDataAnalyzer";

interface Props {
  text: string;
  title: string;
  distribution?: Record<string, number>;
}

const CharacterAnalisys = ({ title, text }: Props) => {
  const data = textSingleCharacterDataAnalyzer(text);

  return (
    <section className="space-y-4 rounded border border-neutral-700 bg-neutral-600 p-4 mb-2.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-neutral-100">{title}</h3>

        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200">Total characters</span>
            <div className="text-xl font-bold tabular-nums text-neutral-400">
              {text.length.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto border border-neutral-800 overflow-y-auto max-h-[300px]">
        <table className="w-full border-collapse text-sm bg-neutral-500">
          <thead className="bg-neutral-900 sticky top-0 z-10">
            <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
              <th className="px-4 py-3 text-center">Character</th>
              <th className="px-4 py-3 text-center">UTF-16 code unit</th>
              <th className="px-4 py-3 text-center">Count</th>
              <th className="px-4 py-3 text-right">Frequency</th>
            </tr>
          </thead>

          <tbody>
            {data?.map(([charCode, data]) => (
              <tr
                key={charCode}
                className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
              >
                <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                  {data.character.charCodeAt(0) === 10 ? "\\n" : data.character}
                </td>
                <td className="px-4 py-3 font-mono  text-center text-neutral-300">
                  {data.character.charCodeAt(0)}
                </td>

                <td className="px-4 py-3 text-center tabular-nums text-neutral-300 font-semibold">
                  {data.count}
                </td>

                <td className="px-4 py-3 text-right">
                  <span className="font-mono font-semibold tabular-nums text-amber-400">
                    {data.freq.toFixed(2)}
                  </span>
                  <span className="font-mono font-semibold ml-2 text-xs text-neutral-400">
                    / {(data.freq * 100).toFixed(1)}%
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

export default CharacterAnalisys;
