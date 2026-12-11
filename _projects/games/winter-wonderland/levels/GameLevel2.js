import GameControl from '../../../GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '../../../GameEnginev1.1/essentials/ClickerGame.js';

class GameLevel2 {
  static displayName = "Shock the Snow";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
             class: GameEnvBackground,
             data: { name: "ChristmasTree", src: path + "/images/projects/winter-wonderland/platformer/background/christmas_tree.png" }
           },
      {
        class: ClickerGame,
        data: {
          target: { name: "Snow", src: path + "/images/projects/winter-wonderland/platformer/sprites/snowflake.png" },
          targetCount: 5,
          targetSpeed: 2,
          goalScore: 5,
          winMessage: "OH YEAHHH!",
          powerUps: [
            {
              name: "Power-up",
              src: path + "/images/projects/winter-wonderland/platformer/sprites/present.png",
              cost: 2,
              effect: "per-click",
              amount: 3
            }
          ]
        }
      }
    ];
  }
}

// export const gameLevelClasses = [GameLevelClicker];
// export { GameControl };
export default GameLevel2;