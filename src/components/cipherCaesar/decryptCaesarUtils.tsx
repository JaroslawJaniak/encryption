export type ScoringMetric = "chiSquare" | "klDivergence";

export interface CaesarCandidate {
  shift: number; // Przesunięcie (klucz 0-25, gdzie 3 oznacza A -> D)
  keyLetter: string; // Odpowiadająca litera klucza ('A' - 'Z')
  chiSquare: number; // Wynik testu Chi-Square względem j. angielskiego
  klDivergence: number; // Dywergencja KL względem j. angielskiego (w bitach)
  decryptedPreview: string; // Podgląd odszyfrowanego tekstu (pierwsze 80 znaków)
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const STD_ENGLISH_FREQ: Record<string, number> = {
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

// Tablica prawdopodobieństw referencyjnych Q(0..25) dla szybkiego dostępu po indeksie
const EXPECTED_PROBS: number[] = ALPHABET.split("").map(
  (char) => STD_ENGLISH_FREQ[char],
);

/**
 * Odszyfrowuje tekst o zadane przesunięcie (zachowując spacje i interpunkcję)
 */
export const decryptCaesar = (text: string, shift: number): string => {
  const normalizedShift = ((shift % 26) + 26) % 26;

  return text.replace(/[a-zA-Z]/g, (char) => {
    const isUpper = char >= "A" && char <= "Z";
    const base = isUpper ? 65 : 97;
    const code = char.charCodeAt(0) - base;
    const decryptedCode = (code - normalizedShift + 26) % 26;
    return String.fromCharCode(base + decryptedCode);
  });
};

/**
 * Zwraca ranking wszystkich 26 przesunięć posortowany od najbardziej prawdopodobnego (najniższy błąd)
 */
export const crackCaesarCipher = (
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

  // 3. Sortowanie rosnąco (najmniejsza wartość = najlepsze dopasowanie do języka)
  return candidates.sort((a, b) => a[sortBy] - b[sortBy]);
};
