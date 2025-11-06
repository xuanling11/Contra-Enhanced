
export interface GameObject {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
}

export type WeaponType = 'normal' | 'spread' | 'laser' | 'flame';
export type PowerUpType = WeaponType | 'shield' | 'upgrade';
export type EnemyType = 'soldier' | 'turret' | 'drone' | 'jumper' | 'mech' | 'flyer' | 'bomber' | 'miner' | 'grenadier' | 'sniper' | 'beast';
export type BossType = 'jungle_behemoth' | 'desert_worm' | 'city_tank' | 'base_core' | 'lava_golem' | 'alien_queen';

export interface Player extends GameObject {
  hp: number;
  speed: number;
  jump: number;
  onGround: boolean;
  facing: { x: number; y: number };
  shootCooldown: number;
  weapon: WeaponType;
  weaponLevel: number;
  weaponTimer: number;
  invulnerable: number;
  shielded: boolean;
  shieldTimer: number;
}

export interface Bullet extends GameObject {
  life: number;
  piercing: boolean;
  color: string;
  isGrenade?: boolean;
}

export interface Enemy extends GameObject {
  hp: number;
  score: number;
  type: EnemyType;
  update: (player: Player, scrollOffset: number) => void;
  shoot?: (target: Player) => Bullet[];
  shootCooldown?: number;
  onGround?: boolean;
  // For Sniper
  isAiming?: boolean;
  aimingTimer?: number;
  targetPos?: { x: number, y: number };
  // For Turret
  burstCount?: number;
}

export interface Boss extends GameObject {
    hp: number;
    maxHp: number;
    score: number;
    phase: number;
    cooldown: number;
    weakSpot: { x: number, y: number, w: number, h: number };
    update: (player: Player) => void;
    attack: (player: Player) => Bullet[];
    type: BossType;
}

export interface PowerUp {
  x: number;
  y: number;
  w: number;
  h: number;
  type: PowerUpType;
  phase: number;
}

export interface ExplosionParticle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    size: number;
    rgb: { r: number, g: number, b: number };
}

export interface Checkpoint {
    x: number;
    w: number;
    h: number;
    active: boolean;
}

export interface Level {
  name: string;
  width: number;
  bgColor: string[];
  groundColor: string;
  enemyTypes: EnemyType[];
  powerUpFrequency: number;
  boss: BossType;
  checkpoints: number[];
}