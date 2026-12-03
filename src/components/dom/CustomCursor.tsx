"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CursorEngine = dynamic(
  () => import("./cursor/CursorEngine").then((m) => m.CursorEngine),
  { ssr: false }
);

export function CustomCursor() {
  const [enableCursor, setEnableCursor] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine)");
    setEnableCursor(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setEnableCursor(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return enableCursor ? <CursorEngine /> : null;
}
