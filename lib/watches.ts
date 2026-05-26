export type Watch = {
  id: string;
  name: string;
  nameJp: string;
  season: string;
  price: string;
  priceValue: number;
  description: string;
  image: string;
  specs: {
    case: string;
    movement: string;
    waterResistance: string;
    powerReserve: string;
    diameter: string;
    crystal: string;
  };
};

export const WATCHES: Watch[] = [
  {
    id: "harukaze",
    name: "春風",
    nameJp: "HARUKAZE",
    season: "春",
    price: "¥1,280,000",
    priceValue: 1280000,
    description:
      "まだ少し冷たい春の風を、そっと閉じ込めた一本。桜の向こうに差す朝の光を思わせる、やわらかな表情です。",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    specs: {
      case: "ポリッシュ仕上げステンレススチール",
      movement: "自社製機械式キャリバー 9SA5",
      waterResistance: "10 ATM",
      powerReserve: "約80時間",
      diameter: "40.5 mm",
      crystal: "ボックス型サファイアクリスタル、内面無反射コーティング",
    },
  },
  {
    id: "momiji",
    name: "紅葉",
    nameJp: "MOMIJI",
    season: "秋",
    price: "¥1,480,000",
    priceValue: 1480000,
    description:
      "秋が深まるころの紅葉の色を、手首の上に。あたたかな金色の文字盤に、職人の手仕事が静かに残ります。",
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=80",
    specs: {
      case: "18Kイエローゴールド",
      movement: "スプリングドライブ キャリバー 9R65",
      waterResistance: "5 ATM",
      powerReserve: "約72時間",
      diameter: "39.0 mm",
      crystal: "デュアルカーブサファイアクリスタル",
    },
  },
  {
    id: "fuyuzora",
    name: "冬空",
    nameJp: "FUYUZORA",
    season: "冬",
    price: "¥1,680,000",
    priceValue: 1680000,
    description:
      "諏訪の冬の夜空のような、深い藍の漆文字盤。何度も塗り重ねた奥行きに、静かな時間が沈んでいます。",
    image:
      "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=1200&q=85",
    specs: {
      case: "ブライトチタン",
      movement: "ハイビート 36000 キャリバー 9S85",
      waterResistance: "20 ATM",
      powerReserve: "約55時間",
      diameter: "42.0 mm",
      crystal: "内面無反射コーティング付きサファイアクリスタル",
    },
  },
];
