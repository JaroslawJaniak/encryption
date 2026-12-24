type ScoringMetric = "chiSquare" | "klDivergence";

interface CaesarCandidate {
  shift: number; // Przesunięcie (klucz 0-25, gdzie 3 oznacza A -> D)
  keyLetter: string; // Odpowiadająca litera klucza ('A' - 'Z')
  chiSquare: number; // Wynik testu Chi-Square względem j. angielskiego
  klDivergence: number; // Dywergencja KL względem j. angielskiego (w bitach)
  decryptedPreview: string; // Podgląd odszyfrowanego tekstu (pierwsze 80 znaków)
}

interface Props {
  text: string;
  cipherText: string;
  title?: string;

  distribution: Record<string, number>;
  onDecrypt?: (text: string) => void;
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const DecryptCaesarAnalyzer = ({
  //text,
  cipherText,
  distribution,
}: Props) => {
  const decryptCaesar = (text: string, shift: number): string => {
    const normalizedShift = ((shift % 26) + 26) % 26;

    return text.replace(/[a-zA-Z]/g, (char) => {
      const isUpper = char >= "A" && char <= "Z";
      const base = isUpper ? 65 : 97;
      const code = char.charCodeAt(0) - base;
      const decryptedCode = (code - normalizedShift + 26) % 26;

      return String.fromCharCode(base + decryptedCode);
    });
  };

  // const decryptedText = useMemo(() => {
  //   return decryptCaesar(text, shift);
  // }, [text, shift]);

  const EXPECTED_PROBS: number[] = ALPHABET.split("").map(
    (char) => distribution[char],
  );

  const crackCaesarCipher = (
    ciphertext: string,
    sortBy: ScoringMetric = "chiSquare",
    previewLength = 80,
  ): CaesarCandidate[] => {
    // 1. Jednorazowe zliczenie wystąpień liter A-Z w szyfrogramie
    const cipherCounts = new Array<number>(26).fill(0);
    let validLength = 0;

    for (let i = 0; i < ciphertext.length; i++) {
      const code = ciphertext.toUpperCase().charCodeAt(i) - 65;
      if (code >= 0 && code < 26) {
        cipherCounts[code]++;
        validLength++;
      }
    }

    if (validLength === 0) return [];

    const candidates: CaesarCandidate[] = [];

    // 2. Testujemy każde możliwe przesunięcie (shift: 0..25)
    for (let shift = 0; shift < 26; shift++) {
      let chiSquare = 0;
      let klDivergence = 0;

      for (let plainIdx = 0; plainIdx < 26; plainIdx++) {
        // Jeśli klucz to `shift`, to litera jawna `plainIdx` została zaszyfrowana jako `(plainIdx + shift) % 26`
        const cipherIdx = (plainIdx + shift) % 26;
        const observed = cipherCounts[cipherIdx];
        const qProb = EXPECTED_PROBS[plainIdx];
        const expected = qProb * validLength;

        // Obliczenie składowej Chi-Square
        const diff = observed - expected;
        chiSquare += (diff * diff) / expected;

        // Obliczenie składowej KL Divergence (tylko dla observed > 0)
        if (observed > 0 && qProb > 0) {
          const pProb = observed / validLength;
          klDivergence += pProb * Math.log2(pProb / qProb);
        }
      }

      candidates.push({
        shift,
        keyLetter: ALPHABET[shift],
        chiSquare,
        klDivergence,
        decryptedPreview: decryptCaesar(
          ciphertext.slice(0, previewLength),
          shift,
        ),
      });
    }

    candidates.sort((a, b) =>
      sortBy === "chiSquare"
        ? a.chiSquare - b.chiSquare
        : a.klDivergence - b.klDivergence,
    );

    return candidates;
  };

  return (
    <section>
      <div className="overflow-x-auto border border-neutral-800 overflow-y-auto max-h-[300px]">
        <table className="w-full border-collapse text-left text-xs text-neutral-300">
          <thead className="sticky top-0 bg-neutral-950 text-neutral-400">
            <tr>
              <th className="border-b border-neutral-700 px-3 py-2">Shift</th>
              <th className="border-b border-neutral-700 px-3 py-2">Key</th>
              <th className="border-b border-neutral-700 px-3 py-2">
                Chi-square
              </th>
              <th className="border-b border-neutral-700 px-3 py-2">
                KL divergence
              </th>
              <th className="border-b border-neutral-700 px-3 py-2">Preview</th>
            </tr>
          </thead>
          <tbody>
            {crackCaesarCipher(cipherText, "chiSquare", 80).map((candidate) => (
              <tr
                key={candidate.shift}
                className="border-b border-neutral-800 hover:bg-neutral-700"
              >
                <td className="px-3 py-2 tabular-nums">{candidate.shift}</td>
                <td className="px-3 py-2 font-bold">{candidate.keyLetter}</td>
                <td className="px-3 py-2 tabular-nums">
                  {candidate.chiSquare.toFixed(3)}
                </td>
                <td className="px-3 py-2 tabular-nums">
                  {candidate.klDivergence.toFixed(3)}
                </td>
                <td className="max-w-md truncate px-3 py-2 font-mono">
                  {candidate.decryptedPreview}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DecryptCaesarAnalyzer;
