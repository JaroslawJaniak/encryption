type singleCharacterData = {
  // Define the CharData type for single character data for example: { char: 'A', count: 5, freq: 0.1 }
  character: string;
  count: number;
  freq: number;
};

type TextSingleCharacterDataContainer = {
  [key: number]: singleCharacterData; // Define the TextSingleCharacterDataContainer type for storing character data with charCode as key and singleCharacterData as value for example: { 65: { char: 'A', count: 5, freq: 0.1 }, 66: { char: 'B', count: 3, freq: 0.06 } }
};

export default  function textSingleCharacterDataAnalyzer(
  text: string,
): [string, singleCharacterData][] {
  const characterDataContainer: TextSingleCharacterDataContainer = {}; // Object to store character data

  for (let i = 0; i < text.length; i++) {
    const characterCode = text.charCodeAt(i);
    const char = text[i];

    if (!characterDataContainer[characterCode]) {
      characterDataContainer[characterCode] = {
        // Initialize the character data if it doesn't exist
        character: char,
        count: 0,
        freq: 0,
      };
    }

    characterDataContainer[characterCode].count++; // Increment the count for the character
  }

  // Obliczenie częstotliwości występowania
  for (const key in characterDataContainer) {
    characterDataContainer[key].freq =
      characterDataContainer[key].count / text.length;
  }

  //sortowanie według częstotliwości malejąco
  const sortedEntries = Object.entries(characterDataContainer).sort(
    (a, b) => b[1].freq - a[1].freq,
  );

  return sortedEntries as [string, singleCharacterData][]; // Return the sorted entries as an array of tuples
}
