import { V2Game } from "../src/game/v2-game";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const rune = new V2Game("sunshot", "campaign", "rune");\nassert(rune.player.hp === 86 && rune.player.speed > 260, "Rune must have a distinct agile profile");\nconst orin = new V2Game("longshot", "campaign", "orin");\nassert(orin.player.maxHp === 128 && orin.player.damageMultiplier < 1, "Orin must trade damage for durability");\n\nconst gun = new V2Game("sunshot");
const target = gun.enemies[0];
target.x = gun.player.x + 78;
gun.fireHeld = true;
gun.update(0.05);
gun.fireHeld = false;
assert(gun.ammo === 5, "a revolver shot must consume one round");
assert(target.hp < target.maxHp, "a bullet must damage a target in its path");
assert(gun.particles.length > 0, "a confirmed hit must create impact sparks");
const firstSparks = JSON.stringify(gun.particles);
const sameGun = new V2Game("sunshot");
sameGun.enemies[0].x = sameGun.player.x + 78;
sameGun.fireHeld = true;
sameGun.update(0.05);
assert(JSON.stringify(sameGun.particles) === firstSparks, "combat effects must be deterministic");
gun.reload();
for (let i = 0; i < 40; i++) gun.update(0.05);
assert(gun.ammo === gun.weapon.magazine, "reload must refill the magazine");
assert(gun.reserve === gun.weapon.reserve - 1, "reload must debit reserve ammo");

function clearWave(game: V2Game) {
  game.enemies.length = 0;
  for (let i = 0; i < 20; i++) game.update(0.05);
}
const campaign = new V2Game("longshot", "campaign");
for (let world = 0; world < 4; world++) {
  for (let wave = 1; wave <= 4; wave++) {
    assert(campaign.worldIndex === world && campaign.wave === wave, "campaign wave order must be stable");
    assert(campaign.enemies.some((e) => e.boss) === (wave === 4), "each realm must end with its boss");
    clearWave(campaign);
  }
}
assert(campaign.phase === "victory", "campaign must end after the fourth boss");

const bossRush = new V2Game("sunshot", "boss-rush");
assert(bossRush.wave === 4 && bossRush.enemies.length === 1 && bossRush.enemies[0].boss, "boss rush must start on a boss");
for (let world = 0; world < 4; world++) {
  clearWave(bossRush);
  if (world < 3) assert(bossRush.worldIndex === world + 1, "boss rush must advance realms after each boss");
}
assert(bossRush.phase === "victory", "boss rush must end after four bosses");

const endless = new V2Game("thunderclap", "endless");
for (let i = 0; i < 4; i++) clearWave(endless);
assert(endless.wave === 5 && endless.worldIndex === 1 && endless.phase === "playing", "endless mode must continue into the next realm");
console.log("Reforged gameplay checks passed.");
