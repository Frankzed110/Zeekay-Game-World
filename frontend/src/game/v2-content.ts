import { FIREARMS, REFORGED_HEROES } from "./firearms";

export const V2_HEROES = REFORGED_HEROES;
export const V2_WEAPONS = FIREARMS;

export type ReforgedModeId = "campaign" | "boss-hunt" | "duel" | "survival" | "coop";

export const V2_WORLDS = [
  { id: "vale", name: "Emerald Vale", tagline: "Where Kaia’s oath was sworn.", threat: "HOLLOW SCOUTS", accent: "#72C45C", firstStage: "vale-1", bossStage: "vale-3" },
  { id: "ember", name: "Emberpeak", tagline: "Mountains that bleed fire.", threat: "ASHEN RAIDERS", accent: "#FF8051", firstStage: "ember-1", bossStage: "ember-3" },
  { id: "frost", name: "Frost Reach", tagline: "A silence of ice and wolves.", threat: "FROSTBOUND HUNTERS", accent: "#8FD3FF", firstStage: "frost-1", bossStage: "frost-3" },
  { id: "isles", name: "Sunken Isles", tagline: "Drowned temples, angry skies.", threat: "TIDEBORN SENTINELS", accent: "#3DBFA8", firstStage: "isles-1", bossStage: "isles-3" },
] as const;

export const V2_MODES: { id: ReforgedModeId; name: string; mark: string; description: string; stageId: string }[] = [
  { id: "campaign", name: "Campaign", mark: "✦", description: "Continue your saved story across all 12 original stages.", stageId: "vale-1" },
  { id: "boss-hunt", name: "Boss Hunt", mark: "⚡", description: "Take on the chosen kingdom’s boss and its full mechanics.", stageId: "vale-3" },
  { id: "duel", name: "Champion’s Duel", mark: "⚔", description: "Face an arena champion in the original duel ruleset.", stageId: "arena_duel" },
  { id: "survival", name: "Endless Survival", mark: "∞", description: "Hold out against escalating waves in the arena.", stageId: "arena_survival" },
  { id: "coop", name: "Co-op Siege", mark: "✚", description: "Bring your saved AI allies into the siege.", stageId: "arena_coop" },
];
