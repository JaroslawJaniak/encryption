import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

import CharacterAnalisys from "./CharacterAnalisys";

type CharData = {
  char: string;
  count: number;
  freq: number;
};

type CharCount = {
  [key: number]: CharData;
};

function UploadForm() {
  const [text, setText] = useState<string>("");
  const [textUpperCase, setTextUpperCase] = useState<string>("");
  const [textUpperCaseOnly, setTextUpperCaseOnly] = useState<string>("");
  const [dataView, setDataView] = useState<[string, CharData][]>([]);
  const [dataViewUpperCase, setDataViewUpperCase] = useState<
    [string, CharData][]
  >([]);
  const [dataViewUpperCaseOnly, setDataViewUpperCaseOnly] = useState<
    [string, CharData][]
  >([]);

  const toUpperCase = (text: string) => {
    return text.toUpperCase();
  };

  // const toLowerCase = (text: string) => {
  //   return text.toLowerCase();
  // };

  // const removeSpaces = (text: string) => {
  //   return text.replace(/\s+/g, "");
  // };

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
      setText(reader.result as string);
      setTextUpperCase(toUpperCase(reader.result as string));
      setTextUpperCaseOnly(
        toUpperCase(reader.result as string).replace(/\s+/g, ""),
      );
      setDataView(textAnalyzer(reader.result as string));
      setDataViewUpperCase(textAnalyzer(toUpperCase(reader.result as string)));
      setDataViewUpperCaseOnly(
        textAnalyzer(toUpperCase(reader.result as string).replace(/\s+/g, "")),
      );
    };

    reader.readAsText(file);
  };

  const handleTextAreaChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setText(event.target.value);
    setTextUpperCase(toUpperCase(event.target.value));
    setTextUpperCaseOnly(toUpperCase(event.target.value).replace(/\s+/g, ""));
    setDataView(textAnalyzer(event.target.value));
    setDataViewUpperCase(textAnalyzer(toUpperCase(event.target.value)));
    setDataViewUpperCaseOnly(
      textAnalyzer(toUpperCase(event.target.value).replace(/\s+/g, "")),
    );
  };

  // const sortByFrequency = () => {
  //   setDataView([...dataView].sort((a, b) => b[1].freq - a[1].freq));
  // };

  return (
    <div className="w-full space-y-6 rounded border border-neutral-400 bg-neutral-300 p-5 text-neutral-200 shadow-xl">
      {/* File upload */}
      <section className="rounded border border-neutral-400 bg-neutral-200 p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xl shadow">📄</span>
          <h3 className="font-semibold text-neutral-900">Text file import</h3>
        </div>

        <input
          type="file"
          accept=".txt,text/plain"
          onChange={handleFileChange}
          className="block w-full cursor-pointer border border-neutral-600 bg-neutral-900 text-sm text-neutral-300 pb-
        file:mr-4 file:cursor-pointer file:border-0
        file:bg-neutral-600 file:px-4 file:py-2.5
        file:font-medium file:text-white
        hover:file:bg-neutral-500"
        ></input>
        <textarea
          value={text}
          onChange={handleTextAreaChange}
          placeholder="Paste your text here or upload a .txt file"
          rows={10}
          className="w-full resize-y  border border-neutral-700 bg-neutral-200 mt-1.5 p-4 font-mono text-sm leading-relaxed text-neutral-800 outline-none focus:border-neutral-500"
        />
      </section>

      {/* Text preview */}
      <Accordion defaultValue={["item-0"]}>
        <AccordionItem value="item-0">
          <AccordionTrigger>
            <section className="space-y-3 ml-8">
              <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                0. Source text
              </h3>
              <p className="text-sm text-neutral-500 pl-2.5">
                Character frequency, relative frequency, ranking, unique.
                characters. Count the occurrences of each character in the text.
              </p>
            </section>
          </AccordionTrigger>
          <AccordionContent>
            <CharacterAnalisys
              title="Character Analysis - item-1"
              text={text}
              dataView={dataView}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Accordion defaultValue={["item-1"]}>
        <AccordionItem value="item-1">
          <AccordionTrigger>
            <section className="space-y-3 ml-8">
              <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                1. Character Analysis - Count Character Occurrences
              </h3>
              <p className="text-sm text-neutral-500 pl-2.5">
                Character frequency, relative frequency, ranking, unique.
                characters. Count the occurrences of each character in the text.
                This can help identify the most frequently used characters and
                patterns in the text.
              </p>
            </section>
          </AccordionTrigger>
          <AccordionContent>
            <div className="">
              <Accordion defaultValue={[""]}>
                <AccordionItem value="item-1-0">
                  <AccordionTrigger className="mr-14">
                    <section className="space-y-3 mx-8">
                      <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                        1.1 Uppercase text - item-1-0
                      </h3>
                    </section>
                  </AccordionTrigger>
                  <AccordionContent>
                    <textarea
                      value={textUpperCase}
                      readOnly
                      placeholder="Uppercase text"
                      rows={10}
                      className="w-full resize-y border border-neutral-700 bg-neutral-200 p-4 font-mono text-sm leading-relaxed text-neutral-800 outline-none focus:border-neutral-500"
                    />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <CharacterAnalisys
                title="Character Analysis UpperCase - item-1"
                text={textUpperCase}
                dataView={dataViewUpperCase}
              />
            </div>
            <div className="">
              <Accordion defaultValue={[""]}>
                <AccordionItem value="item-1-1">
                  <AccordionTrigger className="mr-14">
                    <section className="space-y-3 mx-16">
                      <h3 className=" pb-2 text-sm font-semibold uppercase  text-neutral-900">
                        Uppercase only text - item-1-1
                      </h3>
                    </section>
                  </AccordionTrigger>
                  <AccordionContent>
                    <textarea
                      value={textUpperCaseOnly}
                      readOnly
                      placeholder="Uppercase text without spaces"
                      rows={10}
                      className="w-full resize-y border border-neutral-700 bg-neutral-200 p-4 font-mono text-sm leading-relaxed text-neutral-800 outline-none focus:border-neutral-500"
                    />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <CharacterAnalisys
                title="Character Analysis UpperCaseOnly - item-2"
                text={textUpperCaseOnly}
                dataView={dataViewUpperCaseOnly}
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={[]}>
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
          <AccordionContent></AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={[]}>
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
          <AccordionContent></AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={[]}>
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
          <AccordionContent></AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion defaultValue={[]}>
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
          <AccordionContent></AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export default UploadForm;
