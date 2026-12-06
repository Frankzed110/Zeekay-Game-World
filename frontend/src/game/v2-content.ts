import { V2_HEROES, V2_WEAPONS, V2_WORLDS, type V2ModeId, type V2WeaponId } from "./v2-game";

export { V2_HEROES, V2_WEAPONS, V2_WORLDS };

export const V2_MODES: { id: V2ModeId; name: string; mark: string; description: string; weapon: V2WeaponId }[] = [
  { id: "campaign", name: "Campaign", mark: "✦", description: "Four realms, 16 waves, four boss encounters.", weapon: "longshot" },
  { id: "boss-rush", name: "Boss Rush", mark: "⚡", description: "Take on all four realm bosses back to back.", weapon: "sunshot" },
  { id: "endless", name: "Endless", mark: "∞", description: "Survive an escalating loop of waves and bosses.", weapon: "thunderclap" },
];
