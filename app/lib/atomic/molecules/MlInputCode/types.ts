import React from "react";

export interface MlInputCodeProps {
  code: string[];
  inputRefs: React.RefObject<(HTMLInputElement | null)[]>;
  handleChange: (index: number, value: string) => void;
  handleKeyDown: (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => void;
  handlePaste: (e: React.ClipboardEvent<HTMLInputElement>) => void;
  CODE_LENGTH: number;
}
