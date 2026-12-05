// Landscape gallery, picked from the "Japan" folder on Google Drive.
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
