import { V2_HEROES, V2_WEAPONS, V2_WORLDS, type V2ModeId, type V2WeaponId } from "./v2-game";

export { V2_HEROES, V2_WEAPONS, V2_WORLDS };
export const V2_MODES: { name: string; mark: string; description: string; weapon: V2WeaponId }[] = [
  { name: "Story campaign", mark: "✦", description: "Four realms, escalating waves, a final boss.", weapon: "longshot" },
  { name: "Breach run", mark: "⚡", description: "Close the gap and clear crowds with the scattergun.", weapon: "thunderclap" },
  { name: "Deadeye trial", mark: "◎", description: "Six shots. Make every hit matter.", weapon: "sunshot" },
];
