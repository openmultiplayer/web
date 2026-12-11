// Interiors with their interior ID and a spawn position inside, from the old docs/scripting/resources/interiorids.md tables.
// The page reads these entries, so edit them here.

export type Interior = {
  name: string;
  interior: number;
  x: number;
  y: number;
  z: number;
  image?: string;
  category: string;
};

export const INTERIORS: Interior[] = [
  {
    name: "24/7 1",
    interior: 17,
    x: -25.722,
    y: -187.8216,
    z: 1003.5469,
    image: "https://assets.open.mp/assets/images/interiors/interior20.png",
    category: "24/7's",
  },
  {
    name: "24/7 2",
    interior: 10,
    x: 6.0856,
    y: -28.8966,
    z: 1003.5494,
    image: "https://assets.open.mp/assets/images/interiors/interior28.png",
    category: "24/7's",
  },
  {
    name: "24/7 3",
    interior: 18,
    x: -30.9875,
    y: -89.6806,
    z: 1003.5469,
    image: "https://assets.open.mp/assets/images/interiors/interior52.png",
    category: "24/7's",
  },
  {
    name: "24/7 4",
    interior: 16,
    x: -26.1856,
    y: -140.9164,
    z: 1003.5469,
    image: "https://assets.open.mp/assets/images/interiors/interior71.png",
    category: "24/7's",
  },
  {
    name: "24/7 5",
    interior: 4,
    x: -27.844,
    y: -26.6737,
    z: 1003.5573,
    image: "https://assets.open.mp/assets/images/interiors/interior97.png",
    category: "24/7's",
  },
  {
    name: "24/7 6",
    interior: 6,
    x: -26.8339,
    y: -55.5846,
    z: 1003.5469,
    image: "https://assets.open.mp/assets/images/interiors/interior124.png",
    category: "24/7's",
  },
  {
    name: "Loco Low Co.",
    interior: 2,
    x: 611.3536,
    y: -77.5574,
    z: 997.9995,
    image: "https://assets.open.mp/assets/images/interiors/interior26.png",
    category: "Modding shops",
  },
  {
    name: "Wheel Arch Angels",
    interior: 3,
    x: 612.2191,
    y: -123.9028,
    z: 997.9922,
    image: "https://assets.open.mp/assets/images/interiors/interior11.png",
    category: "Modding shops",
  },
  {
    name: "TransFender",
    interior: 1,
    x: 621.4528,
    y: -23.7289,
    z: 1000.9219,
    image: "https://assets.open.mp/assets/images/interiors/interior30.png",
    category: "Modding shops",
  },
  {
    name: "The Four Dragons",
    interior: 10,
    x: 2016.1156,
    y: 1017.1541,
    z: 996.875,
    image: "https://assets.open.mp/assets/images/interiors/interior41.png",
    category: "Casinos",
  },
  {
    name: "Casino (Redsands West)",
    interior: 12,
    x: 1133.2007,
    y: -15.7586,
    z: 1000.3251,
    image: "https://assets.open.mp/assets/images/interiors/interior62.png",
    category: "Casinos",
  },
  {
    name: "Caligula's Casino",
    interior: 1,
    x: 2233.9363,
    y: 1711.8038,
    z: 1011.6312,
    image: "https://assets.open.mp/assets/images/interiors/interior48.png",
    category: "Casinos",
  },
  {
    name: "Caligula's Roof",
    interior: 1,
    x: 2268.5156,
    y: 1647.7682,
    z: 1084.2344,
    image: "https://assets.open.mp/assets/images/interiors/interior131.png",
    category: "Casinos",
  },
  {
    name: "Victim",
    interior: 5,
    x: 225.0306,
    y: -9.1838,
    z: 1002.218,
    image: "https://assets.open.mp/assets/images/interiors/interior25.png",
    category: "Clothing Shops",
  },
  {
    name: "Sub Urban",
    interior: 1,
    x: 204.1174,
    y: -46.8047,
    z: 1001.8047,
    image: "https://assets.open.mp/assets/images/interiors/interior33.png",
    category: "Clothing Shops",
  },
  {
    name: "Zip",
    interior: 18,
    x: 161.4048,
    y: -94.2416,
    z: 1001.8047,
    image: "https://assets.open.mp/assets/images/interiors/interior53.png",
    category: "Clothing Shops",
  },
  {
    name: "Didier Sachs",
    interior: 14,
    x: 204.1658,
    y: -165.7678,
    z: 1000.5234,
    image: "https://assets.open.mp/assets/images/interiors/interior61.png",
    category: "Clothing Shops",
  },
  {
    name: "Binco",
    interior: 15,
    x: 207.5219,
    y: -109.7448,
    z: 1005.1328,
    image: "https://assets.open.mp/assets/images/interiors/interior79.png",
    category: "Clothing Shops",
  },
  {
    name: "Pro-Laps",
    interior: 3,
    x: 206.4627,
    y: -137.7076,
    z: 1003.0938,
    image: "https://assets.open.mp/assets/images/interiors/interior16.png",
    category: "Clothing Shops",
  },
  {
    name: "Well Stacked Pizza",
    interior: 5,
    x: 372.5565,
    y: -131.3607,
    z: 1001.4922,
    image: "https://assets.open.mp/assets/images/interiors/interior22.png",
    category: "Restaurants, bars",
  },
  {
    name: "Rusty Brown's Donuts",
    interior: 17,
    x: 378.026,
    y: -190.5155,
    z: 1000.6328,
    image: "https://assets.open.mp/assets/images/interiors/interior23.png",
    category: "Restaurants, bars",
  },
  {
    name: "Burger Shot",
    interior: 10,
    x: 366.0248,
    y: -73.3478,
    z: 1001.5078,
    image: "https://assets.open.mp/assets/images/interiors/interior47.png",
    category: "Restaurants, bars",
  },
  {
    name: "Cluckin' Bell",
    interior: 9,
    x: 366.0002,
    y: -9.4338,
    z: 1001.8516,
    image: "https://assets.open.mp/assets/images/interiors/interior129.png",
    category: "Restaurants, bars",
  },
  {
    name: "Ten Green Bottles",
    interior: 11,
    x: 501.9578,
    y: -70.5648,
    z: 998.7578,
    image: "https://assets.open.mp/assets/images/interiors/interior138.png",
    category: "Restaurants, bars",
  },
  {
    name: "Lil' Probe Inn",
    interior: 18,
    x: -227.5703,
    y: 1401.5544,
    z: 27.7656,
    image: "https://assets.open.mp/assets/images/interiors/interior86.png",
    category: "Restaurants, bars",
  },
  {
    name: "Barber shop 1",
    interior: 12,
    x: 411.9707,
    y: -51.9217,
    z: 1001.8984,
    image: "https://assets.open.mp/assets/images/interiors/interior107.png",
    category: "Barber, tattoo, sex shops",
  },
  {
    name: "Barber shop 2",
    interior: 2,
    x: 414.2987,
    y: -18.8044,
    z: 1001.8047,
    image: "https://assets.open.mp/assets/images/interiors/interior50.png",
    category: "Barber, tattoo, sex shops",
  },
  {
    name: "Barber shop 3",
    interior: 3,
    x: 418.4666,
    y: -80.4595,
    z: 1001.8047,
    image: "https://assets.open.mp/assets/images/interiors/interior13.png",
    category: "Barber, tattoo, sex shops",
  },
  {
    name: "Tattoo parlor",
    interior: 3,
    x: -201.2236,
    y: -43.2465,
    z: 1002.2734,
    image: "https://assets.open.mp/assets/images/interiors/interior18.png",
    category: "Barber, tattoo, sex shops",
  },
  {
    name: "Sex shop",
    interior: 3,
    x: -100.2674,
    y: -22.9376,
    z: 1000.7188,
    image: "https://assets.open.mp/assets/images/interiors/interior17.png",
    category: "Barber, tattoo, sex shops",
  },
  {
    name: "Burglary house 1",
    interior: 3,
    x: 234.6087,
    y: 1187.8195,
    z: 1080.2578,
    image: "https://assets.open.mp/assets/images/interiors/interior75.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 2",
    interior: 2,
    x: 225.5707,
    y: 1240.0643,
    z: 1082.1406,
    image: "https://assets.open.mp/assets/images/interiors/interior76.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 3",
    interior: 1,
    x: 224.288,
    y: 1289.1907,
    z: 1082.1406,
    image: "https://assets.open.mp/assets/images/interiors/interior77.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 4",
    interior: 5,
    x: 239.2819,
    y: 1114.1991,
    z: 1080.9922,
    image: "https://assets.open.mp/assets/images/interiors/interior78.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 5",
    interior: 15,
    x: 295.1391,
    y: 1473.3719,
    z: 1080.2578,
    image: "https://assets.open.mp/assets/images/interiors/interior80.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 6",
    interior: 2,
    x: 446.626,
    y: 1397.738,
    z: 1084.3047,
    image: "https://assets.open.mp/assets/images/interiors/interior91.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 7",
    interior: 5,
    x: 227.7559,
    y: 1114.3844,
    z: 1080.9922,
    image: "https://assets.open.mp/assets/images/interiors/interior93.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 8",
    interior: 4,
    x: 261.1165,
    y: 1287.2197,
    z: 1080.2578,
    image: "https://assets.open.mp/assets/images/interiors/interior94.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 9",
    interior: 10,
    x: 24.3769,
    y: 1341.1829,
    z: 1084.375,
    image: "https://assets.open.mp/assets/images/interiors/interior100.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 10",
    interior: 4,
    x: 221.6766,
    y: 1142.4962,
    z: 1082.6094,
    image: "https://assets.open.mp/assets/images/interiors/interior104.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 11",
    interior: 4,
    x: -262.1759,
    y: 1456.6158,
    z: 1084.3672,
    image: "https://assets.open.mp/assets/images/interiors/interior112.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 12",
    interior: 5,
    x: 22.861,
    y: 1404.9165,
    z: 1084.4297,
    image: "https://assets.open.mp/assets/images/interiors/interior113.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 13",
    interior: 5,
    x: 140.3679,
    y: 1367.8837,
    z: 1083.8621,
    image: "https://assets.open.mp/assets/images/interiors/interior114.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 14",
    interior: 6,
    x: 234.2826,
    y: 1065.229,
    z: 1084.2101,
    image: "https://assets.open.mp/assets/images/interiors/interior118.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 15",
    interior: 6,
    x: -68.5145,
    y: 1353.8485,
    z: 1080.2109,
    image: "https://assets.open.mp/assets/images/interiors/interior119.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 16",
    interior: 15,
    x: -285.2511,
    y: 1471.197,
    z: 1084.375,
    image: "https://assets.open.mp/assets/images/interiors/interior123.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 17",
    interior: 8,
    x: -42.5267,
    y: 1408.23,
    z: 1084.4297,
    image: "https://assets.open.mp/assets/images/interiors/interior139.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 18",
    interior: 9,
    x: 84.9244,
    y: 1324.2983,
    z: 1083.8594,
    image: "https://assets.open.mp/assets/images/interiors/interior141.png",
    category: "Burglary houses",
  },
  {
    name: "Burglary house 19",
    interior: 9,
    x: 260.7421,
    y: 1238.2261,
    z: 1084.2578,
    image: "https://assets.open.mp/assets/images/interiors/interior142.png",
    category: "Burglary houses",
  },
  {
    name: "Ammu-nation 1",
    interior: 7,
    x: 315.244,
    y: -140.8858,
    z: 999.6016,
    image: "https://assets.open.mp/assets/images/interiors/interior24.png",
    category: "Ammunations",
  },
  {
    name: "Ammu-nation 2",
    interior: 1,
    x: 285.8361,
    y: -39.0166,
    z: 1001.5156,
    image: "https://assets.open.mp/assets/images/interiors/interior32.png",
    category: "Ammunations",
  },
  {
    name: "Ammu-nation 3",
    interior: 4,
    x: 291.7626,
    y: -80.1306,
    z: 1001.5156,
    image: "https://assets.open.mp/assets/images/interiors/interior95.png",
    category: "Ammunations",
  },
  {
    name: "Ammu-nation 4",
    interior: 6,
    x: 297.144,
    y: -109.8702,
    z: 1001.5156,
    image: "https://assets.open.mp/assets/images/interiors/interior121.png",
    category: "Ammunations",
  },
  {
    name: "Ammu-nation 5",
    interior: 6,
    x: 316.5025,
    y: -167.6272,
    z: 999.5938,
    image: "https://assets.open.mp/assets/images/interiors/interior122.png",
    category: "Ammunations",
  },
  {
    name: "The Johnson house",
    interior: 3,
    x: 2496.0549,
    y: -1695.1749,
    z: 1014.7422,
    image: "https://assets.open.mp/assets/images/interiors/interior46.png",
    category: "Safe houses",
  },
  {
    name: "Angel Pine trailer",
    interior: 2,
    x: 1.1853,
    y: -3.2387,
    z: 999.4284,
    image: "https://assets.open.mp/assets/images/interiors/interior51.png",
    category: "Safe houses",
  },
  {
    name: "Abandoned AC tower",
    interior: 10,
    x: 419.8936,
    y: 2537.1155,
    z: 10.0,
    image: "https://assets.open.mp/assets/images/interiors/interior59.png",
    category: "Safe houses",
  },
  {
    name: "Wardrobe/Changing room",
    interior: 14,
    x: 256.9047,
    y: -41.6537,
    z: 1002.0234,
    image: "https://assets.open.mp/assets/images/interiors/interior60.png",
    category: "Safe houses",
  },
  {
    name: "The Camel's Toe safehouse",
    interior: 1,
    x: 2216.1282,
    y: -1076.3052,
    z: 1050.4844,
    image: "https://assets.open.mp/assets/images/interiors/interior130.png",
    category: "Safe houses",
  },
  {
    name: "Verdant Bluffs safehouse",
    interior: 8,
    x: 2365.1089,
    y: -1133.0795,
    z: 1050.875,
    image: "https://assets.open.mp/assets/images/interiors/interior134.png",
    category: "Safe houses",
  },
  {
    name: "Willowfield safehouse",
    interior: 11,
    x: 2282.9766,
    y: -1140.2861,
    z: 1050.8984,
    image: "https://assets.open.mp/assets/images/interiors/interior140.png",
    category: "Safe houses",
  },
  {
    name: "Safehouse 1",
    interior: 5,
    x: 2233.6919,
    y: -1112.8107,
    z: 1050.8828,
    image: "https://assets.open.mp/assets/images/interiors/interior67.png",
    category: "Safe houses",
  },
  {
    name: "Safehouse 3",
    interior: 9,
    x: 2319.1272,
    y: -1023.9562,
    z: 1050.2109,
    image: "https://assets.open.mp/assets/images/interiors/interior68.png",
    category: "Safe houses",
  },
  {
    name: "Safehouse 4",
    interior: 10,
    x: 2261.0977,
    y: -1137.8833,
    z: 1050.6328,
    image: "https://assets.open.mp/assets/images/interiors/interior69.png",
    category: "Safe houses",
  },
  {
    name: "Unused safe house",
    interior: 12,
    x: 2323.7063,
    y: -1147.6509,
    z: 1050.7101,
    image: "https://assets.open.mp/assets/images/interiors/interior105.png",
    category: "Safe houses",
  },
  {
    name: "Denise's house",
    interior: 1,
    x: 245.2307,
    y: 304.7632,
    z: 999.1484,
    image: "https://assets.open.mp/assets/images/interiors/interior34.png",
    category: "Girlfriend related",
  },
  {
    name: "Helena's barn",
    interior: 3,
    x: 290.623,
    y: 309.0622,
    z: 999.1484,
    image: "https://assets.open.mp/assets/images/interiors/interior35.png",
    category: "Girlfriend related",
  },
  {
    name: 'Barbara\'s "house"',
    interior: 5,
    x: 322.5014,
    y: 303.6906,
    z: 999.1484,
    image: "https://assets.open.mp/assets/images/interiors/interior36.png",
    category: "Girlfriend related",
  },
  {
    name: "Katie's house",
    interior: 2,
    x: 269.6405,
    y: 305.9512,
    z: 999.1484,
    image: "https://assets.open.mp/assets/images/interiors/interior49.png",
    category: "Girlfriend related",
  },
  {
    name: "Michelle's house",
    interior: 4,
    x: 306.1966,
    y: 307.819,
    z: 1003.3047,
    image: "https://assets.open.mp/assets/images/interiors/interior99.png",
    category: "Girlfriend related",
  },
  {
    name: "Planning Department",
    interior: 3,
    x: 386.5259,
    y: 173.6381,
    z: 1008.3828,
    image: "https://assets.open.mp/assets/images/interiors/interior14.png",
    category: "Departments",
  },
  {
    name: "Los Santos Police Department",
    interior: 6,
    x: 246.6695,
    y: 65.8039,
    z: 1003.6406,
    image: "https://assets.open.mp/assets/images/interiors/interior110.png",
    category: "Departments",
  },
  {
    name: "Las Venturas Police Department",
    interior: 3,
    x: 288.4723,
    y: 170.0647,
    z: 1007.1794,
    image: "https://assets.open.mp/assets/images/interiors/interior15.png",
    category: "Departments",
  },
  {
    name: "San Fierro Police Department",
    interior: 10,
    x: 246.0688,
    y: 108.9703,
    z: 1003.2188,
    image: "https://assets.open.mp/assets/images/interiors/interior27.png",
    category: "Departments",
  },
  {
    name: "Oval Stadium",
    interior: 1,
    x: -1402.6613,
    y: 106.3897,
    z: 1032.2734,
    image: "https://assets.open.mp/assets/images/interiors/interior38.png",
    category: "Stadiums",
  },
  {
    name: "Vice Stadium",
    interior: 16,
    x: -1401.067,
    y: 1265.3706,
    z: 1039.8672,
    image: "https://assets.open.mp/assets/images/interiors/interior117.png",
    category: "Stadiums",
  },
  {
    name: "Blood Bowl Stadium",
    interior: 15,
    x: -1417.8927,
    y: 932.4482,
    z: 1041.5313,
    image: "https://assets.open.mp/assets/images/interiors/interior81.png",
    category: "Stadiums",
  },
  {
    name: "Bike school",
    interior: 3,
    x: 1494.8589,
    y: 1306.48,
    z: 1093.2953,
    image: "https://assets.open.mp/assets/images/interiors/interior115.png",
    category: "Schools",
  },
  {
    name: "Driving school",
    interior: 3,
    x: -2031.1196,
    y: -115.8287,
    z: 1035.1719,
    image: "https://assets.open.mp/assets/images/interiors/interior133.png",
    category: "Schools",
  },
  {
    name: "Ganton Gym",
    interior: 5,
    x: 770.8033,
    y: -0.7033,
    z: 1000.7267,
    image: "https://assets.open.mp/assets/images/interiors/interior1.png",
    category: "GYMs",
  },
  {
    name: "Cobra Gym",
    interior: 6,
    x: 773.8887,
    y: -47.7698,
    z: 1000.5859,
    image: "https://assets.open.mp/assets/images/interiors/interior29.png",
    category: "GYMs",
  },
  {
    name: "Below The Belt Gym",
    interior: 7,
    x: 773.7318,
    y: -74.6957,
    z: 1000.6542,
    image: "https://assets.open.mp/assets/images/interiors/interior109.png",
    category: "GYMs",
  },
  {
    name: "Brothel 1",
    interior: 3,
    x: 974.0177,
    y: -9.5937,
    z: 1001.1484,
    image: "https://assets.open.mp/assets/images/interiors/interior2.png",
    category: "Clubs, Brothels",
  },
  {
    name: "Brothel 2",
    interior: 3,
    x: 961.9308,
    y: -51.9071,
    z: 1001.1172,
    image: "https://assets.open.mp/assets/images/interiors/interior3.png",
    category: "Clubs, Brothels",
  },
  {
    name: "The Big Spread Ranch",
    interior: 3,
    x: 1212.1489,
    y: -28.5388,
    z: 1000.9531,
    image: "https://assets.open.mp/assets/images/interiors/interior6.png",
    category: "Clubs, Brothels",
  },
  {
    name: "The Pig Pen",
    interior: 2,
    x: 1204.668,
    y: -13.5429,
    z: 1000.9219,
    image: "https://assets.open.mp/assets/images/interiors/interior40.png",
    category: "Clubs, Brothels",
  },
  {
    name: "Alhambra",
    interior: 17,
    x: 493.1443,
    y: -24.2607,
    z: 1000.6797,
    image: "https://assets.open.mp/assets/images/interiors/interior64.png",
    category: "Clubs, Brothels",
  },
  {
    name: "Fanny Batter's Whore House",
    interior: 6,
    x: 748.4623,
    y: 1438.2378,
    z: 1102.9531,
    image: "https://assets.open.mp/assets/images/interiors/interior127.png",
    category: "Clubs, Brothels",
  },
  {
    name: "Warehouse 1",
    interior: 18,
    x: 1290.4106,
    y: 1.9512,
    z: 1001.0201,
    image: "https://assets.open.mp/assets/images/interiors/interior7.png",
    category: "Warehouses",
  },
  {
    name: "Warehouse 2",
    interior: 1,
    x: 1412.1472,
    y: -2.2836,
    z: 1000.9241,
    image: "https://assets.open.mp/assets/images/interiors/interior8.png",
    category: "Warehouses",
  },
  {
    name: "Inside Track Betting",
    interior: 3,
    x: 830.6016,
    y: 5.9404,
    z: 1004.1797,
    image: "https://assets.open.mp/assets/images/interiors/interior4.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Blastin' Fools Records",
    interior: 3,
    x: 1037.8276,
    y: 0.397,
    z: 1001.2845,
    image: "https://assets.open.mp/assets/images/interiors/interior5.png",
    category: "Cutscene, Missions",
  },
  {
    name: "B Dup's Apartment",
    interior: 3,
    x: 1527.0468,
    y: -12.0236,
    z: 1002.0971,
    image: "https://assets.open.mp/assets/images/interiors/interior9.png",
    category: "Cutscene, Missions",
  },
  {
    name: "B Dup's Crack Palace",
    interior: 2,
    x: 1523.5098,
    y: -47.8211,
    z: 1002.2699,
    image: "https://assets.open.mp/assets/images/interiors/interior10.png",
    category: "Cutscene, Missions",
  },
  {
    name: "OG Loc's House",
    interior: 3,
    x: 512.9291,
    y: -11.6929,
    z: 1001.5653,
    image: "https://assets.open.mp/assets/images/interiors/interior12.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Ryder's house",
    interior: 2,
    x: 2447.8704,
    y: -1704.4509,
    z: 1013.5078,
    image: "https://assets.open.mp/assets/images/interiors/interior43.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Sweet's House",
    interior: 1,
    x: 2527.0176,
    y: -1679.2076,
    z: 1015.4986,
    image: "https://assets.open.mp/assets/images/interiors/interior44.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Wu-Zi Mu's",
    interior: 1,
    x: -2158.6731,
    y: 642.09,
    z: 1052.375,
    image: "https://assets.open.mp/assets/images/interiors/interior58.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Los Santos Airport",
    interior: 14,
    x: -1864.9434,
    y: 55.7325,
    z: 1055.5276,
    image: "https://assets.open.mp/assets/images/interiors/interior111.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Four Dragons' Janitor's Office",
    interior: 10,
    x: 1893.0731,
    y: 1017.8958,
    z: 31.8828,
    image: "https://assets.open.mp/assets/images/interiors/interior137.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Jefferson Motel",
    interior: 15,
    x: 2217.281,
    y: -1150.5349,
    z: 1025.7969,
    image: "https://assets.open.mp/assets/images/interiors/interior72.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Kickstart Stadium",
    interior: 14,
    x: -1420.4277,
    y: 1616.9221,
    z: 1052.5313,
    image: "https://assets.open.mp/assets/images/interiors/interior63.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Liberty City",
    interior: 1,
    x: -741.8495,
    y: 493.0036,
    z: 1371.9766,
    image: "https://assets.open.mp/assets/images/interiors/interior42.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Francis International Airport",
    interior: 14,
    x: -1813.213,
    y: -58.012,
    z: 1058.9641,
    image: "https://assets.open.mp/assets/images/interiors/interior116.png",
    category: "Cutscene, Missions",
  },
  {
    name: "The Pleasure Domes",
    interior: 3,
    x: -2638.8232,
    y: 1407.3395,
    z: 906.4609,
    image: "https://assets.open.mp/assets/images/interiors/interior54.png",
    category: "Cutscene, Missions",
  },
  {
    name: "RC Battlefield",
    interior: 10,
    x: -1129.8909,
    y: 1057.5424,
    z: 1346.4141,
    image: "https://assets.open.mp/assets/images/interiors/interior45.png",
    category: "Cutscene, Missions",
  },
  {
    name: "San Fierro Garage",
    interior: 1,
    x: -2041.2334,
    y: 178.3969,
    z: 28.8465,
    image: "https://assets.open.mp/assets/images/interiors/interior37.png",
    category: "Cutscene, Missions",
  },
  {
    name: "The Welcome Pump",
    interior: 1,
    x: 681.6216,
    y: -451.8933,
    z: -25.6172,
    image: "https://assets.open.mp/assets/images/interiors/interior74.png",
    category: "Cutscene, Missions",
  },
  {
    name: "8-Track Stadium",
    interior: 7,
    x: -1403.0116,
    y: -250.4526,
    z: 1043.5341,
    image: "https://assets.open.mp/assets/images/interiors/interior39.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Dirtbike Stadium",
    interior: 4,
    x: -1421.5618,
    y: -663.8262,
    z: 1059.5569,
    image: "https://assets.open.mp/assets/images/interiors/interior108.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Crack Den",
    interior: 5,
    x: 322.1117,
    y: 1119.327,
    z: 1083.883,
    image: "https://assets.open.mp/assets/images/interiors/interior145.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Big Smoke's Crack Palace",
    interior: 2,
    x: 2536.5322,
    y: -1294.8425,
    z: 1044.125,
    image: "https://assets.open.mp/assets/images/interiors/interior56.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Zero's RC Shop",
    interior: 6,
    x: -2240.1028,
    y: 136.973,
    z: 1035.4141,
    image: "https://assets.open.mp/assets/images/interiors/interior120.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Sherman Dam",
    interior: 17,
    x: -944.2402,
    y: 1886.1536,
    z: 5.0051,
    image: "https://assets.open.mp/assets/images/interiors/interior70.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Rosenberg's Office",
    interior: 2,
    x: 2182.2017,
    y: 1628.5848,
    z: 1043.8723,
    image: "https://assets.open.mp/assets/images/interiors/interior126.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Secret Valley Diner",
    interior: 6,
    x: 442.1295,
    y: -52.4782,
    z: 999.7167,
    image: "https://assets.open.mp/assets/images/interiors/interior125.png",
    category: "Cutscene, Missions",
  },
  {
    name: "World of Coq",
    interior: 1,
    x: 445.6003,
    y: -6.9823,
    z: 1000.7344,
    image: "https://assets.open.mp/assets/images/interiors/interior31.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Jays Diner",
    interior: 5,
    x: 454.9853,
    y: -107.2548,
    z: 999.4376,
    image: "https://assets.open.mp/assets/images/interiors/interior21.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Madd Dogg's Mansion",
    interior: 5,
    x: 1267.8407,
    y: -776.9587,
    z: 1091.9063,
    image: "https://assets.open.mp/assets/images/interiors/interior55.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Colonel Furhberger's",
    interior: 8,
    x: 2807.3604,
    y: -1171.7048,
    z: 1025.5703,
    image: "https://assets.open.mp/assets/images/interiors/interior128.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Burning Desire Building",
    interior: 5,
    x: 2350.1597,
    y: -1181.0658,
    z: 1027.9766,
    image: "https://assets.open.mp/assets/images/interiors/interior57.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Atrium",
    interior: 18,
    x: 1727.2853,
    y: -1642.9451,
    z: 20.2254,
    image: "https://assets.open.mp/assets/images/interiors/interior65.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Sindacco Abatoir",
    interior: 1,
    x: 963.0586,
    y: 2159.7563,
    z: 1011.0303,
    image: "https://assets.open.mp/assets/images/interiors/interior101.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Jet Interior",
    interior: 1,
    x: 1.5491,
    y: 23.3183,
    z: 1199.5938,
    image: "https://assets.open.mp/assets/images/interiors/interior73.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Andromada",
    interior: 9,
    x: 315.4544,
    y: 976.5972,
    z: 1960.8511,
    image: "https://assets.open.mp/assets/images/interiors/interior136.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Palomino Bank",
    interior: 0,
    x: 2306.3826,
    y: -15.2365,
    z: 26.7496,
    image: "https://assets.open.mp/assets/images/interiors/interior83.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Dillimore Gas Station",
    interior: 0,
    x: 663.0588,
    y: -573.6274,
    z: 16.3359,
    image: "https://assets.open.mp/assets/images/interiors/interior85.png",
    category: "Cutscene, Missions",
  },
  {
    name: "Random House",
    interior: 2,
    x: 2236.6997,
    y: -1078.9478,
    z: 1049.0234,
    image: "https://assets.open.mp/assets/images/interiors/interior132.png",
    category: "Non-categorized",
  },
  {
    name: "Budget Inn Motel Room",
    interior: 12,
    x: 446.3247,
    y: 509.9662,
    z: 1001.4195,
    image: "https://assets.open.mp/assets/images/interiors/interior82.png",
    category: "Non-categorized",
  },
];

export type InteriorTranslation = { name?: string };

export const INTERIOR_TRANSLATIONS: Record<string, Record<string, InteriorTranslation>> = {
  "zh-CN": {
    "24/7 1": {
      "name": "24/7 1"
    },
    "24/7 2": {
      "name": "24/7 2"
    },
    "24/7 3": {
      "name": "24/7 3"
    },
    "24/7 4": {
      "name": "24/7 4"
    },
    "24/7 5": {
      "name": "24/7 5"
    },
    "24/7 6": {
      "name": "24/7 6"
    },
    "Loco Low Co.": {
      "name": "Loco Low Co."
    },
    "Wheel Arch Angels": {
      "name": "Wheel Arch Angels"
    },
    "TransFender": {
      "name": "TransFender"
    },
    "The Four Dragons": {
      "name": "四龙赌场"
    },
    "Casino (Redsands West)": {
      "name": "红砂西区赌场"
    },
    "Caligula's Casino": {
      "name": "卡利古拉赌场"
    },
    "Caligula's Roof": {
      "name": "卡利古拉屋顶"
    },
    "Victim": {
      "name": "受害者服饰"
    },
    "Sub Urban": {
      "name": "地下都市"
    },
    "Zip": {
      "name": "拉链快销"
    },
    "Didier Sachs": {
      "name": "迪迪尔·萨克斯"
    },
    "Binco": {
      "name": "缤购服饰"
    },
    "Pro-Laps": {
      "name": "运动专家"
    },
    "Well Stacked Pizza": {
      "name": "料真多披萨"
    },
    "Rusty Brown's Donuts": {
      "name": "罗斯蒂·布朗的甜甜圈工坊"
    },
    "Burger Shot": {
      "name": "吃得饱汉堡"
    },
    "Cluckin' Bell": {
      "name": "当当钟"
    },
    "Ten Green Bottles": {
      "name": "十个绿瓶子"
    },
    "Lil' Probe Inn": {
      "name": "李尔探针小馆"
    },
    "Barber shop 1": {
      "name": "理发店 1"
    },
    "Barber shop 2": {
      "name": "理发店 2"
    },
    "Barber shop 3": {
      "name": "理发店 3"
    },
    "Tattoo parlor": {
      "name": "纹身沙龙"
    },
    "Sex shop": {
      "name": "成人商店"
    },
    "Burglary house 1": {
      "name": "盗窃房屋 1"
    },
    "Burglary house 2": {
      "name": "盗窃房屋 2"
    },
    "Burglary house 3": {
      "name": "盗窃房屋 3"
    },
    "Burglary house 4": {
      "name": "盗窃房屋 4"
    },
    "Burglary house 5": {
      "name": "盗窃房屋 5"
    },
    "Burglary house 6": {
      "name": "盗窃房屋 6"
    },
    "Burglary house 7": {
      "name": "盗窃房屋 7"
    },
    "Burglary house 8": {
      "name": "盗窃房屋 8"
    },
    "Burglary house 9": {
      "name": "盗窃房屋 9"
    },
    "Burglary house 10": {
      "name": "盗窃房屋 10"
    },
    "Burglary house 11": {
      "name": "盗窃房屋 11"
    },
    "Burglary house 12": {
      "name": "盗窃房屋 12"
    },
    "Burglary house 13": {
      "name": "盗窃房屋 13"
    },
    "Burglary house 14": {
      "name": "盗窃房屋 14"
    },
    "Burglary house 15": {
      "name": "盗窃房屋 15"
    },
    "Burglary house 16": {
      "name": "盗窃房屋 16"
    },
    "Burglary house 17": {
      "name": "盗窃房屋 17"
    },
    "Burglary house 18": {
      "name": "盗窃房屋 18"
    },
    "Burglary house 19": {
      "name": "盗窃房屋 19"
    },
    "Ammu-nation 1": {
      "name": "武器商店 1"
    },
    "Ammu-nation 2": {
      "name": "武器商店 2"
    },
    "Ammu-nation 3": {
      "name": "武器商店 3"
    },
    "Ammu-nation 4": {
      "name": "武器商店 4"
    },
    "Ammu-nation 5": {
      "name": "武器商店 5"
    },
    "The Johnson house": {
      "name": "约翰逊的房子"
    },
    "Angel Pine trailer": {
      "name": "天使松拖车屋"
    },
    "Abandoned AC tower": {
      "name": "废弃空调塔"
    },
    "Wardrobe/Changing room": {
      "name": "衣帽间/更衣室"
    },
    "The Camel's Toe safehouse": {
      "name": "骆驼趾安全屋"
    },
    "Verdant Bluffs safehouse": {
      "name": "青翠崖安全屋"
    },
    "Willowfield safehouse": {
      "name": "柳田安全屋"
    },
    "Safehouse 1": {
      "name": "安全屋 1"
    },
    "Safehouse 3": {
      "name": "安全屋 3"
    },
    "Safehouse 4": {
      "name": "安全屋 4"
    },
    "Unused safe house": {
      "name": "未使用安全屋"
    },
    "Denise's house": {
      "name": "丹妮丝的房子"
    },
    "Helena's barn": {
      "name": "海伦娜的谷仓"
    },
    "Barbara\\": {
      "name": "芭芭拉的\"房子\""
    },
    "Katie's house": {
      "name": "凯蒂的房子"
    },
    "Michelle's house": {
      "name": "米歇尔的房子"
    },
    "Planning Department": {
      "name": "规划局"
    },
    "Los Santos Police Department": {
      "name": "洛圣都警局"
    },
    "Las Venturas Police Department": {
      "name": "拉斯云祖华警局"
    },
    "San Fierro Police Department": {
      "name": "圣费耶罗警局"
    },
    "Oval Stadium": {
      "name": "椭圆体育场"
    },
    "Vice Stadium": {
      "name": "罪恶都市体育场"
    },
    "Blood Bowl Stadium": {
      "name": "血腥碗体育场"
    },
    "Bike school": {
      "name": "摩托车驾校"
    },
    "Driving school": {
      "name": "汽车驾校"
    },
    "Ganton Gym": {
      "name": "甘顿健身房"
    },
    "Cobra Gym": {
      "name": "眼镜蛇健身房"
    },
    "Below The Belt Gym": {
      "name": "腰带之下健身房"
    },
    "Brothel 1": {
      "name": "妓院 1"
    },
    "Brothel 2": {
      "name": "妓院 2"
    },
    "The Big Spread Ranch": {
      "name": "大牧场"
    },
    "The Pig Pen": {
      "name": "猪圈夜总会"
    },
    "Alhambra": {
      "name": "舞厅俱乐部"
    },
    "Fanny Batter's Whore House": {
      "name": "范妮妓院"
    },
    "Warehouse 1": {
      "name": "仓库 1"
    },
    "Warehouse 2": {
      "name": "仓库 2"
    },
    "Inside Track Betting": {
      "name": "室内赛道投注站"
    },
    "Blastin' Fools Records": {
      "name": "爆蠢唱片行"
    },
    "B Dup's Apartment": {
      "name": "B 杜普公寓"
    },
    "B Dup's Crack Palace": {
      "name": "B 杜普毒窝"
    },
    "OG Loc's House": {
      "name": "OG 洛克住宅"
    },
    "Ryder's house": {
      "name": "莱德尔住宅"
    },
    "Sweet's House": {
      "name": "斯威特住宅"
    },
    "Wu-Zi Mu's": {
      "name": "吴子穆场所"
    },
    "Los Santos Airport": {
      "name": "洛圣都机场"
    },
    "Four Dragons' Janitor's Office": {
      "name": "四龙赌场管理室"
    },
    "Jefferson Motel": {
      "name": "杰斐逊汽车旅馆"
    },
    "Kickstart Stadium": {
      "name": "极速启动体育馆"
    },
    "Liberty City": {
      "name": "自由城"
    },
    "Francis International Airport": {
      "name": "弗朗西斯国际机场"
    },
    "The Pleasure Domes": {
      "name": "欢乐穹顶"
    },
    "RC Battlefield": {
      "name": "RC 战场"
    },
    "San Fierro Garage": {
      "name": "圣费耶罗车库"
    },
    "The Welcome Pump": {
      "name": "欢迎加油站"
    },
    "8-Track Stadium": {
      "name": "8 字赛道体育馆"
    },
    "Dirtbike Stadium": {
      "name": "越野摩托体育馆"
    },
    "Crack Den": {
      "name": "毒品屋"
    },
    "Big Smoke's Crack Palace": {
      "name": "大斯莫克毒窝"
    },
    "Zero's RC Shop": {
      "name": "零点遥控车店"
    },
    "Sherman Dam": {
      "name": "谢尔曼大坝"
    },
    "Rosenberg's Office": {
      "name": "罗森伯格办公室"
    },
    "Secret Valley Diner": {
      "name": "秘密山谷餐厅"
    },
    "World of Coq": {
      "name": "世界公鸡餐厅"
    },
    "Jays Diner": {
      "name": "杰氏餐厅"
    },
    "Madd Dogg's Mansion": {
      "name": "疯狗多克豪宅"
    },
    "Colonel Furhberger's": {
      "name": "弗尔伯格上校官邸"
    },
    "Burning Desire Building": {
      "name": "燃烧欲望大厦"
    },
    "Atrium": {
      "name": "中庭"
    },
    "Sindacco Abatoir": {
      "name": "辛达科屠宰场"
    },
    "Jet Interior": {
      "name": "喷气机内部"
    },
    "Andromada": {
      "name": "安德罗玛达号"
    },
    "Palomino Bank": {
      "name": "帕洛米诺银行"
    },
    "Dillimore Gas Station": {
      "name": "迪利磨坊加油站"
    },
    "Random House": {
      "name": "随机房屋"
    },
    "Budget Inn Motel Room": {
      "name": "经济旅馆房间"
    }
  }
};

export const INTERIOR_CATEGORY_TRANSLATIONS: Record<string, Record<string, string>> = {
  "zh-CN": {
    "24/7's": "便利店（24/7）",
    "Modding shops": "改装店",
    "Casinos": "赌场",
    "Clothing Shops": "服装店",
    "Restaurants, bars": "餐厅与酒吧",
    "Barber, tattoo, sex shops": "特殊商店",
    "Burglary houses": "盗窃任务房屋",
    "Ammunations": "武器商店",
    "Safe houses": "安全屋",
    "Girlfriend related": "女友相关场景",
    "Departments": "政府机构",
    "Stadiums": "体育场馆",
    "Schools": "学校",
    "GYMs": "健身房",
    "Clubs, Brothels": "夜总会与妓院",
    "Warehouses": "仓库",
    "Cutscene, Missions": "过场动画与任务场景",
    "Non-categorized": "未分类场景"
  },
  "pt-BR": {
    "24/7's": "24 horas por dia, 7 dias por semana",
    "Modding shops": "Lojas de mods",
    "Casinos": "Cassinos",
    "Clothing Shops": "Lojas de roupas",
    "Restaurants, bars": "Restaurantes, bares",
    "Barber, tattoo, sex shops": "Barbeiro, tatuagem, sexshops",
    "Burglary houses": "Assalto a casas",
    "Ammunations": "Munições",
    "Safe houses": "Casas seguras",
    "Girlfriend related": "Relacionado a namorada",
    "Departments": "Departamentos",
    "Stadiums": "Estádios",
    "Schools": "Escolas",
    "GYMs": "GYMs",
    "Clubs, Brothels": "Clubes, bordéis",
    "Warehouses": "Armazéns",
    "Cutscene, Missions": "Cena, Missões",
    "Non-categorized": "Não categorizado"
  },
};
