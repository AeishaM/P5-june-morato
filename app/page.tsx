"use client";

import { useState } from "react";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { Button } from "@heroui/button";
import Link from "next/link";

import { title, subtitle } from "@/components/primitives";

export default function Home() {
  const [spinning, setSpinning] = useState(false);

  const spinButton = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 1500);
  };

  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-xl text-center justify-center">
        <span className={title()}>&nbsp;</span>
        <span className={title({ color: "pink" })}>
          <span className="text-5xl">Brilliance Merch</span>
          &nbsp;
        </span>
        <br />
        <span className={title()} />
        <div className={subtitle({ class: "mt-4" })}>
          <span className="text-3xl">Brilliace For All!</span>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          as={Link}
          color="secondary"
          href="https://docs.google.com/forms/d/e/1FAIpQLSfdu8tpsWd0tl8H_ijFOJsfvpf_99MvSn7yqJZ0FH0LlQkK5Q/viewform"
          radius="full"
          target="_blank"
        >
          Order Form
        </Button>

        <div className={spinning ? "animate-spin" : ""}>
          <Button radius="full" variant="ghost" onPress={spinButton}>
            Spin
          </Button>
        </div>
      </div>

      <div className="mt-8">
        <Snippet hideCopyButton hideSymbol variant="bordered">
          <span>
            Get started by editing <Code color="primary">app/page.tsx</Code>
          </span>
        </Snippet>
      </div>
    </section>
  );
}
