"use client";

import { useEffect } from "react";
import { FaXmark } from "react-icons/fa6";

type ContentModalProps = {
  open: boolean;
  title: string;
  eyebrow?: string;
  onClose: () => void;
  children: React.ReactNode;
};

const ContentModal = ({
  open,
  title,
  eyebrow,
  onClose,
  children,
}: ContentModalProps) => {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black-100/80 px-4 py-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.14] bg-[#04071d] p-6 shadow-2xl md:p-8"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close details"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-white transition hover:bg-white/[0.1]"
        >
          <FaXmark />
        </button>

        {eyebrow && (
          <p className="pr-12 text-xs font-bold uppercase tracking-[0.2em] text-purple">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-2 pr-12 text-3xl font-bold text-white md:text-4xl">
          {title}
        </h2>

        <div className="mt-8 space-y-8 text-white-100">{children}</div>
      </div>
    </div>
  );
};

export default ContentModal;
