"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Calculator, X } from "lucide-react";
import dynamic from "next/dynamic";

const ScientificDesk = dynamic(() =>
  import("./scientific-desk").then((m) => m.ScientificDesk),
);

export function DeskLauncher() {
  const [opened, setOpened] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  useEffect(() => {
    setOpened(false);
  }, [path]);
  useEffect(() => {
    if (opened) dialog.current?.showModal();
  }, [opened]);
  function open() {
    const inline = document.querySelector<HTMLElement>(
      "[data-scientific-desk]",
    );
    if (inline?.shadowRoot) {
      inline.scrollIntoView({ block: "start" });
      inline.shadowRoot
        .querySelector<HTMLInputElement>("input")
        ?.focus({ preventScroll: true });
    } else setOpened(true);
  }
  return (
    <>
      <button
        type="button"
        onClick={open}
        title="Open scientific calculator"
        aria-label="Open scientific calculator"
        className="ml-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#20385f] hover:bg-blue-50"
      >
        <Calculator aria-hidden="true" size={21} />
      </button>
      {opened && (
        <dialog
          ref={dialog}
          aria-label="Scientific calculator"
          onClose={() => setOpened(false)}
          className="fixed inset-0 m-auto max-h-[90dvh] w-[min(1120px,96vw)] max-w-none overflow-auto rounded-xl bg-white p-3 shadow-2xl backdrop:bg-black/40 sm:p-5"
        >
          <div className="mb-2 flex justify-end">
            <button
              aria-label="Close scientific calculator"
              onClick={() => dialog.current?.close()}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>
          <ScientificDesk />
        </dialog>
      )}
    </>
  );
}
