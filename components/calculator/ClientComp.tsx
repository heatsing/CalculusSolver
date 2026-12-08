"use client";

import dynamic from "next/dynamic";

const CalculusPanel = dynamic(() =>
  import("./scientific-calculus-calculator").then((module) => module.ScientificCalculusCalculator)
);
const TopicPanel = dynamic(() =>
  import("./tool-calculator-workspace").then((module) => module.ToolCalculatorWorkspace)
);

const variants = {
  "/calculus-calculator": "calculus",
  "/derivative-calculator": "derivative",
  "/integral-calculator": "integral",
  "/limit-calculator": "limit"
} as const;

export default function ClientComp({ path, title, mode }: { path: string; title: string; mode: string }) {
  const variant = variants[path as keyof typeof variants];
  return variant ? <CalculusPanel variant={variant} /> : <TopicPanel title={title} mode={mode} />;
}
