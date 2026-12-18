import { createSignal, onCleanup } from "solid-js";

const createMediaQuery = (query: string) => {
  const [matches, setMatches] = createSignal(typeof window !== "undefined" && window.matchMedia(query).matches);

  if (typeof window !== "undefined") {
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    onCleanup(() => mql.removeEventListener("change", onChange));
  }

  return matches;
};

export const isMobile = createMediaQuery("(max-width: 768px)");
