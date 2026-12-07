"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const AIChatWidget = dynamic(() => import("@/components/chat/AIChatWidget"), {
  ssr: false,
});

const OPEN_EVENT = "anthem:open-chat";

/**
 * The widget chunk loads after first paint. This shell stays mounted so an
 * early "open chat" click is remembered and applied once the chunk arrives.
 */
export default function AIChatWidgetLazy() {
  const [openToken, setOpenToken] = useState(0);

  useEffect(() => {
    const onOpen = () => setOpenToken((token) => token + 1);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  return <AIChatWidget openToken={openToken} />;
}
