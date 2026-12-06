import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

import { FIREARMS, REFORGED_HEROES } from "@/src/game/firearms";
import { fonts } from "@/src/theme";

export default function ReforgedGameRoute() {
  const params = useLocalSearchParams<{ stageId?: string; firearm?: string; heroId?: string }>();
  const stageId = typeof params.stageId === "string" ? params.stageId : "vale-1";
  const firearm = typeof params.firearm === "string" && params.firearm in FIREARMS ? params.firearm : "longshot";
  const heroId = typeof params.heroId === "string" && params.heroId in REFORGED_HEROES ? params.heroId : "kaia";

  useEffect(() => {
    router.replace({ pathname: "/combat/[stageId]", params: { stageId, firearm, heroId } });
  }, [stageId, firearm, heroId]);

  return (
    <View style={s.root} testID="reforged-launch">
      <Text style={s.kicker}>ZEEKAY · REFORGED</Text>
      <Text style={s.title}>Preparing your loadout…</Text>
      <Text style={s.body}>Loading Ardenfall’s original battlefield, physics and mission rules.</Text>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0C1018", alignItems: "center", justifyContent: "center", padding: 24, gap: 10 },
  kicker: { color: "#F4B84A", fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.5 },
  title: { color: "#F5F1E8", fontFamily: fonts.displayHeavy, fontSize: 27, textAlign: "center" },
  body: { color: "#A6B0BF", fontFamily: fonts.body, fontSize: 14, textAlign: "center", maxWidth: 420, lineHeight: 21 },
});
