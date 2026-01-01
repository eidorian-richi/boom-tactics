# Boom Tactics

A turn-based tank artillery game inspired by classic titles like Scorched Earth and Worms. Players control tanks positioned on destructible terrain, taking turns to fire projectiles at each other using physics-based trajectories.

Built with Phaser.js as a learning project with Claude Code.

## Technology Stack

- **Game Engine:** Phaser.js 3.90.0
- **Language:** JavaScript (ES6 modules)
- **Build Tool:** Vite 7.3.0
- **Platform:** Web (HTML5)

## Project Structure

```
boom-tactics/
├── index.html                      # Entry point HTML file
├── package.json                    # npm configuration and dependencies
├── tank-artillery-game-roadmap.md  # Full development roadmap
├── assets/                         # Game assets (images, sounds, fonts)
│   ├── images/
│   ├── sounds/
│   └── fonts/
└── src/                            # Source code
    ├── main.js                     # Game initialization
    ├── config.js                   # Game configuration constants
    ├── scenes/
    │   └── GameScene.js            # Main gameplay scene
    ├── entities/
    │   └── Projectile.js           # Projectile physics and behavior
    ├── systems/                    # (Future) Game systems
    └── utils/                      # (Future) Helper functions
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

### Running the Game

Start the development server:
```bash
npm run dev
```

This will start Vite's dev server (usually at http://localhost:5173). The game will automatically reload when you make changes to the code.

### Building for Production

To create a production build:
```bash
npm run build
```

The optimized files will be in the `dist/` folder.

## Current Features (MVP Complete!)

### Core Gameplay
- ✅ **Two-player local multiplayer** - Hot-seat turn-based gameplay
- ✅ **Random terrain generation** - Unique battlefield every game
- ✅ **Physics-based projectiles** - Realistic gravity-affected trajectories
- ✅ **Destructible terrain** - Explosions carve craters in the landscape
- ✅ **Turn-based system** - Automatic turn switching after shots

### Tank Mechanics
- ✅ **Tank physics** - Tanks fall when terrain beneath them is destroyed
- ✅ **Health system** - 100 HP per tank with visual health bars
- ✅ **Fuel system** - 100 fuel per game (persistent, not per-turn)
- ✅ **Tank movement** - Strategic positioning with fuel consumption
- ✅ **Dual control modes** - Aim mode and Movement mode

### Combat System
- ✅ **Angle control** - Adjust firing angle (0-180°)
- ✅ **Power control** - Adjust shot power (100-800)
- ✅ **Direct tank hits** - Collision detection for projectile vs tanks
- ✅ **Blast radius damage** - Area damage with distance falloff
- ✅ **Explosion effects** - Visual feedback with particle effects

### UI & Controls
- ✅ **Camera controls** - Pan and zoom to view battlefield
- ✅ **Visual feedback** - Health bars, fuel bars, tank barrels
- ✅ **Mode indicator** - Clear display of current control mode
- ✅ **Win conditions** - Game over screen with restart option
- ✅ **Control instructions** - On-screen help text

## Controls

### Control Modes
- **TAB:** Toggle between Aim Mode and Move Mode

### Aim Mode (Yellow)
- **W/S:** Adjust firing angle
- **A/D:** Adjust firing power
- **SPACE:** Fire projectile

### Move Mode (Cyan)
- **W/S:** Adjust firing angle
- **A/D:** Move tank left/right (consumes fuel)
- **SPACE:** Fire projectile

### Camera
- **Arrow Keys:** Pan camera
- **+ / =:** Zoom in
- **-:** Zoom out

### Game Over
- **R:** Restart game

## Gameplay Tips

- **Fuel is precious** - You get 100 fuel for the entire game, not per turn
- **Movement costs fuel** - 0.5 fuel per pixel moved
- **Direct hits deal more damage** - Aim carefully for maximum impact
- **Use terrain strategically** - High ground gives angle advantage
- **Watch your health** - Both yours and your opponent's
- **Terrain destruction is permanent** - Creates new tactical opportunities

## Development Notes

### For .NET Developers

This project was built by someone with a .NET/SQL Server background. Key parallels:

- **Scenes** → Activities (Android) or Pages (MAUI)
- **config.js** → appsettings.json
- **ES6 modules** → using statements and namespaces
- **Phaser lifecycle:**
  - `preload()` → OnCreate (loading phase)
  - `create()` → OnCreate (initialization)
  - `update()` → OnDraw / game loop

### Vite Development Server

Vite is like `dotnet watch run`:
- Instant hot module reloading
- Fast startup time
- Minimal configuration
- Great developer experience

### Code Architecture

- **Entity-Component pattern** - Tanks and projectiles as game objects
- **Centralized configuration** - All magic numbers in config.js
- **Event-driven input** - Keyboard handling via Phaser input system
- **Procedural terrain** - Simple random generation algorithm

## Roadmap

See `tank-artillery-game-roadmap.md` for the complete development roadmap.

### Completed (Session 1 - MVP)
- [x] Project setup and architecture
- [x] Random terrain generation with destruction
- [x] Two-player gameplay with tanks
- [x] Physics-based projectile system
- [x] Turn-based control system
- [x] Health and fuel systems
- [x] Tank movement with fuel consumption
- [x] Win/lose conditions

### Planned (Session 2 - Polish & Feel)
- [ ] Trajectory preview line (dotted arc showing shot path)
- [ ] Sound effects (explosions, firing, movement)
- [ ] Screen shake on explosions
- [ ] Better visual effects

### Planned (Session 3 - Menu & Scoring)
- [ ] Menu scene (start screen)
- [ ] Multiple rounds system (best of 3/5)
- [ ] Score tracking across rounds
- [ ] Settings menu

### Planned (Session 4 - Mobile Preparation)
- [ ] Touch controls (on-screen buttons)
- [ ] Responsive UI for mobile
- [ ] Test on mobile browsers
- [ ] Prepare for Capacitor/Cordova wrapping

### Future Enhancements
- [ ] Multiple weapons (cluster bombs, napalm, etc.)
- [ ] AI opponent (single-player mode)
- [ ] Wind system (affects trajectory)
- [ ] Power-ups (health, fuel, weapons)
- [ ] Better graphics (tank sprites)
- [ ] Background music
- [ ] Map editor
- [ ] Online multiplayer (ambitious!)

## Known Issues

- None currently! 🎉

## Contributing

This is a personal learning project, but suggestions and feedback are welcome!

## License

ISC

## Acknowledgments

- Built with [Phaser.js](https://phaser.io/)
- Developed with [Claude Code](https://claude.com/claude-code)
- Inspired by Scorched Earth and Worms

---

**Last Updated:** January 1, 2026
**Status:** MVP Complete - Fully Playable!
