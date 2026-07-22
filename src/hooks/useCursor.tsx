"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type CursorType = "default" | "hover" | "click" | "drag" | "loading" | "disabled" | "project";

interface CursorContextType {
  cursorType: CursorType;
  cursorText: string;
  setCursorType: (type: CursorType) => void;
  setCursorText: (text: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [cursorType, setCursorTypeState] = useState<CursorType>("default");
  const [cursorText, setCursorTextState] = useState<string>("");

  const setCursorType = useCallback((type: CursorType) => {
    setCursorTypeState(type);
  }, []);

  const setCursorText = useCallback((text: string) => {
    setCursorTextState(text);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorTypeState("default");
    setCursorTextState("");
  }, []);

  const value = {
    cursorType,
    cursorText,
    setCursorType,
    setCursorText,
    resetCursor,
  };

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

export function useCursor() {
  const context = useContext(CursorContext);
  if (context === undefined) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
}
