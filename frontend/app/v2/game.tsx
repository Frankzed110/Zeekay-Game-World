import { useLocalSearchParams, router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { V2Battlefield } from "@/src/game/v2-render";
import { V2Game, V2_WEAPONS, type V2HeroId, type V2ModeId, type V2Sound, type V2WeaponId } from "@/src/game/v2-game";
import { audio } from "@/src/game/audio";
import type { EngineEventType } from "@/src/game/types";
import { fonts } from "@/src/theme";

const validMode = (value: unknown): value is "campaign" | "boss-rush" | "endless" => value === "campaign" || value === "boss-rush" || value === "endless";
const validHero = (value: unknown): value is V2HeroId => value === "kaia" || value === "rune" || value === "orin";
const validWeapon = (value: unknown): value is V2WeaponId =>
  value === "sunshot" || value === "longshot" || value === "thunderclap";

export default function ReforgedCombatScreen() {
  const params = useLocalSearchParams<{ weapon?: string; mode?: string; hero?: string }>();
  const weaponId = validWeapon(params.weapon) ? params.weapon : "longshot";
  const modeId: V2ModeId = validMode(params.mode) ? params.mode : "campaign";
  const heroId = validHero(params.hero) ? params.hero : "kaia";
  const [game] = useState(() => new V2Game(weaponId, modeId, heroId));
  const [hud, setHud] = useState({ hp: game.player.hp, ammo: game.ammo, reserve: game.reserve, wave: 1, world: 0, phase: game.phase, reload: false });
  const [paused, setPaused] = useState(false);
  const held = useRef(new Set<string>());
  const insets = useSafeAreaInsets();
  const weapon = V2_WEAPONS[game.weapon.id];
  const percent = Math.round((hud.hp / game.player.maxHp) * 100);

  const refreshHud = useCallback(() => {
    setHud({ hp: game.player.hp, ammo: game.ammo, reserve: game.reserve, wave: game.wave, world: game.worldIndex, phase: game.phase, reload: game.reloadLeft > 0 });
  }, [game]);

  const handleEvents = useCallback((events: V2Sound[]) => {
    const sounds: Record<V2Sound, EngineEventType> = { fire: "release", impact: "hit", hurt: "hurt", boss: "boss", victory: "victory", defeat: "defeat", world: "levelup" };
    for (const event of events) {
      audio.playEvent(sounds[event]);
      if (event === "world") audio.playMusic(["ember", "frost", "isles", "boss"][game.worldIndex] as "ember" | "frost" | "isles" | "boss");
    }
  }, [game]);
  useEffect(() => { audio.playMusic(["ember", "frost", "isles", "boss"][game.worldIndex] as "ember" | "frost" | "isles" | "boss"); }, [game]);

  const updateMovement = useCallback(() => {
    const left = held.current.has("a") || held.current.has("arrowleft");
    const right = held.current.has("d") || held.current.has("arrowright");
    game.setMove(left === right ? 0 : left ? -1 : 1);
  }, [game]);

  useEffect(() => {
    if (Platform.OS !== "web" || typeof window === "undefined") return;
    const down = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if ([" ", "arrowleft", "arrowright", "arrowup", "arrowdown"].includes(key)) e.preventDefault();
      if (e.repeat) return;
      held.current.add(key);
      updateMovement();
      if (key === " " || key === "j") { audio.unlock(); game.fireHeld = true; }
      if (key === "w" || key === "arrowup") game.setAim(1);
      if (key === "s" || key === "arrowdown") game.setAim(-1);
      if (key === "shift") game.jump();
      if (key === "r") game.reload();
      if (key === "escape") setPaused((v) => !v);
    };
    const up = (e: KeyboardEvent) => {
      held.current.delete(e.key.toLowerCase());
      updateMovement();
      if (e.key === " " || e.key.toLowerCase() === "j") game.fireHeld = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [game, updateMovement]);

  useEffect(() => { game.paused = paused; }, [game, paused]);

  const control = useCallback((label: string, onPress: () => void, onDown?: () => void, onUp?: () => void) => (
    <Pressable
      key={label}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      onPressIn={onDown}
      onPressOut={onUp}
      style={({ pressed }) => [s.control, pressed && s.controlDown]}
    >
      <Text style={s.controlText}>{label}</Text>
    </Pressable>
  ), []);

  const worldNames = ["ASHEN FRONTIER", "GLASSFROST", "DROWNED CROWN", "SUNFALL CITADEL"];
  const subtitle = hud.phase === "playing"
    ? `${worldNames[hud.world]}  ·  WAVE ${hud.wave}/4`
    : hud.phase === "victory" ? "THE SUNSHARD IS RESTORED" : "THE FRONTIER HAS FALLEN";

  return (
    <View style={s.root}>
      <V2Battlefield game={game} onFrame={refreshHud} onEvents={handleEvents} running={!paused && hud.phase === "playing"} />
      <View pointerEvents="box-none" style={[s.hud, { top: insets.top + 8 }]}>
        <View style={s.brand}>
          <Text style={s.kicker}>ZEEKAY  ·  REFORGED</Text>
          <Text style={s.subtitle}>{subtitle}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={paused ? "Resume" : "Pause"} onPress={() => setPaused((v) => !v)} style={s.pause}>
          <Text style={s.pauseText}>{paused ? "RESUME" : "Ⅱ"}</Text>
        </Pressable>
      </View>

      <View pointerEvents="box-none" style={[s.stats, { top: insets.top + 74 }]}>
        <View style={s.healthBox}>
          <Text style={s.statLabel}>{game.hero.name}  ·  {hud.hp}/{game.player.maxHp} HP</Text>
          <View style={s.healthTrack}><View style={[s.healthFill, { width: `${Math.max(0, percent)}%` }]} /></View>
          <Text style={s.statValue}>{game.hero.epithet}</Text>
        </View>
        <View style={s.ammoBox}>
          <Text style={s.statLabel}>{weapon.name}  ·  {weapon.role.toUpperCase()}</Text>
          <Text style={s.ammoValue}>{hud.reload ? "RELOADING" : `${hud.ammo}  /  ${hud.reserve}`}</Text>
        </View>
      </View>

      <View style={[s.controls, { bottom: insets.bottom + 14 }]}>
        <View style={s.leftControls}>
          {control("◀", () => {}, () => { held.current.add("a"); updateMovement(); }, () => { held.current.delete("a"); updateMovement(); })}
          {control("▶", () => {}, () => { held.current.add("d"); updateMovement(); }, () => { held.current.delete("d"); updateMovement(); })}
        </View>
        <View style={s.centerControls}>
          {control("AIM−", () => game.setAim(-1))}
          {control("AIM+", () => game.setAim(1))}
        </View>
        <View style={s.rightControls}>
          {control("JUMP", () => game.jump())}
          {control("RELOAD", () => game.reload())}
          {control("FIRE", () => {}, () => { audio.unlock(); game.fireHeld = true; }, () => { game.fireHeld = false; })}
        </View>
      </View>

      {paused && hud.phase === "playing" ? (
        <View style={s.overlay}>
          <View style={s.modal}>
            <Text style={s.modalKicker}>TAKE A BREATH</Text>
            <Text style={s.modalTitle}>Battle paused</Text>
            <Pressable style={s.primary} onPress={() => setPaused(false)}><Text style={s.primaryText}>BACK TO THE FIGHT</Text></Pressable>
          </View>
        </View>
      ) : null}
      {hud.phase !== "playing" ? (
        <View style={s.overlay}>
          <View style={s.modal}>
            <Text style={s.modalKicker}>{hud.phase === "victory" ? "A LEGEND IS MADE" : "FALLEN, NOT FORGOTTEN"}</Text>
            <Text style={s.modalTitle}>{hud.phase === "victory" ? "Realm restored." : "Rise again."}</Text>
            <Text style={s.modalBody}>Score {game.score.toLocaleString()}  ·  {Math.floor(game.elapsed)} seconds</Text>
            <Pressable style={s.primary} onPress={() => { game.restart(); setPaused(false); refreshHud(); }}><Text style={s.primaryText}>PLAY AGAIN</Text></Pressable>
            <Pressable style={s.secondary} onPress={() => router.replace("/v2")}><Text style={s.secondaryText}>RETURN TO REFORGED</Text></Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0C1018" },
  hud: { position: "absolute", left: 16, right: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  brand: { gap: 3 },
  kicker: { color: "#F4B84A", fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1.5 },
  subtitle: { color: "#F5F1E8", fontFamily: fonts.displaySemi, fontSize: 14, textShadowColor: "#090C12", textShadowRadius: 6 },
  pause: { width: 46, height: 42, borderRadius: 12, backgroundColor: "#151D29E8", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#F4B84A66" },
  pauseText: { color: "#F5F1E8", fontFamily: fonts.bodyBold, fontSize: 12 },
  stats: { position: "absolute", left: 16, right: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 12 },
  healthBox: { width: 148, padding: 10, borderRadius: 12, backgroundColor: "#101721D9", gap: 5 },
  statLabel: { color: "#A6B0BF", fontFamily: fonts.bodyBold, fontSize: 9, letterSpacing: 1 },
  healthTrack: { height: 7, borderRadius: 8, overflow: "hidden", backgroundColor: "#3B2931" },
  healthFill: { height: "100%", backgroundColor: "#EB6B59" },
  statValue: { color: "#F5F1E8", fontFamily: fonts.bodyBold, fontSize: 10 },
  ammoBox: { minWidth: 166, padding: 10, borderRadius: 12, backgroundColor: "#101721D9", alignItems: "flex-end", gap: 4 },
  ammoValue: { color: "#F4B84A", fontFamily: fonts.displayHeavy, fontSize: 21, letterSpacing: 1 },
  controls: { position: "absolute", left: 12, right: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", gap: 7 },
  leftControls: { flexDirection: "row", gap: 7 },
  centerControls: { flexDirection: "row", gap: 6 },
  rightControls: { flexDirection: "row", gap: 7 },
  control: { minWidth: 42, height: 46, paddingHorizontal: 5, borderRadius: 14, borderWidth: 1, borderColor: "#56657A", backgroundColor: "#151D29E8", alignItems: "center", justifyContent: "center" },
  controlDown: { backgroundColor: "#F4B84A", transform: [{ scale: 0.96 }] },
  controlText: { color: "#F5F1E8", fontFamily: fonts.bodyBold, fontSize: 9, letterSpacing: 0.1 },
  overlay: { ...StyleSheet.absoluteFillObject, zIndex: 5, backgroundColor: "#080B10B8", alignItems: "center", justifyContent: "center", padding: 22 },
  modal: { width: "100%", maxWidth: 420, borderRadius: 22, borderWidth: 1, borderColor: "#65738A", padding: 25, backgroundColor: "#151D29", gap: 11, alignItems: "flex-start" },
  modalKicker: { color: "#F4B84A", fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1.3 },
  modalTitle: { color: "#F5F1E8", fontFamily: fonts.displayHeavy, fontSize: 32 },
  modalBody: { color: "#A6B0BF", fontFamily: fonts.body, fontSize: 14, marginBottom: 5 },
  primary: { alignSelf: "stretch", alignItems: "center", padding: 14, borderRadius: 12, backgroundColor: "#F4B84A", marginTop: 5 },
  primaryText: { color: "#121318", fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 0.8 },
  secondary: { alignSelf: "stretch", alignItems: "center", padding: 13, borderRadius: 12, backgroundColor: "#202B3B" },
  secondaryText: { color: "#CFD6E2", fontFamily: fonts.bodyBold, fontSize: 11 },
});
