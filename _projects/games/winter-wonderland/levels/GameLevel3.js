import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '../../../GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '../../../GameEnginev1.1/essentials/LapRace.js';
import Character from '../../../GameEnginev1.1/essentials/Character.js';

class GameLevel3 {
  static displayName = "Sleigh Sprint";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Race Track",
          src: path + "/images/projects/winter-wonderland/platformer/background/racing_track.png"
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "sleigh-1",
          name: "Red Sleigh",
          src: path + "/images/projects/winter-wonderland/platformer/sprites/sleigh.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.432, y: 0.710 },
          pixels: { width: 864, height: 1152 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 4, acceleration: 0.1 }
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "sleigh-2",
          name: "Blue Sleigh",
          src: path + "/images/projects/winter-wonderland/platformer/sprites/sleigh2.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.432, y: 0.780 },
          pixels: { width: 864, height: 1152 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 38, left: 37, down: 40, right: 39 },
          driverPhysics: { maxSpeed: 4, acceleration: 0.1 }
        }
      },
      {
        class: Character,
        data: {
          id: "obstacle-1",
          src: path + "/images/projects/winter-wonderland/platformer/sprites/orange_candy.png",
          SCALE_FACTOR: 10,
          INIT_POSITION: { x: 0.48, y: 0.16 },
          pixels: { width: 672, height: 1476 },
          orientation: { rows: 1, columns: 1 },
          hitbox: { widthPercentage: 0.5, heightPercentage: 0.5 }
        }
      },
      {
        class: LapRace,
        data: {
          totalLaps: 1,
          finishLine: { x: 0.478, top: 0.732, bottom: 0.858 },
          checkpoint: { x: 0.568, top: 0.1, bottom: 0.22 }
        }
      }
    ];
  }
}

//export const gameLevelClasses = [GameLevel3];
//export { GameControl };
export default GameLevel3;
