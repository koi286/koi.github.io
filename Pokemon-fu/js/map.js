// マップ関連の機能

// マップサイズ
const MAP_WIDTH = 15;
const MAP_HEIGHT = 10;

// マップタイプ
const MAP_TILE_GRASS = 'grass';
const MAP_TILE_WALL = 'wall';

// マップデータ生成
const generateMap = () => {
  const map = [];
  for (let y = 0; y < MAP_HEIGHT; y++) {
    const row = [];
    for (let x = 0; x < MAP_WIDTH; x++) {
      // 外周は壁、それ以外は草
      if (x === 0 || x === MAP_WIDTH - 1 || y === 0 || y === MAP_HEIGHT - 1) {
        row.push(MAP_TILE_WALL);
      } else {
        row.push(MAP_TILE_GRASS);
      }
    }
    map.push(row);
  }
  return map;
};

// プレイヤー位置
let playerPosition = { x: 7, y: 5 };

// ランダムエンカウント判定（移動時に20%の確率で発生）
const checkRandomEncounter = () => {
  return Math.random() < 0.2;
};

// 敵モンスターをランダムに選択
const getRandomEnemy = () => {
  return cloneMonster(randomPick(monstersData));
};

// プレイヤーの移動
const movePlayer = (dx, dy) => {
  const newX = playerPosition.x + dx;
  const newY = playerPosition.y + dy;
  
  // マップ範囲チェック
  if (newX < 1 || newX >= MAP_WIDTH - 1 || newY < 1 || newY >= MAP_HEIGHT - 1) {
    return false; // 移動不可
  }
  
  playerPosition.x = newX;
  playerPosition.y = newY;
  
  // ランダムエンカウント判定
  if (checkRandomEncounter()) {
    return 'encounter'; // エンカウント発生
  }
  
  return true; // 正常に移動
};

// マップをリセット
const resetMap = () => {
  playerPosition = { x: 7, y: 5 };
};
