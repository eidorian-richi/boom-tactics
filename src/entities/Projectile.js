/**
 * Projectile Entity
 *
 * Represents a fired projectile (shell, missile, etc.)
 * Extends Phaser.GameObjects.Arc to create a physics-enabled circular projectile
 *
 * In .NET terms, this is like creating a custom Control that inherits from a base class
 */

import Phaser from 'phaser';
import { CONFIG } from '../config.js';

export default class Projectile extends Phaser.GameObjects.Arc {
    /**
     * @param {Phaser.Scene} scene - The scene this projectile belongs to
     * @param {number} x - Starting X position
     * @param {number} y - Starting Y position
     * @param {number} angle - Launch angle in degrees (0 = right, 90 = up)
     * @param {number} power - Launch power (affects velocity)
     */
    constructor(scene, x, y, angle, power) {
        // Create a circle at the given position
        // Parameters: scene, x, y, radius, fillColor
        super(scene, x, y, 5, 0, 360, false, CONFIG.COLORS.PROJECTILE);

        // Add this projectile to the scene
        scene.add.existing(this);

        // Enable physics on this object
        // In Phaser, physics bodies must be added after the object exists in the scene
        scene.physics.add.existing(this);

        // Calculate velocity from angle and power
        // Convert angle to radians (JS Math functions use radians, not degrees)
        const angleRad = Phaser.Math.DegToRad(angle);

        // Calculate X and Y velocity components
        // cos(angle) gives horizontal component, sin(angle) gives vertical component
        // In Phaser, Y is positive downward, so we negate sin for upward shots
        const velocityX = Math.cos(angleRad) * power;
        const velocityY = -Math.sin(angleRad) * power; // Negative because Y increases downward

        // Set the projectile's velocity
        // The physics body will now move the projectile according to these velocities
        // Gravity (defined in config) will automatically affect the Y velocity
        this.body.setVelocity(velocityX, velocityY);

        // Store projectile properties
        this.damage = CONFIG.WEAPONS.STANDARD_SHELL.DAMAGE;
        this.blastRadius = CONFIG.WEAPONS.STANDARD_SHELL.BLAST_RADIUS;
        this.isActive = true;

        // Enable collision with world bounds (so it doesn't fly off forever)
        this.body.setCollideWorldBounds(false); // We want it to go off-screen and be destroyed
    }

    /**
     * update()
     * Called every frame to update projectile state
     * In this case, we check if it's gone off-screen or hit something
     */
    update() {
        if (!this.isActive) return;

        // Check if projectile has gone off-screen or too far
        // We'll add terrain collision detection later
        if (this.y > CONFIG.TERRAIN.HEIGHT + 100 ||
            this.x < -100 ||
            this.x > CONFIG.TERRAIN.WIDTH + 100) {
            this.destroy();
        }
    }

    /**
     * explode()
     * Called when projectile hits something
     * For now, just destroys the projectile
     * We'll add terrain destruction and damage later
     */
    explode() {
        if (!this.isActive) return;

        this.isActive = false;

        // TODO: Create explosion effect
        // TODO: Destroy terrain in blast radius
        // TODO: Damage tanks in blast radius

        this.destroy();
    }

    /**
     * destroy()
     * Override the parent destroy method to clean up
     */
    destroy() {
        this.isActive = false;
        super.destroy();
    }
}
