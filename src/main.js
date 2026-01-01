/**
 * Main Game Entry Point
 *
 * In .NET terms, this is like Program.cs / Main() - the application entry point
 * We import Phaser and our configuration, then create a new Phaser.Game instance
 */

import Phaser from 'phaser';
import { CONFIG } from './config.js';
import GameScene from './scenes/GameScene.js';

/**
 * Phaser Game Configuration
 * This object configures how Phaser initializes the game engine
 */
const gameConfig = {
    type: Phaser.AUTO,                    // AUTO = use WebGL if available, fall back to Canvas
    width: CONFIG.GAME_WIDTH,
    height: CONFIG.GAME_HEIGHT,
    parent: 'game-container',             // HTML element ID to inject canvas into
    backgroundColor: CONFIG.COLORS.SKY,

    // Physics configuration - Phaser has multiple physics engines
    // ARCADE is perfect for our needs: simple, fast, good for 2D games
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {
                x: 0,
                y: CONFIG.PHYSICS.GRAVITY    // Only Y gravity (objects fall down)
            },
            debug: true                       // Shows collision boxes - useful during development
        }
    },

    // Scenes are like different screens/states in your game
    // Similar to Activities in Android or Forms in .NET
    scene: [GameScene]
};

/**
 * Create and start the game
 * In JS, we can execute code at module level (no need for a Main() function)
 * This runs when the module is imported by index.html
 */
const game = new Phaser.Game(gameConfig);

// Export the game instance in case we need to access it from elsewhere
// (though usually we don't - Phaser scenes handle most interactions)
export default game;
