"use no memo";
import { Canvas, Picture, Skia, createPicture } from "@shopify/react-native-skia";
import type { SkCanvas, SkPicture } from "@shopify/react-native-skia";
import React, { useEffect, useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import { V2Game } from "./v2-game";

const W = 1280;
const H = 720;
const cache = new Map<string, ReturnType<typeof Skia.Color>>();
function paint(color: string, alpha = 1) {
  const p = Skia.Paint();
  p.setAntiAlias(true);
  let c = cache.get(color);
  if (!c) { c = Skia.Color(color); cache.set(color, c); }
  p.setColor(c);
  p.setAlphaf(alpha);
  return p;
}
function poly(points: number[], color: string, alpha = 1) {
  const path = Skia.Path.Make();
  path.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) path.lineTo(points[i], points[i + 1]);
  path.close();
  return { path, paint: paint(color, alpha) };
}
function rrect(canvas: SkCanvas, x: number, y: number, w: number, h: number, radius: number, color: string) {
  canvas.drawRRect(Skia.RRectXY(Skia.XYWHRect(x, y, w, h), radius, radius), paint(color));
}
function line(canvas: SkCanvas, x1: number, y1: number, x2: number, y2: number, color: string, width: number, alpha = 1) {
  const path = Skia.Path.Make(); path.moveTo(x1, y1); path.lineTo(x2, y2);
  const p = paint(color, alpha); p.setStyle(PaintStyle.Stroke); p.setStrokeWidth(width); p.setStrokeCap(StrokeCap.Round);
  canvas.drawPath(path, p);
}

const backgroundCache = new Map<number, SkPicture>();

function backgroundFor(worldIndex: number) {
  let picture = backgroundCache.get(worldIndex);
  if (!picture) {
    const palette = ["#FF895C", "#7DD8E6", "#55D2B1", "#EBC16F"][worldIndex];
    picture = createPicture((canvas) => drawBackground(canvas, worldIndex, palette), { width: W, height: H });
    backgroundCache.set(worldIndex, picture);
  }
  return picture;
}

function drawBackground(canvas: SkCanvas, worldIndex: number, world: string) {
import type { SkCanvas, SkPicture } from "@shopify/react-native-skia";
import React, { useEffect, useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import { V2Game } from "./v2-game";

const W = 1280;
const H = 720;
const cache = new Map<string, ReturnType<typeof Skia.Color>>();
function paint(color: string, alpha = 1) {
  const p = Skia.Paint();
  p.setAntiAlias(true);
  let c = cache.get(color);
  if (!c) { c = Skia.Color(color); cache.set(color, c); }
  p.setColor(c);
  p.setAlphaf(alpha);
  return p;
}
function poly(points: number[], color: string, alpha = 1) {
  const path = Skia.Path.Make();
  path.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) path.lineTo(points[i], points[i + 1]);
  path.close();
  return { path, paint: paint(color, alpha) };
}
function rrect(canvas: SkCanvas, x: number, y: number, w: number, h: number, radius: number, color: string) {
  canvas.drawRRect(Skia.RRectXY(Skia.XYWHRect(x, y, w, h), radius, radius), paint(color));
}
function line(canvas: SkCanvas, x1: number, y1: number, x2: number, y2: number, color: string, width: number, alpha = 1) {
  const path = Skia.Path.Make(); path.moveTo(x1, y1); path.lineTo(x2, y2);
  const p = paint(color, alpha); p.setStyle(PaintStyle.Stroke); p.setStrokeWidth(width); p.setStrokeCap(StrokeCap.Round);
  canvas.drawPath(path, p);
}

function drawScene(canvas: SkCanvas, game: V2Game, time: number) {
  const world = ["#FF895C", "#7DD8E6", "#55D2B1", "#EBC16F"][worldIndex];
  const sky = ["#301E35", "#142B47", "#123B49", "#37213C"][worldIndex];
  const land = ["#773A3B", "#3A667C", "#236A68", "#70474F"][game.worldIndex];
  canvas.drawRect(Skia.XYWHRect(0, 0, W, H), paint(sky));

  // Atmospheric bands, stars, and a low sun give each kingdom a cinematic silhouette.
  canvas.drawRect(Skia.XYWHRect(0, 265, W, 300), paint(world, 0.08));
  for (let i = 0; i < 32; i++) {
    const x = (i * 173 + 61) % W, y = 30 + ((i * 97) % 220);
    canvas.drawCircle(x, y, i % 5 === 0 ? 2.1 : 1.1, paint("#E7F3F4", 0.28 + (i % 4) * 0.12));
  }
  const sx = 1000 + Math.sin(time * 0.12) * 12;
  canvas.drawCircle(sx, 183, 118, paint(world, 0.07));
  canvas.drawCircle(sx, 183, 76, paint(world, 0.12));
  canvas.drawCircle(sx, 183, 42, paint("#F7D8A3", 0.88));

  // Layered peaks and the kingdom silhouette.
  for (let i = 0; i < 5; i++) {
    const x = i * 320 - 60;
    canvas.drawPath(poly([x, 465, x + 170, 190 + (i % 2) * 65, x + 350, 465], i % 2 ? "#233248" : "#1A2638", 0.95).path, paint(i % 2 ? "#233248" : "#1A2638", 0.95));
  }
  for (let i = 0; i < 10; i++) {
    const x = i * 150 + 24;
    const h = 125 + (i * 43) % 125;
    rrect(canvas, x, 475 - h, 58, h, 3, i % 2 ? "#263343" : "#202D3E");
    canvas.drawRect(Skia.XYWHRect(x - 7, 472 - h, 72, 9), paint(world, 0.44));
    for (let row = 0; row < 3; row++) {
      canvas.drawRect(Skia.XYWHRect(x + 13, 490 - h + row * 30, 8, 12), paint(world, 0.24));
      canvas.drawRect(Skia.XYWHRect(x + 37, 490 - h + row * 30, 8, 12), paint(world, 0.24));
    }
  }
  // Distant bridge spans the scene and anchors the combat plane.
  canvas.drawRect(Skia.XYWHRect(0, 518, W, 9), paint("#D5B27D", 0.6));
  canvas.drawRect(Skia.XYWHRect(0, 529, W, 36), paint("#293241"));
  for (let x = 18; x < W; x += 112) {
    canvas.drawRect(Skia.XYWHRect(x, 529, 5, 37), paint(world, 0.3));
  }
  canvas.drawRect(Skia.XYWHRect(0, 566, W, 154), paint("#111A21"));
  canvas.drawRect(Skia.XYWHRect(0, 566, W, 7), paint(world, 0.85));
  canvas.drawRect(Skia.XYWHRect(0, 573, W, 2), paint("#FFE4A3", 0.6));
  for (let i = 0; i < 28; i++) {
    const x = (i * 83 + 12) % W;
    canvas.drawRect(Skia.XYWHRect(x, 596 + (i % 4) * 22, 22 + (i % 5) * 8, 2), paint("#35404A", 0.7));
  }
  // Foreground lanterns and cover.
  for (const x of [62, 1190]) {
    canvas.drawRect(Skia.XYWHRect(x, 466, 7, 101), paint("#54403A"));
    canvas.drawCircle(x + 3, 460, 25, paint(world, 0.08));
    canvas.drawCircle(x + 3, 460, 11, paint(world, 0.6));
    rrect(canvas, x - 27, 525, 62, 38, 5, "#29323A");
    canvas.drawRect(Skia.XYWHRect(x - 32, 522, 72, 7), paint("#A98A62"));
  }


}

function drawScene(canvas: SkCanvas, game: V2Game, time: number) {
  const world = ["#FF895C", "#7DD8E6", "#55D2B1", "#EBC16F"][game.worldIndex];
  canvas.drawPicture(backgroundFor(game.worldIndex));
  for (const p of game.particles) {
    canvas.drawCircle(p.x, p.y, Math.max(1, p.life * 15), paint(p.color, Math.min(1, p.life * 4)));
  }
  for (const b of game.bullets) {
    line(canvas, b.x - b.vx * 0.025, b.y - b.vy * 0.025, b.x, b.y, world, 6, 0.25);
    canvas.drawCircle(b.x, b.y, 4, paint("#FFF3CB"));
    canvas.drawCircle(b.x, b.y, 2.2, paint(world));
  }

  for (const e of game.enemies) drawEnemy(canvas, e.x, e.y, e.hp, e.maxHp, e.boss, e.hit > 0, world, time);
  drawHero(canvas, game.player.x, game.player.y, game.player.facing, game.hero.coat, game.hero.skin, game.hero.hair, world, game.aim);
  if (game.muzzleFlash > 0) { const mx = game.player.x + game.player.facing * 92; const my = game.player.y - 67 - Math.sin(game.aim) * 44; canvas.drawCircle(mx, my, 23 * (game.muzzleFlash / 0.08), paint(world, 0.4)); canvas.drawCircle(mx, my, 8, paint("#FFF0B9")); }
}

function drawHero(canvas: SkCanvas, x: number, y: number, facing: number, coat: string, skin: string, hair: string, accent: string, aim: number) {
  canvas.drawOval(Skia.XYWHRect(x - 45, y - 7, 90, 16), paint("#05090D", 0.65));
  const flip = facing;
  canvas.drawPath(poly([x - 25 * flip, y - 80, x - 48 * flip, y - 18, x - 21 * flip, y - 33, x + 14 * flip, y - 16, x + 20 * flip, y - 72], "#6D3141").path, paint("#6D3141"));
  rrect(canvas, x - 20, y - 37, 14, 35, 4, "#283440");
  rrect(canvas, x + 5, y - 37, 14, 35, 4, "#283440");
  canvas.drawRRect(Skia.RRectXY(Skia.XYWHRect(x - 24, y - 83, 49, 52), 5, 5), paint(coat));
  canvas.drawCircle(x, y - 105, 20, paint(skin));
  canvas.drawPath(poly([x - 21, y - 111, x - 11, y - 132, x + 16, y - 126, x + 23, y - 106, x + 2, y - 114], "#312936").path, paint(hair));
  canvas.drawRect(Skia.XYWHRect(x - 11, y - 90, 23, 5), paint("#ECBD68"));
  const gunEndX = x + facing * (44 + Math.cos(aim) * 44);
  const gunEndY = y - 67 - Math.sin(aim) * 44;
  line(canvas, x + facing * 12, y - 70, gunEndX, gunEndY, "#D7C8A5", 8);
  line(canvas, gunEndX - facing * 9, gunEndY + 2, gunEndX + facing * 13, gunEndY - 1, "#F6C76E", 4);
  canvas.drawCircle(x + facing * 8, y - 108, 3, paint("#F7E4CB"));
}

function drawEnemy(canvas: SkCanvas, x: number, y: number, hp: number, maxHp: number, boss: boolean, hit: boolean, accent: string, time: number) {
  const scale = boss ? 1.7 : 1;
  const h = boss ? 185 : 119;
  const flash = hit ? "#F5DFA2" : boss ? "#442D44" : "#42505A";
  canvas.drawOval(Skia.XYWHRect(x - 38 * scale, y - 6, 76 * scale, 14), paint("#05090D", 0.68));
  canvas.drawRect(Skia.XYWHRect(x - 20 * scale, y - 39 * scale, 14 * scale, 39 * scale), paint("#20262D"));
  canvas.drawRect(Skia.XYWHRect(x + 5 * scale, y - 39 * scale, 14 * scale, 39 * scale), paint("#20262D"));
  canvas.drawRect(Skia.XYWHRect(x - 27 * scale, y - h + 38 * scale, 55 * scale, 54 * scale), paint(flash));
  canvas.drawCircle(x, y - h + 20 * scale, 22 * scale, paint(boss ? "#8A5062" : "#6F7A73"));
  canvas.drawPath(poly([x - 20 * scale, y - h + 12 * scale, x - 29 * scale, y - h - (boss ? 30 : 10), x - 8 * scale, y - h + 2 * scale], accent).path, paint(accent));
  canvas.drawPath(poly([x + 20 * scale, y - h + 12 * scale, x + 29 * scale, y - h - (boss ? 30 : 10), x + 8 * scale, y - h + 2 * scale], accent).path, paint(accent));
  canvas.drawRect(Skia.XYWHRect(x - 12 * scale, y - h + 16 * scale, 7 * scale, 4 * scale), paint("#FF665C"));
  canvas.drawRect(Skia.XYWHRect(x + 5 * scale, y - h + 16 * scale, 7 * scale, 4 * scale), paint("#FF665C"));
  const barW = boss ? 170 : 52;
  canvas.drawRect(Skia.XYWHRect(x - barW / 2, y - h - 24, barW, 6), paint("#161A22"));
  canvas.drawRect(Skia.XYWHRect(x - barW / 2, y - h - 24, barW * Math.max(0, hp / maxHp), 6), paint(accent));
}

export function renderV2(game: V2Game, width: number, height: number, time: number): SkPicture {
  return createPicture((canvas) => {
    canvas.save();
    const scale = Math.max(width / W, height / H);
    const visibleW = width / scale;
    const cameraX = Math.max(0, Math.min(game.worldW - visibleW, game.player.x - visibleW * 0.36));
    canvas.scale(scale, scale);
    const shakeX = game.shake > 0 ? Math.sin(time * 88) * game.shake * 20 : 0;
    canvas.translate(-cameraX + shakeX, 0);
    drawScene(canvas, game, time);
    canvas.restore();
  }, { width, height });
}

export function V2Battlefield({ game, onFrame, onEvents, running = true }: { game: V2Game; onFrame?: () => void; onEvents?: (events: ReturnType<V2Game["drainEvents"]>) => void; running?: boolean }) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [picture, setPicture] = useState<SkPicture | null>(null);
  const clockRef = React.useRef(0);
  useEffect(() => {
    if (!size.width || !size.height || !running) return;
    let frame = 0, last = 0, lastHud = 0, active = true;
    const loop = (ts: number) => {
      if (!active) return;
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 1 / 60;
      last = ts;
      clockRef.current += dt;
      game.update(dt);
      const events = game.drainEvents();
      if (events.length) onEvents?.(events);
      // HUD refresh is intentionally capped at 8 Hz; the Skia picture remains frame-smooth.
      if (ts - lastHud > 125) { lastHud = ts; onFrame?.(); }
      setPicture(renderV2(game, size.width, size.height, clockRef.current));
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => { active = false; cancelAnimationFrame(frame); };
  }, [game, size, onFrame, onEvents, running]);
  const onLayout = (e: LayoutChangeEvent) => setSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height });
  return (
    <View style={{ flex: 1 }} onLayout={onLayout} testID="v2-battlefield">
      <Canvas style={{ flex: 1 }}>
        {picture ? <Picture picture={picture} /> : null}
      </Canvas>
    </View>
  );
}
