// モンスターデータ定義
const monstersData = [
  {
    id: 1,
    name: 'フレイモン',
    type: '炎',
    hp: 100,
    maxHp: 100,
    attack: 25,
    color: 'fire',
    iconName: 'flame',
    moves: [
      { name: '火炎放射', damage: 25, type: '炎' },
      { name: '火花', damage: 15, type: '炎' }
    ]
  },
  {
    id: 2,
    name: 'アクアス',
    type: '水',
    hp: 110,
    maxHp: 110,
    attack: 20,
    color: 'water',
    iconName: 'droplet',
    moves: [
      { name: 'ハイドロポンプ', damage: 25, type: '水' },
      { name: '水鉄砲', damage: 15, type: '水' }
    ]
  },
  {
    id: 3,
    name: 'サンダリン',
    type: '電気',
    hp: 95,
    maxHp: 95,
    attack: 30,
    color: 'electric',
    iconName: 'zap',
    moves: [
      { name: '10まんボルト', damage: 28, type: '電気' },
      { name: '電撃', damage: 18, type: '電気' }
    ]
  }
];
