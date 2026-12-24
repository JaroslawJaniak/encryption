import { useState, useEffect, useMemo } from "react";
import textSingleCharacterDataAnalyzer from "../../utils/textSingleCharacterDataAnalyzer";
import DecryptCaesarAnalyzer from "./decryptCaesarAnalyzer";

interface Props {
  text: string;
  title?: string;
  distribution: Record<string, number>;
  onDecrypt: (text: string) => void;
}

const DecryptCaesar = ({ text, distribution, onDecrypt }: Props) => {
  const [shift, setShift] = useState(0);
  const decryptCaesar = (text: string, shift: number): string => {
    const normalizedShift = ((shift % 26) + 26) % 26;

    const decryptedText = text.replace(/[a-zA-Z]/g, (char) => {
      const isUpper = char >= "A" && char <= "Z";
      const base = isUpper ? 65 : 97;
      const code = char.charCodeAt(0) + base;
      const encryptedCode = (code - normalizedShift) % 26;

      return String.fromCharCode(base + encryptedCode);
    });

    onDecrypt(decryptedText);

    return decryptedText;
  };

  const decryptedText = useMemo(() => {
    return decryptCaesar(text, shift);
  }, [text, shift]);

  useEffect(() => {
    onDecrypt(decryptedText);
  }, [decryptedText, onDecrypt]);

  const data = textSingleCharacterDataAnalyzer(decryptedText);

  return (
    <section className="space-y-4 rounded border border-neutral-700 bg-neutral-600 p-4 mb-2.5">
      <DecryptCaesarAnalyzer
        text={text}
        cipherText={text}
        distribution={distribution}
      ></DecryptCaesarAnalyzer>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-2">
            <button
              //onClick={() => setShift((prev) => Math.max(1, prev - 1))}
              onClick={() => setShift((prev) => prev - 1)}
              disabled={shift <= -52}
              className="flex-1 rounded  bg-neutral-800 px-4 py-2 text-sm font-semibold text-slate-400 transition hover:border-emerald-300 hover:bg-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-500"
            >
              -1
            </button>

            <span className="text-xs text-neutral-200 whitespace-nowrap">
              SHIFT: {shift}
            </span>

            <button
              //onClick={() => setShift((prev) => Math.min(52, prev + 1))}
              onClick={() => setShift((prev) => prev + 1)}
              disabled={shift >= 52}
              className="flex-1 rounded  bg-neutral-800 px-4 py-2 text-sm font-semibold text-slate-400 transition hover:border-emerald-300 hover:bg-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-500"
            >
              +1
            </button>
          </div>
        </div>

        <div className="flex h-16 w-1/4 items-center rounded-md border border-neutral-500/30 bg-neutral-950 px-4">
          <div className="flex w-full items-center justify-between gap-3">
            <span className="text-xs text-neutral-200">Total characters</span>
            <div className="text-xl font-bold tabular-nums text-neutral-400">
              {decryptedText.length.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <textarea
        value={decryptedText}
        readOnly
        placeholder="Encrypted text from CaesarCipher"
        rows={4}
        className="w-full resize-y border border-neutral-700 bg-neutral-900 p-4 font-mono text-sm leading-relaxed text-neutral-300 outline-none focus:border-neutral-500"
      />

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

export default DecryptCaesar;
