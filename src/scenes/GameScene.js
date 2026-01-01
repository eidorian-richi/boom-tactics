/**
 * GameScene - Main Game Scene
 *
 * In Phaser, Scenes are like different screens or states in your game.
 * Think of them like Activities in Android or Pages in .NET MAUI.
 *
 * Each Scene has a lifecycle with methods like:
 * - preload(): Load assets (images, sounds, etc.)
 * - create(): Set up game objects when scene starts
 * - update(): Called every frame (like a game loop)
 *
 * This is similar to OnCreate/OnUpdate in Unity, or Activity lifecycle in Android
 */

import Phaser from 'phaser';
import { CONFIG } from '../config.js';
import Projectile from '../entities/Projectile.js';

export default class GameScene extends Phaser.Scene {
    constructor() {
        // Call parent constructor with a unique key for this scene
        super({ key: 'GameScene' });

        // Initialize properties
        // In JS, we can declare properties here or in create()
        // Unlike C# where you'd declare them at class level
        this.terrain = null;
        this.tank1 = null;
        this.tank2 = null;
        this.cursors = null;

        // Turn management
        this.currentPlayer = 1;      // Which player's turn (1 or 2)
        this.activeTank = null;      // Reference to the active tank
        this.controlMode = 'aim';    // Control mode: 'aim' or 'move'

        // Projectile tracking
        this.activeProjectile = null;
        this.projectiles = [];       // Array to track all projectiles

        // UI elements
        this.uiText = null;
        this.barrel1 = null;         // Tank 1's barrel graphic
        this.barrel2 = null;         // Tank 2's barrel graphic
        this.healthBar1 = null;      // Tank 1's health bar
        this.healthBar2 = null;      // Tank 2's health bar
        this.fuelBar1 = null;        // Tank 1's fuel bar
        this.fuelBar2 = null;        // Tank 2's fuel bar

        // Game state
        this.gameOver = false;
    }

    /**
     * preload()
     * Called first - use this to load assets (images, sounds, etc.)
     * For now, we're using simple shapes so no assets needed
     */
    preload() {
        // We'll add asset loading here later when we have sprites
        // Example: this.load.image('tank', 'assets/images/tank.png');
    }

    /**
     * create()
     * Called after preload - set up all game objects here
     * This is like OnCreate in Android or Initialize in .NET
     * Also called when scene.restart() is used
     */
    create() {
        // Reset game state (important for restarts)
        this.gameOver = false;
        this.currentPlayer = 1;
        this.controlMode = 'aim';
        this.activeProjectile = null;
        this.projectiles = [];

        // Generate the terrain
        this.createTerrain();

        // Create two tanks
        this.createTanks();

        // Set up camera controls
        this.setupCamera();

        // Set up keyboard input
        this.setupInput();

        // Set up turn system
        this.setupTurnSystem();

        // Create UI display
        this.createUI();

        // Draw barrels on tanks
        this.createBarrels();

        // Create health bars
        this.createHealthBars();
    }

    /**
     * createTerrain()
     * Generates random terrain using a simple algorithm
     * For MVP, we'll use Phaser's Graphics object to draw the terrain
     */
    createTerrain() {
        // Graphics object is like a Canvas in .NET - we can draw shapes on it
        const graphics = this.add.graphics();

        // Generate random terrain points
        const terrainPoints = this.generateTerrainPoints();

        // Store for later use (collision detection, etc.)
        this.terrainPoints = terrainPoints;

        // Draw the terrain
        graphics.fillStyle(CONFIG.COLORS.GROUND);
        graphics.beginPath();

        // Start from bottom-left corner
        graphics.moveTo(0, CONFIG.TERRAIN.HEIGHT);

        // Draw line to first terrain point
        graphics.lineTo(terrainPoints[0].x, terrainPoints[0].y);

        // Draw lines through all terrain points
        for (let i = 1; i < terrainPoints.length; i++) {
            graphics.lineTo(terrainPoints[i].x, terrainPoints[i].y);
        }

        // Complete the polygon back to bottom-right corner
        graphics.lineTo(CONFIG.TERRAIN.WIDTH, CONFIG.TERRAIN.HEIGHT);
        graphics.closePath();
        graphics.fillPath();

        this.terrain = graphics;
    }

    /**
     * generateTerrainPoints()
     * Generates an array of points for terrain using simple randomization
     * Returns: Array of {x, y} points
     *
     * This is a basic algorithm - we'll refine it later
     */
    generateTerrainPoints() {
        const points = [];
        const segmentWidth = CONFIG.TERRAIN.WIDTH / CONFIG.TERRAIN.SEGMENTS;

        // Start with a random height
        let currentHeight = CONFIG.TERRAIN.GROUND_HEIGHT;

        for (let i = 0; i <= CONFIG.TERRAIN.SEGMENTS; i++) {
            const x = i * segmentWidth;

            // Add some random variation to height
            // Math.random() returns 0-1, so this gives us -ROUGHNESS to +ROUGHNESS
            const heightChange = (Math.random() - 0.5) * CONFIG.TERRAIN.ROUGHNESS * 2;
            currentHeight += heightChange;

            // Clamp height to valid range
            // Math.max/min are like Math.Max/Min in C#
            currentHeight = Math.max(CONFIG.TERRAIN.MIN_HEIGHT,
                            Math.min(CONFIG.TERRAIN.MAX_HEIGHT, currentHeight));

            points.push({ x, y: currentHeight });
        }

        return points;
    }

    /**
     * createTanks()
     * Creates two tank objects at spawn positions
     * For MVP, tanks are simple rectangles - we'll add sprites later
     */
    createTanks() {
        // Find spawn positions on terrain
        const spawn1X = CONFIG.TANK.SPAWN_OFFSET;
        const spawn2X = CONFIG.TERRAIN.WIDTH - CONFIG.TANK.SPAWN_OFFSET;

        // Get terrain height at spawn positions
        // Position tank so its bottom edge sits on terrain
        // Since rectangles are centered by default, we subtract half the height
        const spawn1Y = this.getTerrainHeightAt(spawn1X) - CONFIG.TANK.HEIGHT / 2;
        const spawn2Y = this.getTerrainHeightAt(spawn2X) - CONFIG.TANK.HEIGHT / 2;

        // Create tank 1 (Player 1 - left side)
        this.tank1 = this.add.rectangle(
            spawn1X,
            spawn1Y,
            CONFIG.TANK.WIDTH,
            CONFIG.TANK.HEIGHT,
            CONFIG.COLORS.TANK_P1
        );

        // Create tank 2 (Player 2 - right side)
        this.tank2 = this.add.rectangle(
            spawn2X,
            spawn2Y,
            CONFIG.TANK.WIDTH,
            CONFIG.TANK.HEIGHT,
            CONFIG.COLORS.TANK_P2
        );

        // Store tank data
        // In JS, we can add properties to objects dynamically (unlike C# classes)
        this.tank1.health = CONFIG.TANK.HEALTH;
        this.tank1.fuel = CONFIG.TANK.FUEL;
        this.tank1.playerId = 1;
        this.tank1.angle = 45;           // Default firing angle (degrees)
        this.tank1.power = 400;          // Default firing power

        this.tank2.health = CONFIG.TANK.HEALTH;
        this.tank2.fuel = CONFIG.TANK.FUEL;
        this.tank2.playerId = 2;
        this.tank2.angle = 135;          // Default firing angle (135 = facing left)
        this.tank2.power = 400;          // Default firing power
    }

    /**
     * getTerrainHeightAt(x)
     * Returns the terrain Y coordinate at a given X position
     * Uses linear interpolation between terrain points
     */
    getTerrainHeightAt(x) {
        // Find the two terrain points that bracket this x position
        for (let i = 0; i < this.terrainPoints.length - 1; i++) {
            const p1 = this.terrainPoints[i];
            const p2 = this.terrainPoints[i + 1];

            if (x >= p1.x && x <= p2.x) {
                // Linear interpolation between the two points
                // This is like MathF.Lerp in C#
                const ratio = (x - p1.x) / (p2.x - p1.x);
                return p1.y + (p2.y - p1.y) * ratio;
            }
        }

        // Fallback: return middle height
        return CONFIG.TERRAIN.GROUND_HEIGHT;
    }

    /**
     * setupCamera()
     * Configures the camera to follow the action
     */
    setupCamera() {
        // Set camera bounds (how far camera can move)
        this.cameras.main.setBounds(0, 0, CONFIG.TERRAIN.WIDTH, CONFIG.TERRAIN.HEIGHT);

        // Center camera on middle of the terrain
        this.cameras.main.centerOn(CONFIG.TERRAIN.WIDTH / 2, CONFIG.TERRAIN.HEIGHT / 2);
    }

    /**
     * setupInput()
     * Sets up keyboard controls
     * Phaser's input system is event-based, similar to WPF or WinForms
     */
    setupInput() {
        // createCursorKeys() gives us arrow keys + space + shift
        this.cursors = this.input.keyboard.createCursorKeys();

        // Add custom keys for zoom
        this.keyPlus = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.PLUS);
        this.keyMinus = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.MINUS);
        this.keyEquals = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.EQUALS); // For + without shift

        // Add aiming controls
        this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        // Spacebar for firing (already in cursors, but we'll reference it explicitly)
        this.keySpace = this.cursors.space;

        // Tab key for mode toggle
        this.keyTab = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.TAB);
        // Prevent default tab behavior (switching browser focus)
        this.keyTab.preventDefault = true;
    }

    /**
     * update(time, delta)
     * Called every frame - this is your game loop
     *
     * @param {number} time - Total elapsed time since game start (milliseconds)
     * @param {number} delta - Time since last frame (milliseconds)
     *
     * Similar to Update() in Unity or OnDraw in Android
     */
    update(time, delta) {
        // Handle camera movement
        this.handleCameraControls(delta);

        // Handle aiming controls (only if no projectile is in flight and game not over)
        if (!this.activeProjectile && !this.gameOver) {
            this.handleAimControls(delta);
        }

        // Update all projectiles
        this.projectiles.forEach(projectile => {
            if (projectile.active) {
                projectile.update();

                // Check for tank collision first (takes priority over terrain)
                this.checkProjectileTankCollision(projectile);

                // Check for terrain collision (only if still active)
                if (projectile.active) {
                    this.checkProjectileTerrainCollision(projectile);
                }
            }
        });

        // Check if active projectile was destroyed (went off-screen or hit something)
        if (this.activeProjectile && !this.activeProjectile.active) {
            console.log('Projectile destroyed - switching turns');
            this.activeProjectile = null;

            // Switch to next player's turn after a short delay
            this.time.delayedCall(500, () => {
                this.nextTurn();
            });
        }

        // Update UI
        this.updateUI();

        // Update barrel positions
        this.updateBarrels();

        // Update health bars
        this.updateHealthBars();

        // Update tank physics (falling)
        this.updateTankPhysics();
    }

    /**
     * handleCameraControls(delta)
     * Processes keyboard input for camera movement
     */
    handleCameraControls(delta) {
        const camera = this.cameras.main;

        // Pan camera with arrow keys
        if (this.cursors.left.isDown) {
            camera.scrollX -= CONFIG.CAMERA.PAN_SPEED;
        }
        if (this.cursors.right.isDown) {
            camera.scrollX += CONFIG.CAMERA.PAN_SPEED;
        }
        if (this.cursors.up.isDown) {
            camera.scrollY -= CONFIG.CAMERA.PAN_SPEED;
        }
        if (this.cursors.down.isDown) {
            camera.scrollY += CONFIG.CAMERA.PAN_SPEED;
        }

        // Zoom in/out with +/- keys
        if (this.keyPlus.isDown || this.keyEquals.isDown) {
            const newZoom = Math.min(CONFIG.CAMERA.MAX_ZOOM, camera.zoom + CONFIG.CAMERA.ZOOM_SPEED);
            camera.setZoom(newZoom);
        }
        if (this.keyMinus.isDown) {
            const newZoom = Math.max(CONFIG.CAMERA.MIN_ZOOM, camera.zoom - CONFIG.CAMERA.ZOOM_SPEED);
            camera.setZoom(newZoom);
        }
    }

    /**
     * setupTurnSystem()
     * Initializes the turn-based system
     */
    setupTurnSystem() {
        this.currentPlayer = 1;
        this.activeTank = this.tank1;
    }

    /**
     * createUI()
     * Creates the UI text display
     */
    createUI() {
        // Create UI text in top-left corner
        this.uiText = this.add.text(10, 10, '', {
            fontSize: '18px',
            fill: '#fff',
            backgroundColor: '#000',
            padding: { x: 10, y: 5 }
        });
        this.uiText.setScrollFactor(0); // Fixed to screen
        this.uiText.setDepth(100); // Ensure it's on top

        // Add controls help text
        this.add.text(10, CONFIG.GAME_HEIGHT - 80,
            'TAB: Toggle Mode | W/S: Angle\nAim Mode: A/D Power | Move Mode: A/D Move\nSPACE: Fire | Arrows: Camera | +/-: Zoom', {
            fontSize: '14px',
            fill: '#fff',
            backgroundColor: '#000',
            padding: { x: 10, y: 5 }
        }).setScrollFactor(0).setDepth(100);
    }

    /**
     * createBarrels()
     * Creates barrel graphics for both tanks
     */
    createBarrels() {
        // Barrel is a line showing aim direction
        this.barrel1 = this.add.graphics();
        this.barrel2 = this.add.graphics();
    }

    /**
     * updateUI()
     * Updates the UI text every frame
     */
    updateUI() {
        if (!this.uiText || !this.activeTank) return;

        const playerColor = this.currentPlayer === 1 ? '#00FF00' : '#FF0000';
        const modeText = this.controlMode === 'aim' ? 'AIM MODE' : 'MOVE MODE';
        const modeColor = this.controlMode === 'aim' ? '#FFFF00' : '#00FFFF';

        this.uiText.setText([
            `Player ${this.currentPlayer}'s Turn - ${modeText}`,
            `Angle: ${Math.round(this.activeTank.angle)}°`,
            `Power: ${Math.round(this.activeTank.power)}`,
            `Fuel: ${Math.round(this.activeTank.fuel)}/${CONFIG.TANK.FUEL}`
        ]);
        this.uiText.setColor(playerColor);
    }

    /**
     * updateBarrels()
     * Redraws tank barrels based on current aim angle
     */
    updateBarrels() {
        this.drawBarrel(this.barrel1, this.tank1);
        this.drawBarrel(this.barrel2, this.tank2);
    }

    /**
     * drawBarrel(graphics, tank)
     * Draws a barrel line for a specific tank
     */
    drawBarrel(graphics, tank) {
        if (!graphics || !tank) return;

        graphics.clear();

        // Determine barrel color (highlight active tank)
        const isActive = tank === this.activeTank;
        const color = isActive ? 0xFFFFFF : 0x888888;
        const thickness = isActive ? 3 : 2;

        // Calculate barrel end point
        const barrelLength = 25;
        const angleRad = Phaser.Math.DegToRad(tank.angle);
        const endX = tank.x + Math.cos(angleRad) * barrelLength;
        const endY = tank.y - Math.sin(angleRad) * barrelLength; // Negative because Y is down

        // Draw the barrel
        graphics.lineStyle(thickness, color);
        graphics.beginPath();
        graphics.moveTo(tank.x, tank.y);
        graphics.lineTo(endX, endY);
        graphics.strokePath();
    }

    /**
     * handleAimControls(delta)
     * Processes W/S/A/D keys for aiming/movement and SPACE for firing
     * Behavior changes based on controlMode ('aim' or 'move')
     *
     * Note: Controls are reversed for Player 2 so W always aims "up" relative to the player's side
     */
    handleAimControls(delta) {
        if (!this.activeTank) return;

        // Toggle mode with Tab key
        if (Phaser.Input.Keyboard.JustDown(this.keyTab)) {
            this.controlMode = this.controlMode === 'aim' ? 'move' : 'aim';
            console.log(`Switched to ${this.controlMode} mode`);
        }

        // Determine angle adjustment direction based on player
        // Player 1 (left side): W = increase angle (aim up-left)
        // Player 2 (right side): W = decrease angle (aim up-right) - REVERSED for intuitive controls
        const isPlayer2 = this.currentPlayer === 2;
        const angleMultiplier = isPlayer2 ? -1 : 1;

        // W/S - Always adjust angle in both modes
        if (this.keyW.isDown) {
            this.activeTank.angle += CONFIG.TURN.AIM_SPEED * angleMultiplier;
            this.activeTank.angle = Math.min(180, Math.max(0, this.activeTank.angle)); // Clamp 0-180
        }
        if (this.keyS.isDown) {
            this.activeTank.angle -= CONFIG.TURN.AIM_SPEED * angleMultiplier;
            this.activeTank.angle = Math.min(180, Math.max(0, this.activeTank.angle)); // Clamp 0-180
        }

        // A/D - Behavior depends on mode
        if (this.controlMode === 'aim') {
            // AIM MODE: A/D adjusts power
            if (this.keyA.isDown) {
                this.activeTank.power -= CONFIG.TURN.POWER_SPEED;
                this.activeTank.power = Math.max(
                    CONFIG.WEAPONS.STANDARD_SHELL.MIN_POWER,
                    this.activeTank.power
                );
            }
            if (this.keyD.isDown) {
                this.activeTank.power += CONFIG.TURN.POWER_SPEED;
                this.activeTank.power = Math.min(
                    CONFIG.WEAPONS.STANDARD_SHELL.MAX_POWER,
                    this.activeTank.power
                );
            }
        } else {
            // MOVE MODE: A/D moves tank left/right
            this.handleTankMovement(delta);
        }

        // SPACE - Fire projectile (works in both modes)
        // Use Phaser.Input.Keyboard.JustDown to only fire once per press
        if (Phaser.Input.Keyboard.JustDown(this.keySpace)) {
            this.fireProjectile();
        }
    }

    /**
     * handleTankMovement(delta)
     * Handles tank movement when in movement mode
     * Consumes fuel and checks terrain collision
     */
    handleTankMovement(delta) {
        if (!this.activeTank || this.activeTank.fuel <= 0) return;

        let moved = false;
        let moveDirection = 0;

        // A - Move left
        if (this.keyA.isDown) {
            moveDirection = -CONFIG.TANK.MOVE_SPEED;
            moved = true;
        }
        // D - Move right
        if (this.keyD.isDown) {
            moveDirection = CONFIG.TANK.MOVE_SPEED;
            moved = true;
        }

        if (moved) {
            const newX = this.activeTank.x + moveDirection;

            // Check boundaries
            if (newX >= CONFIG.TANK.WIDTH / 2 && newX <= CONFIG.TERRAIN.WIDTH - CONFIG.TANK.WIDTH / 2) {
                // Check if there's terrain blocking (too steep or solid wall)
                const currentTerrainY = this.getTerrainHeightAt(this.activeTank.x);
                const newTerrainY = this.getTerrainHeightAt(newX);
                const heightDiff = Math.abs(newTerrainY - currentTerrainY);

                // Only allow movement if slope isn't too steep (max 20 pixels difference)
                if (heightDiff < 20) {
                    // Move tank
                    this.activeTank.x = newX;

                    // Consume fuel (per pixel moved)
                    this.activeTank.fuel -= CONFIG.TANK.FUEL_PER_MOVE * Math.abs(moveDirection);
                    this.activeTank.fuel = Math.max(0, this.activeTank.fuel);

                    // Tank physics will handle vertical positioning
                }
            }
        }
    }

    /**
     * fireProjectile()
     * Creates and launches a projectile from the active tank
     */
    fireProjectile() {
        if (!this.activeTank || this.activeProjectile) return;

        // Calculate barrel tip position for spawn point
        const barrelLength = 25;
        const angleRad = Phaser.Math.DegToRad(this.activeTank.angle);
        const spawnX = this.activeTank.x + Math.cos(angleRad) * barrelLength;
        const spawnY = this.activeTank.y - Math.sin(angleRad) * barrelLength;

        // Create projectile
        const projectile = new Projectile(
            this,
            spawnX,
            spawnY,
            this.activeTank.angle,
            this.activeTank.power
        );

        this.activeProjectile = projectile;
        this.projectiles.push(projectile);

        console.log(`Player ${this.currentPlayer} fired! Angle: ${this.activeTank.angle}°, Power: ${this.activeTank.power}`);
    }

    /**
     * checkProjectileTankCollision(projectile)
     * Checks if a projectile has hit either tank
     * Uses simple circle-rectangle collision detection
     */
    checkProjectileTankCollision(projectile) {
        if (!projectile || !projectile.isActive) return;

        const tanks = [this.tank1, this.tank2];

        tanks.forEach(tank => {
            if (!tank) return;

            // Calculate tank bounds
            const tankLeft = tank.x - CONFIG.TANK.WIDTH / 2;
            const tankRight = tank.x + CONFIG.TANK.WIDTH / 2;
            const tankTop = tank.y - CONFIG.TANK.HEIGHT / 2;
            const tankBottom = tank.y + CONFIG.TANK.HEIGHT / 2;

            // Check if projectile is within tank bounds
            // Simple AABB (Axis-Aligned Bounding Box) collision
            if (projectile.x >= tankLeft && projectile.x <= tankRight &&
                projectile.y >= tankTop && projectile.y <= tankBottom) {

                console.log(`Projectile hit Tank ${tank.playerId} directly!`);

                // Store impact position before destroying projectile
                const impactX = projectile.x;
                const impactY = projectile.y;
                const blastRadius = projectile.blastRadius;
                const damage = projectile.damage;

                // Create explosion effect
                this.createExplosion(impactX, impactY, blastRadius);

                // Destroy terrain
                this.destroyTerrain(impactX, impactY, blastRadius);

                // Damage tanks in blast radius
                this.damageTanks(impactX, impactY, blastRadius, damage);

                // Explode the projectile
                projectile.explode();
                // Note: Turn switching is handled in update() when activeProjectile becomes inactive
            }
        });
    }

    /**
     * checkProjectileTerrainCollision(projectile)
     * Checks if a projectile has hit the terrain
     */
    checkProjectileTerrainCollision(projectile) {
        if (!projectile || !projectile.isActive) return;

        // Get terrain height at projectile position
        const terrainY = this.getTerrainHeightAt(projectile.x);

        // Check if projectile is at or below terrain
        if (projectile.y >= terrainY) {
            console.log('Projectile hit terrain at', projectile.x, projectile.y);

            // Store impact position before destroying projectile
            const impactX = projectile.x;
            const impactY = projectile.y;
            const blastRadius = projectile.blastRadius;
            const damage = projectile.damage;

            // Create explosion effect
            this.createExplosion(impactX, impactY, blastRadius);

            // Destroy terrain
            this.destroyTerrain(impactX, impactY, blastRadius);

            // Damage tanks in blast radius
            this.damageTanks(impactX, impactY, blastRadius, damage);

            // Explode the projectile
            projectile.explode();
            // Note: Turn switching is handled in update() when activeProjectile becomes inactive
        }
    }

    /**
     * nextTurn()
     * Switches to the next player's turn
     * Note: Fuel does NOT refill - it persists for entire game
     */
    nextTurn() {
        // Switch player
        this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        this.activeTank = this.currentPlayer === 1 ? this.tank1 : this.tank2;

        // Reset to aim mode at start of turn
        this.controlMode = 'aim';

        console.log(`Player ${this.currentPlayer}'s turn! Fuel remaining: ${Math.round(this.activeTank.fuel)}`);
    }

    /**
     * createExplosion(x, y, radius)
     * Creates a visual explosion effect at the given position
     */
    createExplosion(x, y, radius) {
        // Create an expanding circle for the explosion effect
        const explosion = this.add.circle(x, y, 5, 0xFF6600);

        // Animate the explosion
        // In Phaser 3, we use tweens for animations
        // This is like animating properties in WPF or Android
        this.tweens.add({
            targets: explosion,
            radius: radius,           // Expand to blast radius
            alpha: 0,                 // Fade out
            duration: 300,            // 300ms animation
            ease: 'Power2',
            onComplete: () => {
                explosion.destroy();  // Remove after animation
            }
        });

        // Add some particle-like effects (simple circles flying outward)
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const particle = this.add.circle(x, y, 3, 0xFF9900);

            this.tweens.add({
                targets: particle,
                x: x + Math.cos(angle) * radius * 0.8,
                y: y + Math.sin(angle) * radius * 0.8,
                alpha: 0,
                duration: 400,
                ease: 'Power2',
                onComplete: () => {
                    particle.destroy();
                }
            });
        }
    }

    /**
     * destroyTerrain(x, y, radius)
     * Removes terrain in a circular area around the impact point
     *
     * Algorithm:
     * 1. Find all terrain points within the blast radius
     * 2. Lower those points to create a crater
     * 3. Redraw the terrain
     */
    destroyTerrain(x, y, radius) {
        // Modify terrain points within blast radius
        for (let i = 0; i < this.terrainPoints.length; i++) {
            const point = this.terrainPoints[i];

            // Calculate distance from explosion center to this terrain point
            const dx = point.x - x;
            const dy = point.y - y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // If point is within blast radius, lower it
            if (distance < radius) {
                // Calculate how much to lower based on distance
                // Points closer to center are lowered more
                const falloff = 1 - (distance / radius); // 1 at center, 0 at edge
                const craterDepth = radius * falloff * 0.8; // Max depth is 80% of radius

                // Lower the terrain point (increase Y because Y is down)
                point.y += craterDepth;

                // Clamp to not go below terrain bounds
                point.y = Math.min(CONFIG.TERRAIN.HEIGHT - 50, point.y);
            }
        }

        // Redraw the terrain with updated points
        this.redrawTerrain();
    }

    /**
     * redrawTerrain()
     * Redraws the terrain based on current terrain points
     */
    redrawTerrain() {
        // Clear existing terrain graphics
        this.terrain.clear();

        // Redraw with updated points
        this.terrain.fillStyle(CONFIG.COLORS.GROUND);
        this.terrain.beginPath();

        // Start from bottom-left corner
        this.terrain.moveTo(0, CONFIG.TERRAIN.HEIGHT);

        // Draw line to first terrain point
        this.terrain.lineTo(this.terrainPoints[0].x, this.terrainPoints[0].y);

        // Draw lines through all terrain points
        for (let i = 1; i < this.terrainPoints.length; i++) {
            this.terrain.lineTo(this.terrainPoints[i].x, this.terrainPoints[i].y);
        }

        // Complete the polygon back to bottom-right corner
        this.terrain.lineTo(CONFIG.TERRAIN.WIDTH, CONFIG.TERRAIN.HEIGHT);
        this.terrain.closePath();
        this.terrain.fillPath();
    }

    /**
     * createHealthBars()
     * Creates health bar and fuel bar graphics for both tanks
     */
    createHealthBars() {
        this.healthBar1 = this.add.graphics();
        this.healthBar2 = this.add.graphics();
        this.fuelBar1 = this.add.graphics();
        this.fuelBar2 = this.add.graphics();
    }

    /**
     * updateHealthBars()
     * Redraws health bars and fuel bars above each tank
     */
    updateHealthBars() {
        this.drawHealthBar(this.healthBar1, this.tank1);
        this.drawHealthBar(this.healthBar2, this.tank2);
        this.drawFuelBar(this.fuelBar1, this.tank1);
        this.drawFuelBar(this.fuelBar2, this.tank2);
    }

    /**
     * drawHealthBar(graphics, tank)
     * Draws a health bar above a specific tank
     */
    drawHealthBar(graphics, tank) {
        if (!graphics || !tank) return;

        graphics.clear();

        const barWidth = 50;
        const barHeight = 6;
        const barX = tank.x - barWidth / 2;
        const barY = tank.y - CONFIG.TANK.HEIGHT - 15; // Above tank

        // Background (red)
        graphics.fillStyle(0xFF0000);
        graphics.fillRect(barX, barY, barWidth, barHeight);

        // Foreground (green) - scaled by health percentage
        const healthPercent = tank.health / CONFIG.TANK.HEALTH;
        graphics.fillStyle(0x00FF00);
        graphics.fillRect(barX, barY, barWidth * healthPercent, barHeight);

        // Border (white)
        graphics.lineStyle(1, 0xFFFFFF);
        graphics.strokeRect(barX, barY, barWidth, barHeight);
    }

    /**
     * drawFuelBar(graphics, tank)
     * Draws a fuel bar above a specific tank (below health bar)
     */
    drawFuelBar(graphics, tank) {
        if (!graphics || !tank) return;

        graphics.clear();

        const barWidth = 50;
        const barHeight = 6;
        const barX = tank.x - barWidth / 2;
        const barY = tank.y - CONFIG.TANK.HEIGHT - 25; // Below health bar

        // Background (dark gray)
        graphics.fillStyle(0x444444);
        graphics.fillRect(barX, barY, barWidth, barHeight);

        // Foreground (cyan) - scaled by fuel percentage
        const fuelPercent = tank.fuel / CONFIG.TANK.FUEL;
        graphics.fillStyle(0x00FFFF);
        graphics.fillRect(barX, barY, barWidth * fuelPercent, barHeight);

        // Border (white)
        graphics.lineStyle(1, 0xFFFFFF);
        graphics.strokeRect(barX, barY, barWidth, barHeight);
    }

    /**
     * damageTanks(x, y, radius, maxDamage)
     * Applies damage to tanks within blast radius
     *
     * Damage calculation:
     * - Full damage at explosion center
     * - Reduced damage based on distance (linear falloff)
     * - No damage outside blast radius
     */
    damageTanks(x, y, radius, maxDamage) {
        const tanks = [this.tank1, this.tank2];

        tanks.forEach(tank => {
            if (!tank) return;

            // Calculate distance from explosion to tank center
            const dx = tank.x - x;
            const dy = tank.y - y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Check if tank is within blast radius
            if (distance < radius) {
                // Calculate damage with falloff
                const falloff = 1 - (distance / radius); // 1 at center, 0 at edge
                const damage = Math.round(maxDamage * falloff);

                // Apply damage
                tank.health -= damage;
                tank.health = Math.max(0, tank.health); // Don't go below 0

                console.log(`Tank ${tank.playerId} took ${damage} damage! Health: ${tank.health}/${CONFIG.TANK.HEALTH}`);

                // Check for win condition
                this.checkWinCondition();
            }
        });
    }

    /**
     * checkWinCondition()
     * Checks if either tank has been destroyed
     */
    checkWinCondition() {
        if (this.gameOver) return;

        if (this.tank1.health <= 0) {
            this.gameOver = true;
            console.log('Player 2 wins!');
            this.showGameOver(2);
        } else if (this.tank2.health <= 0) {
            this.gameOver = true;
            console.log('Player 1 wins!');
            this.showGameOver(1);
        }
    }

    /**
     * showGameOver(winner)
     * Displays game over message and restart option
     */
    showGameOver(winner) {
        // Create semi-transparent overlay
        const overlay = this.add.rectangle(
            CONFIG.GAME_WIDTH / 2,
            CONFIG.GAME_HEIGHT / 2,
            CONFIG.GAME_WIDTH,
            CONFIG.GAME_HEIGHT,
            0x000000,
            0.7
        );
        overlay.setScrollFactor(0);
        overlay.setDepth(200);

        // Winner text
        const winnerColor = winner === 1 ? '#00FF00' : '#FF0000';
        const winText = this.add.text(
            CONFIG.GAME_WIDTH / 2,
            CONFIG.GAME_HEIGHT / 2 - 50,
            `Player ${winner} Wins!`,
            {
                fontSize: '64px',
                fill: winnerColor,
                fontStyle: 'bold',
                stroke: '#000',
                strokeThickness: 6
            }
        );
        winText.setOrigin(0.5);
        winText.setScrollFactor(0);
        winText.setDepth(201);

        // Restart instructions
        const restartText = this.add.text(
            CONFIG.GAME_WIDTH / 2,
            CONFIG.GAME_HEIGHT / 2 + 50,
            'Press R to Restart',
            {
                fontSize: '32px',
                fill: '#fff',
                stroke: '#000',
                strokeThickness: 4
            }
        );
        restartText.setOrigin(0.5);
        restartText.setScrollFactor(0);
        restartText.setDepth(201);

        // Add restart key listener
        this.keyR = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
        this.keyR.on('down', () => {
            // Restart the scene
            this.scene.restart();
        });
    }

    /**
     * updateTankPhysics()
     * Updates tank positions based on terrain - makes them fall if unsupported
     *
     * This simulates gravity without using Phaser's physics system
     * Each frame, we check if the tank is above the terrain and move it down if so
     */
    updateTankPhysics() {
        const tanks = [this.tank1, this.tank2];

        tanks.forEach(tank => {
            if (!tank) return;

            // Get terrain height at tank's X position
            const terrainHeight = this.getTerrainHeightAt(tank.x);

            // Calculate where tank's bottom should be
            // Tank center is at tank.y, bottom is at tank.y + height/2
            const tankBottom = tank.y + CONFIG.TANK.HEIGHT / 2;

            // If tank bottom is above terrain, make it fall
            if (tankBottom < terrainHeight) {
                // Move tank down
                tank.y += CONFIG.TANK.FALL_SPEED;

                // Don't fall through terrain - snap to terrain if we overshot
                const newBottom = tank.y + CONFIG.TANK.HEIGHT / 2;
                if (newBottom >= terrainHeight) {
                    // Position tank exactly on terrain
                    tank.y = terrainHeight - CONFIG.TANK.HEIGHT / 2;
                }
            }
            // If tank has sunk into terrain (terrain was destroyed), pull it up
            else if (tankBottom > terrainHeight + 1) { // +1 for tolerance
                // Snap tank to terrain surface
                tank.y = terrainHeight - CONFIG.TANK.HEIGHT / 2;
            }
        });
    }
}
