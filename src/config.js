/**
 * Game Configuration
 * Central configuration for all game constants and settings
 * Similar to appsettings.json in .NET - keeps magic numbers organized
 */

export const CONFIG = {
    // Canvas dimensions
    GAME_WIDTH: 1024,
    GAME_HEIGHT: 768,

    // Terrain generation
    TERRAIN: {
        WIDTH: 1024,
        HEIGHT: 768,
        GROUND_HEIGHT: 500,      // Starting height for terrain generation
        ROUGHNESS: 50,           // How bumpy the terrain is (higher = more variation)
        SEGMENTS: 50,            // Number of points to generate (more = smoother curves)
        MIN_HEIGHT: 200,         // Minimum terrain height
        MAX_HEIGHT: 600,         // Maximum terrain height
    },

    // Tank settings
    TANK: {
        WIDTH: 30,               // Narrower width for better tank proportions
        HEIGHT: 40,              // Taller height so tank sits upright on terrain
        HEALTH: 100,
        FUEL: 100,               // Maximum fuel capacity (lasts entire game, not per turn)
        FUEL_PER_MOVE: 0.5,      // Fuel consumed per pixel of movement (reduced for strategic play)
        MOVE_SPEED: 2,           // Pixels per frame when moving
        SPAWN_OFFSET: 100,       // Distance from edges to spawn tanks
        FALL_SPEED: 3,           // Pixels per frame when falling
    },

    // Physics settings
    PHYSICS: {
        GRAVITY: 600,            // Pixels per second squared (Phaser's gravity is in pixels, not meters)
        PROJECTILE_MASS: 1,
        MAX_VELOCITY: 1000,
    },

    // Weapon settings
    WEAPONS: {
        STANDARD_SHELL: {
            DAMAGE: 25,
            BLAST_RADIUS: 50,
            MIN_POWER: 100,
            MAX_POWER: 800,
        }
    },

    // Turn settings
    TURN: {
        DURATION: 30,            // Seconds per turn (for future turn timer)
        AIM_SPEED: 0.5,          // Degrees per frame when adjusting angle (reduced for precision)
        POWER_SPEED: 2,          // Power units per frame when adjusting power (reduced for precision)
    },

    // Camera settings
    CAMERA: {
        ZOOM_SPEED: 0.01,        // Reduced from 0.1 for smoother, more gradual zoom
        MIN_ZOOM: 0.5,
        MAX_ZOOM: 2.0,
        PAN_SPEED: 10,
    },

    // Colors (for placeholder graphics before we add sprites)
    COLORS: {
        SKY: 0x87CEEB,           // Sky blue
        GROUND: 0x8B4513,        // Saddle brown
        TANK_P1: 0x00FF00,       // Green
        TANK_P2: 0xFF0000,       // Red
        PROJECTILE: 0xFFFF00,    // Yellow
    }
};
