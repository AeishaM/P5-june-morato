"use client";

import { useState } from "react";
import { Input } from "@heroui/react";

import ConfettiButton from "@/components/confettiButton";
import { title } from "@/components/primitives";

export default function DocsPage() {
  const [inputValue, setInputValue] = useState("");
  const [submittedText, setSubmittedText] = useState("");

  const handleSubmit = () => {
    setSubmittedText(inputValue);
  };

  return (
    <div>
      <h1 className={title()}>Questions, Comments, Concerns?</h1>

      <div className="my-20">
        <span className="text-2xl mr-6">Enter your thoughts</span>

        <Input
          aria-label="Thoughts"
          className="w-64"
          placeholder="Enter your thoughts"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>

      <div className="flex gap-4">
        <button
          className="px-4 py-2 bg-pink-300 text-white rounded"
          onClick={handleSubmit}
        >
          Submit
        </button>

        <ConfettiButton />
      </div>

      {submittedText && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold">You submitted:</h2>
          <p>{submittedText}</p>
        </div>
      )}
    </div>
  );
}
