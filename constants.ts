
import { Level, WeaponType } from './types';

export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 540;
export const GROUND_HEIGHT = 470;
export const GRAVITY = 0.5;

export const PLAYER_INITIAL_STATS = {
  w: 40,
  h: 50,
  speed: 4,
  jump: -12,
  initialHp: 3,
};

type WeaponLevelConfig = {
  cooldown: number;
  life: number;
  speed: number;
  color: string;
  // Custom properties for different weapon types and levels
  bulletCount?: number;
  bulletWidth?: number;
  bulletHeight?: number;
};

export const WEAPON_CONFIG: Record<WeaponType, WeaponLevelConfig[]> = {
  normal: [
    { cooldown: 12, life: 120, speed: 8, color: '#ffff00', bulletCount: 1 },
    { cooldown: 10, life: 120, speed: 9, color: '#ffff00', bulletCount: 2 },
    { cooldown: 10, life: 120, speed: 10, color: '#ffff00', bulletCount: 3 },
  ],
  spread: [
    { cooldown: 15, life: 60, speed: 8, color: '#00ff00', bulletCount: 3 },
    { cooldown: 18, life: 70, speed: 8, color: '#00ff00', bulletCount: 5 },
  ],
  laser: [
    { cooldown: 8, life: 40, speed: 16, color: '#00ffff', bulletWidth: 12, bulletHeight: 4 },
    { cooldown: 7, life: 40, speed: 18, color: '#00ffff', bulletWidth: 20, bulletHeight: 6 },
  ],
  flame: [
    { cooldown: 4, life: 25, speed: 7, color: '#ff6600' },
    { cooldown: 4, life: 35, speed: 8, color: '#ff8800' },
    { cooldown: 4, life: 45, speed: 9, color: '#ffaa00' },
  ],
};


export const LEVELS: Level[] = [
  {
    name: "Jungle Assault",
    width: 30000,
    bgColor: ["#1a4d2e", "#2a6d4e", "#3a8d6e"],
    groundColor: "#0f2818",
    enemyTypes: ["soldier", "turret", "beast"],
    powerUpFrequency: 0.1,
    boss: 'jungle_behemoth',
    checkpoints: [1500, 3000, 4500],
  },
  {
    name: "Desert Wasteland",
    width: 7500,
    bgColor: ["#b58d3d", "#c59d4d", "#d5ad5d"],
    groundColor: "#856d2d",
    enemyTypes: ["soldier", "jumper", "drone", "sniper"],
    powerUpFrequency: 0.12,
    boss: 'desert_worm',
    checkpoints: [1875, 3750, 5625],
  },
  {
    name: "City Siege",
    width: 8000,
    bgColor: ["#4a4e69", "#6a6e89", "#9a9ead"],
    groundColor: "#22223b",
    enemyTypes: ["soldier", "turret", "mech", "flyer", "grenadier"],
    powerUpFrequency: 0.15,
    boss: 'city_tank',
    checkpoints: [2000, 4000, 6000],
  },
  {
    name: "Base Infiltration",
    width: 8500,
    bgColor: ["#2d2d44", "#3d3d54", "#4d4d64"],
    groundColor: "#1a1a2e",
    enemyTypes: ["turret", "drone", "mech", "bomber", "sniper", "grenadier"],
    powerUpFrequency: 0.18,
    boss: 'base_core',
    checkpoints: [2125, 4250, 6375],
  },
  {
    name: "Lava Core",
    width: 7000,
    bgColor: ["#6d0000", "#8d1010", "#ad2020"],
    groundColor: "#400000",
    enemyTypes: ["jumper", "drone", "mech", "miner", "beast"],
    powerUpFrequency: 0.2,
    boss: 'lava_golem',
    checkpoints: [1750, 3500, 5250],
  },
  {
    name: "Alien Lair",
    width: 6500,
    bgColor: ["#2d004d", "#4d006d", "#6d108d"],
    groundColor: "#1a002e",
    enemyTypes: ["jumper", "drone", "soldier", "flyer", "bomber", "miner", "beast", "grenadier"],
    powerUpFrequency: 0.25,
    boss: 'alien_queen',
    checkpoints: [1625, 3250, 4875],
  },
];