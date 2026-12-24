import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../@/components/ui/accordion";

import CharacterAnalisys from "./characterAnalysis/CharacterAnalisys";
import BigramAnalisys from "./ngramAnalisys/BigramAnalysis";
import TrigramAnalisys from "./ngramAnalisys/TrigramAnalysis";
import NgramAnalisys from "./ngramAnalisys/N-gramAnalysis";
import SatisticalAnalysis from "./statisticalAnalisys/SatisticalAnalysis";
import {
  STD_ENGLISH_ASCII_FREQ,
  STD_FRENCH_ASCII_FREQ,
  STD_POLISH_ASCII_FREQ,
  STD_GERMAN_ASCII_FREQ,
  STD_SPANISH_ASCII_FREQ,
} from "../utils/STD_ASCII_FREQ";
import EncryptCaesar from "./cipherCaesar/encryptCaesar";
import DecryptCaesar from "./cipherCaesar/decryptCaesar";

type Language = "english" | "polish" | "german" | "french" | "spanish";

function UploadForm() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>("english");
  const [text, setText] = useState<string>("");
  const [textUpperCase, setTextUpperCase] = useState<string>("");
  const [textUpperCaseOnly, setTextUpperCaseOnly] = useState<string>("");

  const [encryptedTextCaesarCipher, setEncryptedTextCaesarCipher] =
    useState("");
  const [_decryptedTextCaesarCipher, setDecryptedTextCaesarCipher] =
    useState("");

  const normalizedText = (language: string) => {
    switch (language) {
      case "english":
        return text.toUpperCase().replace(/[^A-Z]/g, "");
      case "polish":
        return text
          .replace(/[łŁ]/g, "L") // Ł nie rozkłada się w Unicode NFD, więc zamieniamy je ręcznie
          .normalize("NFD") // Rozbija pozostałe znaki (np. 'Ś' -> 'S' + ogonek/akcent)
          .replace(/[\u0300-\u036f]/g, "") // Usuwa znaki diakrytyczne
          .toUpperCase()
          .replace(/[^A-Z]/g, "");

      case "german":
        return text
          .replace(/[łŁ]/g, "L") // Ł nie rozkłada się w Unicode NFD, więc zamieniamy je ręcznie
          .normalize("NFD") // Rozbija pozostałe znaki (np. 'Ś' -> 'S' + ogonek/akcent)
          .replace(/[\u0300-\u036f]/g, "") // Usuwa znaki diakrytyczne
          .toUpperCase()
          .replace(/[^A-Z]/g, "");

      case "french":
        return text
          .replace(/[łŁ]/g, "L") // Ł nie rozkłada się w Unicode NFD, więc zamieniamy je ręcznie
          .normalize("NFD") // Rozbija pozostałe znaki (np. 'Ś' -> 'S' + ogonek/akcent)
          .replace(/[\u0300-\u036f]/g, "") // Usuwa znaki diakrytyczne
          .toUpperCase()
          .replace(/[^A-Z]/g, "");
      case "spanish":
        return text
          .replace(/[łŁ]/g, "L") // Ł nie rozkłada się w Unicode NFD, więc zamieniamy je ręcznie
          .normalize("NFD") // Rozbija pozostałe znaki (np. 'Ś' -> 'S' + ogonek/akcent)
          .replace(/[\u0300-\u036f]/g, "") // Usuwa znaki diakrytyczne
          .toUpperCase()
          .replace(/[^A-Z]/g, "");

      default:
        return text.toUpperCase().replace(/[^A-Z]/g, "");
    }
  };

  const languageProfiles = {
    english: "STD_ENGLISH_ASCII_FREQ",
    french: STD_FRENCH_ASCII_FREQ,
    polish: STD_POLISH_ASCII_FREQ,
    german: STD_GERMAN_ASCII_FREQ,
    spanish: STD_SPANISH_ASCII_FREQ,
  } as const;

  const STD_ASCII_FREQ_Distributions: Record<string, Record<string, number>> = {
    english: STD_ENGLISH_ASCII_FREQ,
    french: STD_FRENCH_ASCII_FREQ,
    polish: STD_POLISH_ASCII_FREQ,
    german: STD_GERMAN_ASCII_FREQ,
    spanish: STD_SPANISH_ASCII_FREQ,
  };

  const toUpperCase = (text: string) => {
    return text.toUpperCase();
  };

  const bigramCount: Record<string, number> = {};

  for (let i = 0; i < text.length - 1; i++) {
    const bigram = text.slice(i, i + 2);

    bigramCount[bigram] = (bigramCount[bigram] || 0) + 1;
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
    };

    reader.readAsText(file);
  };

  const handleTextAreaChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setText(event.target.value);
    setTextUpperCase(toUpperCase(event.target.value));
    setTextUpperCaseOnly(toUpperCase(event.target.value).replace(/\s+/g, ""));
  };

  return (
    <div className="w-full space-y-3 border border-neutral-700 bg-neutral-900 p-4 text-neutral-200">
      {/* File upload */}
      <section className="space-y-3 border border-neutral-700 bg-neutral-800 p-4">
        <h3 className="border-b border-neutral-700 pb-3 text-sm font-semibold uppercase tracking-widest text-neutral-100">
          Text input
        </h3>

        <input
          type="file"
          accept=".txt,text/plain"
          onChange={handleFileChange}
          className="block w-full cursor-pointer border border-neutral-600 bg-neutral-950 text-sm text-neutral-300
        file:mr-4 file:cursor-pointer file:border-0
        file:bg-neutral-700 file:px-4 file:py-2.5
        file:text-sm file:font-medium file:text-neutral-100
        hover:file:bg-neutral-600"
        />

        <textarea
          //value={text}
          value={text}
          onChange={handleTextAreaChange}
          placeholder="Paste your text here or upload a .txt file"
          rows={6}
          className="w-full resize-y border border-neutral-700 bg-neutral-950 p-4 font-mono text-sm leading-relaxed text-neutral-200 outline-none placeholder:text-neutral-600 focus:border-neutral-400"
        />
      </section>

      {/* Analysis sections */}
      <div className="space-y-1">
        {/* 0. Source text */}
        <Accordion defaultValue={[""]}>
          <AccordionItem value="item-0">
            <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
              <section className="space-y-2 text-left">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                  SOURCE TEXT
                </h3>
                <p className="max-w-3xl text-xs leading-relaxed text-neutral-400">
                  Character frequency, relative frequency, ranking, unique
                  characters. Count the occurrences of each character in the
                  text.
                </p>
              </section>
            </AccordionTrigger>

            <AccordionContent className="border-x border-b border-neutral-70０ bg-neutral-95０ p-4">
              <CharacterAnalisys title="Character Analysis" text={text} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* 1. Character analysis */}
        <Accordion defaultValue={[]}>
          <AccordionItem value="item-1">
            <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
              <section className="space-y-2 text-left">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                  1. Character analysis
                </h3>
                <p className="max-w-3xl text-xs leading-relaxed text-neutral-400">
                  Character frequency, relative frequency, ranking and unique
                  characters. Identify the most frequently used characters and
                  patterns in the text.
                </p>
              </section>
            </AccordionTrigger>

            <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4">
              {/* Normalized */}
              <div className="space-y-3 border-b border-neutral-800 pb-5">
                <Accordion defaultValue={[]}>
                  <AccordionItem value="item-1-1">
                    <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-800">
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                        1.1 Normalized text: {languageProfiles["english"]}{" "}
                        DISTRIBUTION
                      </h3>
                    </AccordionTrigger>

                    <AccordionContent className="border border-neutral-800 bg-neutral-950 p-3">
                      <textarea
                        value={normalizedText(selectedLanguage)}
                        readOnly
                        placeholder="Normalized text"
                        rows={10}
                        className="w-full resize-y border border-neutral-700 bg-neutral-900 p-4 font-mono text-sm leading-relaxed text-neutral-300 outline-none focus:border-neutral-500"
                      />
                      <CharacterAnalisys
                        title={`Normalized ${selectedLanguage} ${languageProfiles[selectedLanguage]}`}
                        text={normalizedText(selectedLanguage)}
                        distribution={STD_POLISH_ASCII_FREQ}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Uppercase only */}
              <div className="space-y-3 pt-5">
                <Accordion defaultValue={[]}>
                  <AccordionItem value="item-1-2">
                    <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-800">
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                        1.2 Uppercase only text
                      </h3>
                    </AccordionTrigger>

                    <AccordionContent className="border border-neutral-800 bg-neutral-950 p-3">
                      <textarea
                        value={textUpperCaseOnly}
                        readOnly
                        placeholder="Uppercase text without spaces"
                        rows={10}
                        className="w-full resize-y border border-neutral-700 bg-neutral-900 p-4 font-mono text-sm leading-relaxed text-neutral-300 outline-none focus:border-neutral-500"
                      />
                      <CharacterAnalisys
                        title="Character Analysis Uppercase Only"
                        text={textUpperCaseOnly}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Uppercase */}
              <div className="space-y-3 border-b border-neutral-800 pb-5">
                <Accordion defaultValue={[]}>
                  <AccordionItem value="item-1-3">
                    <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-800">
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                        1.3 Uppercase text
                      </h3>
                    </AccordionTrigger>

                    <AccordionContent className="border border-neutral-800 bg-neutral-950 p-3">
                      <textarea
                        value={textUpperCase}
                        readOnly
                        placeholder="Uppercase text"
                        rows={10}
                        className="w-full resize-y border border-neutral-700 bg-neutral-900 p-4 font-mono text-sm leading-relaxed text-neutral-300 outline-none focus:border-neutral-500"
                      />
                      <CharacterAnalisys
                        title="Character Analysis Uppercase"
                        text={textUpperCase}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* 2. N-gram */}
        <Accordion defaultValue={[]}>
          <AccordionItem value="item-2">
            <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
              <section className="space-y-2 text-left">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                  2. N-gram analysis
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400">
                  Bigrams, trigrams, sequence repeatability and intervals
                  between occurrences. Normalize the text to uppercase and
                  remove non-alphabetic characters for analysis. Calculate the
                  chi-square statistic to compare the observed character
                  frequencies with the expected frequencies based on standard
                  ENGLISH letter distribution.
                </p>
              </section>
            </AccordionTrigger>
            <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4">
              <div className="space-y-3 border-b border-neutral-800 pb-5">
                <Accordion defaultValue={[]}>
                  <AccordionItem value="item-2-1">
                    <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-800">
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                        2.1 Bigram analysis
                      </h3>
                    </AccordionTrigger>

                    <AccordionContent className="border border-neutral-800 bg-neutral-950 p-3">
                      <BigramAnalisys
                        title="Bigram Analysis"
                        text={normalizedText(selectedLanguage)}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div className="space-y-3 border-b border-neutral-800 pb-5">
                <Accordion defaultValue={[]}>
                  <AccordionItem value="item-2-2">
                    <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-800">
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                        2.2 Trigram analysis
                      </h3>
                    </AccordionTrigger>

                    <AccordionContent className="border border-neutral-800 bg-neutral-950 p-3">
                      <TrigramAnalisys
                        title="Trigram Analysis"
                        text={normalizedText(selectedLanguage)}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div className="space-y-3 border-b border-neutral-800 pb-5">
                <Accordion defaultValue={[]}>
                  <AccordionItem value="item-2-1">
                    <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-800">
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                        2.1 N-gram analysis
                      </h3>
                    </AccordionTrigger>

                    <AccordionContent className="border border-neutral-800 bg-neutral-950 p-3">
                      <NgramAnalisys
                        title="N-gram Analysis"
                        text={normalizedText(selectedLanguage)}
                      />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* 3. Statistics */}
        <Accordion defaultValue={[]}>
          <AccordionItem value="item-3">
            <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
              <section className="space-y-2 text-left">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                  3. Statistical analysis
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400">
                  Entropy, Index of Coincidence, chi-square.
                </p>
              </section>
            </AccordionTrigger>
            <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4">
              <SatisticalAnalysis
                title="Statistical Analysis"
                text={normalizedText(selectedLanguage)}
                language={selectedLanguage}
                distributions={STD_ASCII_FREQ_Distributions}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* 4. Structure */}
        <Accordion defaultValue={[]}>
          <AccordionItem value="item-4">
            <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
              <section className="space-y-2 text-left">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                  4. Structural analysis
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400">
                  Word length, sentence length, paragraph length, punctuation
                  and capitalization patterns.
                </p>
              </section>
            </AccordionTrigger>
            <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4" />
          </AccordionItem>
        </Accordion>

        {/* 5. Caesar Cipher */}
        <Accordion defaultValue={[]}>
          <AccordionItem value="item-3-1">
            <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
              <section className="space-y-2 text-left">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                  5. Caesar Cipher encryption/decryption/analisys
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400">
                  Cipher identification, shifts, key length and columnar
                  distributions.
                </p>
              </section>
            </AccordionTrigger>
            <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4">
              <div className="space-y-3 border-b border-neutral-800 pb-5">
                <Accordion defaultValue={[]}>
                  <AccordionItem value="item-5">
                    <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-750">
                      <section className="space-y-2 text-left">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                          5.1 Caesar Cipher - Encryption
                        </h3>
                      </section>
                    </AccordionTrigger>
                    <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4">
                      {" "}
                      <EncryptCaesar
                        title="Caesar Cipher encryption"
                        text={normalizedText(selectedLanguage)}
                        distribution={
                          STD_ASCII_FREQ_Distributions[selectedLanguage]
                        }
                        onEncrypt={setEncryptedTextCaesarCipher}
                      ></EncryptCaesar>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
              <Accordion defaultValue={[]}>
                <AccordionItem value="item-5">
                  <AccordionTrigger className="border border-neutral-700 bg-neutral-900 px-4 py-3 hover:bg-neutral-750">
                    <section className="space-y-2 text-left">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                        5.2 Caesar Cipher - Decryption
                      </h3>
                    </section>
                  </AccordionTrigger>
                  <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4">
                    <div className="mb-8 px-4 py-3 hover:bg-neutral-750">
                      <div className="flex flex-col gap-10">
                        {/* ENGLISH */}
                        <div className="inline-flex items-start">
                          <label
                            className="relative flex items-center cursor-pointer"
                            htmlFor="english_ASCII_freq"
                          >
                            <input
                              name="language"
                              type="radio"
                              value="english"
                              className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all"
                              id="english_ASCII_freq"
                              checked={selectedLanguage === "english"}
                              onChange={() => setSelectedLanguage("english")}
                            />
                            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
                          </label>

                          <label
                            className="ml-2 text-slate-600 cursor-pointer text-sm"
                            htmlFor="english_ASCII_freq"
                          >
                            <div>
                              <span className="font-medium">
                                STD_ENGLISH_ASCII_FREQ
                              </span>
                              <span className="text-slate-500  text-xs">
                                {" "}
                                English language normalization (A-Z).
                              </span>
                            </div>
                          </label>
                        </div>

                        {/* POLISH */}
                        <div className="inline-flex items-center">
                          <label
                            className="relative flex items-center cursor-pointer"
                            htmlFor="polish_ASCII_freq"
                          >
                            <input
                              name="language"
                              type="radio"
                              value="polish"
                              className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all"
                              id="polish_ASCII_freq"
                              checked={selectedLanguage === "polish"}
                              onChange={() => setSelectedLanguage("polish")}
                            />
                            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
                          </label>

                          <label
                            className="ml-2 text-slate-600 cursor-pointer text-sm"
                            htmlFor="polish_ASCII_freq"
                          >
                            <div>
                              <span className="font-medium">
                                STD_POLISH_ASCII_FREQ
                              </span>
                              <span className="text-slate-500 text-xs">
                                {" "}
                                Polish language normalization (A-Z). Polish
                                characters replaced with their English
                                equivalents, e.g. ą/Ą-&gt;A, ę/Ę-&gt;E etc.
                              </span>
                            </div>
                          </label>
                        </div>

                        {/* GERMAN */}
                        <div className="inline-flex items-start">
                          <label
                            className="relative flex items-center cursor-pointer"
                            htmlFor="german_ASCII_freq"
                          >
                            <input
                              name="language"
                              type="radio"
                              value="german"
                              className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all"
                              id="german_ASCII_freq"
                              checked={selectedLanguage === "german"}
                              onChange={() => setSelectedLanguage("german")}
                            />
                            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
                          </label>

                          <label
                            className="ml-2 text-slate-600 cursor-pointer text-sm"
                            htmlFor="german_ASCII_freq"
                          >
                            <div>
                              <span className="font-medium">
                                STD_GERMAN_ASCII_FREQ
                              </span>
                              <span className="text-slate-500  text-xs">
                                {" "}
                                German language normalization (A-Z).
                              </span>
                            </div>
                          </label>
                        </div>

                        {/* FRENCH */}
                        <div className="inline-flex items-start">
                          <label
                            className="relative flex items-center cursor-pointer"
                            htmlFor="french_ASCII_freq"
                          >
                            <input
                              name="language"
                              type="radio"
                              value="french"
                              className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all"
                              id="french_ASCII_freq"
                              checked={selectedLanguage === "french"}
                              onChange={() => setSelectedLanguage("french")}
                            />
                            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
                          </label>

                          <label
                            className="ml-2 text-slate-600 cursor-pointer text-sm"
                            htmlFor="french_ASCII_freq"
                          >
                            <div>
                              <span className="font-medium">
                                STD_FRENCH_ASCII_FREQ
                              </span>
                              <span className="text-slate-500  text-xs">
                                {" "}
                                French language normalization (A-Z).
                              </span>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>{" "}
                    <DecryptCaesar
                      title="Caesar Cipher decryption"
                      text={encryptedTextCaesarCipher}
                      distribution={
                        STD_ASCII_FREQ_Distributions[selectedLanguage]
                      }
                      onDecrypt={setDecryptedTextCaesarCipher}
                    ></DecryptCaesar>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              {/* <Accordion defaultValue={[]}>
                <AccordionItem value="item-5">
                  <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
                    <section className="space-y-2 text-left">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                        5.3 Caesar Cipher - Analisys
                      </h3>
                      <p className="text-xs leading-relaxed text-neutral-400">
                        Cipher identification, shifts, key length and columnar
                        distributions.
                      </p>
                    </section>
                  </AccordionTrigger>
                  <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4">
                    {" "}
                    <DecryptCaesarAnalyzer
                      text={encryptedTextCaesarCipher}
                      cipherText={encryptedTextCaesarCipher}
                      distribution={STD_ASCII_FREQ_Distributions.english}
                    ></DecryptCaesarAnalyzer>
                  </AccordionContent>
                </AccordionItem>
              </Accordion> */}
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* 6. Cipher */}
        <Accordion defaultValue={[]}>
          <AccordionItem value="item-5">
            <AccordionTrigger className="border border-neutral-700 bg-neutral-800 px-4 py-3 hover:bg-neutral-750">
              <section className="space-y-2 text-left">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-100">
                  6. Cipher analysis
                </h3>
                <p className="text-xs leading-relaxed text-neutral-400">
                  Cipher identification, shifts, key length and columnar
                  distributions.
                </p>
              </section>
            </AccordionTrigger>
            <AccordionContent className="border-x border-b border-neutral-700 bg-neutral-950 p-4"></AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}

export default UploadForm;
