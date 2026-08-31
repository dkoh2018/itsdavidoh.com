"use client";

import { useCallback, useState } from "react";
import { MacLayer } from "./mac/mac-layer";
import { NowPage } from "./now-page";

export function HomeClient() {
  const [open, setOpen] = useState(false);
  const expand = useCallback(() => setOpen(true), []);
  const collapse = useCallback(() => setOpen(false), []);

  return (
    <>
      <NowPage onOpenDesktop={expand} />
      <MacLayer open={open} onOpen={expand} onClose={collapse} />
    </>
  );
}
