import React, { useState } from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { V2_HEROES, V2_MODES, V2_WORLDS, type ReforgedModeId } from "@/src/game/v2-content";
import { FIREARMS, type FirearmId, type ReforgedHeroId } from "@/src/game/firearms";
import { nextStoryStage } from "@/src/state/progression";
import { Vista } from "@/src/components/vista";
import { useSave } from "@/src/state/save";
import { fonts } from "@/src/theme";

const C = {
  bg: "#0C1018",
  panel: "#151D29",
  panel2: "#202B3B",
  ink: "#F5F1E8",
  muted: "#A6B0BF",
  gold: "#F4B84A",
  ember: "#EA7048",
  line: "#344256",
};

export default function ReforgedScreen() {
  const insets = useSafeAreaInsets();
  const { save } = useSave();
  const [selectedWorld, setSelectedWorld] = useState<string>("vale");
  const [selectedHero, setSelectedHero] = useState<ReforgedHeroId>("kaia");
  const [selectedMode, setSelectedMode] = useState<ReforgedModeId>("campaign");
  const [selectedWeapon, setSelectedWeapon] = useState<FirearmId>("longshot");
  const world = V2_WORLDS.find((item) => item.id === selectedWorld) ?? V2_WORLDS[0];
  const mode = V2_MODES.find((item) => item.id === selectedMode) ?? V2_MODES[0];
  const stageId = selectedMode === "campaign" ? (selectedWorld === "vale" ? nextStoryStage(save) : world.firstStage) : selectedMode === "boss-hunt" ? world.bossStage : mode.stageId;
  const launch = () => router.push({ pathname: "/v2/game", params: { stageId, firearm: selectedWeapon, heroId: selectedHero } });
  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <Vista biome="vale" animate={false} style={StyleSheet.absoluteFill} />
      <View pointerEvents="none" style={s.backdrop} />
      <ScrollView contentContainerStyle={[s.page, { paddingBottom: insets.bottom + 32 }]}>
        <View style={s.top}>
          <Text style={s.kicker}>ZEEKAY GAME WORLD  ·  REFORGED</Text>
          <Pressable accessibilityRole="button" onPress={() => router.replace("/")}>
            <Text style={s.switch}>V1 ORIGINAL</Text>
          </Pressable>
        </View>

        <View style={s.hero}>
          <Text style={s.eyebrow}>THE SUNSHARD WAR BEGINS</Text>
          <Text style={s.title}>The same world.{"\n"}A new arsenal.</Text>
          <Text style={s.copy}>Ardenfall’s 12 original missions, physics, heroes, bosses, rescues and arenas now support a live firearm arsenal. Your existing progress continues in these same battles.</Text>
          <Pressable accessibilityRole="button" style={s.primary} onPress={launch}>
            <Text style={s.primaryText}>ENTER {mode.name.toUpperCase()}  →</Text>
          </Pressable>
        </View>

        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>THE FRONTIER</Text>
          <Text style={s.sectionHint}>Choose a realm to enter its opening mission, or take on its boss hunt.</Text>
        </View>
        <View style={s.grid}>
          {V2_WORLDS.map((world) => (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: selectedWorld === world.id }}
              key={world.id}
              onPress={() => setSelectedWorld(world.id)}
              style={[s.world, { borderColor: world.accent, borderWidth: selectedWorld === world.id ? 2 : 1 }]}
            >
              <View style={[s.worldMark, { backgroundColor: world.accent }]} />
              <Text style={s.worldName}>{world.name}</Text>
              <Text style={s.worldDesc}>{world.tagline}</Text>
              <Text style={[s.worldThreat, { color: world.accent }]}>{world.threat}</Text>
              <Text style={s.modeAction}>{selectedWorld === world.id ? "SELECTED" : "SELECT REALM"}</Text>
            </Pressable>
          ))}
        </View>

        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>CHOOSE YOUR CHAMPION</Text>
          <Text style={s.sectionHint}>Distinct combat stats and character colors. Existing RPG progression still applies.</Text>
        </View>
        <View style={s.modeRow}>
          {Object.values(V2_HEROES).map((hero) => (
            <Pressable
              accessibilityRole="button"
              key={hero.id}
              onPress={() => setSelectedHero(hero.id)}
              style={[s.mode, { borderColor: hero.coat, borderWidth: selectedHero === hero.id ? 2 : 1, opacity: selectedHero === hero.id ? 1 : 0.8 }]}
            >
              <Text style={[s.modeIcon, { color: hero.coat }]}>✦</Text>
              <Text style={s.modeName}>{hero.name}</Text>
              <Text style={s.modeDesc}>{hero.epithet}  ·  {hero.hpDelta > 0 ? `+${hero.hpDelta}` : hero.hpDelta} HP  ·  MOVE ×{hero.moveMultiplier}</Text>
              <Text style={s.modeAction}>{selectedHero === hero.id ? "SELECTED" : "CHOOSE CHAMPION"}</Text>
            </Pressable>
          ))}
        </View>
        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>CHOOSE YOUR FIGHT</Text>
          <Text style={s.sectionHint}>The modes use the original Engine and its mission rules.</Text>
        </View>
        <View style={s.modeRow}>
          {V2_MODES.map((mode) => (
            <Pressable
              accessibilityRole="button"
              key={mode.name}
              onPress={() => setSelectedMode(mode.id)}
              style={[s.mode, { borderWidth: selectedMode === mode.id ? 2 : 1, borderColor: selectedMode === mode.id ? C.gold : C.line }]}
            >
              <Text style={s.modeIcon}>{mode.mark}</Text>
              <Text style={s.modeName}>{mode.name}</Text>
              <Text style={s.modeDesc}>{mode.description}</Text>
              <Text style={s.modeAction}>{selectedMode === mode.id ? "SELECTED" : "SELECT MODE"}</Text>
            </Pressable>
          ))}
        </View>

        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>THE ARMORY</Text>
          <Text style={s.sectionHint}>Magazine, reserve ammo, reload speed and shot behavior differ by weapon.</Text>
        </View>
        <View style={s.weaponList}>
          {Object.values(FIREARMS).map((weapon) => (
            <Pressable accessibilityRole="button" accessibilityLabel={`Select ${weapon.name}`} accessibilityState={{ selected: selectedWeapon === weapon.id }} key={weapon.id} onPress={() => setSelectedWeapon(weapon.id)} style={[s.weapon, { borderColor: selectedWeapon === weapon.id ? weapon.accent : C.line, borderWidth: selectedWeapon === weapon.id ? 2 : 1 }]}>
              <View style={{ flex: 1 }}>
                <Text style={s.weaponName}>{weapon.name}</Text>
                <Text style={s.weaponMeta}>{weapon.role}  ·  {weapon.magazine} / {weapon.reserve} rounds  ·  {weapon.reload}s reload</Text>
              </View>
              <Text style={s.weaponDamage}>×{weapon.damageMultiplier.toFixed(2)}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={s.note}>TOUCH: drag to aim · hold to fire · tap reload.  DESKTOP: mouse drag or Space to fire · A / D to move · R to reload · Esc to pause. Your saved skills, rewards, bosses, rescue stages and arena systems are shared.</Text>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: "#0C101899" },
  page: { width: "100%", maxWidth: 1040, alignSelf: "center", paddingHorizontal: 22, paddingTop: 18, gap: 28 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 },
  kicker: { color: C.gold, fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.4 },
  switch: { color: C.muted, fontFamily: fonts.bodyBold, fontSize: 11, padding: 10 },
  hero: { borderRadius: 24, padding: 26, gap: 12, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line, overflow: "hidden" },
  eyebrow: { color: C.ember, fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.6 },
  title: { color: C.ink, fontFamily: fonts.displayHeavy, fontSize: 44, lineHeight: 48 },
  copy: { color: C.muted, fontFamily: fonts.body, fontSize: 15, lineHeight: 23, maxWidth: 540 },
  primary: { alignSelf: "flex-start", backgroundColor: C.gold, borderRadius: 12, paddingHorizontal: 18, paddingVertical: 14, marginTop: 5 },
  primaryText: { color: C.bg, fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 0.7 },
  sectionHead: { gap: 4 },
  sectionTitle: { color: C.ink, fontFamily: fonts.displaySemi, fontSize: 18, letterSpacing: 0.8 },
  sectionHint: { color: C.muted, fontFamily: fonts.body, fontSize: 13 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  world: { flexGrow: 1, flexBasis: 210, minHeight: 145, borderRadius: 16, padding: 16, backgroundColor: C.panel, borderWidth: 1, justifyContent: "flex-end", gap: 6 },
  worldMark: { width: 26, height: 4, borderRadius: 4, marginBottom: 8 },
  worldName: { color: C.ink, fontFamily: fonts.displaySemi, fontSize: 17 },
  worldDesc: { color: C.muted, fontFamily: fonts.body, fontSize: 12 },
  worldThreat: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1, marginTop: 4 },
  modeRow: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  mode: { flexGrow: 1, flexBasis: 180, minHeight: 150, padding: 16, borderRadius: 16, backgroundColor: C.panel2, gap: 7 },
  modeIcon: { color: C.gold, fontSize: 20 },
  modeName: { color: C.ink, fontFamily: fonts.displaySemi, fontSize: 16 },
  modeDesc: { flex: 1, color: C.muted, fontFamily: fonts.body, fontSize: 12, lineHeight: 18 },
  modeAction: { color: C.gold, fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1 },
  weaponList: { gap: 8 },
  weapon: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderRadius: 12, backgroundColor: C.panel, borderWidth: 1, borderColor: C.line },
  weaponName: { color: C.ink, fontFamily: fonts.displaySemi, fontSize: 14 },
  weaponMeta: { color: C.muted, fontFamily: fonts.body, fontSize: 11, marginTop: 3 },
  weaponDamage: { color: C.gold, fontFamily: fonts.displayHeavy, fontSize: 21 },
  note: { color: "#8592A6", fontFamily: fonts.body, fontSize: 11, lineHeight: 17 },
});
