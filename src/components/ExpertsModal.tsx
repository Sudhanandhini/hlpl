import { useEffect, useRef, useState } from "react";
import TechQuestionForm from "./TechQuestionForm";

// "Speak to Our Experts" popup. Any element with data-ask-experts opens it
// (optionally data-ask-experts="poultry" to pre-select the business vertical).
// Those elements are links to /knowledge-centre/#ask, so they still work before this loads.

export default function ExpertsModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [vertical, setVertical] = useState("");
  const [round, setRound] = useState(0); // fresh, empty form each time it opens after a submit

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const el = (e.target as Element).closest?.("[data-ask-experts]");
      const dlg = ref.current;
      if (!el || !dlg) return;
      e.preventDefault();
      setVertical(el.getAttribute("data-ask-experts") || "");
      if (!dlg.open) dlg.showModal();
      setTimeout(() => dlg.querySelector<HTMLElement>("input:not([type=file]):not([tabindex='-1'])")?.focus(), 50);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="experts-modal"
      aria-labelledby="experts-modal-title"
      onClick={(e) => e.target === ref.current && close()} // click on the dimmed backdrop
      onClose={() => {
        if (ref.current?.querySelector(".ok.show")) setRound((r) => r + 1);
      }}
    >
      <div className="experts-modal-in">
        <button type="button" className="experts-modal-x" onClick={close} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <div className="experts-modal-head">
          <span>Ask Our Experts</span>
          <h2 id="experts-modal-title">Have a Technical Question?</h2>
          <p>Connect with our technical team for guidance on nutrition, product applications, health management and productivity-related requirements.</p>
        </div>
        <TechQuestionForm key={round} idPrefix="m" vertical={vertical} heading="Your details and question" />
      </div>
    </dialog>
  );
}
