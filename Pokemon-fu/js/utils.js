// ユーティリティ関数

// モンスターをクローン
const cloneMonster = (monster) => {
  return {
    ...monster,
    moves: [...monster.moves]
  };
};

// 配列からランダムに選択
const randomPick = (array) => array[Math.floor(Math.random() * array.length)];

// ダメージ計算（ランダム要素を含む）
const calcDamage = (base) => {
  const random = Math.floor(Math.random() * 11) - 5;
  return Math.max(1, base + random);
};

// SVGアイコンを取得
const getIconSVG = (iconName) => {
  const icons = {
    flame: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>`,
    droplet: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>`,
    zap: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`
  };
  return icons[iconName] || '';
};
