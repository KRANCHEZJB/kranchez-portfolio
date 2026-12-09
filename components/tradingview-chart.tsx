"use client";

import { useEffect, useRef } from "react";

export function TradingViewChart({ compact = false }: { compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!host.current) return;
    const iframe = document.createElement("iframe");
    const params = new URLSearchParams({
      symbol: "FOREXCOM:XAUUSD",
      interval: compact ? "60" : "15",
      theme: "dark",
      style: "1",
      locale: "en",
      timezone: "Africa/Nairobi",
      hide_top_toolbar: compact ? "1" : "0",
      hide_legend: compact ? "1" : "0",
      saveimage: "0",
      hide_volume: "1",
      backgroundColor: "%230B1728",
      gridColor: "%231B2A3D",
      allow_symbol_change: "0",
      calendar: "0",
      details: "0",
      hotlist: "0",
      studies: "[]",
      withdateranges: compact ? "0" : "1",
      autosize: "1"
    });
    iframe.src = `https://www.tradingview.com/widgetembed/?${params.toString()}`;
    iframe.title = "TradingView FOREXCOM XAUUSD chart";
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("allowtransparency", "true");
    iframe.setAttribute("allowfullscreen", "true");
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.display = "block";
    host.current.replaceChildren(iframe);
    return () => { iframe.remove(); };
  }, [compact]);

  return <div className={compact ? "tv-host tv-host-compact" : "tv-host"} ref={host} />;
}
