export type V2WeaponId = "sunshot" | "longshot" | "thunderclap";
export type V2ModeId = "campaign" | "boss-rush" | "endless";
export type V2Sound = "fire" | "impact" | "hurt" | "boss" | "victory" | "defeat" | "world";
export type V2HeroId = "kaia" | "rune" | "orin";

export interface V2Weapon {
  id: V2WeaponId;
  name: string;
  role: string;
  damage: number;
  magazine: number;
  reserve: number;
  reload: number;
  fireDelay: number;
  spread: number;
  projectileSpeed: number;
  pellets: number;
}

export interface V2Hero { id: V2HeroId; name: string; epithet: string; hp: number; moveSpeed: number; damage: number; coat: string; skin: string; hair: string; }

export const V2_HEROES: Record<V2HeroId, V2Hero> = {
  kaia: { id: "kaia", name: "KAIA", epithet: "Sunshard Ranger · balanced", hp: 100, moveSpeed: 260, damage: 1, coat: "#D08A61", skin: "#DDB08D", hair: "#312936" },
  rune: { id: "rune", name: "RUNE", epithet: "Frostbound Duelist · quick draw", hp: 86, moveSpeed: 315, damage: 1.12, coat: "#5BA8B3", skin: "#C9D7D8", hair: "#6A8C9E" },
  orin: { id: "orin", name: "ORIN", epithet: "Citadel Vanguard · built to endure", hp: 128, moveSpeed: 220, damage: 0.94, coat: "#AE7B45", skin: "#BC8D69", hair: "#322B29" },
};

export const V2_WEAPONS: Record<V2WeaponId, V2Weapon> = {
  sunshot: { id: "sunshot", name: "SUNSHOT", role: "Heavy revolver", damage: 46, magazine: 6, reserve: 48, reload: 1.35, fireDelay: 0.34, spread: 0.025, projectileSpeed: 940, pellets: 1 },
  longshot: { id: "longshot", name: "LONGSHOT", role: "Sunshard repeater", damage: 20, magazine: 24, reserve: 144, reload: 1.65, fireDelay: 0.105, spread: 0.07, projectileSpeed: 1160, pellets: 1 },
  thunderclap: { id: "thunderclap", name: "THUNDERCLAP", role: "Breach scattergun", damage: 14, magazine: 8, reserve: 64, reload: 1.9, fireDelay: 0.62, spread: 0.24, projectileSpeed: 820, pellets: 7 },
};

export const V2_WORLDS = [
  { name: "ASHEN FRONTIER", tagline: "A fortress swallowed by the wildfire.", threat: "ASH RAIDER WARHOST", accent: "#FF895C", sky: "#301E35", land: "#773A3B" },
  { name: "GLASSFROST", tagline: "The storm keeps every old secret.", threat: "FROSTBOUND HUNTERS", accent: "#7DD8E6", sky: "#142B47", land: "#3A667C" },
  { name: "DROWNED CROWN", tagline: "A drowned city wakes beneath the tide.", threat: "TIDEBORN SENTINELS", accent: "#55D2B1", sky: "#123B49", land: "#236A68" },
  { name: "SUNFALL CITADEL", tagline: "The Hollow King waits beyond the breach.", threat: "THE HOLLOW KING", accent: "#EBC16F", sky: "#37213C", land: "#70474F" },
] as const;

export type V2Phase = "playing" | "victory" | "defeat";

export interface V2Player {
  x: number;
  y: number;
  vy: number;
  hp: number;
  maxHp: number;
  speed: number;
  damageMultiplier: number;
  facing: 1 | -1;
}

export interface V2Enemy {
  id: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  attack: number;
  boss: boolean;
  hit: number;
}

export interface V2Particle { x: number; y: number; vx: number; vy: number; life: number; color: string; }

export interface V2Bullet {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  life: number;
}

export class V2Game {
  readonly worldW = 1280;
  readonly worldH = 720;
  readonly ground = 565;
  readonly player: V2Player;
  readonly enemies: V2Enemy[] = [];
  readonly bullets: V2Bullet[] = [];
  readonly particles: V2Particle[] = [];
  readonly events: V2Sound[] = [];
  readonly weapon: V2Weapon;
  readonly hero: V2Hero;
  worldIndex = 0;
  wave = 1;
  phase: V2Phase = "playing";
  readonly mode: V2ModeId;
  paused = false;
  ammo: number;
  reserve: number;
  reloadLeft = 0;
  aim = -0.12;
  move = 0;
  fireHeld = false;
  cooldown = 0;
  muzzleFlash = 0;
  shake = 0;
  score = 0;
  elapsed = 0;
  private spawnClock = 0;
  private nextId = 1;
  private randomState = 0x51A7;
  private reloading = false;

  constructor(weaponId: V2WeaponId = "longshot", mode: V2ModeId = "campaign", heroId: V2HeroId = "kaia") {
    this.weapon = V2_WEAPONS[weaponId];
    this.hero = V2_HEROES[heroId];
    this.mode = mode;
    this.player = { x: 170, y: this.ground, vy: 0, hp: this.hero.hp, maxHp: this.hero.hp, speed: this.hero.moveSpeed, damageMultiplier: this.hero.damage, facing: 1 };
    this.ammo = this.weapon.magazine;
    this.reserve = this.weapon.reserve;
    if (mode === "boss-rush") this.wave = 4;
    this.spawnWave();
  }

  drainEvents() { return this.events.splice(0); }

  setPaused(value: boolean) { this.paused = value; }\n\n  setFire(held: boolean) { this.fireHeld = held; }\n\n  setMove(direction: number) {
    this.move = Math.max(-1, Math.min(1, direction));
    if (this.move) this.player.facing = this.move > 0 ? 1 : -1;
  }

  setAim(direction: number) {
    this.aim = Math.max(-0.95, Math.min(0.35, this.aim - direction * 0.055));
  }

  jump() {
    if (this.phase === "playing" && this.player.y >= this.ground) this.player.vy = -610;
  }

  reload() {
    if (this.phase !== "playing" || this.reloading || this.ammo >= this.weapon.magazine || this.reserve <= 0) return;
    this.reloading = true;
    this.reloadLeft = this.weapon.reload;
  }

  restart() {
    const w = this.weapon.id;
    this.phase = "playing"; this.paused = false;
    this.player.x = 170; this.player.y = this.ground; this.player.vy = 0; this.player.hp = this.player.maxHp; this.player.facing = 1;
    this.enemies.length = 0; this.bullets.length = 0; this.particles.length = 0; this.events.length = 0;
    this.worldIndex = 0; this.wave = this.mode === "boss-rush" ? 4 : 1; this.score = 0; this.elapsed = 0; this.randomState = 0x51A7;
    this.ammo = V2_WEAPONS[w].magazine; this.reserve = V2_WEAPONS[w].reserve;
    this.reloadLeft = 0; this.reloading = false; this.spawnClock = 0; this.fireHeld = false; this.move = 0; this.cooldown = 0; this.muzzleFlash = 0; this.shake = 0; this.aim = -0.12; this.nextId = 1;
    this.spawnWave();
  }

  update(rawDt: number) {
    const dt = Math.max(0, Math.min(0.05, rawDt));
    if (this.phase !== "playing" || this.paused || dt === 0) return;
    this.elapsed += dt;
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.muzzleFlash = Math.max(0, this.muzzleFlash - dt);
    this.shake = Math.max(0, this.shake - dt);
    this.player.x = Math.max(90, Math.min(1000, this.player.x + this.move * this.player.speed * dt));
    this.player.vy += 1550 * dt;
    this.player.y = Math.min(this.ground, this.player.y + this.player.vy * dt);
    if (this.player.y >= this.ground) this.player.vy = 0;

    if (this.reloading) {
      this.reloadLeft = Math.max(0, this.reloadLeft - dt);
      if (this.reloadLeft === 0) {
        const count = Math.min(this.weapon.magazine - this.ammo, this.reserve);
        this.ammo += count; this.reserve -= count; this.reloading = false;
      }
    } else if (this.fireHeld && this.cooldown === 0) this.shoot();

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 560 * dt; p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      let hit = false;
      for (let j = this.enemies.length - 1; j >= 0; j--) {
        const e = this.enemies[j];
        if (Math.abs(b.x - e.x) < (e.boss ? 58 : 32) && b.y > e.y - (e.boss ? 195 : 125) && b.y < e.y) {
          e.hp -= b.damage; e.hit = 0.12; hit = true; this.events.push("impact");
          for (let n = 0; n < 5; n++) this.particles.push({ x: b.x, y: b.y, vx: (this.random() - 0.5) * 240, vy: -60 - this.random() * 180, life: 0.18 + this.random() * 0.22, color: n % 2 ? "#FFE0A2" : "#FF8B55" });
          if (e.hp <= 0) { this.score += e.boss ? 500 : 100; this.enemies.splice(j, 1); }
          break;
        }
      }
      if (hit || b.life <= 0 || b.x < 0 || b.x > this.worldW || b.y < 0 || b.y > this.worldH) this.bullets.splice(i, 1);
    }
    for (const e of this.enemies) {
      e.hit = Math.max(0, e.hit - dt);
      const dist = this.player.x - e.x;
      if (Math.abs(dist) > (e.boss ? 120 : 86)) {
        e.x += Math.sign(dist) * e.speed * dt;
      } else {
        e.attack -= dt;
        if (e.attack <= 0 && Math.abs(this.player.y - e.y) < 95) {
          this.player.hp = Math.max(0, this.player.hp - (e.boss ? 14 : 8)); this.shake = 0.14; this.events.push("hurt");
          e.attack = e.boss ? 1.45 : 1.2;
        }
      }
    }
    if (this.player.hp <= 0) { this.phase = "defeat"; this.events.push("defeat"); }
    if (this.enemies.length === 0) {
      this.spawnClock += dt;
      if (this.spawnClock > 0.85) this.advanceWave();
    }
  }

  private random() { this.randomState = (1664525 * this.randomState + 1013904223) >>> 0; return this.randomState / 4294967296; }

  private shoot() {
    if (this.ammo <= 0) { this.reload(); return; }
    this.ammo -= 1;
    this.cooldown = this.weapon.fireDelay; this.muzzleFlash = 0.08; this.events.push("fire");
    for (let i = 0; i < this.weapon.pellets; i++) {
      const offset = (i - (this.weapon.pellets - 1) / 2) * this.weapon.spread;
      const a = this.aim + offset;
      const vx = Math.cos(a) * this.weapon.projectileSpeed * this.player.facing;
      this.bullets.push({ id: this.nextId++, x: this.player.x + this.player.facing * 36, y: this.player.y - 84, vx, vy: Math.sin(a) * this.weapon.projectileSpeed, damage: this.weapon.damage * this.player.damageMultiplier, life: 1.5 });
    }
  }

  private spawnWave() {
    const boss = this.mode === "boss-rush" || (this.mode === "endless" ? this.wave % 4 === 0 : this.wave === 4);
    const count = boss ? 1 : 2 + Math.min(this.wave, 6);
    if (boss) this.events.push("boss");
    for (let i = 0; i < count; i++) {
      const isBoss = boss;
      const hp = isBoss ? 650 + this.worldIndex * 120 : 70 + this.wave * 16 + this.worldIndex * 14;
      this.enemies.push({
        id: this.nextId++, x: Math.max(80, Math.min(this.worldW - 80, this.player.x + (this.player.x > 650 ? -1 : 1) * (480 + i * 85))), y: this.ground, hp, maxHp: hp,
        speed: isBoss ? 48 : 64 + this.wave * 5, attack: 0.8 + i * 0.4, boss: isBoss, hit: 0,
      });
    }
  }

  private restock() {
    this.ammo = this.weapon.magazine;
    this.reserve = Math.min(this.weapon.reserve, this.reserve + this.weapon.magazine * 2);
  }

  private advanceWave() {
    this.spawnClock = 0;
    if (this.mode === "boss-rush") {
      if (this.worldIndex < V2_WORLDS.length - 1) {
        this.worldIndex += 1; this.player.hp = Math.min(this.player.maxHp, this.player.hp + 28); this.events.push("world");
        this.restock();
        this.spawnWave();
      } else { this.phase = "victory"; this.events.push("victory"); }
      return;
    }
    if (this.mode === "endless") {
      if (this.wave % 4 === 0) { this.worldIndex = (this.worldIndex + 1) % V2_WORLDS.length; this.events.push("world"); }
      this.wave += 1; this.player.hp = Math.min(this.player.maxHp, this.player.hp + 8); this.restock();
      this.spawnWave();
      return;
    }
    if (this.wave < 4) { this.wave += 1; this.restock(); this.spawnWave(); return;}
    if (this.worldIndex < V2_WORLDS.length - 1) {
      this.worldIndex += 1; this.wave = 1; this.player.hp = Math.min(this.player.maxHp, this.player.hp + 22); this.events.push("world");
      this.ammo = this.weapon.magazine; this.reserve = Math.min(this.weapon.reserve, this.reserve + this.weapon.magazine);
      this.spawnWave();
    } else { this.phase = "victory"; this.events.push("victory"); }
  }
}
