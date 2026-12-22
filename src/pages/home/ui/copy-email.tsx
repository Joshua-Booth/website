"use client";

import type { CopyLabel, CopyStatus } from "../model/copy-labels";

import { useEffect, useRef, useState } from "react";

import * as stylex from "@stylexjs/stylex";

import { EMAIL } from "@/shared/config/site";
import { button } from "@/shared/ui/button";
import { visuallyHidden } from "@/shared/ui/visually-hidden";

import { COPY_RESET_MS, copyLabels } from "../model/copy-labels";

const styles = stylex.create({
  // One grid cell holds every label
  copy: {
    display: "inline-grid",
  },
  label: {
    gridRow: 1,
    gridColumn: 1,
  },
  // Not display: none, so every label keeps its width in the shared cell and
  // the button stays as wide as the longest. aria-hidden keeps them out of the
  // button's name
  hidden: {
    visibility: "hidden",
  },
});

/**
 * Copies the address, since a mailto link alone depends on the visitor having a
 * mail app set up.
 */
export function CopyEmail({ addressId }: { addressId: string }) {
  const [label, setLabel] = useState<CopyLabel>("Copy email");
  const [announcement, setAnnouncement] = useState("");
  const reset = useRef(0);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
      clearTimeout(reset.current);
    };
  }, []);

  async function copy() {
    let status: CopyStatus;

    try {
      // eslint-disable-next-line baseline-js/use-baseline -- falls back to selecting the address below
      await navigator.clipboard.writeText(EMAIL);
      status = "Copied";
    } catch {
      const address = document.getElementById(addressId);
      const selection = getSelection();

      if (address && selection) {
        const range = document.createRange();

        range.selectNodeContents(address);
        selection.removeAllRanges();
        selection.addRange(range);
      }

      status = "Selected";
    }

    // The visitor can leave while the write is pending, after the cleanup ran
    if (!isMounted.current) return;

    setLabel(status);
    setAnnouncement(status);

    clearTimeout(reset.current);

    reset.current = window.setTimeout(() => {
      setLabel("Copy email");
      setAnnouncement("");
    }, COPY_RESET_MS);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void copy()}
        {...stylex.props(button.dark, styles.copy)}
      >
        {copyLabels(label).map(({ text, hidden }) => (
          <span
            key={text}
            aria-hidden={hidden || undefined}
            {...stylex.props(styles.label, hidden && styles.hidden)}
          >
            {text}
          </span>
        ))}
      </button>
      <span aria-live="polite" {...stylex.props(visuallyHidden.text)}>
        {announcement}
      </span>
    </>
  );
}
