// Map icons for SetPlayerMapIcon, from the old docs/scripting/resources/mapicons.md table.
// The page reads these entries, so edit them here.

export type MapIcon = {
  id: number;
  icon: string;
  name: string;
  notes?: string;
  /** Crashes the game when map legends are on and the player views the map */
  crashesWithLegend?: boolean;
};

export const MAP_ICONS: MapIcon[] = [
  {
    id: 0,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon0.gif",
    name: "Colored Square/Triangle (Dynamic)",
    notes:
      "Can be used in any colour. Used for Single Player objectives. Displays as triangle when the marker isn't at the same ground level with a player",
  },
  {
    id: 1,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon1.gif",
    name: "White Square",
    notes: "2 times bigger than ID 0 and without the border",
    crashesWithLegend: true,
  },
  {
    id: 2,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon2.gif",
    name: "Player position",
    notes: "Will be used on the minimap by default",
    crashesWithLegend: true,
  },
  {
    id: 3,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon3.gif",
    name: "Player (Menu Map)",
    notes: "Your position when on the large map in the pause menu",
  },
  {
    id: 4,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon4.gif",
    name: "North",
    notes: "Always appears on the radar toward the north",
    crashesWithLegend: true,
  },
  {
    id: 5,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon5.gif",
    name: "Air Yard",
  },
  {
    id: 6,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon6.gif",
    name: "Ammu-Nation",
  },
  {
    id: 7,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon7.gif",
    name: "Barbers",
  },
  {
    id: 8,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon8.gif",
    name: "Big Smoke",
  },
  {
    id: 9,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon9.gif",
    name: "Boat Yard",
  },
  {
    id: 10,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon10.gif",
    name: "Burger Shot",
  },
  {
    id: 11,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon11.gif",
    name: "Quarry",
  },
  {
    id: 12,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon12.gif",
    name: "Catalina",
  },
  {
    id: 13,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon13.gif",
    name: "Cesar",
  },
  {
    id: 14,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon14.gif",
    name: "Cluckin' Bell",
  },
  {
    id: 15,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon15.gif",
    name: "Carl Johnson",
  },
  {
    id: 16,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon16.gif",
    name: "C.R.A.S.H",
  },
  {
    id: 17,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon17.gif",
    name: "Diner",
  },
  {
    id: 18,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon18.gif",
    name: "Emmet",
  },
  {
    id: 19,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon19.gif",
    name: "Enemy Attack",
  },
  {
    id: 20,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon20.gif",
    name: "Fire",
  },
  {
    id: 21,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon21.gif",
    name: "Girlfriend",
  },
  {
    id: 22,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon22.gif",
    name: "Hospital",
  },
  {
    id: 23,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon23.gif",
    name: "Loco",
  },
  {
    id: 24,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon24.gif",
    name: "Madd Dogg",
  },
  {
    id: 25,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon25.gif",
    name: "Caligula's",
  },
  {
    id: 26,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon26.gif",
    name: "MC Strap",
  },
  {
    id: 27,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon27.gif",
    name: "Mod Garage",
  },
  {
    id: 28,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon28.gif",
    name: "OG Loc",
  },
  {
    id: 29,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon29.gif",
    name: "Well Stacked Pizza Co",
  },
  {
    id: 30,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon30.gif",
    name: "Police",
  },
  {
    id: 31,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon31.gif",
    name: "Property for sale",
    notes: "A property you're free to purchase",
  },
  {
    id: 32,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon32.gif",
    name: "Property not for sale",
    notes: "A property that isn't available for purchase",
  },
  {
    id: 33,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon33.gif",
    name: "Race",
  },
  {
    id: 34,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon34.gif",
    name: "Ryder",
  },
  {
    id: 35,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon35.gif",
    name: "Save House",
    notes: "Used for safehouses where you save the game in singleplayer",
  },
  {
    id: 36,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon36.gif",
    name: "School",
  },
  {
    id: 37,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon37.gif",
    name: "Mystery",
  },
  {
    id: 38,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon38.gif",
    name: "Sweet",
  },
  {
    id: 39,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon39.gif",
    name: "Tattoo",
  },
  {
    id: 40,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon40.gif",
    name: "The Truth",
  },
  {
    id: 41,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon41.gif",
    name: "Waypoint",
    notes:
      "Can be placed by players on the pause menu map by right-clicking ([OnPlayerClickMap](../callbacks/OnPlayerClickMap))",
  },
  {
    id: 42,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon42.gif",
    name: "Toreno's Ranch",
  },
  {
    id: 43,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon43.gif",
    name: "Triads",
  },
  {
    id: 44,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon44.gif",
    name: "Triads Casino",
  },
  {
    id: 45,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon45.gif",
    name: "Clothes Shop",
  },
  {
    id: 46,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon46.gif",
    name: "Woozie",
  },
  {
    id: 47,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon47.gif",
    name: "Zero",
  },
  {
    id: 48,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon48.gif",
    name: "Disco Date",
  },
  {
    id: 49,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon49.gif",
    name: "Drinking Date",
  },
  {
    id: 50,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon50.gif",
    name: "Restaurant",
  },
  {
    id: 51,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon51.gif",
    name: "Trucking",
  },
  {
    id: 52,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon52.gif",
    name: "Robbery",
    notes: "Frequently used for banks",
  },
  {
    id: 53,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon53.gif",
    name: "Race Tournament",
  },
  {
    id: 54,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon54.gif",
    name: "Gym",
  },
  {
    id: 55,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon55.gif",
    name: "Car impound",
  },
  {
    id: 56,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon56.gif",
    name: "Light",
    crashesWithLegend: true,
  },
  {
    id: 57,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon57.gif",
    name: "Nearest air strip",
  },
  {
    id: 58,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon58.gif",
    name: "Varrios Los Aztecas",
  },
  {
    id: 59,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon59.gif",
    name: "Ballas",
  },
  {
    id: 60,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon60.gif",
    name: "Los Santos Vagos",
  },
  {
    id: 61,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon61.gif",
    name: "San Fierro Rifa",
  },
  {
    id: 62,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon62.gif",
    name: "Grove Street Families",
  },
  {
    id: 63,
    icon: "https://assets.open.mp/assets/images/mapIcons/icon63.gif",
    name: "Pay 'n' Spray",
  },
];

export type MapIconTranslation = { name?: string; notes?: string };

export const MAP_ICON_TRANSLATIONS: Record<string, Record<string, MapIconTranslation>> = {
  "zh-CN": {
    "0": {
      "name": "彩色方框/三角（动态）",
      "notes": "可使用任意颜色。用于单人任务目标，当标记与玩家不处于同一地面高度时显示为三角形"
    },
    "1": {
      "name": "白色方框",
      "notes": "尺寸为 ID 0 的两倍且无边框"
    },
    "2": {
      "name": "玩家位置",
      "notes": "默认显示在小地图上"
    },
    "3": {
      "name": "玩家（菜单地图）",
      "notes": "暂停菜单大地图中显示的玩家位置"
    },
    "4": {
      "name": "北方指示",
      "notes": "始终在雷达上指向北方"
    },
    "5": {
      "name": "航空站"
    },
    "6": {
      "name": "武器商店"
    },
    "7": {
      "name": "理发店"
    },
    "8": {
      "name": "斯莫克"
    },
    "9": {
      "name": "船坞"
    },
    "10": {
      "name": "汉堡店"
    },
    "11": {
      "name": "采石场"
    },
    "12": {
      "name": "卡塔琳娜"
    },
    "13": {
      "name": "塞萨尔"
    },
    "14": {
      "name": "炸鸡店"
    },
    "15": {
      "name": "卡尔·约翰逊"
    },
    "16": {
      "name": "特警队"
    },
    "17": {
      "name": "小餐馆"
    },
    "18": {
      "name": "埃米特"
    },
    "19": {
      "name": "敌人袭击"
    },
    "20": {
      "name": "火灾"
    },
    "21": {
      "name": "女友"
    },
    "22": {
      "name": "医院"
    },
    "23": {
      "name": "机车党"
    },
    "24": {
      "name": "疯狗多克"
    },
    "25": {
      "name": "卡里古拉赌场"
    },
    "26": {
      "name": "说唱明星"
    },
    "27": {
      "name": "改装店"
    },
    "28": {
      "name": "OG 洛克"
    },
    "29": {
      "name": "披萨店"
    },
    "30": {
      "name": "警局"
    },
    "31": {
      "name": "待售房产",
      "notes": "可自由购买的资产"
    },
    "32": {
      "name": "非卖房产",
      "notes": "不可购买的资产"
    },
    "33": {
      "name": "竞速"
    },
    "34": {
      "name": "莱德尔"
    },
    "35": {
      "name": "安全屋",
      "notes": "单人模式中用于保存游戏的存档点"
    },
    "36": {
      "name": "驾校"
    },
    "37": {
      "name": "神秘事件"
    },
    "38": {
      "name": "斯威特"
    },
    "39": {
      "name": "纹身店"
    },
    "40": {
      "name": "真相"
    },
    "41": {
      "name": "路径点",
      "notes": "玩家可通过在暂停菜单地图右键点击放置（[OnPlayerClickMap](../callbacks/OnPlayerClickMap)）"
    },
    "42": {
      "name": "托雷诺牧场"
    },
    "43": {
      "name": "三合会"
    },
    "44": {
      "name": "三合会赌场"
    },
    "45": {
      "name": "服装店"
    },
    "46": {
      "name": "吴子"
    },
    "47": {
      "name": "零"
    },
    "48": {
      "name": "迪斯科约会"
    },
    "49": {
      "name": "酒吧约会"
    },
    "50": {
      "name": "餐厅"
    },
    "51": {
      "name": "卡车运输"
    },
    "52": {
      "name": "抢劫",
      "notes": "常用于银行场所"
    },
    "53": {
      "name": "竞速锦标赛"
    },
    "54": {
      "name": "健身房"
    },
    "55": {
      "name": "扣押场"
    },
    "56": {
      "name": "灯光"
    },
    "57": {
      "name": "最近机场"
    },
    "58": {
      "name": "阿兹特克帮"
    },
    "59": {
      "name": "巴拉斯"
    },
    "60": {
      "name": "洛圣都流浪者"
    },
    "61": {
      "name": "圣菲耶罗里法"
    },
    "62": {
      "name": "葛洛夫街家族"
    },
    "63": {
      "name": "喷漆店"
    }
  },
  "pt-BR": {
    "0": {
      "name": "Quadrado/Triângulo Colorido (Dinâmico)",
      "notes": "Pode ser usado em qualquer cor. Usado para objetivos de jogador único. Exibido como triângulo quando o marcador não está no mesmo nível do solo com um jogador"
    },
    "1": {
      "name": "Quadrado Branco",
      "notes": "2 vezes maior que ID 0 e sem borda"
    },
    "2": {
      "name": "Posição do jogador",
      "notes": "Será usado no minimapa por padrão"
    },
    "3": {
      "name": "Jogador (mapa do menu)",
      "notes": "Sua posição no mapa grande no menu de pausa"
    },
    "4": {
      "name": "Norte",
      "notes": "Aparece sempre no radar em direção ao norte"
    },
    "5": {
      "name": "Pátio Aéreo"
    },
    "7": {
      "name": "Barbearia"
    },
    "9": {
      "name": "Estaleiro"
    },
    "11": {
      "name": "Pedreira"
    },
    "17": {
      "name": "Lanchonete"
    },
    "19": {
      "name": "Ataque inimigo"
    },
    "20": {
      "name": "Fogo"
    },
    "21": {
      "name": "Namorada"
    },
    "22": {
      "name": "Hospital"
    },
    "27": {
      "name": "Oficina de modificação"
    },
    "30": {
      "name": "Polícia"
    },
    "31": {
      "name": "Imóvel à venda",
      "notes": "Um imóvel que você pode comprar gratuitamente"
    },
    "32": {
      "name": "Imóvel não à venda",
      "notes": "Um imóvel que não está disponível para compra"
    },
    "33": {
      "name": "Corrida"
    },
    "35": {
      "name": "Casa de salvamento",
      "notes": "Usado para esconderijos onde você salva o jogo no modo singleplayer"
    },
    "36": {
      "name": "Escola"
    },
    "37": {
      "name": "Mistério"
    },
    "39": {
      "name": "Tatuagem"
    },
    "41": {
      "name": "Ponto de referência",
      "notes": "Pode ser colocado pelos jogadores no mapa do menu de pausa clicando com o botão direito ([OnPlayerClickMap](../callbacks/OnPlayerClickMap))"
    },
    "42": {
      "name": "Fazenda do Toreno"
    },
    "43": {
      "name": "Tríades"
    },
    "44": {
      "name": "Cassino das Tríades"
    },
    "45": {
      "name": "Loja de roupas"
    },
    "48": {
      "name": "Encontro na discoteca"
    },
    "49": {
      "name": "Encontro no bar"
    },
    "50": {
      "name": "Restaurante"
    },
    "51": {
      "name": "Transporte rodoviário"
    },
    "52": {
      "name": "Roubo",
      "notes": "Frequentemente usado para bancos"
    },
    "53": {
      "name": "Torneio de Corrida"
    },
    "54": {
      "name": "Academia"
    },
    "55": {
      "name": "Pátio de veículos apreendidos"
    },
    "56": {
      "name": "Luz"
    },
    "57": {
      "name": "Pista aérea mais próxima"
    }
  },
  "id": {
    "0": {
      "name": "Kotak/Segitiga Berwarna (Dinamis)"
    },
    "1": {
      "name": "Kotak Putih"
    },
    "2": {
      "name": "Posisi Pemain"
    },
    "4": {
      "name": "Utara (North)"
    },
    "7": {
      "name": "Tempat cukur (Barber)"
    },
    "11": {
      "name": "Penambangan (Quarry)"
    },
    "17": {
      "name": "Tempat Makan"
    },
    "19": {
      "name": "Serangan Musuh"
    },
    "20": {
      "name": "Pemadam Kebakaran"
    },
    "21": {
      "name": "Pacar"
    },
    "22": {
      "name": "Rumah Sakit"
    },
    "27": {
      "name": "Mod garage"
    },
    "30": {
      "name": "Polisi"
    },
    "31": {
      "name": "Properti (Hijau)"
    },
    "32": {
      "name": "Properti (Merah)"
    },
    "33": {
      "name": "Balapan"
    },
    "35": {
      "name": "Save Game"
    },
    "36": {
      "name": "Sekolah Mengemudi"
    },
    "37": {
      "name": "Tidak diketahui"
    },
    "41": {
      "name": "Titik Jalan"
    },
    "42": {
      "name": "Toreno"
    },
    "44": {
      "name": "Kasino Triads"
    },
    "45": {
      "name": "Pakaian"
    },
    "48": {
      "name": "Club"
    },
    "49": {
      "name": "Bar"
    },
    "50": {
      "name": "Restoran"
    },
    "51": {
      "name": "Truk"
    },
    "52": {
      "name": "Perampokan"
    },
    "53": {
      "name": "Balapan"
    },
    "55": {
      "name": "Mobil"
    },
    "56": {
      "name": "Lampu"
    },
    "57": {
      "name": "Bandara terdekat"
    }
  },
};
