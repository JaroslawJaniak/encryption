import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

type CharData = {
  char: string;
  count: number;
  freq: number;
};

type CharCount = {
  [key: number]: CharData;
};

function UploadForm() {
  const [text, settext] = useState<string>("");
  const [dataView, setDataView] = useState<[string, CharData][]>([]);

  const alfabet = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    ".",
    ",",
    ";",
    ":",
    "!",
    "?",
    '"',
    "@",
    "#",
    "$",
    "%",
    "^",
    "&",
    "*",
    "_",
    "(",
    ")",
    "[",
    "]",
    "{",
    "}",
    "\\",
    "|",
    "/",
    "<",
    ">",
    "+",
    "-",
    "=",
  ];
  const T: { [key: number]: string } = {};
  for (let i = 0; i < alfabet.length; i++) {
    T[alfabet[i].charCodeAt(0)] = alfabet[i];
  }

  // Function to analyze the text and count character occurrences
  // Returns an object where keys are character codes and values are their counts
  // Example: { 65: 3, 66: 2 } means 'A' appeared 3 times and 'B' appeared 2 times
  // This function can be used to analyze the content of the uploaded file
  // It iterates through each character in the text, gets its character code, and updates the count in the charCount object
  //{65: 3, char: 'A', count: 3, freq: 0.3}

  // function textAnalyzer(text: string): { [key: number]: number } {
  //   const charCount: { [key: number]: number } = {};
  //   for (let i = 0; i < text.length; i++) {
  //     const charCode = text.charCodeAt(i);
  //     charCount[charCode] = (charCount[charCode] || 0) + 1;
  //   }
  //   return charCount;
  // }

  function textAnalyzer(text: string): [string, CharData][] {
    const charCount: CharCount = {};

    for (let i = 0; i < text.length; i++) {
      const charCode = text.charCodeAt(i);
      const char = text[i];

      if (!charCount[charCode]) {
        charCount[charCode] = {
          char: char,
          count: 0,
          freq: 0,
        };
      }

      charCount[charCode].count++;
    }

    // Obliczenie częstotliwości występowania
    for (const key in charCount) {
      charCount[key].freq = charCount[key].count / text.length;
    }

    //sortowanie według częstotliwości malejąco
    const sortedEntries = Object.entries(charCount).sort(
      (a, b) => b[1].freq - a[1].freq,
    );

    return sortedEntries as [string, CharData][];
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      settext(reader.result as string);
      setDataView(textAnalyzer(reader.result as string));
    };

    reader.readAsText(file);
  };

  const handleTextAreaChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    settext(event.target.value);
    setDataView(textAnalyzer(event.target.value));
  };

  // const sortCharsByFrequency = (charCount: CharCount): CharCount => {
  //   const sortedEntries = Object.entries(charCount).sort(
  //     (a, b) => b[1].freq - a[1].freq,
  //   );

  //   // const sortedCharCount: CharCount = {};
  //   // sortedEntries.forEach(([key, value]) => {
  //   //   sortedCharCount[parseInt(key)] = value;
  //   // });

  //   return sortedEntries.reduce((acc: CharCount, [key, value]) => {
  //     acc[parseInt(key)] = value;
  //     return acc;
  //   }, {});
  // };

  // const sortCharsByCount = (charCount: CharCount): CharCount => {
  //   const sortedEntries = Object.entries(charCount).sort(
  //     (a, b) => b[1].count - a[1].count,
  //   );

  //   const sortedCharCount: CharCount = {};
  //   sortedEntries.forEach(([key, value]) => {
  //     sortedCharCount[parseInt(key)] = value;
  //   });

  //   return sortedCharCount;
  // };

  const sortByFrequency = () => {
    setDataView([...dataView].sort((a, b) => b[1].freq - a[1].freq));
  };

  return (
    <div className="w-full space-y-6 rounded border border-neutral-400 bg-neutral-300 p-5 text-neutral-200 shadow-xl">
      {/* File upload */}
      <section className="rounded-md border border-neutral-400 bg-neutral-200 p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xl shadow">📄</span>
          <h3 className="font-semibold text-neutral-900">Text file import</h3>
        </div>

        <input
          type="file"
          accept=".txt,text/plain"
          onChange={handleFileChange}
          className="block w-full cursor-pointer rounded-md border border-neutral-600 bg-neutral-900 text-sm text-neutral-300
        file:mr-4 file:cursor-pointer file:border-0
        file:bg-neutral-600 file:px-4 file:py-2.5
        file:font-medium file:text-white
        hover:file:bg-neutral-500"
        ></input>
      </section>

      {/* <section className="space-y-3">
        <h3 className=" pb-2 text-sm font-semibold uppercase tracking-wider text-neutral-900">
          Source text
        </h3>

        <textarea
          value={text}
          onChange={handleTextAreaChange}
          placeholder="Paste your text here or upload a .txt file"
          rows={10}
          className="w-full resize-y  border border-neutral-700 bg-neutral-200 p-4 font-mono text-sm leading-relaxed text-neutral-800 outline-none focus:border-neutral-500"
        />
        <CharacterAnalisys
          title="Character Analysis - item-1"
          text={text}
          dataView={dataView}
        />
      </section> */}

      {/* Text preview */}
      <section className="space-y-3">
        <h3 className="border-b border-neutral-700 pb-2 text-sm font-semibold uppercase tracking-wider text-neutral-900">
          Source text
        </h3>

        <textarea
          value={text}
          onChange={handleTextAreaChange}
          placeholder="Paste your text here or upload a .txt file"
          rows={10}
          className="w-full resize-y rounded-md border border-neutral-700 bg-neutral-200 p-4 font-mono text-sm leading-relaxed text-neutral-800 outline-none focus:border-neutral-500"
        />
      </section>

      <Accordion defaultValue={["item-1"]}>
        <AccordionItem value="item-1">
          <AccordionTrigger>
            <section className="space-y-3 ml-8">
              <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                1. Character Analysis - Count Character Occurrences
              </h3>
              <p className="text-sm text-neutral-400 pl-2.5">
                Character frequency, relative frequency, ranking, unique.
                characters. Count the occurrences of each character in the text.
                This can help identify the most frequently used characters and
                patterns in the text.
              </p>
            </section>
          </AccordionTrigger>
          <AccordionContent>
            <section className="space-y-4 rounded-md border border-neutral-700 bg-neutral-700 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-neutral-100">
                  Character Analysis
                </h3>

                <div className="rounded-md border border-neutral-500/30 bg-neutral-950 px-4 py-2">
                  <span className="text-xs text-neutral-200">
                    Total characters
                  </span>
                  <div className="text-xl font-bold tabular-nums text-neutral-400">
                    {text.length.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-md border border-neutral-800 overflow-y-auto max-h-[600px]">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-neutral-900 sticky top-0 z-10">
                    <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
                      <th className="px-4 py-3 text-center">Character</th>
                      <th className="px-4 py-3 text-center">
                        UTF-16 code unit
                      </th>
                      <th className="px-4 py-3 text-center">Count</th>
                      <th
                        className="px-4 py-3 text-right"
                        onClick={sortByFrequency}
                      >
                        Frequency
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {dataView.map(([charCode, data]) => (
                      <tr
                        key={charCode}
                        className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
                      >
                        <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                          {data.char}
                        </td>
                        <td className="px-4 py-3 font-mono  text-center text-neutral-300">
                          {data.char.charCodeAt(0)}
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={["item-2"]}>
        <AccordionItem value="item-2">
          <AccordionTrigger>
            <section className="space-y-3  mx-8">
              <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                2. N-gram Analysis
              </h3>
              <p className="text-sm text-neutral-400 pl-2.5">
                Bigrams, trigrams, sequence repeatability, intervals between.
                occurrences. Analyze the frequency of n-grams (sequences of n
                characters) in the text. This can help identify common patterns
                and phrases.
              </p>
            </section>
          </AccordionTrigger>
          <AccordionContent>
            <section className="space-y-4 rounded-md border border-neutral-700 bg-neutral-700 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-neutral-100">
                  Character Analysis
                </h3>

                <div className="rounded-md border border-neutral-500/30 bg-neutral-950 px-4 py-2">
                  <span className="text-xs text-neutral-200">
                    Total characters
                  </span>
                  <div className="text-xl font-bold tabular-nums text-neutral-400">
                    {text.length.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-md border border-neutral-800 overflow-y-auto max-h-[600px]">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-neutral-900 sticky top-0 z-10">
                    <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
                      <th className="px-4 py-3 text-center">Character</th>
                      <th className="px-4 py-3 text-center">
                        UTF-16 code unit
                      </th>
                      <th className="px-4 py-3 text-center">Count</th>
                      <th
                        className="px-4 py-3 text-right"
                        onClick={sortByFrequency}
                      >
                        Frequency
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {dataView.map(([charCode, data]) => (
                      <tr
                        key={charCode}
                        className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
                      >
                        <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                          {data.char}
                        </td>
                        <td className="px-4 py-3 font-mono  text-center text-neutral-300">
                          {data.char.charCodeAt(0)}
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={["item-3"]}>
        <AccordionItem value="item-3">
          <AccordionTrigger>
            <section className="space-y-3  mx-8">
              <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                3. Statistical Analysis
              </h3>
              <p className="text-sm text-neutral-400 pl-2.5">
                Entropy, Index of Coincidence, chi-square.
              </p>
            </section>
          </AccordionTrigger>
          <AccordionContent>
            <section className="space-y-4 rounded-md border border-neutral-700 bg-neutral-700 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-neutral-100">
                  Character Analysis
                </h3>

                <div className="rounded-md border border-neutral-500/30 bg-neutral-950 px-4 py-2">
                  <span className="text-xs text-neutral-200">
                    Total characters
                  </span>
                  <div className="text-xl font-bold tabular-nums text-neutral-400">
                    {text.length.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-md border border-neutral-800 overflow-y-auto max-h-[600px]">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-neutral-900 sticky top-0 z-10">
                    <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
                      <th className="px-4 py-3 text-center">Character</th>
                      <th className="px-4 py-3 text-center">
                        UTF-16 code unit
                      </th>
                      <th className="px-4 py-3 text-center">Count</th>
                      <th
                        className="px-4 py-3 text-right"
                        onClick={sortByFrequency}
                      >
                        Frequency
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {dataView.map(([charCode, data]) => (
                      <tr
                        key={charCode}
                        className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
                      >
                        <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                          {data.char}
                        </td>
                        <td className="px-4 py-3 font-mono  text-center text-neutral-300">
                          {data.char.charCodeAt(0)}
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={["item-4"]}>
        <AccordionItem value="item-4">
          <AccordionTrigger>
            <section className="space-y-3  mx-8">
              <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                4. Structural Analysis
              </h3>
              <p className="text-sm text-neutral-400 pl-2.5">
                Word length distribution, sentence length distribution,
                paragraph length distribution, punctuation usage, capitalization
                patterns, and other structural features of the text. This can
                help identify the writing style and structure of the text.
              </p>
            </section>
          </AccordionTrigger>
          <AccordionContent>
            <section className="space-y-4 rounded-md border border-neutral-700 bg-neutral-700 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-neutral-100">
                  Statistical Analysis
                </h3>

                <div className="rounded-md border border-neutral-500/30 bg-neutral-950 px-4 py-2">
                  <span className="text-xs text-neutral-200">
                    Total characters
                  </span>
                  <div className="text-xl font-bold tabular-nums text-neutral-400">
                    {text.length.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-md border border-neutral-800 overflow-y-auto max-h-[600px]">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-neutral-900 sticky top-0 z-10">
                    <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
                      <th className="px-4 py-3 text-center">Character</th>
                      <th className="px-4 py-3 text-center">
                        UTF-16 code unit
                      </th>
                      <th className="px-4 py-3 text-center">Count</th>
                      <th
                        className="px-4 py-3 text-right"
                        onClick={sortByFrequency}
                      >
                        Frequency
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {dataView.map(([charCode, data]) => (
                      <tr
                        key={charCode}
                        className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
                      >
                        <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                          {data.char}
                        </td>
                        <td className="px-4 py-3 font-mono  text-center text-neutral-300">
                          {data.char.charCodeAt(0)}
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={["item-5"]}>
        <AccordionItem value="item-5">
          <AccordionTrigger>
            <section className="space-y-3 ml-8">
              <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                5. Cipher Analysis
              </h3>
              <p className="text-sm text-neutral-400 pl-2.5">
                Attempt to identify the type of cipher, analysis of shifts, key
                length, and columnar distributions.
              </p>
            </section>
          </AccordionTrigger>
          <AccordionContent>
            <section className="space-y-4 rounded-md border border-neutral-700 bg-neutral-700 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-neutral-100">
                  Statistical Analysis
                </h3>

                <div className="rounded-md border border-neutral-500/30 bg-neutral-950 px-4 py-2">
                  <span className="text-xs text-neutral-200">
                    Total characters
                  </span>
                  <div className="text-xl font-bold tabular-nums text-neutral-400">
                    {text.length.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-md border border-neutral-800 overflow-y-auto max-h-[600px]">
                <table className="w-full border-collapse text-sm">
                  <thead className="bg-neutral-900 sticky top-0 z-10">
                    <tr className="bg-neutral-800 text-left text-xs uppercase tracking-wider text-neutral-400">
                      <th className="px-4 py-3 text-center">Character</th>
                      <th className="px-4 py-3 text-center">
                        UTF-16 code unit
                      </th>
                      <th className="px-4 py-3 text-center">Count</th>
                      <th
                        className="px-4 py-3 text-right"
                        onClick={sortByFrequency}
                      >
                        Frequency
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {dataView.map(([charCode, data]) => (
                      <tr
                        key={charCode}
                        className="border-t border-neutral-800 transition-colors hover:bg-neutral-600/50"
                      >
                        <td className="px-4 py-3 font-mono font-semibold text-center text-green-300">
                          {data.char}
                        </td>
                        <td className="px-4 py-3 font-mono  text-center text-neutral-300">
                          {data.char.charCodeAt(0)}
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
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export default UploadForm;
