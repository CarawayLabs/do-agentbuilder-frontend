"use client";

import { useCallback, useEffect } from "react";
import { ChatKitPanel, type FactAction } from "@/components/ChatKitPanel";
import { useColorScheme } from "@/hooks/useColorScheme";
import { debugLog } from "@/lib/config";

export default function App() {
  const { scheme, setScheme } = useColorScheme();

  useEffect(() => {
    debugLog("App", "Component mounted", { scheme });
    return () => {
      debugLog("App", "Component unmounting");
    };
  }, [scheme]);

  useEffect(() => {
    debugLog("App", "Color scheme changed", { scheme });
  }, [scheme]);

  const handleWidgetAction = useCallback(async (action: FactAction) => {
    debugLog("App", "Widget action received", action);
  }, []);

  const handleResponseEnd = useCallback(() => {
    debugLog("App", "Response end callback triggered");
  }, []);

  const handleThemeRequest = useCallback((newScheme: typeof scheme) => {
    debugLog("App", "Theme change requested", { from: scheme, to: newScheme });
    setScheme(newScheme);
  }, [scheme, setScheme]);

  debugLog("App", "Rendering", { scheme });

  return (
    <main className="flex min-h-screen flex-col items-center justify-end bg-slate-100 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-5xl">
        <ChatKitPanel
          theme={scheme}
          onWidgetAction={handleWidgetAction}
          onResponseEnd={handleResponseEnd}
          onThemeRequest={handleThemeRequest}
        />
      </div>
    </main>
  );
}

