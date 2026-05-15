import React from "react";
import { useState } from "react";

export default function TextUtils({ text, setText }) {
  /*Disabled Buttons when nothing is written*/
  const isDisabled = text.trim().length === 0;
  const buttonClass = `btn ${
    isDisabled ? "opacity-50 cursor-not-allowed" : ""
  }`;

  /*Capitalize Text Function*/
  const capitalizeText = () => {
    setText(
      text
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" ")
    );
  };

  /*Copy Text Function*/
  const [copied, setCopied] = useState(false);
  const copyText = () => {
    if (text.trim() === "") return;

    navigator.clipboard.writeText(text);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500); // message disappears after 1.5 seconds
  };

  /*Reading Time Calculation*/
  const wordCount = text.trim() ? text.split(/\s+/).filter(Boolean).length : 0;
  const readingTime = wordCount === 0 ? 0 : Math.ceil(0.008 * wordCount);

  return (
    <div className="relative isolate overflow-hidden bg-white dark:bg-[rgb(16,34,53)] font-inter px-6 pt-16 shadow-2xl  sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0">
      <main className="w-full px-4 sm:px-6 py-10">
        <h1 className="text-3xl  mb-4 text-center text-black dark:text-white">
          Enter the text to analyze
        </h1>
        <div className=" relative w-full flex justify-center">
          <textarea
            className=" w-full max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-none h-60 p-4 border border-black dark:border-gray-700
               rounded-md bg-white dark:bg-black text-black dark:text-white
               focus:ring-2 focus:ring-black dark:focus:ring-white"
            placeholder="Start typing here"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="h-3 w-full">
          {copied && (
            <p
              className={`text-[15px] text-green-600 dark:text-green-400 transition-opacity duration-300 ${
                copied ? "opacity-100" : "opacity-0"
              }`}
            >
              Copied!
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-3 mt-4">
          <button
            disabled={isDisabled}
            className={`${buttonClass} bg-blue-600 text-white font-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition sm:text-base sm:px-4 sm:py-2`}
            onClick={() => setText(text.toUpperCase())}
          >
            UPPERCASE
          </button>
          <button
            disabled={isDisabled}
            className={`${buttonClass} bg-blue-600 text-white font-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition`}
            onClick={() => setText(text.toLowerCase())}
          >
            lowercase
          </button>
          <button
            disabled={isDisabled}
            className={`${buttonClass} bg-blue-600 text-white font-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition`}
            onClick={capitalizeText}
          >
            Capitalize Words
          </button>
          <button
            disabled={isDisabled}
            className={`${buttonClass} bg-blue-600 text-white font-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition`}
            onClick={() => setText(text.trim().split(/\s+/).join(" "))}
          >
            Remove Spaces
          </button>
          <button
            disabled={isDisabled}
            className={`${buttonClass} bg-blue-600 text-white font-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition`}
            onClick={copyText}
          >
            Copy Text
          </button>

          <button
            disabled={isDisabled}
            className={`${buttonClass} bg-blue-600 text-white font-sm font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition`}
            onClick={() => setText("")}
          >
            Clear
          </button>
        </div>

        <h3 className="mt-6 font-bold text-gray-800 dark:text-white">
          Text Summary
        </h3>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          {text.split(" ").filter((word) => word !== "").length} words and{" "}
          {text.length} characters.
        </p>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          {readingTime} {readingTime <= 1 ? "minute" : "minutes"} read.
        </p>

        <h3 className="mt-6 font-bold text-gray-800 dark:text-white">
          Live Preview
        </h3>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          {text || "Nothing to preview"}
        </p>
      </main>
    </div>
  );
}
