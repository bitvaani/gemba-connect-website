"use client";

import { useState, useCallback, useRef, useEffect } from "react";

type LangCache = Record<string, string>;
type FullCache = Record<string, LangCache>;

const CACHE_KEY = "gemba_translations";

function readCache(): FullCache {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeCache(c: FullCache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(c));
  } catch {
    /* quota exceeded — ignore */
  }
}

/** Strings that don't need translating */
const SKIP_RE = /^[\d\s\W]*$/; // pure numbers, whitespace, symbols

/**
 * DOM-based page translation — optimised for speed.
 *
 * • Deduplicates text before sending
 * • Batches strings so each API call translates many at once
 * • Sends all batches in parallel
 * • Applies translations progressively as they arrive
 * • Caches in localStorage so repeat visits are instant
 * • Never injects DOM elements — only mutates textContent
 */
export function useTranslation() {
  const [currentLang, setCurrentLang] = useState("en");
  const [isTranslating, setIsTranslating] = useState(false);
  const originals = useRef<Map<Node, string>>(new Map());
  const userActivated = useRef(false);

  // On mount / HMR reload: force English, clear stale state
  useEffect(() => {
    document.documentElement.removeAttribute("data-lang");
    userActivated.current = false;
    setCurrentLang("en");
    originals.current.clear();
  }, []);

  /* ── collect translatable text nodes ────────────── */
  const collectTextNodes = useCallback((): Node[] => {
    const nodes: Node[] = [];
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
          const el = node.parentElement;
          if (!el) return NodeFilter.FILTER_REJECT;

          const tag = el.tagName.toLowerCase();
          if (
            ["script", "style", "code", "pre", "textarea", "input", "noscript", "svg"].includes(tag)
          )
            return NodeFilter.FILTER_REJECT;

          if (el.closest('.notranslate, [translate="no"]'))
            return NodeFilter.FILTER_REJECT;

          return NodeFilter.FILTER_ACCEPT;
        },
      }
    );
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }, []);

  /* ── apply a translation map to DOM ─────────────── */
  const applyTranslations = useCallback(
    (entries: { node: Node; raw: string; trimmed: string }[], langCache: LangCache) => {
      for (const { node, raw, trimmed } of entries) {
        const translated = langCache[trimmed];
        if (translated && translated !== trimmed) {
          const lead = raw.match(/^\s*/)?.[0] ?? "";
          const trail = raw.match(/\s*$/)?.[0] ?? "";
          node.textContent = lead + translated + trail;
        }
      }
    },
    []
  );

  /* ── restore originals ──────────────────────────── */
  const restorePage = useCallback(() => {
    originals.current.forEach((txt, node) => {
      node.textContent = txt;
    });
    originals.current.clear();
    setCurrentLang("en");
    document.documentElement.removeAttribute("data-lang");
  }, []);

  /* ── translate the page ─────────────────────────── */
  const translatePage = useCallback(
    async (langCode: string, isUserAction = false) => {
      if (langCode === "en") {
        restorePage();
        userActivated.current = false;
        return;
      }

      // Only translate if triggered by explicit user click
      if (isUserAction) {
        userActivated.current = true;
      }
      if (!userActivated.current) return;
      setIsTranslating(true);
      setCurrentLang(langCode);

      // Set data-lang on <html> for CSS font/size targeting
      document.documentElement.setAttribute("data-lang", langCode);

      try {
        // Restore before re-translating
        originals.current.forEach((txt, node) => {
          node.textContent = txt;
        });
        originals.current.clear();

        const textNodes = collectTextNodes();
        const cache = readCache();
        const langCache = cache[langCode] || {};

        const entries: { node: Node; raw: string; trimmed: string }[] = [];
        const uncached = new Set<string>();

        for (const node of textNodes) {
          const raw = node.textContent!;
          const trimmed = raw.trim();
          if (!trimmed) continue;

          originals.current.set(node, raw);
          entries.push({ node, raw, trimmed });

          // Skip strings that are purely numbers/symbols
          if (!SKIP_RE.test(trimmed) && !langCache[trimmed]) {
            uncached.add(trimmed);
          }
        }

        // If everything is cached, apply immediately
        if (uncached.size === 0) {
          applyTranslations(entries, langCache);
          setIsTranslating(false);
          return;
        }

        // Apply cached translations immediately — don't wait for API
        applyTranslations(entries, langCache);

        // Split into small chunks to avoid Google URL length limits
        // (large chunks cause separator-based batching to fail, falling
        // back to one-at-a-time which is very slow)
        const textsArr = Array.from(uncached);
        const CHUNK = 20;
        const chunkPromises: Promise<void>[] = [];

        for (let i = 0; i < textsArr.length; i += CHUNK) {
          const chunk = textsArr.slice(i, i + CHUNK);
          chunkPromises.push(
            fetch("/api/translate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ texts: chunk, targetLang: langCode }),
            })
              .then((res) => (res.ok ? res.json() : null))
              .then((data) => {
                if (data?.translations) {
                  chunk.forEach((t, idx) => {
                    if (data.translations[idx]) {
                      langCache[t] = data.translations[idx];
                    }
                  });
                  // Progressive: apply as each chunk arrives
                  applyTranslations(entries, langCache);
                }
              })
              .catch(() => {
                /* skip failed chunk */
              })
          );
        }

        await Promise.all(chunkPromises);

        cache[langCode] = langCache;
        writeCache(cache);

        // Final pass to catch anything missed
        applyTranslations(entries, langCache);
      } catch (err) {
        console.error("Translation failed:", err);
      } finally {
        setIsTranslating(false);
      }
    },
    [collectTextNodes, restorePage, applyTranslations]
  );

  return { translatePage, restorePage, currentLang, isTranslating, userActivated };
}
