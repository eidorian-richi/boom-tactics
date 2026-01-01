# Tank Artillery Game - Project Roadmap

## Project Overview

A turn-based tank artillery game inspired by classic titles like Scorched Earth and Worms. Players control tanks positioned on destructible terrain, taking turns to fire projectiles at each other using physics-based trajectories. The game features bitmap-based terrain destruction, creating dynamic battlefields that evolve throughout each match.

**Target Platform:** Web (HTML5)  
**Game Engine:** Phaser.js  
**Art Style:** Pixel art (TBD - starting simple, can iterate)  
**Development Approach:** MVP-first, iterative enhancement

---

## Core Game Concept

### Gameplay Loop
1. Two tanks spawn on opposite sides of randomly generated terrain
2. Players take turns adjusting angle and power to fire projectiles
3. Projectiles follow physics-based arcs (gravity affected)
4. Explosions destroy terrain and damage tanks within blast radius
5. First tank to eliminate opponent wins the round

### Key Differentiators
- **Destructible Terrain:** Bitmap-based destruction system allows terrain to be permanently altered by explosions
- **Physics-Based Combat:** Realistic projectile trajectories requiring skill and strategy
- **Dynamic Battlefields:** Terrain destruction creates new tactical situations each turn

---

## Technical Architecture

### Game Engine: Phaser.js
**Why Phaser?**
- Excellent for 2D physics-based games
- Built-in physics engine handles projectile trajectories perfectly
- Strong support for bitmap manipulation (terrain destruction)
- No "tunneling" issues with Scorched Earth-style gameplay (slower projectiles vs. high-speed asteroids)

### Terrain System
**Bitmap-based Destruction:**
1. Terrain rendered as a bitmap/texture
2. Explosions calculate affected radius
3. Phaser's BitmapData/Canvas API erases pixels in blast radius
4. Physics bodies updated to match new terrain shape

**Advantages for Turn-Based:**
- Can afford to recalculate collision masks between turns
- No performance concerns with complex terrain updates
- Enables dramatic battlefield transformations

### Collision Detection
**Projectiles:** Standard Phaser collision (arc movement at reasonable speeds)  
**Hit-scan Weapons (future):** Raycast from barrel to impact point  
**Tanks:** Minimal movement = zero collision issues

---

## MVP - Minimum Viable Product ✅ COMPLETE!

### Core Features (Phase 1) - **Session 1 Complete (Jan 1, 2026)**
- [x] Project initialization and setup
- [x] Two tanks rendered on screen
- [x] Random terrain generation (hills/valleys)
- [x] Destructible ground using terrain point system
- [x] Background elements (sky)
- [x] Basic turn-based system
- [x] Angle and power controls for firing
- [x] Single projectile type with physics-based trajectory
- [x] Explosion effects with terrain destruction
- [x] Basic health tracking (visual health bars)
- [x] Basic fuel tracking (visual fuel bars, persistent across turns)
- [x] Tank movement system (A/D with fuel consumption)
- [x] Mode switching (Aim mode vs Move mode)
- [x] Win/lose conditions with game over screen
- [x] Camera controls (pan and zoom)
- [x] Tank physics (falling when terrain destroyed)
- [x] Direct tank hit detection
- [x] Blast radius damage system

### Success Criteria ✓ ALL MET
A playable two-player local game where:
- ✅ Players can see their tanks clearly (with health/fuel bars)
- ✅ Controls are intuitive and responsive (dual mode system)
- ✅ Projectiles behave predictably (consistent physics)
- ✅ Terrain destruction feels satisfying (craters and explosions)
- ✅ Victory/defeat is obvious (game over screen with restart)

**Actual Timeline:** Completed in 1 Claude Code session! 🎉

---

## Session 2 - Polish & Feel

**Goal:** Make the game feel polished and juicy

### Features
- [ ] **Trajectory preview line**
  - Dotted arc showing predicted projectile path
  - Updates in real-time as angle/power changes
  - Helps players aim more accurately
  - Toggle on/off option

- [ ] **Sound effects**
  - Explosion sounds (different sizes based on blast radius)
  - Firing sound (whoosh/launch)
  - Tank movement sound (engine rumble)
  - UI sounds (mode switch, button press)
  - Victory/defeat fanfare

- [ ] **Screen shake**
  - Camera shake on explosions
  - Intensity based on blast radius and distance
  - Makes impacts feel more powerful

- [ ] **Enhanced visual effects**
  - Better explosion particles (debris, smoke)
  - Dust clouds when tanks land
  - Muzzle flash when firing
  - Trail effect on projectiles

**Estimated Timeline:** 1-2 sessions

---

## Session 3 - Menu & Scoring System

**Goal:** Add proper game flow and multi-round play

### Features
- [ ] **Menu scene**
  - Start screen with title
  - Play button to start game
  - Settings button
  - Credits/about

- [ ] **Settings menu**
  - Sound volume controls
  - Music on/off
  - Difficulty selection (for future AI)
  - Control scheme display

- [ ] **Multiple rounds system**
  - Best of 3/5/7 options
  - Score tracking across rounds
  - Round winner announcement
  - Match winner screen
  - Round summary (damage dealt, accuracy, etc.)

- [ ] **Pause functionality**
  - Pause menu (ESC key)
  - Resume/Restart/Quit options
  - Game state preservation

**Estimated Timeline:** 2-3 sessions

---

## Session 4 - Mobile Preparation

**Goal:** Make game playable on mobile devices

### Features
- [ ] **Touch controls**
  - Virtual joystick for movement
  - On-screen buttons for angle adjustment
  - Slider for power control
  - Fire button
  - Mode toggle button
  - Camera controls (pinch zoom, drag to pan)

- [ ] **Responsive UI**
  - Buttons sized for touch (44x44 minimum)
  - Clear touch targets
  - Landscape orientation lock
  - Safe area handling (notches, etc.)

- [ ] **Mobile optimization**
  - Performance testing on mobile devices
  - Asset size optimization
  - Touch-friendly spacing
  - Larger text for readability

- [ ] **Progressive Web App (PWA)**
  - Manifest file for installability
  - Service worker for offline play
  - App icons
  - Splash screen

- [ ] **Capacitor setup** (optional)
  - Initialize Capacitor project
  - Test Android build
  - Configure permissions
  - Prepare for Play Store submission

**Estimated Timeline:** 2-3 sessions

---

## Post-MVP Development Phases

### Phase 2: Single-Player Experience
**Goal:** Make the game playable solo

**Features:**
- [ ] Basic AI opponent with difficulty levels
  - Easy: Random angle/power within reasonable range
  - Medium: Calculates approximate trajectories
  - Hard: Near-perfect aim with slight randomization
- [ ] Quick-play mode (vs AI)
- [ ] Practice mode (unlimited shots, no AI)

**Estimated Timeline:** 2-3 sessions

---

### Phase 3: Weapons & Power-ups
**Goal:** Increase tactical depth and variety

**Weapon Types:**
- [ ] Standard shell (MVP weapon)
- [ ] Cluster bomb (splits mid-air)
- [ ] Napalm (burning damage over time)
- [ ] Bunker buster (penetrates deep before exploding)
- [ ] Tactical nuke (massive radius, limited uses)

**Power-ups (spawned on terrain):**
- [ ] Health restore
- [ ] Fuel refill
- [ ] Bonus weapon unlock
- [ ] Shield generator (temporary invulnerability)

**Estimated Timeline:** 3-4 sessions

---

### Phase 4: Maps & Level System
**Goal:** Strategic depth through varied battlefields

**Map Generation Options:**
- [x] **Random** (MVP approach - infinite replayability)
- [ ] **Pre-defined** (hand-crafted strategic layouts)
- [ ] **Hybrid** (random terrain within templates)

**Map Features:**
- [ ] Different biomes (desert, arctic, lunar, etc.)
- [ ] Environmental hazards (water, lava)
- [ ] Strategic elements (bunkers, high ground)
- [ ] Map editor for custom creations

**Estimated Timeline:** 4-5 sessions

---

### Phase 5: Multiplayer & Game Modes
**Goal:** Expand player options and social play

**Multiplayer Options:**
- [ ] Local hot-seat (already in MVP)
- [ ] Online multiplayer (requires server architecture - FUTURE)

**Game Modes:**
- [ ] Classic Duel (1v1, MVP mode)
- [ ] Last Tank Standing (multiple tanks, free-for-all)
- [ ] Team Battle (2v2 or 3v3)
- [ ] King of the Hill (control high ground)
- [ ] Target Practice (PvE score attack)

**Map Selection:**
- [ ] Random terrain option
- [ ] Pre-defined map selection
- [ ] Custom map loading

**Estimated Timeline:** 5-6 sessions (local multiplayer modes only)

---

## Technical Considerations

### Performance
- Turn-based nature eliminates most real-time performance concerns
- Bitmap terrain updates happen between turns (no frame-rate impact)
- Phaser handles physics efficiently at game's required scale

### Scope Management
- **Start Simple:** Get MVP working perfectly before adding features
- **Test Early:** Playtest each phase before moving to next
- **Iterate Based on Fun:** If a feature isn't fun, cut or rework it
- **Document Everything:** Maintain clear code and project docs (learning opportunity)

### Learning Objectives
- Introduction to Claude Code workflow
- Game development fundamentals (physics, collision, state management)
- Phaser.js framework
- Bitmap manipulation techniques
- Turn-based game architecture
- AI opponent design (Phase 2+)

---

## Known Challenges & Solutions

### Challenge: Terrain Destruction Performance
**Solution:** Turn-based design allows terrain recalculation between turns. No real-time pressure.

### Challenge: Physics-Based Aiming Difficulty
**Solution:** 
- Provide visual trajectory preview (dotted line showing arc)
- Offer aim-assist for easier difficulty levels
- Include tutorial teaching trajectory mechanics

### Challenge: Keeping Random Maps Balanced
**Solution:**
- Ensure tanks always spawn at similar heights
- Limit extreme terrain generation (no impossible angles)
- Test spawn algorithm thoroughly during MVP

### Challenge: Making AI Feel Smart But Beatable
**Solution:**
- Implement difficulty tiers with intentional mistakes
- Add slight randomization to prevent perfect AI
- Give AI "personality" (aggressive vs defensive)

---

## File Structure (Planned)

```
tank-artillery-game/
├── index.html
├── assets/
│   ├── images/          # Tank sprites, UI elements
│   ├── sounds/          # Explosions, firing, victory
│   └── fonts/           # Score display, UI text
├── src/
│   ├── main.js          # Entry point, game initialization
│   ├── config.js        # Game configuration constants
│   ├── scenes/
│   │   ├── MenuScene.js
│   │   ├── GameScene.js
│   │   └── ResultsScene.js
│   ├── entities/
│   │   ├── Tank.js      # Tank class with health, position, etc.
│   │   └── Projectile.js
│   ├── systems/
│   │   ├── TerrainSystem.js    # Generation & destruction
│   │   ├── PhysicsSystem.js    # Trajectories, collisions
│   │   ├── InputSystem.js      # Angle/power controls
│   │   └── TurnSystem.js       # Turn management
│   └── utils/
│       ├── MathHelpers.js      # Trajectory calculations
│       └── CollisionHelpers.js
├── README.md
└── package.json
```

---

## Success Metrics

### MVP Success
- [ ] Game is playable from start to finish without crashes
- [ ] Controls feel responsive and predictable
- [ ] Terrain destruction is visually satisfying
- [ ] Victory conditions work reliably
- [ ] Local two-player works smoothly

### Post-MVP Success
- [ ] AI opponent provides appropriate challenge at each difficulty
- [ ] Players naturally discover different weapon strategies
- [ ] Map variety keeps gameplay fresh
- [ ] Game feels polished (animations, sounds, UI)

---

## Next Steps

1. **Initialize project with Claude Code**
   - Set up Phaser project structure
   - Create basic scene architecture
   - Implement simple terrain generation
   - Render first tank sprite

2. **Build Core Game Loop**
   - Turn management system
   - Input controls (angle/power)
   - Projectile firing
   - Basic collision

3. **Implement Terrain Destruction**
   - Bitmap manipulation on impact
   - Explosion effects
   - Physics body updates

4. **Polish MVP**
   - Health/fuel displays
   - Score tracking
   - Win/lose screens
   - Basic sound effects

**First Session Goal:** Get a tank rendering on randomly generated terrain with basic camera controls working.

---

## Notes & Design Philosophy

- **Fun First:** Every feature must serve the core fun of physics-based tank combat
- **Clarity Over Complexity:** UI and controls should be immediately understandable
- **Iterative Polish:** Each phase should feel complete before moving to next
- **Learning Focus:** This project also serves as introduction to Claude Code and game development patterns
- **Classic Inspiration:** Honor the Scorched Earth/Worms legacy while adding modern touches

---

*Last Updated: January 1, 2026*  
*Status: Planning Phase - Ready for MVP Development*
