type Language = "english" | "polish" | "german" | "french" | "spanish";

interface Props {
  language: string;
  setLanguage: (text: Language) => void;
}

export default function InputLanguageDistribution({
  language,
  setLanguage,
}: Props) {
  return (
    <>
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
              checked={language === "english"}
              onChange={() => setLanguage("english")}
            />
            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
          </label>

          <label
            className="ml-2 text-slate-600 cursor-pointer text-sm"
            htmlFor="english_ASCII_freq"
          >
            <div>
              <span className="font-medium">STD_ENGLISH_ASCII_FREQ</span>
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
              checked={language === "polish"}
              onChange={() => setLanguage("polish")}
            />
            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
          </label>

          <label
            className="ml-2 text-slate-600 cursor-pointer text-sm"
            htmlFor="polish_ASCII_freq"
          >
            <div>
              <span className="font-medium">STD_POLISH_ASCII_FREQ</span>
              <span className="text-slate-500 text-xs">
                {" "}
                Polish language normalization (A-Z). Polish characters replaced
                with their English equivalents, e.g. ą/Ą-&gt;A, ę/Ę-&gt;E etc.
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
              checked={language === "german"}
              onChange={() => setLanguage("german")}
            />
            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
          </label>

          <label
            className="ml-2 text-slate-600 cursor-pointer text-sm"
            htmlFor="german_ASCII_freq"
          >
            <div>
              <span className="font-medium">STD_GERMAN_ASCII_FREQ</span>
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
              checked={language === "french"}
              onChange={() => setLanguage("french")}
            />
            <span className="absolute bg-slate-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
          </label>

          <label
            className="ml-2 text-slate-600 cursor-pointer text-sm"
            htmlFor="french_ASCII_freq"
          >
            <div>
              <span className="font-medium">STD_FRENCH_ASCII_FREQ</span>
              <span className="text-slate-500  text-xs">
                {" "}
                French language normalization (A-Z).
              </span>
            </div>
          </label>
        </div>
      </div>
    </>
  );
}
