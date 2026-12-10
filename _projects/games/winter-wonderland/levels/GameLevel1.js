import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import Barrier from '../../../GameEnginev1.1/essentials/Barrier.js';
import PlayerPlatformer from '../../../GameEnginev1.1/essentials/PlayerPlatformer.js';
import PlatformChallenge from '../../../GameEnginev1.1/essentials/PlatformChallenge.js';




class GameLevel1 {
  static displayName = "Winter Wonderland";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Winter", src: path + "/images/projects/winter-wonderland/platformer/background/winter.png" }
      },
      {
        class: Barrier,
        data: { id: "floor", x: 0, y: 0.85, width: 1, height: 0.15, visible: false }
      },
      {
        class: Barrier,
        data: {
          id: "platform-1",
          x: 0.3,
          y: 0.4,
          width: 0.2,
          height: 0.05,
          color: "rgba(120, 32, 32, 0.9)",
          visible: true
        }
      },
      {
        class: PlayerPlatformer,
        data: {
          id: "player",
          name: "Buddy",
          src: path + "/images/projects/winter-wonderland/platformer/sprites/elf_sprite.png",
          SCALE_FACTOR: 7,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 12,
          INIT_POSITION: { x: 0.1, y: 0.5 },
          pixels: { width: 864, height: 1152 },
          orientation: { rows: 4, columns: 3 },
          down: { row: 0, start: 0, columns: 3 },
          right: { row: 1, start: 0, columns: 3 },
          left: { row: 2, start: 0, columns: 3 },
          up: { row: 3, start: 0, columns: 3 },
          hitbox: { widthPercentage: 0.2, heightPercentage: 0, radiusPercentage: 1.2 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 0.1,
          jumpVelocity: 7
        }
      },
      {
        class: PlatformChallenge,
        data: {
          coins: [
            {
              src: path + "/images/projects/winter-wonderland/platformer/sprites/present.png",
              x: 0.60,
              y: 0.2,
              pixels: { width: 225, height: 225 },
              size: 0.1
            },
            {
              src: path + "/images/projects/winter-wonderland/platformer/sprites/present.png",
              x: 0.11,
              y: 0.1,
              pixels: { width: 225, height: 225 },
              size: 0.1
            },
            {
              src: path + "/images/projects/winter-wonderland/platformer/sprites/present.png",
              x: 0.80,
              y: 0.6,
              pixels: { width: 225, height: 225 },
              size: 0.1
            }
          ],
          enemies: [
            {
              src: path + "/images/projects/winter-wonderland/platformer/sprites/newsanta-evil.png",
              x: 0.6,
              y: 0.80,
              pixels: { width: 308, height: 327 },
              name: "Santa",
              size: 0.12,
              patrol: 0.3
            }
          ]
        }
      }
    ];
  }
}

// export const gameLevelClasses = [GameLevelPlatform];
// export { GameControl };
export default GameLevel1;
