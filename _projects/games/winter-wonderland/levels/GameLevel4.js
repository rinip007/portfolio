import GameControl from '../../../GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '../../..//GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '../../../GameEnginev1.1/essentials/Player.js';
import Npc from '../../../GameEnginev1.1/essentials/Npc.js';


class GameLevel4 {
  static displayName = "Grinch Encounter";

  constructor(gameEnv) {
    const path = gameEnv.path;
    const backgroundData = {
      name: "Whoville",
      src: path + "/images/projects/winter-wonderland/platformer/background/whoville.png"
    };
    const playerData = {
      id: "cindy",
      src: path + "/images/projects/winter-wonderland/platformer/sprites/cindylou.png",
      SCALE_FACTOR: 5,
      STEP_FACTOR: 1000,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.04, y: 0.8 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      downRight: { row: 1, start: 0, columns: 3, rotate: Math.PI / 16 },
      downLeft: { row: 2, start: 0, columns: 3, rotate: -Math.PI / 16 },
      right: { row: 1, start: 0, columns: 3 },
      left: { row: 2, start: 0, columns: 3 },
      up: { row: 3, start: 0, columns: 3 },
      upRight: { row: 1, start: 0, columns: 3, rotate: -Math.PI / 16 },
      upLeft: { row: 2, start: 0, columns: 3, rotate: Math.PI / 16 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const npcData1 = {
      id: "npc-1_npc_1",
      greeting: ", WHAT DO YOU WANT WHOVILLE CITIZEN! I AM THE GRINCH 2.0 AND I HATE CHRISTMAS! STINK! STANK! STUNK! POOH-POOH to the Whos! ",
      src: path + "/images/projects/winter-wonderland/platformer/sprites/monster.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.5, y: 0.65 },
      orientation: { rows: 1, columns: 1 },
      down: { row: 0, start: 0, columns: 1 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };



    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 }
    ];
  }
}

//export const gameLevelClasses = [GameLevelBuilder];
//export { GameControl };
export default GameLevel4;