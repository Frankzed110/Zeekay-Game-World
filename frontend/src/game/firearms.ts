export type FirearmId = "sunshot" | "longshot" | "thunderclap";
export type ReforgedHeroId = "kaia" | "rune" | "orin";

export interface FirearmDef {
  id: FirearmId;
  name: string;
  role: string;
  magazine: number;
  reserve: number;
  damageMultiplier: number;
  fireDelay: number;
  reload: number;
  projectileSpeed: number;
  spread: number;
  pellets: number;
  windMul: number;
  accent: string;
}

export const FIREARMS: Record<FirearmId, FirearmDef> = {
  sunshot: {
    id: "sunshot", name: "Sunshot", role: "Heavy hand cannon",
    magazine: 6, reserve: 48, damageMultiplier: 1.85, fireDelay: 0.48, reload: 1.35,
    projectileSpeed: 1650, spread: 0.006, pellets: 1, windMul: 0.08, accent: "#FF9A54",
  },
  longshot: {
    id: "longshot", name: "Longshot", role: "Sunshard repeater",
    magazine: 24, reserve: 144, damageMultiplier: 0.78, fireDelay: 0.14, reload: 1.55,
    projectileSpeed: 2100, spread: 0.016, pellets: 1, windMul: 0.04, accent: "#FFD77C",
  },
  thunderclap: {
    id: "thunderclap", name: "Thunderclap", role: "Breach scattergun",
    magazine: 8, reserve: 64, damageMultiplier: 0.42, fireDelay: 0.62, reload: 1.9,
    projectileSpeed: 1240, spread: 0.042, pellets: 7, windMul: 0.12, accent: "#C6A7FF",
  },
};

export interface ReforgedHero {
  id: ReforgedHeroId;
  name: string;
  epithet: string;
  hpDelta: number;
  damageMultiplier: number;
  moveMultiplier: number;
  coat: string;
  trim: string;
  skin: string;
  hair: string;
}

export const REFORGED_HEROES: Record<ReforgedHeroId, ReforgedHero> = {
  kaia: { id: "kaia", name: "Kaia", epithet: "Sunshard Ranger · balanced", hpDelta: 0, damageMultiplier: 1, moveMultiplier: 1, coat: "#C66B43", trim: "#F4B84A", skin: "#DDB08D", hair: "#312936" },
  rune: { id: "rune", name: "Rune", epithet: "Frostbound Duelist · quickdraw", hpDelta: -14, damageMultiplier: 1.12, moveMultiplier: 1.14, coat: "#418EAA", trim: "#A8E8F2", skin: "#C9D7D8", hair: "#6A8C9E" },
  orin: { id: "orin", name: "Orin", epithet: "Citadel Vanguard · unbreakable", hpDelta: 28, damageMultiplier: 0.94, moveMultiplier: 0.86, coat: "#976335", trim: "#EBC16F", skin: "#BC8D69", hair: "#322B29" },
};
