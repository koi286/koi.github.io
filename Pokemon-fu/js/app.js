// メインアプリケーション

let gameState = 'hello';
let playerMonster = null;
let enemyMonster = null;
let battleLog = [];
let isPlayerTurn = true;
let animating = false;
let defeatedCount = 0; // 倒した敵の数
let currentMap = null; // 現在のマップデータ

// DOM要素の取得（関数内で取得するように変更）
const getAppContainer = () => document.getElementById('app');

// ログを追加
const addLog = (message) => {
  battleLog.push(message);
  render();
};

// マップ関連の変数と関数（map.jsから移行）
const MAP_WIDTH = 15;
const MAP_HEIGHT = 10;
let playerPosition = { x: 7, y: 5 };

// マップデータ生成
const generateMap = () => {
  const map = [];
  for (let y = 0; y < MAP_HEIGHT; y++) {
    const row = [];
    for (let x = 0; x < MAP_WIDTH; x++) {
      if (x === 0 || x === MAP_WIDTH - 1 || y === 0 || y === MAP_HEIGHT - 1) {
        row.push('wall');
      } else {
        row.push('grass');
      }
    }
    map.push(row);
  }
  return map;
};

// マップをリセット
const resetMap = () => {
  playerPosition = { x: 7, y: 5 };
};

// ランダムエンカウント判定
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
  
  if (newX < 1 || newX >= MAP_WIDTH - 1 || newY < 1 || newY >= MAP_HEIGHT - 1) {
    return false;
  }
  
  playerPosition.x = newX;
  playerPosition.y = newY;
  
  if (checkRandomEncounter()) {
    return 'encounter';
  }
  
  return true;
};

// モンスター選択
const selectMonster = (monster) => {
  console.log('selectMonster called with:', monster);
  const player = cloneMonster(monster);
  playerMonster = player;
  defeatedCount = 0;
  resetMap();
  currentMap = generateMap();
  gameState = 'map';
  console.log('gameState set to map, playerMonster:', playerMonster);
  render();
};

// 攻撃処理
const attack = (move) => {
  if (!isPlayerTurn || animating) return;

  animating = true;
  render();
  
  const damage = calcDamage(move.damage);
  const newEnemyHp = Math.max(0, enemyMonster.hp - damage);
  enemyMonster = { ...enemyMonster, hp: newEnemyHp };
  
  addLog(`${playerMonster.name}の${move.name}！`);
  addLog(`${damage}のダメージ！`);

  setTimeout(() => {
    if (newEnemyHp <= 0) {
      battleLog.push(`野生の${enemyMonster.name}は倒れた！`, '勝利！');
      defeatedCount++;
      animating = false;
      
      // 1体倒したらゲームクリア
      if (defeatedCount >= 1) {
        gameState = 'clear';
      } else {
        gameState = 'victory';
      }
      render();
    } else {
      isPlayerTurn = false;
      render();
      
      // 敵ターン
      setTimeout(() => {
        const enemyMove = randomPick(enemyMonster.moves);
        const enemyDamage = calcDamage(enemyMove.damage);
        const newPlayerHp = Math.max(0, playerMonster.hp - enemyDamage);
        playerMonster = { ...playerMonster, hp: newPlayerHp };
        
        battleLog.push(`${enemyMonster.name}の${enemyMove.name}！`, `${enemyDamage}のダメージ！`);
        render();

        setTimeout(() => {
          if (newPlayerHp <= 0) {
            battleLog.push(`${playerMonster.name}は倒れた...`, '敗北...');
            gameState = 'defeat';
            animating = false;
          } else {
            isPlayerTurn = true;
            animating = false;
          }
          render();
        }, 1000);
      }, 1000);
    }
  }, 800);
};

// ゲームリセット
const resetGame = () => {
  gameState = 'select';
  playerMonster = null;
  enemyMonster = null;
  battleLog = [];
  isPlayerTurn = true;
  animating = false;
  defeatedCount = 0;
  resetMap();
  currentMap = null;
  render();
};

// マップ画面に戻る（バトル勝利後）
const returnToMap = () => {
  if (defeatedCount >= 1) {
    gameState = 'clear';
  } else {
    gameState = 'map';
  }
  render();
};

// マップ画面のレンダリング
const renderMap = () => {
  try {
    console.log('renderMap called, currentMap:', currentMap, 'playerPosition:', playerPosition, 'playerMonster:', playerMonster);
    
    // マップデータの初期化
    if (!currentMap) {
      currentMap = generateMap();
    }
    
    // プレイヤー位置の初期化
    if (!playerPosition) {
      playerPosition = { x: 7, y: 5 };
    }
    
    // プレイヤーモンスターの確認
    if (!playerMonster) {
      console.error('playerMonster is null in renderMap');
      return `
        <div style="padding: 2rem; text-align: center; background: white; border-radius: 1rem; margin: 2rem;">
          <h1>エラー</h1>
          <p>プレイヤーモンスターが選択されていません</p>
          <button onclick="resetGame()" style="padding: 0.5rem 1rem; margin-top: 1rem; cursor: pointer;">最初に戻る</button>
        </div>
      `;
    }
    
    // マップグリッドの生成
    let mapGridHTML = '';
    try {
      mapGridHTML = currentMap.map((row, y) => 
        row.map((tile, x) => {
          const isPlayer = x === playerPosition.x && y === playerPosition.y;
          const tileClass = isPlayer ? 'player' : tile;
          return `<div class="map-tile ${tileClass}"></div>`;
        }).join('')
      ).join('');
    } catch (error) {
      console.error('Error generating map grid:', error);
      mapGridHTML = '<div class="map-tile grass">エラー</div>';
    }
    
    return `
      <div class="map-screen">
        <div class="map-container">
          <h2 class="map-title">マップ</h2>
          <div class="map-grid">
            ${mapGridHTML}
          </div>
        </div>
        
        <div class="map-controls">
          <h3 class="map-controls-title">移動</h3>
          <div class="map-buttons">
            <button class="map-button up" onclick="handleMove(0, -1)">↑</button>
            <button class="map-button left" onclick="handleMove(-1, 0)">←</button>
            <button class="map-button right" onclick="handleMove(1, 0)">→</button>
            <button class="map-button down" onclick="handleMove(0, 1)">↓</button>
          </div>
        </div>
        
        <div class="map-stats">
          <div class="map-stats-title">ステータス</div>
          <div class="map-stats-info">
            <div>${playerMonster.name} (HP: ${playerMonster.hp}/${playerMonster.maxHp})</div>
            <div>倒した数: ${defeatedCount}/1</div>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error('Error in renderMap:', error);
    return `
      <div style="padding: 2rem; text-align: center; background: white; border-radius: 1rem; margin: 2rem;">
        <h1>エラーが発生しました</h1>
        <p>${error.message}</p>
        <pre style="text-align: left; background: #f0f0f0; padding: 1rem; border-radius: 0.5rem; overflow: auto;">${error.stack}</pre>
        <button onclick="resetGame()" style="padding: 0.5rem 1rem; margin-top: 1rem; cursor: pointer;">最初に戻る</button>
      </div>
    `;
  }
};

// ゲームクリア画面のレンダリング
const renderClear = () => {
  return `
    <div class="clear-screen">
      <div class="clear-container">
        <h1 class="clear-title">🎉 ゲームクリア！</h1>
        <p class="clear-message">おめでとうございます！<br>1体の敵を倒しました！</p>
        <button class="clear-button" onclick="resetGame()">最初に戻る</button>
      </div>
    </div>
  `;
};

// 移動処理
const handleMove = (dx, dy) => {
  const result = movePlayer(dx, dy);
  
  if (result === 'encounter') {
    // ランダムエンカウント発生
    enemyMonster = getRandomEnemy();
    battleLog = [`野生の${enemyMonster.name}が現れた！`, `行け！${playerMonster.name}！`];
    gameState = 'battle';
    isPlayerTurn = true;
    animating = false;
    render();
  } else if (result) {
    // 正常に移動
    render();
  }
  // result === false の場合は移動不可（何もしない）
};

// Hello World画面のレンダリング
const renderHelloWorld = () => {
  return `
    <div class="hello-screen">
      <div class="hello-container">
        <h1 class="hello-title">Hello World</h1>
        <p class="hello-text">ようこそ、Webページへ！</p>
      </div>
    </div>
  `;
};

// モンスター選択画面のレンダリング
const renderMonsterSelect = () => {
  if (!monstersData || typeof getIconSVG !== 'function') {
    return `
      <div style="padding: 2rem; text-align: center;">
        <h1>データを読み込み中...</h1>
        <p>しばらくお待ちください</p>
      </div>
    `;
  }
  
  return `
    <div class="select-screen gradient-select-bg">
      <div class="container">
        <div class="select-header">
          <h1 class="select-title">モンスターバトル</h1>
          <p class="select-subtitle">バトルするモンスターを選んでね！</p>
        </div>
        <div class="grid grid-cols-1 md-grid-cols-3 gap-6">
          ${monstersData.map(monster => `
            <div class="monster-card fade-in" onclick="selectMonster(${monster.id})">
              <div class="monster-icon-container gradient-${monster.color}">
                ${getIconSVG(monster.iconName)}
              </div>
              <h2 class="monster-name">${monster.name}</h2>
              <p class="monster-type">タイプ: ${monster.type}</p>
              <div class="monster-stats">
                <div class="monster-stat-row">
                  <span>HP</span>
                  <span>${monster.maxHp}</span>
                </div>
                <div class="monster-stat-row">
                  <span>攻撃力</span>
                  <span>${monster.attack}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
};

// バトル画面のレンダリング
const renderBattleScreen = () => {
  const canAct = isPlayerTurn && !animating;
  const playerAttacking = isPlayerTurn && gameState === 'battle';
  const enemyAttacking = !isPlayerTurn && gameState === 'battle';
  
  return `
    <div class="battle-screen gradient-battle-bg">
      <div class="container">
        <div class="battle-container">
          <div class="monster-status right ${enemyAttacking ? 'animate-pulse' : ''}">
            <div class="monster-status-info">
              <h3 class="monster-status-name">${enemyMonster.name}</h3>
              <div class="monster-hp-container">
                <div class="monster-hp-header">
                  <span>HP</span>
                  <span>${enemyMonster.hp}/${enemyMonster.maxHp}</span>
                </div>
                <div class="monster-hp-bar-container">
                  <div class="monster-hp-bar" style="width: ${Math.max(0, (enemyMonster.hp / enemyMonster.maxHp) * 100)}%"></div>
                </div>
              </div>
            </div>
            <div class="monster-status-icon gradient-${enemyMonster.color} ${enemyAttacking ? 'animate-pulse' : ''}">
              ${getIconSVG(enemyMonster.iconName)}
            </div>
          </div>
          
          <div style="margin-bottom: 3rem;"></div>
          
          <div class="monster-status ${playerAttacking ? 'animate-pulse' : ''}">
            <div class="monster-status-icon gradient-${playerMonster.color} ${playerAttacking ? 'animate-pulse' : ''}">
              ${getIconSVG(playerMonster.iconName)}
            </div>
            <div class="monster-status-info">
              <h3 class="monster-status-name">${playerMonster.name}</h3>
              <div class="monster-hp-container">
                <div class="monster-hp-header">
                  <span>HP</span>
                  <span>${playerMonster.hp}/${playerMonster.maxHp}</span>
                </div>
                <div class="monster-hp-bar-container">
                  <div class="monster-hp-bar" style="width: ${Math.max(0, (playerMonster.hp / playerMonster.maxHp) * 100)}%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="battle-log">
          <div class="battle-log-content">
            ${battleLog.slice(-4).map(log => `<p class="battle-log-message">${log}</p>`).join('')}
          </div>
        </div>
        
        ${gameState === 'battle' ? `
          <div class="command-area">
            <h3 class="command-title">たたかう</h3>
            <div class="move-buttons">
              ${playerMonster.moves.map((move, idx) => `
                <button 
                  class="move-button gradient-button-blue" 
                  onclick="attackMove(${idx})"
                  ${!canAct ? 'disabled' : ''}
                >
                  ${move.name}
                  <div class="move-damage">威力: ${move.damage}</div>
                </button>
              `).join('')}
            </div>
          </div>
        ` : gameState === 'victory' ? `
          <div class="text-center">
            <button class="reset-button gradient-button-green" onclick="returnToMap()">
              マップに戻る
            </button>
          </div>
        ` : `
          <div class="text-center">
            <button class="reset-button gradient-button-green" onclick="resetGame()">
              最初に戻る
            </button>
          </div>
        `}
      </div>
    </div>
  `;
};

// メインレンダリング関数
const render = () => {
  const appContainer = getAppContainer();
  if (!appContainer) {
    console.error('app container not found');
    return;
  }
  
  try {
    console.log('render called, gameState:', gameState, 'playerMonster:', playerMonster);
    let html = '';
    
    if (gameState === 'hello') {
      console.log('Rendering hello screen');
      html = renderHelloWorld();
    } else if (gameState === 'select') {
      console.log('Rendering select screen');
      html = renderMonsterSelect();
    } else if (gameState === 'map') {
      console.log('Rendering map screen');
      html = renderMap();
    } else if (gameState === 'clear') {
      console.log('Rendering clear screen');
      html = renderClear();
    } else {
      console.log('Rendering battle screen, gameState:', gameState);
      html = renderBattleScreen();
    }
    
    console.log('Setting innerHTML, length:', html.length);
    appContainer.innerHTML = html;
    console.log('innerHTML set successfully');
  } catch (error) {
    console.error('Render error:', error);
    console.error('Error stack:', error.stack);
    appContainer.innerHTML = `
      <div style="padding: 2rem; text-align: center; background: white; border-radius: 1rem; margin: 2rem;">
        <h1>エラーが発生しました</h1>
        <p>${error.message}</p>
        <pre style="text-align: left; background: #f0f0f0; padding: 1rem; border-radius: 0.5rem; overflow: auto;">${error.stack}</pre>
        <button onclick="location.reload()" style="padding: 0.5rem 1rem; margin-top: 1rem; cursor: pointer;">ページをリロード</button>
      </div>
    `;
  }
};

// グローバル関数（HTMLから呼び出し用）
window.selectMonster = (monsterId) => {
  console.log('window.selectMonster called with monsterId:', monsterId);
  console.log('monstersData:', monstersData);
  const monster = monstersData.find(m => m.id === monsterId);
  console.log('found monster:', monster);
  if (monster) {
    selectMonster(monster);
  } else {
    console.error('Monster not found with id:', monsterId);
  }
};

window.attackMove = (moveIndex) => {
  if (playerMonster && playerMonster.moves[moveIndex]) {
    attack(playerMonster.moves[moveIndex]);
  }
};

window.resetGame = resetGame;
window.handleMove = handleMove;
window.returnToMap = returnToMap;

// 初期化関数
const init = () => {
  const appContainer = getAppContainer();
  if (!appContainer) {
    console.error('app container not found');
    // 少し待ってから再試行
    setTimeout(init, 100);
    return;
  }
  
  // 必要なデータが読み込まれているか確認
  if (typeof monstersData === 'undefined' || typeof getIconSVG !== 'function') {
    console.log('Waiting for data to load...');
    setTimeout(init, 100);
    return;
  }
  
  // 初期レンダリング
  render();
  
  // Hello World表示から1秒後にモンスターバトルゲームに移行
  setTimeout(() => {
    if (gameState === 'hello') {
      gameState = 'select';
      render();
    }
  }, 1000);
};

// DOM読み込み完了後に初期化
// スクリプトは</body>の前に配置されているので、DOMは既に読み込まれているはず
// 念のため、少し待ってから初期化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOMは既に読み込み済み、または読み込み中
  // 少し待ってから初期化（DOM要素が確実に存在するように）
  setTimeout(init, 0);
}
