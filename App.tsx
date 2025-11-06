
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Player, Bullet, Enemy, PowerUp, ExplosionParticle, Checkpoint, Boss, Level, WeaponType, PowerUpType, EnemyType, BossType } from './types';
import { CANVAS_WIDTH, CANVAS_HEIGHT, GROUND_HEIGHT, GRAVITY, PLAYER_INITIAL_STATS, WEAPON_CONFIG, LEVELS } from './constants';

// --- HELPER FUNCTIONS ---
const collide = (a: { x: number, y: number, w: number, h: number }, b: { x: number, y: number, w: number, h: number }): boolean => {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
};

const shadeColor = (col: string, amt: number): string => {
    let usePound = false;
    if (col[0] === "#") {
        col = col.slice(1);
        usePound = true;
    }
    const num = parseInt(col, 16);
    let r = (num >> 16) + amt;
    if (r > 255) r = 255; else if (r < 0) r = 0;
    let g = ((num >> 8) & 0x00FF) + amt;
    if (g > 255) g = 255; else if (g < 0) g = 0;
    let b = (num & 0x0000FF) + amt;
    if (b > 255) b = 255; else if (b < 0) b = 0;
    // Pad with leading zeros
    const toHex = (c: number) => ('00' + c.toString(16)).slice(-2);
    return (usePound ? "#" : "") + toHex(r) + toHex(g) + toHex(b);
};

const hexToRgb = (hex: string): { r: number, g: number, b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
};


// --- ART & DRAWING FUNCTIONS ---
const drawScenery = (ctx: CanvasRenderingContext2D, level: Level, scrollOffset: number) => {
    // Helper for drawing a parallax layer
    const drawLayer = (speed: number, drawFn: () => void) => {
        ctx.save();
        const parallaxOffset = scrollOffset * speed;
        ctx.translate(-parallaxOffset, 0);
        drawFn();
        ctx.restore();
    };

    switch (level.name) {
        case "Jungle Assault":
            drawLayer(0.3, () => {
                ctx.fillStyle = shadeColor(level.bgColor[0], -20);
                for (let i = 0; i < level.width / 100; i++) {
                    const x = i * 100 + Math.sin(i) * 30;
                    const h = 200 + Math.sin(i * 5) * 50;
                    const w = 15 + Math.sin(i * 2) * 5;
                    ctx.fillRect(x, GROUND_HEIGHT - h, w, h);
                }
            });
            drawLayer(0.6, () => {
                ctx.fillStyle = shadeColor(level.groundColor, 20);
                for (let i = 0; i < level.width / 150; i++) {
                    const x = i * 150 + Math.sin(i * 2) * 50;
                    const h = 150 + Math.sin(i * 3) * 40;
                    const w = 40 + Math.sin(i) * 10;
                    ctx.fillRect(x, GROUND_HEIGHT - h, w, h);
                }
            });
            break;

        case "Desert Wasteland":
            drawLayer(0.2, () => {
                ctx.fillStyle = shadeColor(level.bgColor[0], -15);
                for (let i = 0; i < level.width / 800; i++) {
                    const x = i * 800 + Math.sin(i) * 200;
                    const h = 100 + Math.sin(i * 2) * 40;
                    const w = 300 + Math.sin(i * 5) * 100;
                    ctx.fillRect(x, GROUND_HEIGHT - h, w, h);
                    ctx.fillRect(x + 50, GROUND_HEIGHT - h - 30, w - 100, 30);
                }
            });
            drawLayer(0.5, () => {
                ctx.fillStyle = shadeColor(level.groundColor, -20);
                ctx.beginPath();
                ctx.moveTo(0, GROUND_HEIGHT - 10);
                for (let i = 0; i < level.width; i += 100) {
                    ctx.lineTo(i, GROUND_HEIGHT - 10 - Math.sin(i / 200) * 20);
                }
                ctx.lineTo(level.width, GROUND_HEIGHT);
                ctx.lineTo(0, GROUND_HEIGHT);
                ctx.fill();
            });
            break;

        case "City Siege":
            drawLayer(0.3, () => {
                for (let i = 0; i < level.width / 150; i++) {
                    const x = i * 150 + Math.sin(i * 3) * 40;
                    const h = 250 + Math.sin(i) * 80;
                    const w = 30 + Math.sin(i * 2) * 15;
                    const gray = 40 + Math.sin(i * 5) * 10;
                    ctx.fillStyle = `rgb(${gray}, ${gray}, ${gray + 5})`;
                    ctx.fillRect(x, GROUND_HEIGHT - h, w, h);
                }
            });
            drawLayer(0.6, () => {
                for (let i = 0; i < level.width / 200; i++) {
                    const x = i * 200 + Math.sin(i) * 80;
                    const h = 180 + Math.sin(i * 2) * 60;
                    const w = 60 + Math.sin(i * 3) * 25;
                    const gray = 60 + Math.sin(i * 4) * 15;
                    ctx.fillStyle = `rgb(${gray}, ${gray}, ${gray + 10})`;
                    ctx.fillRect(x, GROUND_HEIGHT - h, w, h);
                    ctx.fillStyle = `rgba(255, 255, 150, ${0.4 + Math.sin(i * 10) * 0.2})`;
                    for (let wy = GROUND_HEIGHT - h + 10; wy < GROUND_HEIGHT - 20; wy += 25) {
                        for (let wx = x + 7; wx < x + w - 7; wx += 20) {
                            if (Math.sin(wx * wy) > -0.5) {
                                ctx.fillRect(wx, wy, 8, 12);
                            }
                        }
                    }
                }
            });
            break;
        
        case "Base Infiltration":
            drawLayer(0.4, () => {
                ctx.strokeStyle = shadeColor(level.bgColor[0], -20);
                ctx.lineWidth = 20;
                ctx.beginPath();
                ctx.moveTo(0, 100);
                for(let i=0; i<level.width; i+=200) ctx.lineTo(i, 100 + Math.sin(i/300)*50);
                ctx.stroke();
            });
            drawLayer(0.7, () => {
                ctx.fillStyle = shadeColor(level.groundColor, 25);
                for (let i = 0; i < level.width / 250; i++) {
                    const x = i * 250;
                    ctx.fillRect(x, 0, 10, GROUND_HEIGHT);
                    for(let y=0; y < GROUND_HEIGHT; y+=50) ctx.fillRect(x, y, 50, 5);
                }
            });
            break;

        case "Lava Core":
            drawLayer(0.3, () => {
                for (let i = 0; i < level.width / 300; i++) {
                    const x = i * 300 + Math.sin(i)*100;
                    const grad = ctx.createLinearGradient(x, 0, x, GROUND_HEIGHT);
                    grad.addColorStop(0, 'rgba(255,100,0,0)');
                    grad.addColorStop(0.5, `rgba(255,120,0,${0.5 + Math.sin(i*2)*0.2})`);
                    grad.addColorStop(1, 'rgba(255,180,0,0)');
                    ctx.fillStyle = grad;
                    ctx.fillRect(x - 10, 0, 20 + Math.sin(i*3)*10, GROUND_HEIGHT);
                }
            });
            drawLayer(0.6, () => {
                ctx.fillStyle = shadeColor(level.groundColor, -10);
                for (let i = 0; i < level.width / 80; i++) {
                    const x = i * 80 + Math.sin(i)*20;
                    const h1 = 30 + Math.sin(i*5)*25; // stalagmites
                    ctx.beginPath();
                    ctx.moveTo(x-15, GROUND_HEIGHT);
                    ctx.lineTo(x, GROUND_HEIGHT - h1);
                    ctx.lineTo(x+15, GROUND_HEIGHT);
                    ctx.fill();
                }
            });
            break;
        
        case "Alien Lair":
            drawLayer(0.2, () => {
                for (let i = 0; i < level.width / 400; i++) {
                    const x = i * 400;
                    const y = 200 + Math.sin(i)*150;
                    const r = 100 + Math.sin(i*2)*50;
                    const pulse = 0.3 + (Math.sin(Date.now()/800 + i) + 1)/2 * 0.4;
                    const grad = ctx.createRadialGradient(x, y, r*0.1, x, y, r);
                    grad.addColorStop(0, `rgba(180, 50, 255, ${pulse})`);
                    grad.addColorStop(1, `rgba(180, 50, 255, 0)`);
                    ctx.fillStyle = grad;
                    ctx.fillRect(x-r, y-r, r*2, r*2);
                }
            });
            drawLayer(0.5, () => {
                ctx.strokeStyle = shadeColor(level.groundColor, 40);
                ctx.lineWidth = 8;
                for (let i = 0; i < level.width / 200; i++) {
                    const x = i * 200;
                    ctx.beginPath();
                    ctx.moveTo(x, GROUND_HEIGHT);
                    ctx.bezierCurveTo(x + 100, 100, x + 150, 400, x + 200, 0);
                    ctx.stroke();
                }
            });
            break;
    }
};

const drawPlayer = (ctx: CanvasRenderingContext2D, p: Player) => {
    const facingRight = p.facing.x >= 0;
    const gunX = facingRight ? p.x + p.w - 10 : p.x - 5;
    const gunY = p.y + p.h / 2 - 4;

    // Legs (simple animation)
    const legOffset = p.onGround && p.vx !== 0 ? Math.sin(Date.now() / 100) * 5 : 0;
    ctx.fillStyle = '#1e3a8a'; // Darker blue for legs
    ctx.fillRect(p.x + 5, p.y + p.h - 15, 10, 15);
    ctx.fillRect(p.x + p.w - 15 + legOffset, p.y + p.h - 15, 10, 15);

    // Body
    ctx.fillStyle = '#0d47a1';
    ctx.fillRect(p.x, p.y + 10, p.w, p.h - 20);
    // Head
    ctx.fillStyle = '#ffcc80';
    ctx.fillRect(p.x + 10, p.y, p.w - 20, 15);
    // Gun
    ctx.fillStyle = '#37474f';
    ctx.fillRect(gunX, gunY, 15, 8);
};

const drawEnemy = (ctx: CanvasRenderingContext2D, e: Enemy, player: Player) => {
    ctx.fillStyle = '#fff';
    switch (e.type) {
        case 'soldier':
            ctx.fillStyle = '#a00';
            ctx.fillRect(e.x, e.y+10, e.w, e.h-10);
            ctx.fillStyle = '#500';
            ctx.fillRect(e.x+5, e.y, e.w-10, 10);
            break;
        case 'turret':
            ctx.fillStyle = '#444';
            ctx.fillRect(e.x, e.y + e.h / 2, e.w, e.h / 2); // Base
            ctx.save();
            ctx.translate(e.x + e.w / 2, e.y + e.h / 