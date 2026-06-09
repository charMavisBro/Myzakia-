# Game World - 3D Adventure RPG

An immersive 3D Adventure RPG featuring procedurally generated infinite worlds, dynamic combat, character progression, crafting, quests, and exploration. Built with THREE.js and modern web technologies.

![Infinite World Screenshot](public/social/share-1200x630.png?raw=true "Infinite World Screenshot")

## 🎮 Features

### Core Gameplay

- **Infinite Procedural World**: Explore endless terrain with 6 distinct biomes
- **Character Progression**: Level up, gain XP, and unlock powerful abilities
- **Dynamic Combat**: Real-time action combat with combos and special abilities
- **Skill Trees**: Three distinct paths - Warrior, Mage, and Rogue
- **Quest System**: Main story, side quests, and procedurally generated missions
- **Crafting System**: Gather resources and craft weapons, armor, and consumables
- **Inventory Management**: 36-slot inventory with equipment system

### World Features

- **6 Unique Biomes**: Mountains, Forests, Plains, Deserts, Tundra, and Swamps
- **Day-Night Cycle**: Dynamic lighting and time-based gameplay
- **Weather System**: Rain, snow, fog, and storms affect gameplay
- **Landmarks & POI**: Discover ruins, shrines, towers, dungeons, and villages
- **NPC Interaction**: Dialogue system with branching conversations
- **Reputation System**: Build relationships with factions

### Technical Features

- **Advanced Rendering**: GLSL shaders, LOD system, frustum culling
- **Performance Optimized**: Batching, instancing, and spatial partitioning
- **Save System**: Multiple save slots with auto-save
- **Responsive UI**: Intuitive interface with keyboard shortcuts
- **Browser-Based**: No installation required, runs in modern browsers

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- WebGL 2.0 support

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/infinite-world.git
cd infinite-world

# Install dependencies
npm install

# Start development server
npm run dev
```

The game will open automatically at `http://localhost:5173`

### Building for Production

```bash
# Build optimized production version
npm run build:prod

# Preview production build
npm run preview:prod
```

## 📖 Documentation

- **[Player Guide](PLAYER_GUIDE.md)** - Complete gameplay documentation
- **[Quick Start Guide](QUICK_START.md)** - Get started in 10 minutes
- **[Controls Reference](CONTROLS.md)** - All keyboard shortcuts and controls
- **[Troubleshooting](TROUBLESHOOTING.md)** - Common issues and solutions
- **[Deployment Guide](DEPLOYMENT.md)** - Production deployment instructions

## 🎯 Controls

### Essential Controls

- **W/A/S/D** - Move
- **Mouse** - Look around
- **SPACE** - Jump / Attack
- **SHIFT** - Sprint
- **I** - Inventory
- **C** - Character stats
- **K** - Skill tree
- **Q** - Quest log
- **ESC** - Pause menu

See [CONTROLS.md](CONTROLS.md) for complete control reference.

## 🛠️ Technology Stack

- **THREE.js** - 3D rendering engine
- **Vite** - Build tool and dev server
- **Simplex Noise** - Procedural generation
- **Web Workers** - Async terrain generation
- **LocalStorage** - Save system
- **GLSL** - Custom shaders

## 🎨 Game Systems

### Character System

- Base stats: Strength, Dexterity, Intelligence, Vitality
- Resources: Health, Mana, Stamina
- Level progression with exponential XP curve
- Talent points for skill trees

### Combat System

- Real-time action combat
- Auto-targeting and manual targeting
- Combo system for consecutive attacks
- Special abilities with cooldowns
- Damage calculation based on stats and equipment

### Crafting System

- 4 crafting stations: Campfire, Forge, Alchemy Table, Enchanting Table
- Recipe unlocking through progression
- Resource gathering and management
- Item quality tiers (Common to Legendary)

### Quest System

- Main story quests
- Side quests from NPCs
- Procedurally generated dynamic quests
- Multiple objective types: Kill, Collect, Reach, Talk, Escort
- Experience, gold, and item rewards

## 🌍 Biomes

1. **Mountains** 🏔️ - High elevation, caves, minerals
2. **Forest** 🌲 - Dense vegetation, rivers, wildlife
3. **Plains** 🌾 - Open grasslands, easy enemies
4. **Desert** 🏜️ - Sandy dunes, heat, scorpions
5. **Tundra** ❄️ - Frozen wasteland, ice, cold
6. **Swamp** 🌿 - Murky water, fog, undead

## 📊 Performance

### Target Performance

- **60 FPS** on recommended hardware
- **30 FPS minimum** on minimum hardware
- **< 2GB RAM** usage
- **< 5 seconds** initial load time

### Optimization Features

- Level of Detail (LOD) system
- Frustum culling
- Batching and instancing
- Chunk-based terrain loading
- Web Workers for generation
- Asset lazy loading

## 🧪 Testing

```bash
# Run tests (if implemented)
npm test

# Run specific test suite
npm test -- combat-system

# Generate coverage report
npm run test:coverage
```

## 🚢 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

### Quick Deploy to Netlify

```bash
npm install -g netlify-cli
npm run build:prod
netlify deploy --prod --dir=dist
```

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🙏 Acknowledgments

- THREE.js community for the amazing 3D engine
- Simplex Noise library for procedural generation
- All contributors and testers

## 📧 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/infinite-world/issues)
- **Documentation**: See docs folder
- **Community**: [Discord](https://discord.gg/your-invite) (if available)

## 🗺️ Roadmap

### Version 1.1 (Planned)

- [ ] Multiplayer support
- [ ] More biomes and landmarks
- [ ] Additional skill trees
- [ ] Boss encounters
- [ ] Achievement system

### Version 1.2 (Future)

- [ ] Building system
- [ ] Pet/mount system
- [ ] Seasonal events
- [ ] Mod support

## 📈 Version History

### v1.0.0 (Current)

- Initial release
- Core gameplay systems
- 6 biomes
- Character progression
- Combat and crafting
- Quest system
- Save/load functionality

---

**Enjoy your adventure in the Infinite World!**

*For detailed gameplay information, see [PLAYER_GUIDE.md](PLAYER_GUIDE.md)*
