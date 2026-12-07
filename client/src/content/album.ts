// The full photo album: everything from the Japan folder on Google Drive that made the cut,
// grouped by trip. Photos with other people's faces were left out on purpose.
// Image files and sizes come from `npm run album` (see scripts/build-album.mjs); the curated
// prints from the Photography page are folded in too.
import data from './album.data.json';
import { gallery } from './gallery';

type T = { vi: string; en: string };

export type TripId =
  | 'kamikochi'
  | 'tateyama'
  | 'kawaguchi'
  | 'hakone'
  | 'nikko'
  | 'edo'
  | 'tokyo'
  | 'omuro'
  | 'yokohama';

export const trips: { id: TripId; date: string; name: T }[] = [
  { id: 'hakone', date: '2026-10', name: { vi: 'Hakone', en: 'Hakone' } },
  { id: 'nikko', date: '2026-10', name: { vi: 'Nikko', en: 'Nikko' } },
  { id: 'tateyama', date: '2026-10', name: { vi: 'Tateyama', en: 'Tateyama' } },
  { id: 'kawaguchi', date: '2026-10', name: { vi: 'Hồ Kawaguchi & Phú Sĩ', en: 'Lake Kawaguchi & Fuji' } },
  { id: 'edo', date: '2026-09', name: { vi: 'Bảo tàng Edo-Tokyo', en: 'Edo-Tokyo Museum' } },
  { id: 'kamikochi', date: '2026-09', name: { vi: 'Kamikochi', en: 'Kamikochi' } },
  { id: 'tokyo', date: '2026-08', name: { vi: 'Tokyo', en: 'Tokyo' } },
  { id: 'yokohama', date: '2026-10', name: { vi: 'Yokohama', en: 'Yokohama' } },
  { id: 'omuro', date: '2026-08', name: { vi: 'Núi Omuro & Izu', en: 'Mt. Omuro & Izu' } },
];

export type AlbumPhoto = {
  id: string;
  trip: TripId;
  small: string; // path under public/
  large: string; // the photo viewer
  hires?: string; // only fetched when the viewer is zoomed in
  smallW: number;
  largeW: number;
  thumbs: [string, number][]; // grid sizes for srcset: [path, width]
  aspect: number; // width / height
  color: string; // placeholder colour while loading
  title: T;
};

const titles: Record<string, T> = {
  // Kamikochi
  'lake-town': { vi: 'Buổi sáng ở Kamikochi', en: 'Morning in Kamikochi' },
  'taisho-pond': { vi: 'Ao Taisho', en: 'Taisho Pond' },
  'azusa-river-mist': { vi: 'Sương trên sông Azusa', en: 'Mist on the Azusa River' },
  'hotaka-bridge': { vi: 'Cầu nhìn về dãy Hotaka', en: 'A bridge facing the Hotaka range' },
  'kappa-bridge': { vi: 'Cầu Kappa', en: 'Kappa Bridge' },
  'turquoise-pond': { vi: 'Mặt ao xanh ngọc', en: 'A turquoise pond' },
  'myojin-pier': { vi: 'Bến thuyền ao Myojin', en: 'The pier at Myojin Pond' },
  'myojin-prayer': { vi: 'Lời cầu nguyện ở đền Hotaka', en: 'Prayers at Hotaka Shrine' },
  'hotaka-shrine-posts': { vi: 'Đền Hotaka', en: 'Hotaka Shrine' },
  'snow-monkeys': { vi: 'Bầy khỉ ven sông', en: 'Monkeys by the river' },
  // Tateyama
  'jigokudani-steam': { vi: 'Hơi nóng bốc lên ở Jigokudani', en: 'Steam rising at Jigokudani' },
  'ridge-silhouettes': { vi: 'Những dáng người trên sườn núi', en: 'Figures on the ridge' },
  'toyama-city-lights': { vi: 'Đèn thành phố Toyama nhìn từ núi', en: 'Toyama’s lights from the mountain' },
  'dusk-cheer': { vi: 'Chào hoàng hôn', en: 'Cheering the sunset' },
  'raicho-campsite': { vi: 'Bãi lều Raichozawa', en: 'Raichozawa campsite' },
  'tent-village-night': { vi: 'Làng lều lúc nửa đêm', en: 'A tent village at midnight' },
  'tents-under-stars': { vi: 'Lều dưới trời sao', en: 'Tents under the stars' },
  'afterglow-silhouette': { vi: 'Ánh hồng sau hoàng hôn', en: 'Afterglow' },
  'blue-hour-silhouette': { vi: 'Giờ xanh', en: 'Blue hour' },
  'open-arms-dusk': { vi: 'Dang tay đón gió', en: 'Arms open to the wind' },
  // Kawaguchi
  'lake-town-street': { vi: 'Con phố ven hồ', en: 'A lakeside street' },
  'swan-boat': { vi: 'Thuyền thiên nga và thuyền buồm', en: 'A swan boat and a sailing ship' },
  'maple-sky': { vi: 'Lá phong đầu thu', en: 'Early autumn maple' },
  'cosmos-bee': { vi: 'Ong trên hoa cúc vàng', en: 'A bee on a cosmos' },
  'pink-cosmos': { vi: 'Cúc hồng', en: 'Pink cosmos' },
  'fuji-pink-muhly': { vi: 'Phú Sĩ và cỏ hồng', en: 'Fuji over pink muhly' },
  'fuji-blue-sky': { vi: 'Phú Sĩ giữa trời xanh', en: 'Fuji in a blue sky' },
  'fuji-cloud-belt': { vi: 'Phú Sĩ thắt đai mây', en: 'Fuji wearing a belt of cloud' },
  'fuji-pier-kite': { vi: 'Cánh diều hâu trước Phú Sĩ', en: 'A kite bird before Fuji' },
  'lakeside-rest': { vi: 'Ngồi ngắm núi', en: 'Sitting with the mountain' },
  // Edo-Tokyo
  'peacock-doors': { vi: 'Cửa lùa vẽ chim công', en: 'Peacock sliding doors' },
  'bonnet-bus': { vi: 'Chiếc xe buýt cũ', en: 'An old bonnet bus' },
  'green-path': { vi: 'Lối đi xanh mát', en: 'A green path' },
  'old-gate': { vi: 'Cổng gỗ xưa', en: 'An old wooden gate' },
  'lantern-corridor': { vi: 'Hành lang và khung cửa sáng', en: 'A corridor to the light' },
  'wind-chimes': { vi: 'Chuông gió Edo', en: 'Edo wind chimes' },
  'iron-kettle': { vi: 'Ấm sắt bên bếp lửa', en: 'An iron kettle over the hearth' },
  'teahouse-sign': { vi: 'Tấm biển trà thất', en: 'A teahouse sign' },
  'shrine-shelf': { vi: 'Bàn thờ thần trong nhà', en: 'A household shrine' },
  // Tokyo
  'ginkgo-avenue': { vi: 'Hàng bạch quả mùa hạ', en: 'A ginkgo avenue in summer' },
  'summer-lawn': { vi: 'Bãi cỏ ngày hè', en: 'A summer lawn' },
  'quiet-stream': { vi: 'Dòng suối giữa phố', en: 'A quiet stream in the city' },
  'kochia-field': { vi: 'Đồi cỏ kochia', en: 'Kochia field' },
  'cosmos-sky': { vi: 'Cúc vàng và trời rộng', en: 'Cosmos under a wide sky' },
  'vermilion-bridge': { vi: 'Cây cầu đỏ son', en: 'A vermilion bridge' },
  // Hakone
  'hakone-yumoto-river': { vi: 'Cây cầu đỏ ở Hakone-Yumoto', en: 'A red bridge in Hakone-Yumoto' },
  'pirate-ship': { vi: 'Tàu hải tặc trên hồ Ashi', en: 'The pirate ship on Lake Ashi' },
  'ship-fuji-torii': { vi: 'Tàu, cổng torii và Phú Sĩ', en: 'Ship, torii and Fuji' },
  'rowboats-fuji': { vi: 'Thuyền nhỏ dưới chân Phú Sĩ', en: 'Rowboats below Fuji' },
  'lake-ashi-hill': { vi: 'Hồ Ashi nhìn từ trên đồi', en: 'Lake Ashi from the hill' },
  'cedar-avenue': { vi: 'Con đường tuyết tùng cổ', en: 'The old cedar avenue' },
  'sengokuhara-grass': { vi: 'Đồi cỏ lau Sengokuhara', en: 'Sengokuhara pampas grass' },
  'sengokuhara-hill': { vi: 'Sengokuhara lúc chiều', en: 'Sengokuhara in the afternoon' },
  // Kawaguchi (more)
  'lucky-cat-shop': { vi: 'Mèo vẫy tay trước quán', en: 'A lucky cat by the shop' },
  'lake-cruise': { vi: 'Thuyền dạo hồ Kawaguchi', en: 'A cruise on Lake Kawaguchi' },
  butterfly: { vi: 'Bướm trên hoa cúc', en: 'A butterfly on the daisies' },
  'fuji-pampas': { vi: 'Phú Sĩ và bông lau', en: 'Fuji and pampas plumes' },
  'fuji-island': { vi: 'Phú Sĩ sau tán lá', en: 'Fuji through the leaves' },
  'fuji-clouds-lake': { vi: 'Mây ôm Phú Sĩ', en: 'Clouds wrapping Fuji' },
  // Nikko
  'toshogu-gate': { vi: 'Cổng đền ở Nikko', en: 'A shrine gate in Nikko' },
  'temple-roof': { vi: 'Mái đền giữa rừng tuyết tùng', en: 'A shrine roof among cedars' },
  'maple-temple': { vi: 'Lá phong và mái đỏ', en: 'Maple and a red roof' },
  'golden-maple': { vi: 'Tán phong vàng', en: 'Golden maple' },
  'red-maple': { vi: 'Cây phong đỏ rực', en: 'A blazing red maple' },
  'autumn-slope': { vi: 'Sườn núi vào thu', en: 'A slope turning to autumn' },
  waterfall: { vi: 'Thác nước giữa rừng thu', en: 'A waterfall in the autumn woods' },
  'ryuzu-falls': { vi: 'Thác Ryuzu', en: 'Ryuzu Falls' },
  'maple-blue': { vi: 'Phong đỏ trên nền trời xanh', en: 'Red maple, blue sky' },
  'chuzenji-lake': { vi: 'Hồ Chuzenji', en: 'Lake Chuzenji' },
  'larch-forest': { vi: 'Rừng thông rụng lá', en: 'A larch forest' },
  'senjogahara-marsh': { vi: 'Đồng cỏ Senjogahara', en: 'Senjogahara marsh' },
  // Omuro & Izu
  'jogasaki-coast': { vi: 'Bờ đá Jogasaki', en: 'The Jogasaki coast' },
  'omuro-hills': { vi: 'Đồi xanh nhìn ra biển', en: 'Green hills above the sea' },
  // Tateyama (more)
  'maple-crown': { vi: 'Ngọn phong cam', en: 'An orange maple crown' },
  'kurobe-lake-blue': { vi: 'Hồ Kurobe xanh ngọc', en: 'The jade Kurobe lake' },
  'kurobe-dam': { vi: 'Đập Kurobe', en: 'Kurobe Dam' },
  'alpine-peak': { vi: 'Đỉnh núi Alps', en: 'An Alpine peak' },
  'murodo-plateau': { vi: 'Cao nguyên Murodo', en: 'Murodo plateau' },
  'hut-golden-hour': { vi: 'Nhà nghỉ núi lúc nắng vàng', en: 'A mountain hut at golden hour' },
  'jigokudani-valley': { vi: 'Thung lũng Jigokudani', en: 'Jigokudani valley' },
  'red-peaks-mist': { vi: 'Núi đỏ trong sương', en: 'Red peaks in the mist' },
  'hotel-red-slopes': { vi: 'Khách sạn dưới sườn núi đỏ', en: 'A hotel below red slopes' },
  'sea-of-clouds-night': { vi: 'Biển mây lúc nửa đêm', en: 'A sea of clouds at midnight' },
  'red-ridge': { vi: 'Sườn núi nhuộm đỏ', en: 'A ridge dyed red' },
  'tents-valley': { vi: 'Thung lũng lều trại', en: 'A valley of tents' },
  // Added from the full-size originals
  'edo-red-room': { vi: 'Căn phòng tường đỏ', en: 'A room with red walls' },
  'edo-red-roof-house': { vi: 'Ngôi nhà mái đỏ kiểu Tây', en: 'A red-roofed Western house' },
  'edo-thatched-eaves': { vi: 'Mái tranh và hàng cây', en: 'Thatched eaves and trees' },
  'edo-grand-house': { vi: 'Ngôi nhà lớn kiểu Nhật', en: 'A grand Japanese house' },
  'edo-veranda-garden': { vi: 'Khu vườn nhìn từ hiên', en: 'The garden from the veranda' },
  'edo-open-room': { vi: 'Căn phòng mở ra khu vườn', en: 'A room open to the garden' },
  'edo-old-shop': { vi: 'Tiệm buôn bằng gỗ', en: 'A wooden merchant shop' },
  'edo-kimono-cloth': { vi: 'Vải kimono', en: 'Kimono cloth' },
  'edo-corner-shop': { vi: 'Tiệm góc phố', en: 'A corner shop' },
  'suwa-lake': { vi: 'Hồ Suwa trên đường đi', en: 'Lake Suwa on the way' },
  'white-wildflower': { vi: 'Hoa dại trắng', en: 'A white wildflower' },
  'taisho-pond-reflection': { vi: 'Ao Taisho soi bóng núi', en: 'Taisho Pond reflecting the hills' },
  'mountain-in-water': { vi: 'Núi in trên mặt nước', en: 'A mountain in the water' },
  'turquoise-river': { vi: 'Dòng sông màu ngọc', en: 'A turquoise river' },
  'tashiro-marsh': { vi: 'Đầm Tashiro', en: 'Tashiro marsh' },
  'monkeys-boardwalk': { vi: 'Khỉ ngồi trên lối gỗ', en: 'Monkeys on the boardwalk' },
  'clouded-peaks': { vi: 'Mây phủ đỉnh núi', en: 'Cloud over the peaks' },
  'birch-forest': { vi: 'Rừng cây thân trắng', en: 'A pale forest' },
  'valley-under-cloud': { vi: 'Thung lũng dưới mây', en: 'A valley under cloud' },
  'campsite-entrance': { vi: 'Lối vào bãi cắm trại', en: 'The way into the campsite' },
  'spring-pool': { vi: 'Hồ nước suối ngầm', en: 'A spring-fed pool' },
  'creek-portrait': { vi: 'Suối trong rừng tuyết tùng', en: 'A creek among cedars' },
  'myojin-torii': { vi: 'Cổng torii đền Myojin', en: 'The Myojin torii' },
  'mountain-teahouse': { vi: 'Quán trà trên núi', en: 'A mountain teahouse' },
  'pond-rocks': { vi: 'Đá giữa ao', en: 'Rocks in the pond' },
  'azusa-valley': { vi: 'Thung lũng sông Azusa', en: 'The Azusa valley' },
  'monkey-baby': { vi: 'Khỉ mẹ cõng con', en: 'A mother monkey and her baby' },
  'larch-woods': { vi: 'Rừng thông và căn nhà', en: 'Larch woods and a lodge' },
  'rice-fields': { vi: 'Đồng lúa dưới mây', en: 'Rice fields under cloud' },
  // More variety: Nikko, Showa Kinen Park, Yokohama, Hakone
  'nikko-orange-canopy': { vi: 'Tán lá cam giữa rừng tuyết tùng', en: 'An orange canopy among cedars' },
  'nikko-green-maple': { vi: 'Lá phong non trong nắng', en: 'Young maple leaves in the sun' },
  'nikko-stone-monk': { vi: 'Tượng nhà sư trên đá', en: 'A monk statue on the rock' },
  'nikko-orange-maple': { vi: 'Cành phong cam rực', en: 'A blazing orange maple' },
  'nikko-golden-larch': { vi: 'Thông rụng lá ngả vàng', en: 'Larches turning gold' },
  'nikko-autumn-boardwalk': { vi: 'Lối gỗ vào rừng thu', en: 'A boardwalk into the autumn woods' },
  'nikko-yellow-woods': { vi: 'Rừng lá vàng', en: 'Yellow woods' },
  'showa-ginkgo-lawn': { vi: 'Hàng bạch quả bên bãi cỏ', en: 'Ginkgo trees by the lawn' },
  'showa-crape-myrtle': { vi: 'Hoa tử vi hồng', en: 'Pink crape myrtle' },
  'showa-myrtle-tree': { vi: 'Cây tử vi nở hoa', en: 'A crape myrtle in bloom' },
  'showa-kochia-path': { vi: 'Lối đi giữa đồi kochia', en: 'A path through the kochia' },
  'showa-cosmos-field': { vi: 'Ruộng cúc dưới tán cây', en: 'A cosmos field under the trees' },
  'showa-globe-amaranth': { vi: 'Hoa cúc bách nhật', en: 'Globe amaranth' },
  'sunflower-field': { vi: 'Cánh đồng hướng dương', en: 'A sunflower field' },
  'sunflowers-close': { vi: 'Hướng dương nhỏ', en: 'Little sunflowers' },
  'yellow-cosmos': { vi: 'Cúc vàng', en: 'A yellow cosmos' },
  'park-train': { vi: 'Chiếc tàu dạo trong công viên', en: 'The park train' },
  'red-garden-bridge': { vi: 'Cây cầu đỏ trong vườn', en: 'A red garden bridge' },
  'shinjuku-dusk-tracks': { vi: 'Đường ray Shinjuku lúc chập tối', en: 'Shinjuku tracks at dusk' },
  'the-moon': { vi: 'Mặt trăng', en: 'The moon' },
  'minato-mirai-night': { vi: 'Minato Mirai về đêm', en: 'Minato Mirai at night' },
  'yokohama-bay-lights': { vi: 'Đèn vịnh Yokohama', en: 'Yokohama bay lights' },
  'night-boat': { vi: 'Con thuyền sáng đèn', en: 'A lit-up boat at night' },
  'yokohama-dusk': { vi: 'Yokohama lúc chạng vạng', en: 'Yokohama at dusk' },
  'red-brick-warehouse': { vi: 'Nhà kho gạch đỏ', en: 'The Red Brick Warehouse' },
  'warehouse-waterfront': { vi: 'Bến cảng và nhà kho gạch', en: 'The waterfront warehouses' },
  'sengokuhara-mountains': { vi: 'Lau trắng và dãy núi', en: 'Silver grass and the mountains' },
  'sengokuhara-sea-of-grass': { vi: 'Biển cỏ lau', en: 'A sea of silver grass' },
  'motohakone-harbour': { vi: 'Bến Motohakone', en: 'Motohakone harbour' },
  'onshi-park-museum': { vi: 'Toà nhà ở công viên Onshi', en: 'The building in Onshi Park' },
  'lake-ashi-overlook': { vi: 'Hồ Ashi từ trên cao', en: 'Lake Ashi from above' },
  'lake-ashi-afternoon': { vi: 'Hồ Ashi buổi chiều', en: 'Lake Ashi in the afternoon' },
  'hilltop-gazebo': { vi: 'Chòi nghỉ trên đồi', en: 'A hilltop gazebo' },
  'fuji-over-lake-ashi': { vi: 'Phú Sĩ nhìn qua hồ Ashi', en: 'Fuji across Lake Ashi' },
  'lake-ashi-boats': { vi: 'Thuyền neo trên hồ', en: 'Boats moored on the lake' },
  'lake-ashi-shore': { vi: 'Bờ hồ Ashi', en: 'The Lake Ashi shore' },
  'yumoto-town': { vi: 'Phố Hakone-Yumoto', en: 'Hakone-Yumoto town' },
  // Nikko
  'temple-maple': { vi: 'Lá phong bên mái chùa', en: 'Maple by the temple roof' },
};

// curated prints from the Photography page, placed in their trips
const curatedTrip: Record<string, TripId> = {
  'tateyama-sunset': 'tateyama',
  'kurobe-lake': 'tateyama',
  'tateyama-headlamps': 'tateyama',
  'tateyama-stars': 'tateyama',
  'tateyama-friend': 'tateyama',
  'autumn-maple': 'tateyama',
  hakone: 'hakone',
  'hakone-station': 'hakone',
  'edo-tokyo': 'edo',
  'tokyo-tower-dusk': 'tokyo',
  'tokyo-tower-city': 'tokyo',
  'tokyo-tower-bokeh': 'tokyo',
  'tokyo-tower-day': 'tokyo',
  shinjuku: 'tokyo',
};

const fromDrive: AlbumPhoto[] = Object.entries(data).map(([id, d]) => ({
  id,
  trip: d.trip as TripId,
  small: `images/album/${id}-640.webp`,
  large: `images/album/${id}-1600.webp`,
  hires: `images/album/${id}-2560.webp`,
  smallW: 640,
  largeW: 1600,
  thumbs: [
    [`images/album/${id}-400.webp`, 400],
    [`images/album/${id}-640.webp`, 640],
  ],
  aspect: d.aspect,
  color: d.color,
  title: titles[id] ?? { vi: id, en: id },
}));

const fromGallery: AlbumPhoto[] = gallery.map((g) => ({
  id: g.name,
  trip: curatedTrip[g.name] ?? 'tokyo',
  small: `images/${g.name}-${g.small}.webp`,
  large: `images/${g.name}-${g.large}.webp`,
  smallW: g.small,
  largeW: g.large,
  thumbs: [
    [`images/${g.name}-400.webp`, 400],
    [`images/${g.name}-${g.small}.webp`, g.small],
  ],
  aspect: g.aspect,
  color: '#8a7a68',
  title: g.place,
}));

const order = trips.map((t) => t.id);

// newest trips first; inside a trip, the curated prints lead
export const album: AlbumPhoto[] = [...fromGallery, ...fromDrive].sort(
  (a, b) => order.indexOf(a.trip) - order.indexOf(b.trip),
);
