"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { type Lang, type Text, tx } from "./i18n";

// The chosen language lives in localStorage so it survives page changes.
// This is browser-only UI state: nothing is sent anywhere.
const KEY = "sheshbela-lang";
const listeners = new Set<() => void>();

function read(): Lang {
  try {
    // A shared link like /demo/?lang=bn opens straight in Bangla.
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "bn" || fromUrl === "en") return fromUrl;
    return localStorage.getItem(KEY) === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function useLang() {
  const lang = useSyncExternalStore(subscribe, read, () => "en" as Lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      // Keep a ?lang= choice when moving to other pages. Only the URL value is
      // written: the first (server-matching) render is always "en".
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      if (fromUrl === "bn" || fromUrl === "en") localStorage.setItem(KEY, fromUrl);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem(KEY, next);
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        window.history.replaceState(window.history.state, "", url);
      }
    } catch {
      /* private mode: language just won't persist */
    }
    listeners.forEach((l) => l());
  }, []);

  const t = useCallback((text: Text) => tx(text, lang), [lang]);

  return { lang, setLang, t };
}
