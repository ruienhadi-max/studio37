"use client";

import { useEffect, useRef } from "react";
import { sequenceConfig } from "@/lib/sequence-config";

const SCRIM_COLOR = "22, 20, 25";
const SCRIM_ALPHA = 0.62;

export function BackgroundSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let images: HTMLImageElement[] = [];
    let frameIndex = 0;
    let lastDraw = 0;
    let rafId = 0;
    let running = !document.hidden;

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    }

    function drawFrame(img: HTMLImageElement) {
      if (!canvas || !ctx) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.width, ch / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.fillStyle = `rgba(${SCRIM_COLOR}, ${SCRIM_ALPHA})`;
      ctx.fillRect(0, 0, cw, ch);
    }

    function loop(time: number) {
      if (cancelled) return;
      rafId = requestAnimationFrame(loop);
      if (!running || images.length === 0) return;
      const frameDuration = 1000 / sequenceConfig.fps;
      if (time - lastDraw < frameDuration) return;
      lastDraw = time;
      frameIndex = (frameIndex + 1) % images.length;
      drawFrame(images[frameIndex]);
    }

    function handleVisibility() {
      running = !document.hidden;
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    const urls = Array.from({ length: sequenceConfig.frameCount }, (_, i) =>
      `${sequenceConfig.basePath}/${sequenceConfig.frameName(i + 1)}`
    );

    Promise.all(
      urls.map(
        (src) =>
          new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.decoding = "async";
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = src;
          })
      )
    )
      .then((loaded) => {
        if (cancelled) return;
        images = loaded;
        drawFrame(images[0]);
        if (!reduceMotion) {
          rafId = requestAnimationFrame(loop);
        }
      })
      .catch(() => {
        // Platzhalter-Frames fehlen oder konnten nicht geladen werden — Canvas bleibt leer,
        // der solide Canvas-Hintergrund von body greift als Fallback.
      });

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full"
    />
  );
}
