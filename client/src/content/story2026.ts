// The photos of the "2026" story, in the order they appear there (sorted by colour). Files are
// public/images/story-2026/<id>-<width>.webp, already cut to 3:2 (wide) and 2:3 (tall).
import type { Text } from './navigation';

export type StoryPhoto = { id: string; alt: Text };

export const wide: StoryPhoto[] = [
  { id: 'lake-ship', alt: { vi: 'Chiếc thuyền trên hồ, phía xa là núi Phú Sĩ', en: 'A ship on the lake with Mount Fuji far behind' } },
  { id: 'green-avenue', alt: { vi: 'Con đường rợp bóng cây xanh', en: 'A path under rows of green trees' } },
  { id: 'bell-pavilion', alt: { vi: 'Ngôi nhà gỗ mái cong giữa rừng', en: 'A wooden pavilion with a curved roof in the woods' } },
  { id: 'park-grill', alt: { vi: 'Nhóm bạn nướng đồ ăn trong công viên', en: 'Friends around a grill in the park' } },
  { id: 'ginkgo-street', alt: { vi: 'Hàng ginkgo vàng và chiếc xe đỏ', en: 'Golden ginkgo trees and a red car' } },
  { id: 'pink-berries', alt: { vi: 'Chùm quả hồng trên nền trời xanh', en: 'Pink berries against a blue sky' } },
  { id: 'marsh-mountain', alt: { vi: 'Ngọn núi sau đồng cỏ vàng', en: 'A mountain behind a field of golden grass' } },
  { id: 'red-slope', alt: { vi: 'Sườn núi ngả đỏ mùa thu', en: 'A mountain slope turning red in autumn' } },
  { id: 'ridge-trail', alt: { vi: 'Lối mòn men theo sống núi', en: 'A trail along the mountain ridge' } },
  { id: 'boardwalk', alt: { vi: 'Lối đi lát gỗ giữa rừng cây trụi lá', en: 'A boardwalk through bare trees' } },
  { id: 'maple-fuji', alt: { vi: 'Lá phong đỏ ôm lấy núi Phú Sĩ', en: 'Red maple leaves framing Mount Fuji' } },
  { id: 'spider-lilies', alt: { vi: 'Hoa bỉ ngạn đỏ', en: 'Red spider lilies' } },
  { id: 'train-platform', alt: { vi: 'Sân ga trong nắng', en: 'A train platform in the sun' } },
  { id: 'dusk-silhouette', alt: { vi: 'Bóng người trên núi lúc chập tối', en: 'A figure on the mountain at dusk' } },
];

export const tall: StoryPhoto[] = [
  { id: 'white-blossom', alt: { vi: 'Cành hoa trắng trên nền trời xanh', en: 'White blossom against a deep blue sky' } },
  { id: 'lake-tower', alt: { vi: 'Tòa tháp đỏ trắng bên hồ', en: 'A red and white tower by the lake' } },
  { id: 'city-from-above', alt: { vi: 'Thành phố nhìn từ trên cao', en: 'The city from above' } },
  { id: 'little-angler', alt: { vi: 'Em bé áo đỏ cầm cần câu bên hồ', en: 'A child in red with a fishing rod by the water' } },
  { id: 'silver-grass', alt: { vi: 'Đồng cỏ lau bên sườn đồi', en: 'A field of silver grass on the hillside' } },
  { id: 'cedar-path', alt: { vi: 'Dòng người đi giữa hàng cây cao', en: 'People walking between tall trees' } },
  { id: 'pond-post', alt: { vi: 'Cột gỗ khắc chữ bên mặt hồ xanh', en: 'A carved wooden post by a green pond' } },
  { id: 'green-tunnel', alt: { vi: 'Vòm cây xanh trên con đường', en: 'A green canopy over the path' } },
  { id: 'bell-pavilion-tall', alt: { vi: 'Hai người đứng trước ngôi nhà gỗ mái cong', en: 'Two people in front of the wooden pavilion' } },
  { id: 'by-the-lake', alt: { vi: 'Người ngồi bên hồ dưới tán hoa đỏ', en: 'Someone sitting by the lake under red flowers' } },
  { id: 'golden-larch', alt: { vi: 'Cây lá kim chuyển vàng', en: 'A larch turned gold' } },
  { id: 'lone-larch', alt: { vi: 'Một cây đứng một mình giữa đồng cỏ', en: 'A single tree in the grassland' } },
  { id: 'on-the-boardwalk', alt: { vi: 'Mình trên lối đi lát gỗ giữa đồng cỏ', en: 'Me on a boardwalk across the grassland' } },
  { id: 'stone-trail', alt: { vi: 'Con đường đá dẫn về phía núi', en: 'A stone trail leading to the mountains' } },
  { id: 'carved-gate', alt: { vi: 'Cổng đền chạm trổ màu vàng', en: 'A carved, gilded temple gate' } },
  { id: 'clock-wall', alt: { vi: 'Bức tường có những chiếc đồng hồ méo', en: 'A wall of melting clocks' } },
  { id: 'tokyo-tower', alt: { vi: 'Tháp Tokyo lúc chiều muộn', en: 'Tokyo Tower in the late afternoon' } },
  { id: 'summit-rest', alt: { vi: 'Ngồi nghỉ trên núi lúc hoàng hôn', en: 'Resting on the mountain at sunset' } },
  { id: 'plane-wing', alt: { vi: 'Cánh máy bay trên nền trời chiều', en: 'A plane wing against the evening sky' } },
  { id: 'white-shirt', alt: { vi: 'Mình trong chiếc áo trắng giữa vùng núi xanh', en: 'Me in a white shirt among green hills' } },
];

/** "2026" as drawn for the story: heavy rounded strokes, the second pair a step lower. */
export const YEAR_BOX = '0 0 333.6 204.9';
export const YEAR_PATH =
  'M163.6 63.0L160.5 67.0L157.5 71.9L155.2 76.6L153.5 81.8L152.5 86.0L151.9 90.8L151.8 103.8L181.8 103.8L181.8 95.6L182.0 92.1L182.9 88.6L184.5 85.2L186.0 83.1L188.5 80.6L191.0 78.9L195.1 77.1L198.2 76.5L202.4 76.5L205.9 77.2L209.8 79.0L212.6 81.1L215.1 83.9L217.4 87.9L218.5 91.8L218.8 95.9L218.4 98.6L217.4 101.9L215.8 105.0L214.1 107.1L151.8 174.4L151.8 204.2L248.6 204.2L248.8 186.9L253.1 191.6L257.1 195.0L261.8 198.1L266.6 200.6L272.1 202.6L277.6 203.9L282.1 204.4L288.9 204.2L294.4 203.4L298.0 202.4L305.1 199.5L309.0 197.2L312.8 194.6L316.9 191.0L320.9 186.6L324.6 181.4L326.4 178.4L328.9 173.1L331.2 166.1L332.2 161.8L332.9 157.5L333.2 152.1L332.9 144.2L332.2 140.0L331.2 135.6L328.9 128.6L326.4 123.4L324.6 120.4L321.8 116.2L318.0 111.9L312.8 107.1L309.0 104.5L305.1 102.2L300.2 100.1L293.1 98.1L286.4 97.4L308.1 46.4L275.4 46.4L240.9 127.6L239.2 131.9L237.9 136.5L236.9 141.4L236.2 146.8L236.2 155.0L237.5 163.8L238.9 168.8L241.0 174.1L240.9 174.4L192.9 174.2L236.4 127.4L239.6 123.4L241.4 120.8L244.5 115.0L247.1 107.8L248.4 101.8L248.8 98.1L248.8 91.6L248.5 88.9L247.6 84.0L245.8 77.8L243.0 71.8L239.6 66.4L236.1 62.1L230.9 57.1L227.5 54.6L223.1 52.0L217.0 49.2L213.0 48.0L209.2 47.1L203.2 46.4L197.1 46.4L192.0 47.0L185.8 48.5L181.6 50.0L176.8 52.4L171.5 55.8L167.0 59.5ZM283.0 127.5L286.4 127.5L289.9 128.4L293.8 130.5L297.0 133.5L299.4 136.8L301.5 141.2L302.5 144.8L303.1 149.4L303.0 153.9L302.1 158.5L300.6 162.6L298.4 166.5L295.0 170.2L292.6 172.0L289.9 173.4L286.4 174.2L283.0 174.2L278.9 173.1L275.1 170.9L272.1 168.0L269.6 164.4L268.0 160.9L266.9 157.1L266.2 152.8L266.2 149.0L266.9 144.6L268.5 139.6L270.4 136.1L272.1 133.8L274.5 131.4L276.1 130.1L279.5 128.4ZM12.9 16.2L10.0 19.8L6.5 25.1L4.2 29.6L2.1 35.6L1.1 39.9L0.5 44.4L0.4 57.8L30.4 57.8L30.4 48.4L30.6 45.9L31.6 42.2L33.2 39.0L35.4 36.2L39.0 33.2L42.2 31.6L46.8 30.5L51.0 30.5L54.5 31.2L58.1 32.9L61.5 35.4L64.0 38.2L66.1 42.2L67.2 46.9L67.2 51.0L66.8 53.6L66.0 55.9L64.5 58.8L62.4 61.5L0.4 128.4L0.4 158.2L97.2 158.2L97.4 142.5L101.5 146.6L105.0 149.4L111.6 153.4L116.2 155.4L122.5 157.2L127.5 158.1L130.2 158.4L136.2 158.4L139.1 158.1L143.5 157.4L147.8 156.2L151.6 154.9L157.2 152.1L162.8 148.5L165.6 146.1L169.5 142.2L173.5 137.1L176.0 133.0L179.2 125.6L180.6 120.8L181.4 116.8L181.8 113.2L181.8 108.9L151.8 108.9L151.5 113.0L150.6 116.2L149.1 119.4L147.1 122.1L144.2 124.8L140.2 127.0L137.5 127.9L133.4 128.4L130.2 128.1L126.6 127.1L124.2 126.0L121.4 124.0L119.0 121.6L117.1 118.9L115.6 115.4L114.9 111.8L114.9 47.0L115.4 44.2L116.4 41.4L119.0 37.1L122.1 34.1L126.0 31.9L129.6 30.8L133.2 30.4L136.2 30.6L140.2 31.8L144.2 34.0L147.1 36.6L150.0 41.0L151.0 43.6L151.6 46.6L151.8 72.0L153.6 68.2L156.2 64.1L159.8 59.6L163.5 55.8L167.6 52.2L172.4 49.0L176.8 46.6L181.6 44.6L181.0 39.8L179.9 35.1L178.2 30.5L176.0 25.8L173.5 21.6L170.2 17.4L165.6 12.6L162.8 10.2L158.8 7.5L153.9 4.9L149.2 3.0L143.5 1.4L136.2 0.4L130.2 0.4L123.6 1.2L118.8 2.5L113.8 4.4L108.9 6.9L105.0 9.4L101.5 12.1L97.9 15.6L94.9 19.1L91.0 24.8L89.2 21.9L86.4 18.0L81.9 13.2L77.1 9.4L71.5 5.9L64.5 2.9L58.5 1.2L51.9 0.4L46.2 0.4L42.1 0.8L36.1 2.0L31.9 3.4L27.2 5.4L24.2 7.0L20.2 9.6L17.1 12.1ZM84.6 81.6L84.9 114.2L85.9 120.6L86.8 123.9L88.4 128.2L41.6 128.4L41.6 128.0Z';
