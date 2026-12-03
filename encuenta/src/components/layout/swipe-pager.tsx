"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MOBILE_PRIMARY } from "./nav-items";

/**
 * En el celular: deslizar a los lados cambia entre las pantallas principales
 * (Inicio → Movimientos → Planificar → Obligaciones). El contenido sigue al dedo.
 * No se activa sobre el campo donde estás escribiendo, tablas que se desplazan ni en pantallas grandes.
 */
const THRESHOLD = 0.22; // fracción del ancho para cambiar de pantalla
const FLICK_SPEED = 0.45; // px/ms: un movimiento rápido también cuenta
const EDGE = 24; // px: el borde izquierdo es del gesto "atrás" del sistema
const HINT_KEY = "encuenta.swipe-hint";

let pendingEnter: "left" | "right" | null = null;

function indexOf(pathname: string) {
  return MOBILE_PRIMARY.findIndex((h) => pathname === h || pathname.startsWith(h + "/"));
}

function blocked(target: EventTarget | null, dx: number): boolean {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body) {
    if (el.matches("[data-no-swipe], [role=dialog], input[type=range], [contenteditable=true]")) return true;
    // En un campo donde estás escribiendo, deslizar mueve el cursor: no cambiar de pantalla.
    if (el.matches("input, textarea, select") && el === document.activeElement) return true;
    const style = getComputedStyle(el);
    if ((style.overflowX === "auto" || style.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1) {
      // Deja que la tabla se desplace mientras pueda hacerlo en esa dirección.
      if (dx < 0 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1) return true;
      if (dx > 0 && el.scrollLeft > 0) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export function SwipePager({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState(false);
  const index = indexOf(pathname);

  // Pantallas vecinas listas de antemano para que el cambio sea inmediato.
  useEffect(() => {
    if (index < 0) return;
    if (index > 0) router.prefetch(MOBILE_PRIMARY[index - 1]);
    if (index < MOBILE_PRIMARY.length - 1) router.prefetch(MOBILE_PRIMARY[index + 1]);
  }, [index, router]);

  // Animación de entrada de la nueva pantalla.
  useEffect(() => {
    const node = ref.current;
    if (!node || !pendingEnter) return;
    const from = pendingEnter === "left" ? "-28%" : "28%";
    pendingEnter = null;
    node.animate([{ transform: `translateX(${from})`, opacity: 0.3 }, { transform: "none", opacity: 1 }], {
      duration: 260,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    });
  }, [pathname]);

  // Aviso la primera vez.
  useEffect(() => {
    if (index < 0 || !window.matchMedia("(max-width: 1023px)").matches) return;
    try {
      if (localStorage.getItem(HINT_KEY)) return;
      localStorage.setItem(HINT_KEY, "1");
    } catch {
      return;
    }
    const show = setTimeout(() => setHint(true), 600);
    const hide = setTimeout(() => setHint(false), 4100);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [index]);

  useEffect(() => {
    const node = ref.current;
    if (!node || index < 0) return;
    const mobile = window.matchMedia("(max-width: 1023px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let startX = 0, startY = 0, startT = 0, dx = 0;
    let mode: "idle" | "pending" | "drag" | "off" = "idle";
    let target: EventTarget | null = null;

    const setX = (x: number, animate = false) => {
      node.style.transition = animate ? "transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)" : "none";
      node.style.transform = x ? `translateX(${x}px)` : "";
    };

    const onStart = (e: TouchEvent) => {
      if (!mobile.matches || e.touches.length !== 1) return void (mode = "off");
      const t = e.touches[0];
      if (t.clientX < EDGE) return void (mode = "off");
      startX = t.clientX; startY = t.clientY; startT = e.timeStamp; dx = 0;
      target = e.target;
      mode = "pending";
    };

    const onMove = (e: TouchEvent) => {
      if (mode === "off" || mode === "idle") return;
      const t = e.touches[0];
      const mx = t.clientX - startX, my = t.clientY - startY;
      if (mode === "pending") {
        if (Math.abs(mx) < 10 && Math.abs(my) < 10) return;
        if (Math.abs(my) > Math.abs(mx) * 0.75 || blocked(target, mx)) return void (mode = "off");
        mode = "drag";
      }
      dx = mx;
      const atEnd = (dx > 0 && index === 0) || (dx < 0 && index === MOBILE_PRIMARY.length - 1);
      if (!reduced.matches) setX(atEnd ? dx * 0.2 : dx * 0.85); // resistencia al llegar al final
    };

    const onEnd = (e: TouchEvent) => {
      if (mode !== "drag") return void (mode = "idle");
      mode = "idle";
      const width = window.innerWidth;
      const speed = Math.abs(dx) / Math.max(1, e.timeStamp - startT);
      const next = dx < 0 ? index + 1 : index - 1;
      const go = next >= 0 && next < MOBILE_PRIMARY.length && (Math.abs(dx) > width * THRESHOLD || (speed > FLICK_SPEED && Math.abs(dx) > 40));
      if (!go) return setX(0, true);
      pendingEnter = dx < 0 ? "right" : "left";
      if (reduced.matches) {
        setX(0);
        pendingEnter = null;
      } else {
        setX(dx < 0 ? -width : width, true);
      }
      navigator.vibrate?.(8);
      router.push(MOBILE_PRIMARY[next], { scroll: true });
    };

    const onCancel = () => {
      if (mode === "drag") setX(0, true);
      mode = "idle";
    };

    node.addEventListener("touchstart", onStart, { passive: true });
    node.addEventListener("touchmove", onMove, { passive: true });
    node.addEventListener("touchend", onEnd);
    node.addEventListener("touchcancel", onCancel);
    return () => {
      node.removeEventListener("touchstart", onStart);
      node.removeEventListener("touchmove", onMove);
      node.removeEventListener("touchend", onEnd);
      node.removeEventListener("touchcancel", onCancel);
    };
  }, [index, router]);

  // Al llegar a la nueva pantalla, quitar el desplazamiento del gesto anterior.
  useEffect(() => {
    const node = ref.current;
    if (node) {
      node.style.transition = "none";
      node.style.transform = "";
    }
  }, [pathname]);

  return (
    <>
      {/* Sin transform en reposo: así los elementos "fixed" de cada pantalla siguen fijos a la ventana. */}
      <div ref={ref} className="touch-pan-y">
        {children}
      </div>
      {hint ? (
        <p role="status" className="rise pointer-events-none fixed inset-x-0 bottom-24 z-30 mx-auto w-max rounded-full bg-graphite px-4 py-2 text-[13px] font-medium text-white shadow-card lg:hidden">
          ← Desliza para cambiar de pantalla →
        </p>
      ) : null}
    </>
  );
}
