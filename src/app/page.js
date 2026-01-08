"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const CODE_LENGTH = 8;

export default function Home() {
  const [code, setCode] = useState(Array(CODE_LENGTH).fill(""));
  const [showDialog, setShowDialog] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const inputRefs = useRef([]);
  const wasComplete = useRef(false);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    const isComplete = code.every(Boolean);
    if (isComplete && !wasComplete.current) {
      setAttempts((prev) => prev + 1);
      setShowDialog(true);
    }
    wasComplete.current = isComplete;
  }, [code]);

  const focusInput = (index) => {
    if (index < 0 || index >= CODE_LENGTH) {
      return;
    }
    inputRefs.current[index]?.focus();
  };

  const handleChange = (index, value) => {
    const cleaned = value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    if (!cleaned) {
      const next = [...code];
      next[index] = "";
      setCode(next);
      return;
    }

    const next = [...code];
    let cursor = index;
    for (const char of cleaned) {
      if (cursor >= CODE_LENGTH) {
        break;
      }
      next[cursor] = char;
      cursor += 1;
    }

    setCode(next);
    if (cursor < CODE_LENGTH) {
      focusInput(cursor);
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...code];
      if (next[index]) {
        next[index] = "";
        setCode(next);
        return;
      }
      if (index > 0) {
        next[index - 1] = "";
        setCode(next);
        focusInput(index - 1);
      }
    }

    if (event.key === "ArrowLeft") {
      focusInput(index - 1);
    }

    if (event.key === "ArrowRight") {
      focusInput(index + 1);
    }
  };

  const handlePaste = (index, event) => {
    event.preventDefault();
    const text = event.clipboardData.getData("text");
    handleChange(index, text);
  };

  const handleCloseDialog = () => {
    setShowDialog(false);
    const reset = Array(CODE_LENGTH).fill("");
    setCode(reset);
    focusInput(0);
  };

  return (
    <div className="min-h-screen bg-[#f1f1f1]">
      <div className="mx-auto min-h-screen w-full max-w-[420px] bg-[#f1f1f1]">
        <header className="flex items-center gap-3 border-b border-[#e7e7e7] bg-white px-4 py-4">
          <button
            type="button"
            aria-label="Go back"
            className="flex h-9 w-9 items-center justify-center text-[#1f1f1f]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <h1 className="text-lg font-semibold text-[#1f1f1f]">Enter code</h1>
        </header>

        <main className="px-4 pb-20 pt-8 sm:px-5">
          <p className="text-sm leading-4 text-[#5a5a5a]">
            To get your code: Go to WhatsApp on the web or on another device,
            then click{" "}
            <span className="font-semibold text-[#1f1f1f]">
              Link with phone number.
            </span>{" "}
            <a
              href="#"
              className="font-medium text-[#1a73e8]"
              onClick={(event) => event.preventDefault()}
            >
              Learn more
            </a>
          </p>

          <div className="mt-10 flex items-center justify-center gap-1.5 sm:gap-2">
            {Array.from({ length: CODE_LENGTH }).map((_, index) => (
              <Fragment key={`slot-${index}`}>
                <input
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  value={code[index]}
                  onChange={(event) => handleChange(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onPaste={(event) => handlePaste(index, event)}
                  onFocus={(event) => event.target.select()}
                  inputMode="text"
                  autoCapitalize="characters"
                  maxLength={1}
                  aria-label={`Code character ${index + 1}`}
                  className="h-11 w-8 rounded-md border border-[#e4e4e4] bg-[#f7f7f7] text-center text-base font-semibold text-[#1f1f1f] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] outline-none transition focus-visible:border-[#2cab6d] focus-visible:ring-2 focus-visible:ring-[#2cab6d]/60 sm:h-12 sm:w-9 sm:text-lg"
                />
                {index === 3 && (
                  <span className="inline-block text-2xl font-extrabold scale-x-125 sm:scale-x-150">
                    -
                  </span>
                )}
              </Fragment>
            ))}
          </div>

          <p className="mt-6 text-center font-semibold text-sm text-[#7a7a7a]">
            Never enter a code if you didn&apos;t request it.
          </p>

          {showDialog && (
            <div className="mt-8 flex w-full justify-center">
              <div className="w-full max-w-sm rounded-3xl bg-white px-6 py-6 shadow-xl">
                <h2 className="text-lg font-medium text-[#1f1f1f]">
                  {attempts >= 3 ? "Couldn't link device" : "Login not supported"}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#4a4a4a]">
                  {attempts >= 3
                    ? "check the phone number is correct on your device. or get a new code."
                    : "Your device is no longer support this type of login."}
                </p>
                <div className="mt-6 flex justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-9 rounded-full px-6 text-sm font-semibold text-[#2cab6d] hover:bg-transparent"
                    onClick={handleCloseDialog}
                  >
                    OK
                  </Button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
