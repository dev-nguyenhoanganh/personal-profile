// Landscape and city gallery: photos from the "Japan" folder on Google Drive, plus Tokyo
// photos sent by Hoàng Anh.
// Files live in public/images (made by `npm run images`).

export type GalleryPhoto = {
  name: string; // file stem in public/images
  small: number; // width of the small file
  large: number; // width of the large file
  aspect: number; // width / height
  date: string;
  place: { vi: string; en: string };
  alt: { vi: string; en: string };
};

export const gallery: GalleryPhoto[] = [
  {
    name: 'tateyama-sunset',
    small: 960,
    large: 2000,
    aspect: 3 / 2,
    date: '2026-10',
    place: { vi: 'Hoàng hôn trên dãy Bắc Alps, Tateyama', en: 'Sunset over the Northern Alps, Tateyama' },
    alt: {
      vi: 'Dãy núi đen in bóng trên dải trời cam rồi chuyển dần sang xanh thẳm',
      en: 'Black mountain silhouettes under a band of orange sky fading into deep blue',
    },
  },
  {
    name: 'kurobe-lake',
    small: 960,
    large: 2000,
    aspect: 3 / 2,
    date: '2026-10',
    place: { vi: 'Hồ trên cung Tateyama Kurobe Alpine Route', en: 'A lake on the Tateyama Kurobe Alpine Route' },
    alt: {
      vi: 'Mặt hồ xanh ngọc giữa những sườn núi phủ rừng, dãy núi xa mờ trong nắng sớm',
      en: 'A jade-green lake between forested slopes, distant peaks hazy in the morning light',
    },
  },
  {
    name: 'hakone',
    small: 960,
    large: 1800,
    aspect: 16 / 9,
    date: '2026-10',
    place: { vi: 'Hồ Ashi và núi Phú Sĩ, Hakone', en: 'Lake Ashi and Mount Fuji, Hakone' },
    alt: {
      vi: 'Tàu du lịch màu đỏ trên hồ Ashi, phía sau là núi Phú Sĩ và cổng torii của đền Hakone',
      en: 'A red sightseeing ship on Lake Ashi with Mount Fuji behind and the torii of Hakone Shrine',
    },
  },
  {
    name: 'tokyo-tower-dusk',
    small: 720,
    large: 1440,
    aspect: 1449 / 2576,
    date: '2026-09',
    place: { vi: 'Tháp Tokyo lên đèn', en: 'Tokyo Tower lighting up' },
    alt: {
      vi: 'Tháp Tokyo phát sáng màu cam đỏ lúc chạng vạng giữa các tòa nhà cao tầng',
      en: 'Tokyo Tower glowing orange-red at dusk among high-rise buildings',
    },
  },
  {
    name: 'tokyo-tower-city',
    small: 720,
    large: 1440,
    aspect: 1449 / 2576,
    date: '2026-09',
    place: { vi: 'Tháp Tokyo và thành phố', en: 'Tokyo Tower over the city' },
    alt: {
      vi: 'Tháp Tokyo đỏ trắng nổi bật giữa thành phố dưới bầu trời nhiều mây',
      en: 'The red and white Tokyo Tower rising above the city under a cloudy sky',
    },
  },
  {
    name: 'tokyo-tower-bokeh',
    small: 960,
    large: 2000,
    aspect: 2576 / 1717,
    date: '2026-09',
    place: { vi: 'Tokyo về đêm, nhìn từ trên cao', en: 'Tokyo at night, from above' },
    alt: {
      vi: 'Bóng người chụp ảnh thành phố về đêm, tháp Tokyo nhòe thành những đốm sáng cam',
      en: 'A silhouette photographing the night city, Tokyo Tower blurred into orange bokeh',
    },
  },
  {
    name: 'tokyo-tower-day',
    small: 720,
    large: 1440,
    aspect: 1449 / 2576,
    date: '2026-09',
    place: { vi: 'Tháp Tokyo cuối chiều', en: 'Tokyo Tower in late afternoon' },
    alt: {
      vi: 'Cận cảnh tháp Tokyo trong nắng cuối chiều, phía sau là các tòa nhà kính',
      en: 'Close view of Tokyo Tower in late afternoon light, glass towers behind',
    },
  },
  {
    name: 'shinjuku',
    small: 800,
    large: 1600,
    aspect: 2 / 3,
    date: '2026-08',
    place: { vi: 'Shinjuku nhìn từ trên cao', en: 'Shinjuku from above' },
    alt: {
      vi: 'Tòa tháp cao tầng giữa biển nhà Tokyo trải dài tới đường chân trời',
      en: 'A skyscraper rising from Tokyo’s sea of buildings stretching to the horizon',
    },
  },
  {
    name: 'tateyama-headlamps',
    small: 800,
    large: 1400,
    aspect: 2 / 3,
    date: '2026-10',
    place: { vi: 'Đèn pin leo núi trước bình minh, Tateyama', en: 'Headlamps before dawn, Tateyama' },
    alt: {
      vi: 'Ánh đèn pin của người leo núi nối nhau lên sườn núi tối dưới bầu trời xanh đêm',
      en: "Climbers' headlamps strung up a dark slope under a deep blue night sky",
    },
  },
  {
    name: 'autumn-maple',
    small: 960,
    large: 2000,
    aspect: 3 / 2,
    date: '2026-10',
    place: { vi: 'Lá phong mùa thu, Tateyama', en: 'Autumn maple, Tateyama' },
    alt: {
      vi: 'Tán lá phong cam rực dưới bầu trời xanh trong, đồi xanh phía dưới',
      en: 'Bright orange maple leaves against a clear blue sky, green hills below',
    },
  },
  {
    name: 'edo-tokyo',
    small: 800,
    large: 1400,
    aspect: 2 / 3,
    date: '2026-09',
    place: { vi: 'Bảo tàng kiến trúc ngoài trời Edo-Tokyo', en: 'Edo-Tokyo Open Air Architectural Museum' },
    alt: {
      vi: 'Nhìn qua các khung cửa gỗ và phòng chiếu tatami tới bức tranh cô gái mặc kimono đỏ',
      en: 'Looking through wooden door frames and tatami rooms to a painting of a girl in a red kimono',
    },
  },
  {
    name: 'tateyama-stars',
    small: 960,
    large: 2000,
    aspect: 3 / 2,
    date: '2026-10',
    place: { vi: 'Vệt sao trên Tateyama', en: 'Star trails over Tateyama' },
    alt: {
      vi: 'Vệt sao trên nền trời đêm phía trên dãy núi tối, ánh đèn nhỏ của người leo núi dưới thung lũng',
      en: 'Star trails over dark ridges, with small lights of climbers in the valley below',
    },
  },
  {
    name: 'hakone-station',
    small: 960,
    large: 2000,
    aspect: 3 / 2,
    date: '2026-10',
    place: { vi: 'Ga Hakone-Yumoto', en: 'Hakone-Yumoto station' },
    alt: {
      vi: 'Sân ga có mái vòm, tàu đỏ đang đỗ và vài người đi bộ dưới biển chỉ dẫn',
      en: 'An arched station platform with a red train waiting and a few people walking under the signs',
    },
  },
  {
    name: 'tateyama-friend',
    small: 960,
    large: 1800,
    aspect: 3 / 2,
    date: '2026-10',
    place: { vi: 'Người bạn nhỏ trên đá, Tateyama', en: 'A small friend on the rocks, Tateyama' },
    alt: {
      vi: 'Một chú thú bông nhỏ cầm ngọn đuốc, ngồi trên tảng đá giữa cỏ thu',
      en: 'A small toy figure holding a torch, resting on a rock among autumn grass',
    },
  },
];
