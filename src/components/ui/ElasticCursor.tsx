"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePreloader } from "../preloader";

const DIAMETER = 50;
const HOVER_PADDING = 10;
const MAX_STRETCH = 0.35;
const STRETCH_WIDTH = 300;
const MORPH_SECONDS = 0.25;
const ease = gsap.parseEase("power2.out");

export default function ElasticCursor() {
  const { loadingPercent, isLoading } = usePreloader();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const jellyRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (isMobile || isLoading || !jellyRef.current || !dotRef.current) return;
    return attachCursor(jellyRef.current, dotRef.current);
  }, [isLoading, isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div
        ref={jellyRef}
        id="jelly-id"
        aria-hidden
        hidden={!isLoading}
        className="jelly-blob fixed left-0 top-0 z-[10051] pointer-events-none will-change-transform border-2 border-black dark:border-white"
        style={{
          backdropFilter: "invert(100%)",
          transform: "translate(-50%, -50%)",
          width: isLoading ? loadingPercent * 2 + "vw" : DIAMETER,
          height: isLoading ? "2rem" : DIAMETER,
          borderRadius: isLoading ? "1rem" : DIAMETER,
        }}
      />
      <div
        ref={dotRef}
        aria-hidden
        hidden
        className="fixed left-0 top-0 z-[10052] pointer-events-none size-3 rounded-full"
        style={{ backdropFilter: "invert(100%)" }}
      />
    </>
  );
}

function attachCursor(jelly: HTMLDivElement, dot: HTMLDivElement) {
  const pointer = { x: 0, y: 0 };
  const pos = { x: 0, y: 0 };
  const followX = gsap.quickTo(pos, "x", { duration: 0.2, ease });
  const followY = gsap.quickTo(pos, "y", { duration: 0.2, ease });
  const shape = { x: 0, y: 0, width: DIAMETER, height: DIAMETER, radius: DIAMETER };
  let from = { ...shape };
  let hovered: Element | null = null;
  let preserveColor = false;
  let started = -Infinity;
  let active = false;
  let ticking = false;
  let needsHitTest = false;

  function wake() {
    if (ticking || !active) return;
    ticking = true;
    gsap.ticker.add(draw);
  }

  function sleep() {
    if (!ticking) return;
    ticking = false;
    gsap.ticker.remove(draw);
  }

  function setTarget(element: Element | null) {
    const hide = !element || !!element.closest('[data-no-custom-cursor="true"]');
    if (hide !== jelly.hidden) jelly.hidden = dot.hidden = hide;
    const next = hide ? null : element?.closest(".cursor-can-hover") ?? null;
    const overPhoto = !!element?.closest("[data-cursor-preserve-color]");
    if (next === hovered && overPhoto === preserveColor) return;

    // Changing the filter over a photo must not restart the cursor animation.
    if (next !== hovered) {
      from = { ...shape };
      started = gsap.ticker.time;
      hovered = next;
    }
    preserveColor = overPhoto;
    const crisp = hovered?.closest("[data-cursor-crisp]");
    jelly.style.background = crisp ? "white" : "";
    jelly.style.mixBlendMode = crisp ? "difference" : "";
    jelly.style.borderColor = crisp ? "rgb(255 255 255 / 0.9)" : "";
    jelly.style.backdropFilter = crisp || overPhoto ? "none" : "invert(100%)";
    dot.style.backdropFilter = overPhoto ? "none" : "invert(100%)";
    dot.style.background = overPhoto ? "white" : "";
    dot.style.boxShadow = overPhoto ? "0 0 0 1px rgb(0 0 0 / 0.5)" : "";
  }

  function draw(time: number) {
    if (needsHitTest || hovered?.isConnected === false) {
      needsHitTest = false;
      setTarget(document.elementFromPoint(pointer.x, pointer.y));
    }
    if (jelly.hidden) return sleep();

    const progress = ease(Math.min(1, (time - started) / MORPH_SECONDS));
    const rect = hovered?.getBoundingClientRect();
    let angle = 0;
    let stretch = 0;
    if (rect) {
      // Track moving controls without restarting the morph on every mouse event.
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const width = rect.width + 2 * HOVER_PADDING;
      const height = rect.height + 2 * HOVER_PADDING;
      if (
        progress === 1 && shape.radius === 10 &&
        shape.x === x && shape.y === y &&
        shape.width === width && shape.height === height
      ) return;

      shape.x = from.x + (x - from.x) * progress;
      shape.y = from.y + (y - from.y) * progress;
      shape.width = from.width + (width - from.width) * progress;
      shape.height = from.height + (height - from.height) * progress;
      shape.radius = from.radius + (10 - from.radius) * progress;
    } else {
      shape.x = from.x + (pos.x - from.x) * progress;
      shape.y = from.y + (pos.y - from.y) * progress;
      const dx = (pointer.x - pos.x) * 1.2;
      const dy = (pointer.y - pos.y) * 1.2;
      const speed = Math.min(Math.hypot(dx, dy) / 735, MAX_STRETCH);
      shape.width = from.width + (DIAMETER + speed * STRETCH_WIDTH - from.width) * progress;
      shape.height = from.height + (DIAMETER - from.height) * progress;
      shape.radius = from.radius + (DIAMETER - from.radius) * progress;
      // Let the outline contract before rotating it into the direction of travel.
      if (shape.width <= DIAMETER + STRETCH_WIDTH * MAX_STRETCH && shape.height <= DIAMETER * 1.25) {
        stretch = speed * progress;
        angle = Math.atan2(dy, dx);
      }
      if (progress === 1 && speed < 0.000001) sleep();
    }

    jelly.style.width = shape.width + "px";
    jelly.style.height = shape.height + "px";
    jelly.style.borderRadius = shape.radius + "px";
    jelly.style.transform = `translate3d(${shape.x}px,${shape.y}px,0) translate(-50%,-50%) rotate(${angle}rad) scale(${1 + stretch},${1 - stretch * 2})`;
  }

  function move(event: MouseEvent) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!active) {
      active = true;
      shape.x = pos.x = pointer.x;
      shape.y = pos.y = pointer.y;
    }
    setTarget(event.target instanceof Element ? event.target : null);
    dot.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0) translate(-50%,-50%)`;
    followX(pointer.x);
    followY(pointer.y);
    wake();
  }

  function refresh() {
    needsHitTest = true;
    wake();
  }

  function reset() {
    active = false;
    sleep();
    followX.tween.pause();
    followY.tween.pause();
    setTarget(null);
    shape.width = shape.height = shape.radius = DIAMETER;
    started = -Infinity;
  }

  function leave(event: MouseEvent) {
    if (!event.relatedTarget) reset();
  }

  window.addEventListener("mousemove", move, { passive: true });
  window.addEventListener("mouseover", move, { passive: true });
  window.addEventListener("mouseout", leave);
  window.addEventListener("scroll", refresh, true);
  window.addEventListener("resize", refresh);
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", reset);
  return () => {
    reset();
    followX.tween.kill();
    followY.tween.kill();
    window.removeEventListener("mousemove", move);
    window.removeEventListener("mouseover", move);
    window.removeEventListener("mouseout", leave);
    window.removeEventListener("scroll", refresh, true);
    window.removeEventListener("resize", refresh);
    window.removeEventListener("blur", reset);
    document.removeEventListener("visibilitychange", reset);
  };
}
