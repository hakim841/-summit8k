export type Peak = {
  name: string;
  height: number;
  country: string;
  range: string;
  firstAscent: string;
  firstAscentDate: string;
  firstAscentTeam: string;
  coordinates: string;
  prominence: number;
  normalRoute: string;
  character: string;
  description: string;
  image: string;
};

export const peaks: Peak[] = [
  {
    name: "Mount Everest",
    height: 8849,
    country: "Nepal / China",
    range: "Khumbu Himal",
    firstAscent: "1953",
    firstAscentDate: "29 May 1953",
    firstAscentTeam: "Edmund Hillary & Tenzing Norgay",
    coordinates: "27°59′18″N 86°55′33″E",
    prominence: 8848,
    normalRoute: "South Col — Southeast Ridge",
    character: "High-altitude glacier and mixed climbing",
    description:
      "The highest mountain on Earth. Everest rises above the Khumbu region of Nepal and the Tibetan Plateau, combining enormous altitude with glaciated terrain and severe high-altitude conditions.",
    image:
      "https://images.pexels.com/photos/5199309/pexels-photo-5199309.jpeg",
  },

  {
    name: "K2",
    height: 8611,
    country: "Pakistan / China",
    range: "Baltoro Muztagh",
    firstAscent: "1954",
    firstAscentDate: "31 July 1954",
    firstAscentTeam: "Achille Compagnoni & Lino Lacedelli",
    coordinates: "35°52′51″N 76°30′48″E",
    prominence: 4017,
    normalRoute: "Abruzzi Spur",
    character: "Steep technical rock, snow and ice climbing",
    description:
      "The second-highest mountain on Earth and one of the most technically demanding 8000ers. K2 rises dramatically from the Karakoram and is famous for steep terrain, exposure and rapidly changing weather.",
    image:
      "https://images.pexels.com/photos/14631838/pexels-photo-14631838.jpeg",
  },

  {
    name: "Kangchenjunga",
    height: 8586,
    country: "Nepal / India",
    range: "Kangchenjunga Himal",
    firstAscent: "1955",
    firstAscentDate: "25 May 1955",
    firstAscentTeam: "George Band & Joe Brown",
    coordinates: "27°42′09″N 88°08′54″E",
    prominence: 3922,
    normalRoute: "Southwest Face / Yalung Glacier approaches",
    character: "Large-scale glacier and mixed climbing",
    description:
      "The third-highest mountain in the world, Kangchenjunga dominates the eastern Himalaya. Its huge glaciers, complex ridges and remote setting make it one of the most imposing 8000ers.",
    image:
      "https://images.pexels.com/photos/8366900/pexels-photo-8366900.jpeg",
  },

  {
    name: "Lhotse",
    height: 8516,
    country: "Nepal / China",
    range: "Khumbu Himal",
    firstAscent: "1956",
    firstAscentDate: "18 May 1956",
    firstAscentTeam: "Fritz Luchsinger & Ernst Reiss",
    coordinates: "27°57′42″N 86°56′00″E",
    prominence: 610,
    normalRoute: "Lhotse Face — Lhotse Couloir",
    character: "Steep high-altitude ice climbing",
    description:
      "Lhotse shares the upper Everest massif but has a very different character. Its enormous Lhotse Face leads toward a steep and exposed summit section.",
    image:
      "https://images.pexels.com/photos/4381227/pexels-photo-4381227.jpeg",
  },

  {
    name: "Makalu",
    height: 8485,
    country: "Nepal / China",
    range: "Barun Himal",
    firstAscent: "1955",
    firstAscentDate: "15 May 1955",
    firstAscentTeam: "Jean Couzy & Lionel Terray",
    coordinates: "27°53′24″N 87°05′18″E",
    prominence: 2378,
    normalRoute: "Northwest Ridge",
    character: "Steep rock, snow and ice climbing",
    description:
      "A spectacular pyramid-shaped 8000er east of Everest. Makalu is known for its sharp ridges, steep faces and technical climbing above extreme altitude.",
    image:
      "https://images.pexels.com/photos/23022532/pexels-photo-23022532.jpeg",
  },

  {
    name: "Cho Oyu",
    height: 8188,
    country: "Nepal / China",
    range: "Khumbu Himal",
    firstAscent: "1954",
    firstAscentDate: "19 October 1954",
    firstAscentTeam:
      "Herbert Tichy, Josef Jöchler & Pasang Dawa Lama",
    coordinates: "28°05′39″N 86°39′39″E",
    prominence: 2340,
    normalRoute: "Northwest Face / Northwest Ridge",
    character: "Glacier and snow climbing",
    description:
      "Cho Oyu is the sixth-highest mountain on Earth. Compared with several other 8000ers its normal route is generally less technical, but the altitude and glaciated environment remain extremely demanding.",
    image:
      "https://images.pexels.com/photos/11932122/pexels-photo-11932122.jpeg",
  },

  {
    name: "Dhaulagiri I",
    height: 8167,
    country: "Nepal",
    range: "Dhaulagiri Himal",
    firstAscent: "1960",
    firstAscentDate: "13 May 1960",
    firstAscentTeam:
      "Kurt Diemberger, Peter Diener, Ernst Forrer, Albin Schelbert, Nawang Dorje & Nima Dorje",
    coordinates: "28°41′48″N 83°29′35″E",
    prominence: 3357,
    normalRoute: "Northeast Ridge",
    character: "Glacier, snow and mixed climbing",
    description:
      "Dhaulagiri I rises dramatically above the Kali Gandaki valley. Its huge faces, glaciers and exposed ridges give it a distinctly wild character among the Himalayan giants.",
    image:
      "https://images.pexels.com/photos/29974369/pexels-photo-29974369.jpeg",
  },

  {
    name: "Manaslu",
    height: 8163,
    country: "Nepal",
    range: "Mansiri Himal",
    firstAscent: "1956",
    firstAscentDate: "9 May 1956",
    firstAscentTeam: "Toshio Imanishi & Gyalzen Norbu",
    coordinates: "28°32′58″N 84°33′43″E",
    prominence: 3092,
    normalRoute: "Northeast Face / Northeast Ridge",
    character: "Glacier and high-altitude mixed climbing",
    description:
      "Manaslu is the eighth-highest mountain on Earth and one of the defining peaks of central Nepal. Its long glaciers and broad summit massif create a demanding high-altitude environment.",
    image:
      "https://images.pexels.com/photos/14580867/pexels-photo-14580867.jpeg",
  },

  {
    name: "Nanga Parbat",
    height: 8126,
    country: "Pakistan",
    range: "Nanga Parbat Himalaya",
    firstAscent: "1953",
    firstAscentDate: "3 July 1953",
    firstAscentTeam: "Hermann Buhl",
    coordinates: "35°14′15″N 74°35′21″E",
    prominence: 4608,
    normalRoute: "Kinshoffer Route",
    character: "Large-scale rock, snow, ice and mixed climbing",
    description:
      "Nanga Parbat is one of the great isolated giants of the Himalaya. Its enormous relief and dramatic faces make it one of the most visually imposing mountains on Earth.",
    image:
      "https://images.pexels.com/photos/29401243/pexels-photo-29401243.jpeg",
  },

  {
    name: "Annapurna I",
    height: 8091,
    country: "Nepal",
    range: "Annapurna Himal",
    firstAscent: "1950",
    firstAscentDate: "3 June 1950",
    firstAscentTeam: "Maurice Herzog & Louis Lachenal",
    coordinates: "28°35′45″N 84°33′42″E",
    prominence: 2984,
    normalRoute: "North Face",
    character: "Steep technical snow, ice and avalanche terrain",
    description:
      "Annapurna I was the first 8000-meter mountain ever climbed. Its enormous south face and complex high-altitude terrain have made it one of the most serious mountains in the Himalaya.",
    image:
      "https://images.pexels.com/photos/14729713/pexels-photo-14729713.jpeg",
  },

  {
    name: "Gasherbrum I",
    height: 8080,
    country: "Pakistan / China",
    range: "Gasherbrum Massif",
    firstAscent: "1958",
    firstAscentDate: "5 July 1958",
    firstAscentTeam: "Andrew Kauffman & Peter Schoening",
    coordinates: "35°43′28″N 76°41′47″E",
    prominence: 2155,
    normalRoute: "Northwest Route",
    character: "Technical glacier, snow and mixed climbing",
    description:
      "Gasherbrum I, also known as Hidden Peak, is one of the major giants of the Karakoram. Its remote setting and steep upper mountain make it a serious expedition objective.",
    image:
      "https://images.pexels.com/photos/15964349/pexels-photo-15964349.jpeg",
  },

  {
    name: "Broad Peak",
    height: 8051,
    country: "Pakistan / China",
    range: "Gasherbrum Massif",
    firstAscent: "1957",
    firstAscentDate: "9 June 1957",
    firstAscentTeam:
      "Hermann Buhl, Kurt Diemberger, Marcus Schmuck & Fritz Wintersteller",
    coordinates: "35°48′42″N 76°34′00″E",
    prominence: 1701,
    normalRoute: "West Spur / West Ridge",
    character: "Glacier and snow climbing",
    description:
      "Broad Peak rises above the Baltoro Glacier in the Karakoram. Its broad summit ridge gives the mountain its name and creates a distinctive high-altitude skyline.",
    image:
      "https://images.pexels.com/photos/26764493/pexels-photo-26764493.jpeg",
  },

  {
    name: "Gasherbrum II",
    height: 8035,
    country: "Pakistan / China",
    range: "Gasherbrum Massif",
    firstAscent: "1956",
    firstAscentDate: "7 July 1956",
    firstAscentTeam:
      "Fritz Moravec, Josef Larch & Hans Willenpart",
    coordinates: "35°45′30″N 76°39′12″E",
    prominence: 1524,
    normalRoute: "Southwest Ridge",
    character: "Glacier and snow climbing",
    description:
      "Gasherbrum II is one of the great peaks of the Karakoram. Its relatively straightforward normal route compared with some neighbouring giants still demands excellent acclimatization and high-altitude skills.",
    image:
      "https://images.pexels.com/photos/6274920/pexels-photo-6274920.jpeg",
  },

  {
    name: "Shishapangma",
    height: 8027,
    country: "China",
    range: "Jugal Himal",
    firstAscent: "1964",
    firstAscentDate: "2 May 1964",
    firstAscentTeam:
      "Chinese expedition team",
    coordinates: "28°21′12″N 85°46′43″E",
    prominence: 2897,
    normalRoute: "Northwest Ridge",
    character: "High-altitude snow and mixed climbing",
    description:
      "Shishapangma is the lowest of the fourteen 8000ers and the only one located entirely within Tibet. Its broad summit massif and remote setting give it a distinctive character.",
    image:
      "https://images.pexels.com/photos/19852530/pexels-photo-19852530.jpeg",
  },
];