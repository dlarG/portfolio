import { useEffect, useState } from "react";

export default function TypedRole({ roles }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const full = roles[index];
    let delay = deleting ? 40 : 80;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 400;

    const timer = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setText(
          deleting
            ? full.slice(0, text.length - 1)
            : full.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, roles]);

  return (
    <p className="h-7 text-lg font-medium text-blue-400">
      {text}
      <span
        className="ml-0.5 inline-block h-5 w-px translate-y-1 animate-pulse bg-current"
        aria-hidden="true"
      />
    </p>
  );
}
