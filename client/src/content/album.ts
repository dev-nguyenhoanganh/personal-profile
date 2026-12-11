// The full photo album: the Japan and Vietnam photos from Google Drive that made the cut,
// grouped by trip. Photos with other people's faces were left out on purpose.
// Image files and sizes come from `npm run album` (see scripts/build-album.mjs); the curated
// prints from the Photography page are folded in too.
import data from './album.data.json';
import { gallery } from './gallery';

type T = { vi: string; en: string };

export type TripId =
  | 'kawaguchi-maple'
  | 'ginkgo-season'
  | 'kamikochi'
  | 'tateyama'
  | 'kawaguchi'
  | 'hakone'
  | 'nikko'
  | 'edo'
  | 'tokyo'
  | 'omuro'
  | 'yokohama'
  | 'fuji-climb'
  | 'tokyo-sumida'
  | 'first-days-japan'
  | 'yen-tu'
  | 'dong-lam-ha-long'
  | 'hanoi'
  | 'nha-trang';

export const trips: { id: TripId; date: string; name: T }[] = [
  { id: 'ginkgo-season', date: '2026-11', name: { vi: 'Mùa ginkgo ở Tokyo', en: 'Ginkgo season in Tokyo' } },
  {
    id: 'kawaguchi-maple',
    date: '2026-11',
    name: { vi: 'Lá phong đỏ ở hồ Kawaguchi', en: 'Red maples at Lake Kawaguchi' },
  },
  { id: 'hakone', date: '2026-10', name: { vi: 'Hakone', en: 'Hakone' } },
  { id: 'nikko', date: '2026-10', name: { vi: 'Nikko', en: 'Nikko' } },
  { id: 'tateyama', date: '2026-10', name: { vi: 'Tateyama', en: 'Tateyama' } },
  { id: 'kawaguchi', date: '2026-10', name: { vi: 'Hồ Kawaguchi & Phú Sĩ', en: 'Lake Kawaguchi & Fuji' } },
  { id: 'edo', date: '2026-09', name: { vi: 'Bảo tàng Edo-Tokyo', en: 'Edo-Tokyo Museum' } },
  { id: 'kamikochi', date: '2026-09', name: { vi: 'Kamikochi', en: 'Kamikochi' } },
  { id: 'tokyo', date: '2026-08', name: { vi: 'Tokyo', en: 'Tokyo' } },
  { id: 'yokohama', date: '2026-10', name: { vi: 'Yokohama', en: 'Yokohama' } },
  { id: 'omuro', date: '2026-08', name: { vi: 'Núi Omuro & Izu', en: 'Mt. Omuro & Izu' } },
  { id: 'fuji-climb', date: '2026-08', name: { vi: 'Leo núi Phú Sĩ', en: 'Climbing Mt. Fuji' } },
  {
    id: 'tokyo-sumida',
    date: '2026-07',
    name: { vi: 'Hoàng cung, Asakusa & pháo hoa Sumida', en: 'Imperial Palace, Asakusa & Sumida fireworks' },
  },
  { id: 'first-days-japan', date: '2026-07', name: { vi: 'Những ngày đầu ở Nhật', en: 'First days in Japan' } },
  { id: 'yen-tu', date: '2026-06', name: { vi: 'Yên Tử', en: 'Mt. Yên Tử' } },
  { id: 'dong-lam-ha-long', date: '2026-06', name: { vi: 'Đồi cỏ Đồng Lâm & Hạ Long', en: 'Đồng Lâm hills & Hạ Long' } },
  { id: 'hanoi', date: '2026-05', name: { vi: 'Hà Nội', en: 'Hà Nội' } },
  { id: 'nha-trang', date: '2026-04', name: { vi: 'Nha Trang', en: 'Nha Trang' } },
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
  // Ginkgo season in Tokyo
  'gaien-park-road': { vi: 'Con đường ven công viên', en: 'A road along the park' },
  'ginkgo-avenue-gallery': { vi: 'Hàng ginkgo dẫn về Kaigakan', en: 'Ginkgo avenue to the Kaigakan' },
  'ginkgo-avenue-walk': { vi: 'Dạo dưới vòm ginkgo', en: 'Walking under the ginkgo' },
  'ginkgo-red-car': { vi: 'Chiếc xe đỏ giữa mùa lá vàng', en: 'A red car in the yellow season' },
  // Red maples at Lake Kawaguchi
  'maple-frame-fuji': { vi: 'Phú Sĩ trong khung lá phong', en: 'Fuji framed by maples' },
  'fuji-lake-portrait': { vi: 'Phú Sĩ bên kia hồ', en: 'Fuji across the lake' },
  'maple-over-lake': { vi: 'Lá phong trên mặt hồ', en: 'Maples over the lake' },
  'facing-fuji': { vi: 'Đứng nhìn Phú Sĩ', en: 'Facing Fuji' },
  'maple-veil-fuji': { vi: 'Phú Sĩ sau tán lá đỏ', en: 'Fuji behind a veil of red' },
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
  // Fuji climb
  'dawn-arms-open': { vi: 'Dang tay đón bình minh', en: 'Arms open to the dawn' },
  'moon-over-trail': { vi: 'Trăng trên đường mòn', en: 'The moon over the trail' },
  'lake-before-sunrise': { vi: 'Hồ dưới chân núi trước bình minh', en: 'The lake below before sunrise' },
  silhouette: { vi: 'Bóng người trên đỉnh trời', en: 'A silhouette against the sky' },
  'hut-flowers': { vi: 'Hoa trước trạm nghỉ', en: 'Flowers at a mountain hut' },
  'mountain-hut-below': { vi: 'Trạm nghỉ nhìn từ trên cao', en: 'A mountain hut far below' },
  'volcanic-slope': { vi: 'Sườn núi lửa', en: 'The volcanic slope' },
  'lake-from-fuji': { vi: 'Hồ nhìn từ lưng chừng Phú Sĩ', en: 'A lake seen from halfway up Fuji' },
  'above-clouds': { vi: 'Trên tầng mây', en: 'Above the clouds' },
  'hiker-and-clouds': { vi: 'Người leo núi và biển mây', en: 'A hiker above the clouds' },
  'looking-down': { vi: 'Nhìn xuống thung lũng', en: 'Looking down at the valley' },
  'summit-huts': { vi: 'Những trạm nghỉ trên đỉnh', en: 'Huts on the summit' },
  crater: { vi: 'Miệng núi lửa Phú Sĩ', en: 'The Fuji crater' },
  'descent-view': { vi: 'Đường xuống trong sương', en: 'The view on the way down' },
  'red-meadow': { vi: 'Thảm cỏ đỏ dưới chân núi', en: 'A red meadow below' },
  'twisted-trees': { vi: 'Những thân cây vặn mình', en: 'Twisted trees' },
  'red-leaves': { vi: 'Lá đỏ sớm', en: 'Early red leaves' },
  'fifth-station': { vi: 'Trạm số 5', en: 'The Fifth Station' },
  // Imperial Palace, Asakusa & Sumida
  'shrine-gate': { vi: 'Cổng đền sơn đỏ', en: 'A red shrine gate' },
  'moat-swan': { vi: 'Thiên nga trên hào thành', en: 'A swan on the moat' },
  'guard-tower': { vi: 'Vọng lâu Hoàng cung', en: 'Imperial Palace watchtower' },
  'palace-moat': { vi: 'Hào nước Hoàng cung', en: 'The palace moat' },
  'garden-pine': { vi: 'Cây thông trong vườn Đông', en: 'A pine in the East Gardens' },
  'long-guardhouse': { vi: 'Dãy nhà gác Hyakunin-bansho', en: 'The Hyakunin-bansho guardhouse' },
  'white-hydrangea': { vi: 'Cẩm tú cầu trắng', en: 'White hydrangeas' },
  tokagakudo: { vi: 'Nhà hát Tokagakudo', en: 'The Tokagakudo music hall' },
  oleander: { vi: 'Hoa trúc đào', en: 'Oleander' },
  'stone-wall-moat': { vi: 'Tường đá và hào nước', en: 'Stone walls and the moat' },
  'moat-and-towers': { vi: 'Hào thành giữa nhà cao tầng', en: 'The moat among the towers' },
  skytree: { vi: 'Tokyo Skytree', en: 'Tokyo Skytree' },
  'kaminarimon-lantern': { vi: 'Đèn lồng cổng Kaminarimon', en: 'The Kaminarimon lantern' },
  hozomon: { vi: 'Cổng Hōzōmon, chùa Sensō-ji', en: 'Hōzōmon Gate, Sensō-ji' },
  'sumida-boats': { vi: 'Thuyền trên sông Sumida', en: 'Boats on the Sumida River' },
  'river-sunset': { vi: 'Hoàng hôn trên sông Sumida', en: 'Sunset over the Sumida' },
  'pink-sky': { vi: 'Trời hồng trước giờ pháo hoa', en: 'A pink sky before the fireworks' },
  fireworks: { vi: 'Pháo hoa sông Sumida', en: 'Sumida River fireworks' },
  // First days in Japan
  'wing-at-dawn': { vi: 'Cánh máy bay lúc rạng đông', en: 'A wing at dawn' },
  'tama-river-bridge': { vi: 'Cầu tàu qua sông Tama', en: 'A rail bridge over the Tama River' },
  'riverside-green': { vi: 'Bờ sông xanh', en: 'The green riverbank' },
  'quiet-street': { vi: 'Con phố yên tĩnh', en: 'A quiet street' },
  'passing-train': { vi: 'Chuyến tàu lướt qua', en: 'A passing train' },
  'night-road': { vi: 'Con đường ven sông lúc tối', en: 'The riverside road at night' },
  'city-from-above': { vi: 'Thành phố từ trên cao', en: 'The city from above' },
  'tokyo-station': { vi: 'Ga Tokyo lúc lên đèn', en: 'Tokyo Station at dusk' },
  'drugstore-night': { vi: 'Hiệu thuốc khuya', en: 'A drugstore late at night' },
  'vending-machine': { vi: 'Máy bán nước trong đêm', en: 'A vending machine in the dark' },
  'apartment-lights': { vi: 'Ánh đèn khu chung cư', en: 'Apartment lights' },
  'summer-clouds': { vi: 'Mây mùa hè', en: 'Summer clouds' },
  'arch-bridge': { vi: 'Cây cầu vòm trên sông', en: 'The arch bridge over the river' },
  'under-the-bridge': { vi: 'Dưới gầm cầu', en: 'Under the bridge' },
  'pigeons-on-rock': { vi: 'Đôi bồ câu trên tảng đá', en: 'Two pigeons on a rock' },
  'rail-bridge-blue': { vi: 'Cầu đường sắt và trời xanh', en: 'Rail bridge under a blue sky' },
  'red-torii': { vi: 'Cổng torii đỏ', en: 'A red torii' },
  'light-trails': { vi: 'Vệt đèn xe', en: 'Light trails' },
  'museum-sign': { vi: 'Biển chỉ đường tới bảo tàng Fujiko F. Fujio', en: 'Sign to the Fujiko F. Fujio Museum' },
  // Yên Tử
  'mountain-village': { vi: 'Làng dưới chân Yên Tử', en: 'A village at the foot of Yên Tử' },
  'village-gate': { vi: 'Cổng làng cổ', en: 'An old village gate' },
  'grazing-horse': { vi: 'Chú ngựa gặm cỏ', en: 'A grazing horse' },
  'stairs-to-mountain': { vi: 'Bậc thang dẫn lên núi', en: 'Stairs toward the mountain' },
  'reflection-pool': { vi: 'Mặt nước soi bóng', en: 'A reflecting pool' },
  'incense-fans': { vi: 'Những bó hương xòe màu', en: 'Fans of colored incense' },
  lanterns: { vi: 'Đèn lồng dưới mái hiên', en: 'Lanterns under the eaves' },
  'forest-stream': { vi: 'Suối nhỏ trong rừng', en: 'A small forest stream' },
  'forest-slope': { vi: 'Rừng già Yên Tử', en: 'The old forest of Yên Tử' },
  'cable-car': { vi: 'Cáp treo lên Yên Tử', en: 'Cable car up Yên Tử' },
  'hoa-yen-roof': { vi: 'Mái chùa Hoa Yên', en: 'The roof of Hoa Yên Pagoda' },
  'tower-in-mist': { vi: 'Bảo tháp trong sương', en: 'A stupa in the mist' },
  'tower-valley': { vi: 'Bảo tháp giữa thung lũng xanh', en: 'A stupa in the green valley' },
  'stone-trail': { vi: 'Đường đá lên đỉnh', en: 'The stone trail to the top' },
  'tower-on-ridge': { vi: 'Bảo tháp trên sườn núi', en: 'A stupa on the ridge' },
  'buddha-statue': { vi: 'Tượng Phật hoàng Trần Nhân Tông', en: 'The Buddha-King statue' },
  'blue-sky-ridge': { vi: 'Trời xanh trên sườn Yên Tử', en: 'Blue sky over Yên Tử' },
  'stone-cairns': { vi: 'Những chồng đá nhỏ', en: 'Little stone cairns' },
  // Đồng Lâm & Hạ Long
  'rice-field': { vi: 'Cánh đồng lúa đầu hè', en: 'Rice fields in early summer' },
  'lone-pine': { vi: 'Cây thông cô đơn', en: 'A lone pine' },
  'pine-hill': { vi: 'Đồi thông Đồng Lâm', en: 'The pine hills of Đồng Lâm' },
  'rolling-hills': { vi: 'Đồi cỏ nối nhau', en: 'Rolling grass hills' },
  'flag-hill': { vi: 'Đồi cỏ và cờ đỏ', en: 'Grass hill with red flags' },
  'mountain-ridges': { vi: 'Những dãy núi xa', en: 'Distant mountain ridges' },
  'young-pines': { vi: 'Thông non trên đồi cỏ', en: 'Young pines on the grassland' },
  'pines-and-clouds': { vi: 'Thông và mây', en: 'Pines and clouds' },
  'ha-long-bay-view': { vi: 'Vịnh Hạ Long nhìn từ trên cao', en: 'Hạ Long Bay from above' },
  'ha-long-dusk': { vi: 'Phố biển Hạ Long lúc chạng vạng', en: 'Hạ Long at dusk' },
  'bay-night': { vi: 'Bãi Cháy về đêm', en: 'Bãi Cháy at night' },
  // Hà Nội
  'west-lake-night-fishing': { vi: 'Câu đêm bên Hồ Tây', en: 'Night fishing on West Lake' },
  'red-lantern': { vi: 'Đèn lồng đỏ ngày Tết', en: 'A red Tết lantern' },
  'metro-station-rain': { vi: 'Ga tàu điện sau mưa', en: 'Metro station after the rain' },
  'peach-blossom-charm': { vi: 'Cành đào và bao lì xì', en: 'Peach blossom and a lucky charm' },
  'skyline-night': { vi: 'Hà Nội về đêm', en: 'Hà Nội skyline at night' },
  'rooftop-window-frame': { vi: 'Khung cửa trên sân thượng', en: 'A window frame on the rooftop' },
  'bougainvillea-night': { vi: 'Hoa giấy trong đêm', en: 'Bougainvillea at night' },
  'nho-cafe-sign': { vi: 'Biển hiệu quán Nhớ', en: 'The Nhớ café sign' },
  'cafe-alley': { vi: 'Lối nhỏ trong quán cà phê', en: 'A narrow café alley' },
  'pumpkin-dolls': { vi: 'Ba chú bù nhìn bí ngô', en: 'Three pumpkin dolls' },
  'lake-pavilion': { vi: 'Mái đình bên hồ', en: 'A pavilion by the lake' },
  'crape-myrtle-park': { vi: 'Bằng lăng nở trong công viên', en: 'Crape myrtle in bloom in the park' },
  'crape-myrtle-street': { vi: 'Bằng lăng góc phố', en: 'Crape myrtle on a street corner' },
  'fallen-leaves': { vi: 'Lá rụng trên thảm cỏ', en: 'Fallen leaves on the grass' },
  'old-rail-track': { vi: 'Đường ray cũ trong công viên Thống Nhất', en: 'Old rail track in Thống Nhất Park' },
  'white-orchid-tree': { vi: 'Hoa ban trắng', en: 'White orchid-tree flowers' },
  'cosmos-field': { vi: 'Vườn cúc cánh bướm', en: 'A field of cosmos' },
  'golden-shower': { vi: 'Muồng hoàng yến', en: 'Golden shower blossoms' },
  'flame-tree-lake': { vi: 'Phượng đỏ bên hồ', en: 'Flame trees by the lake' },
  'flame-tree-sky': { vi: 'Phượng trên nền trời xanh', en: 'Flame tree against the blue sky' },
  'lakeside-angler': { vi: 'Người câu cá bên hồ', en: 'An angler by the lake' },
  'flame-tree-reflection': { vi: 'Bóng phượng trên mặt hồ', en: 'Flame tree reflected in the lake' },
  'tv-tower': { vi: 'Tháp truyền hình nhìn từ hồ', en: 'The TV tower across the lake' },
  // Nha Trang
  'island-from-plane': { vi: 'Đảo nhỏ nhìn từ máy bay', en: 'An island from the plane window' },
  'ponagar-towers': { vi: 'Tháp Bà Ponagar', en: 'Po Nagar Cham Towers' },
  'ponagar-pillars': { vi: 'Hàng cột gạch tháp Bà', en: 'Brick pillars at Po Nagar' },
  'lotus-and-tower': { vi: 'Sen hồng và tháp Chăm', en: 'Pink lotus and a Cham tower' },
  'long-son-roof': { vi: 'Mái ngói chùa Long Sơn', en: 'Tiled roof at Long Sơn Pagoda' },
  'pagoda-bell': { vi: 'Chuông chùa', en: 'The pagoda bell' },
  'bougainvillea-sky': { vi: 'Hoa giấy trắng giữa trời', en: 'White bougainvillea against the sky' },
  'flag-street': { vi: 'Phố cờ đỏ', en: 'A street of red flags' },
  'beach-from-above': { vi: 'Bờ biển Nha Trang từ trên cao', en: 'Nha Trang beach from above' },
  'oceanography-museum': { vi: 'Bảo tàng Hải dương học', en: 'The Oceanography Museum' },
  'garden-house': { vi: 'Nhà rường và hồ sen', en: 'A wooden house and lotus pond' },
  'hon-chong-rocks': { vi: 'Ghềnh đá Hòn Chồng', en: 'Hòn Chồng rocks' },
  'rock-window': { vi: 'Ô cửa đá nhìn ra biển', en: 'A rock window to the sea' },
  'clear-water': { vi: 'Nước biển trong vắt', en: 'Crystal-clear water' },
  'city-dusk': { vi: 'Nha Trang lúc chiều tà', en: 'Nha Trang at dusk' },
  'sunrise-beach': { vi: 'Bình minh trên biển', en: 'Sunrise over the sea' },
  foam: { vi: 'Bọt sóng sớm mai', en: 'Morning sea foam' },
  'coastal-road': { vi: 'Con đường ven biển', en: 'The coastal road' },
  'fishing-boats': { vi: 'Thuyền đánh cá trong vịnh', en: 'Fishing boats in the bay' },
  'truong-sa-marker': { vi: 'Cột mốc Trường Sa giữa hoa giấy', en: 'The Trường Sa marker among bougainvillea' },
  'tree-over-rocks': { vi: 'Cây nghiêng trên ghềnh đá', en: 'A tree leaning over the rocks' },
  'crashing-waves': { vi: 'Sóng vỗ ghềnh đá', en: 'Waves crashing on the rocks' },
  monkey: { vi: 'Chú khỉ trên đảo', en: 'A monkey on the island' },
  paraglider: { vi: 'Dù lượn trên Nha Trang', en: 'Paragliding over Nha Trang' },
  'reservoir-view': { vi: 'Hồ nước nhìn từ đỉnh đồi', en: 'A reservoir from the hilltop' },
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
