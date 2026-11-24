import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const SESSION_KEY = "gavranfarm-visit-recorded";

/** Records one visit per browser session and returns the site-wide total. */
export function useVisitorCount(record = true) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      const already = window.sessionStorage.getItem(SESSION_KEY) === "1";
      const fn = record && !already ? "record_visit" : "get_visit_count";
      const { data, error } = await supabase.rpc(fn);
      if (error) return;
      if (fn === "record_visit") window.sessionStorage.setItem(SESSION_KEY, "1");
      if (!cancelled && typeof data === "number") setCount(data);
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [record]);
  return count;
}
