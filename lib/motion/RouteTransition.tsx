"use client";

import { useRouter, usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useReducedMotionPreference } from "@/lib/motion/hooks";
import { scrollToHash, scrollToPosition } from "@/lib/scroll";

/* ------------------------------------------------------------------
   Route transition system — Phase 2 Stage 2.

   A lightweight film-inspired veil and page enter/exit, driven by a
   single state machine. It enhances navigation without delaying it:
   the destination is pushed immediately (in parallel with the exit) and
   the enter runs as soon as the route is ready. CSS classes + the
   shared --motion-* tokens drive the visuals; the reduced-motion CSS
   block in globals.css neutralizes all movement automatically.

   Overlay layering: content < veil (z-80) < header (z-90). The header
   stays stable above the veil. The mobile menu (z-89) is closed before
   navigation so only one pointer-blocking layer ever exists.
   ------------------------------------------------------------------ */

export type RouteTransitionState =
  | "idle"
  | "navigation-requested"
  | "exiting"
  | "waiting"
  | "entering"
  | "complete"
  | "failed";

type RouteTransitionContextValue = {
  state: RouteTransitionState;
  pendingHref: string | null;
};

const RouteTransitionContext = createContext<RouteTransitionContextValue>({
  state: "idle",
  pendingHref: null
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

const ENTER_MS = 320;
const WAITING_MS = 420;
const FAILSAFE_MS = 4500;

const EXT_PROTOCOLS = /^(mailto:|tel:|javascript:|data:)/i;

export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotionPreference();

  const pageRef = useRef<HTMLDivElement>(null);
  const [ui, setUi] = useState<{ state: RouteTransitionState; pendingHref: string | null }>({
    state: "idle",
    pendingHref: null
  });

  const m = useRef({
    inFlight: false,
    historyNav: false,
    arrived: false,
    targetHash: null as string | null,
    gen: 0,
    waitingTimer: 0 as number | undefined,
    failsafeTimer: 0 as number | undefined,
    classTimer: 0 as number | undefined,
    enterTimer: 0 as number | undefined
  }).current;

  const clearTimers = useCallback(() => {
    window.clearTimeout(m.waitingTimer);
    window.clearTimeout(m.failsafeTimer);
    window.clearTimeout(m.classTimer);
    window.clearTimeout(m.enterTimer);
  }, [m]);

  const cleanup = useCallback(() => {
    document.body.classList.remove("route-transitioning");
    delete document.body.dataset.pendingRoute;
    pageRef.current?.classList.remove("route-enter-from", "route-enter");
  }, []);

  const runEnter = useCallback(() => {
    const wrapper = pageRef.current;
    if (!wrapper) return;
    document.body.classList.remove("route-transitioning");
    delete document.body.dataset.pendingRoute;
    wrapper.classList.remove("route-enter");
    wrapper.classList.add("route-enter-from");
    void wrapper.offsetWidth;
    wrapper.classList.remove("route-enter-from");
    wrapper.classList.add("route-enter");
    window.clearTimeout(m.classTimer);
    m.classTimer = window.setTimeout(() => {
      wrapper.classList.remove("route-enter");
    }, ENTER_MS + 40);
  }, [m]);

  const startEnter = useCallback(() => {
    const gen = ++m.gen;
    setUi({ state: "entering", pendingHref: null });
    window.dispatchEvent(new Event("amtreol:route-settled"));
    runEnter();
    window.clearTimeout(m.enterTimer);
    m.enterTimer = window.setTimeout(() => {
      if (gen !== m.gen) return;
      setUi({ state: "complete", pendingHref: null });
      pageRef.current?.focus({ preventScroll: true });
    }, ENTER_MS + 40);
  }, [m, runEnter]);

  const failsafe = useCallback(() => {
    clearTimers();
    cleanup();
    m.inFlight = false;
    setUi({ state: "failed", pendingHref: null });
    window.dispatchEvent(new Event("amtreol:route-settled"));
    window.setTimeout(() => {
      setUi((s) => (s.state === "failed" ? { ...s, state: "complete" } : s));
    }, 400);
  }, [clearTimers, cleanup, m]);

  const beginNavigation = useCallback(
    (el: HTMLAnchorElement) => {
      const href = el.getAttribute("href") as string;
      const url = new URL(href, window.location.origin);
      const current = new URL(window.location.href);
      const samePath = url.pathname === current.pathname;

      // Overlay coordination: close the mobile menu before navigation.
      if (el.closest("#site-mobile-menu")) {
        window.dispatchEvent(new Event("amtreol:close-mobile-menu"));
      }

      if (samePath && !url.hash) {
        return; // redundant same-page link — no-op
      }

      // Rapid navigation: retarget the pending route until it has arrived.
      if (m.inFlight && !m.arrived) {
        const gen = ++m.gen;
        m.targetHash = url.hash ? url.hash.slice(1) : null;
        document.body.dataset.pendingRoute = url.pathname;
        setUi((s) => ({ ...s, pendingHref: url.pathname + url.hash }));
        window.dispatchEvent(
          new CustomEvent("amtreol:route-pending", { detail: { href: url.pathname } })
        );
        clearTimers();
        m.waitingTimer = window.setTimeout(() => {
          if (gen !== m.gen) return;
          setUi((s) => (s.state === "exiting" ? { ...s, state: "waiting" } : s));
        }, WAITING_MS);
        m.failsafeTimer = window.setTimeout(() => {
          if (gen !== m.gen) return;
          failsafe();
        }, FAILSAFE_MS);
        router.push(href, { scroll: false });
        return;
      }
      if (m.inFlight) return;

      // Same-page hash — quick anchor scroll, no veil, no full transition.
      if (samePath && url.hash) {
        const gen = ++m.gen;
        m.inFlight = true;
        router.push(href, { scroll: false });
        requestAnimationFrame(() => {
          if (gen !== m.gen) return;
          scrollToHash(url.hash.slice(1), { immediate: reduced });
          m.inFlight = false;
        });
        return;
      }

      const gen = ++m.gen;
      m.inFlight = true;
      m.arrived = false;
      m.historyNav = false;
      m.targetHash = url.hash ? url.hash.slice(1) : null;

      // Reduced motion: immediate route change, no exit, no veil.
      if (reduced) {
        router.push(href, { scroll: false });
        m.waitingTimer = window.setTimeout(() => {
          if (gen !== m.gen) return;
          m.inFlight = false;
        }, 300);
        return;
      }

      document.body.classList.add("route-transitioning");
      document.body.dataset.pendingRoute = url.pathname;
      setUi({ state: "exiting", pendingHref: url.pathname + url.hash });
      window.dispatchEvent(
        new CustomEvent("amtreol:route-pending", { detail: { href: url.pathname } })
      );

      // Start loading the destination immediately, in parallel with the exit.
      router.push(href, { scroll: false });

      m.waitingTimer = window.setTimeout(() => {
        if (gen !== m.gen) return;
        setUi((s) => (s.state === "exiting" ? { ...s, state: "waiting" } : s));
      }, WAITING_MS);

      m.failsafeTimer = window.setTimeout(() => {
        if (gen !== m.gen) return;
        failsafe();
      }, FAILSAFE_MS);
    },
    [m, reduced, router, clearTimers, failsafe]
  );

  const eligible = useCallback((el: HTMLAnchorElement, event: MouseEvent): boolean => {
    if (event.defaultPrevented) return false;
    if (event.button !== 0) return false;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
    if (el.target && el.target !== "_self") return false;
    if (el.hasAttribute("download")) return false;
    const href = el.getAttribute("href");
    if (!href) return false;
    if (EXT_PROTOCOLS.test(href)) return false;
    if (href.startsWith("//")) return false;
    try {
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return false;
    } catch {
      return false;
    }
    return true;
  }, []);

  // Capture-phase click interception for internal navigation.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const el = target && typeof target.closest === "function" ? target.closest("a") : null;
      if (!el) return;
      if (!eligible(el, event)) return;
      event.preventDefault();
      event.stopPropagation();
      beginNavigation(el);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [eligible, beginNavigation]);

  // Route readiness — run the enter once the destination has rendered.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    clearTimers();
    m.arrived = true;
    m.inFlight = false;
    if (m.historyNav) {
      // Browser Back/Forward — light enter; browser restores the position.
      m.historyNav = false;
      startEnter();
      return;
    }
    const hash = m.targetHash;
    m.targetHash = null;
    startEnter();
    if (hash) {
      requestAnimationFrame(() => scrollToHash(hash, { immediate: reduced }));
    } else {
      scrollToPosition(0, true);
    }
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Browser Back/Forward.
  useEffect(() => {
    const onPopState = () => {
      clearTimers();
      m.historyNav = true;
      m.inFlight = false;
      m.arrived = false;
      m.gen += 1;
      cleanup();
      setUi({ state: "idle", pendingHref: null });
      window.dispatchEvent(new Event("amtreol:route-settled"));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [clearTimers, cleanup, m]);

  // Unmount cleanup.
  useEffect(() => {
    return () => {
      clearTimers();
      cleanup();
    };
  }, [clearTimers, cleanup]);

  const contextValue = useMemo(
    () => ({ state: ui.state, pendingHref: ui.pendingHref }),
    [ui.state, ui.pendingHref]
  );

  return (
    <RouteTransitionContext.Provider value={contextValue}>
      <div ref={pageRef} className="route-page" tabIndex={-1}>
        {children}
      </div>
      <div className="route-veil" aria-hidden="true">
        <span className="route-veil-sheen" aria-hidden="true" />
      </div>
      <p className="route-status" role="status" aria-live="polite">
        {ui.state === "waiting" ? "Loading page" : ""}
      </p>
    </RouteTransitionContext.Provider>
  );
}
