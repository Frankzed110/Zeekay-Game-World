import React from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { V2_HEROES, V2_MODES, V2_WEAPONS, V2_WORLDS } from "@/src/game/v2-content";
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
  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={[s.page, { paddingBottom: insets.bottom + 32 }]}>
        <View style={s.top}>
          <Text style={s.kicker}>ZEEKAY GAME WORLD  ·  REFORGED</Text>
          <Pressable accessibilityRole="button" onPress={() => router.replace("/")}>
            <Text style={s.switch}>V1 ORIGINAL</Text>
          </Pressable>
        </View>

        <View style={s.hero}>
          <Text style={s.eyebrow}>THE SUNSHARD WAR BEGINS</Text>
          <Text style={s.title}>A world{"\n"}worth fighting for.</Text>
          <Text style={s.copy}>Explore a fractured realm, build your crew, and choose how you fight. Your original campaign is safe in V1.</Text>
          <Pressable accessibilityRole="button" style={s.primary} onPress={() => router.push({ pathname: "/v2/game", params: { weapon: "longshot" } })}>
            <Text style={s.primaryText}>ENTER THE CAMPAIGN  →</Text>
          </Pressable>
        </View>

        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>THE FRONTIER</Text>
          <Text style={s.sectionHint}>Four regions. Four distinct threats.</Text>
        </View>
        <View style={s.grid}>
          {V2_WORLDS.map((world) => (
            <View key={world.name} style={[s.world, { borderColor: world.accent }]}>
              <View style={[s.worldMark, { backgroundColor: world.accent }]} />
              <Text style={s.worldName}>{world.name}</Text>
              <Text style={s.worldDesc}>{world.tagline}</Text>
              <Text style={[s.worldThreat, { color: world.accent }]}>{world.threat}</Text>
            </View>
          ))}
        </View>

        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>YOUR CREW</Text>
          <Text style={s.sectionHint}>Choose a hero with a different pace and strength.</Text>
        </View>
        <View style={s.modeRow}>
          {Object.values(V2_HEROES).map((hero) => (
            <Pressable
              accessibilityRole="button"
              key={hero.id}
              onPress={() => router.push({ pathname: "/v2/game", params: { weapon: "longshot", mode: "campaign", hero: hero.id } })}
              style={[s.mode, { borderColor: hero.coat, borderWidth: 1 }]}
            >
              <Text style={[s.modeIcon, { color: hero.coat }]}>✦</Text>
              <Text style={s.modeName}>{hero.name}</Text>
              <Text style={s.modeDesc}>{hero.epithet}  ·  {hero.hp} HP</Text>
              <Text style={s.modeAction}>PLAY AS {hero.name}  →</Text>
            </Pressable>
          ))}
        </View>
        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>CHOOSE YOUR FIGHT</Text>
          <Text style={s.sectionHint}>Designed for short runs or long campaigns.</Text>
        </View>
        <View style={s.modeRow}>
          {V2_MODES.map((mode) => (
            <Pressable
              accessibilityRole="button"
              key={mode.name}
              onPress={() => router.push({ pathname: "/v2/game", params: { weapon: mode.weapon, mode: mode.id, hero: "kaia" } })}
              style={s.mode}
            >
              <Text style={s.modeIcon}>{mode.mark}</Text>
              <Text style={s.modeName}>{mode.name}</Text>
              <Text style={s.modeDesc}>{mode.description}</Text>
              <Text style={s.modeAction}>PLAY  →</Text>
            </Pressable>
          ))}
        </View>

        <View style={s.sectionHead}>
          <Text style={s.sectionTitle}>THE ARMORY</Text>
          <Text style={s.sectionHint}>Every weapon has a job. Every round counts.</Text>
        </View>
        <View style={s.weaponList}>
          {Object.values(V2_WEAPONS).map((weapon) => (
            <Pressable accessibilityRole="button" accessibilityLabel={`Play with ${weapon.name}`} key={weapon.name} onPress={() => router.push({ pathname: "/v2/game", params: { weapon: weapon.id, hero: "kaia" } })} style={s.weapon}>
              <View style={{ flex: 1 }}>
                <Text style={s.weaponName}>{weapon.name}</Text>
                <Text style={s.weaponMeta}>{weapon.role}  ·  {weapon.magazine} rounds  ·  {weapon.reload}s reload</Text>
              </View>
              <Text style={s.weaponDamage}>{weapon.damage}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={s.note}>MOVE: A / D or ← / →  ·  JUMP: Shift  ·  AIM: W / S or ↑ / ↓  ·  FIRE: hold Space  ·  RELOAD: R</Text>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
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
