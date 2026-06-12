"use client";
import { Input } from "@heroui/react";

import ConfettiButton from "@/components/confettiButton";
import { title } from "@/components/primitives";
export default function DocsPage() {
  return (
    <div>
      <h1 className={title()}>Docs</h1>

      <div className="my-20">
        <span className="text-2xl mr-6">Enter your thoughts</span>{" "}
        <span className="text-xs" />
        <Input
          aria-label="Name"
          className="w-64"
          placeholder="Enter
         "
        />
      </div>

      <div className="flex gap-4">
        <ConfettiButton />
      </div>
    </div>
  );
}
