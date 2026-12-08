import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

// Dropdown for the solution finder. A custom listbox rather than a native <select>, so the open list
// matches the field's width and long options wrap instead of being cut off or running off a phone screen.
// Keyboard: Enter/Space/ArrowDown opens; arrows, Home and End move; Enter selects; Escape or Tab closes.

type Option = { value: string; label: string };

type Props = {
  label: string; // accessible name, e.g. "Business vertical"
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  dark?: boolean; // white text on the dark photo column
};

export default function FinderSelect({ label, options, value, onChange, dark = false }: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const selectedIdx = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const selected = options[selectedIdx];

  // close on a click or tap outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // keep the highlighted option in view
  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    setActive(selectedIdx);
    setOpen(true);
  };
  const choose = (i: number) => {
    const opt = options[i];
    if (opt && opt.value !== value) onChange(opt.value);
    setOpen(false);
    btn.current?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => Math.min(a + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div className={`f-dd${dark ? " f-dd-dark" : ""}${open ? " open" : ""}`} ref={root}>
      <button
        ref={btn}
        type="button"
        className="f-dd-btn"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
      >
        <span className="f-dd-val">{selected?.label}</span>
        <svg className="f-dd-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <ul className="f-dd-list" id={`${id}-list`} role="listbox" aria-label={label} ref={list} hidden={!open}>
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-${i}`}
            data-i={i}
            role="option"
            aria-selected={i === selectedIdx}
            className={`f-dd-opt${i === active ? " active" : ""}${i === selectedIdx ? " on" : ""}`}
            onPointerEnter={() => setActive(i)}
            onClick={() => choose(i)}
          >
            {o.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
