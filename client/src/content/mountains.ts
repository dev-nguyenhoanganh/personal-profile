// Mountain notes, written by Hoàng Anh in Vietnamese. Text is kept exactly as written.

export type MountainNote = {
  slug: string;
  title: string;
  year: string;
  date: string; // for sorting alongside blog posts
  region: string;
  elevation: string;
  paragraphs: string[];
  excerptEn: string; // the first paragraph in English, for the home page and lists
  photo?: string; // an album photo id, shown next to the excerpt on the home page
  offHome?: true; // keep this one out of "Dạo này" on the home page
};

export const mountainNotes: MountainNote[] = [
  {
    slug: 'yen-tu-2026',
    title: 'Yên Tử',
    year: '2026',
    date: '2026-01-01',
    region: 'Quảng Ninh',
    elevation: '1,068 m',
    photo: 'stone-trail',
    excerptEn:
      'Lately I’ve realised that I belong with mountains and forests more than with the sea. The air up there is usually pleasant and easy to breathe, the people I meet are gentle and friendly, and I can chat with them whenever our paths cross on the climb. I really do love this feeling.',
    paragraphs: [
      'Dạo gần đây, mình nhận ra rằng bản thân hợp với núi rừng nhiều hơn là biển cả. Không khí trên núi thường dễ chịu và thoải mái, những con người mình gặp ở trên núi rất nhẹ nhàng, thân thiện, và mình có thể trò chuyện với họ bất cứ khi nào gặp nhau trên chặng đường leo núi. Thật sự mình thấy rất thích cảm giác này.',
      'Có lẽ là do núi rừng hùng vĩ quá, đi hoài, đi mãi mà không thấy điểm dừng chân, nên khi vô tình gặp gỡ nhau trên núi, mọi người thường hay chào hoặc động viên nhau một, hai câu. Điều đó gần như tự nhiên đến mức không cần quen biết, chỉ bởi vì chúng ta là những người cùng đi chung một con đường.',
      'Sau mỗi hành trình lên núi trở về, mình lại có cảm giác tâm hồn được tưới thêm những cảm xúc tinh khôi, mát lành. Những cuộc gặp gỡ trên núi đủ nhẹ nhàng để dịu đi những mệt nhoài, đủ để tiếp thêm năng lượng cho một hành trình thật dài phía trước 🌿',
    ],
  },
  {
    slug: 'ta-chi-nhu-ta-tao-2025',
    title: 'Tà Chì Nhù - Tà Tao',
    year: '2025',
    date: '2025-06-01',
    region: 'Tây Bắc',
    elevation: '2,979 m',
    excerptEn:
      'The flutter of my first climbs has faded little by little, and now I go up simply to step out of the busy city’s spin and into a countryside I don’t know. To practise a bit of courage, enough to go out and talk to people. To learn to open up my soul and feel, and to see that anyone at all, however simple, plain, short on talent or easily forgotten, still has a soul bright with colour.',
    paragraphs: [
      'Thưa dần những cảm xúc bồi hồi của lần đầu leo núi, bây giờ mình lên núi chỉ vì muốn bước ra khỏi guồng quay của phố thị phồn hoa, đến với một miền quê xa lạ. Luyện cho mình một chút dũng cảm, để bước ra ngoài trò chuyện với mọi người. Học cách mở tâm hồn mình ra và cảm nhận, để thấy rằng, bất cứ một ai, dù giản đơn, mộc mạc, ít tài năng, dễ bị lãng quên đến đâu đi chăng nữa, họ vẫn có một tâm hồn rực rỡ sắc màu.',
      'Lần này lên núi, mình vô tình bắt gặp 1 bạn nữ đã cùng mình trò chuyện trên đường lên Bạch Mộc. Cảm giác đến một nơi xa lạ vô tình gặp lại người quen đúng là khó tả thật, dù chỉ thoáng qua vài phút giây, nhưng niềm hạnh phúc cứ căng tràn trong lồng ngực. Mình đã nghĩ rằng, nếu như phía trước vẫn còn nhiều niềm vui bất chợt như vậy, thì cuộc sống này sẽ đẹp biết bao 🥰',
      'Hmm … Đời người, có thể trôi qua chỉ trong một nháy mắt. Một lần do dự là 5 năm, 10 năm … đâu ai biết quỹ thời gian của mình còn lại bao nhiêu. Vậy nên bạn à, chuyện gì mình muốn làm thì cứ làm đi, yêu được ai thì hãy cố gắng yêu đi, nhất định phải yêu nhé.',
      'Mong sao mình sẽ gặp được một người, mà chỉ cần nhìn thấy họ, trái tim mình đủ thấy bình yên, ánh mắt của cô ấy dịu hiền, ngập tràn ánh sáng. Một người có thể vô tư trò chuyện với mình, kể cho nhau nghe về tình yêu và những điều lãng mạn.',
    ],
  },
  {
    slug: 'bach-moc-luong-tu-2025',
    title: 'Bạch Mộc Lương Tử',
    year: '2025',
    date: '2025-01-01',
    region: 'Tây Bắc',
    elevation: '3,046 m',
    excerptEn:
      'In memory of a journey through every kind of emotion, with flooded roads full of mud and a cold that cut through skin and flesh, deep in the mountains and forests of the Northwest.',
    paragraphs: [
      'Kỷ niệm một hành trình nhiều cung bậc cảm xúc, với những con đường lầy lội ngập tràn bùn đất và cái lạnh cắt da cắt thịt ở giữa lòng núi rừng Tây Bắc.',
      'Hành trình đến với Bạch Mộc của mình được bắt đầu vào một ngày mưa tầm mưa tã, cũng vì vậy mà việc di chuyển trở nên khó khăn hơn thường lệ. Những con dốc trơn trượt, sình lầy đã khiến mình mài mông không biết bao nhiêu lần... nhiều lúc mình cũng băn khoăn: "không biết mình đang leo lúi hay đang trải nghiệm cảm giác lăn lộn với bùn đất nữa."',
      'Mình đã lựa chọn Bạch Mộc vì nghe thiên hạ đồn thổi, đây là đỉnh núi của những "nàng thơ" nên cũng muốn tới để cảm nhận cái "thơ" này, và hy vọng rằng đâu đó trong những "nàng thơ" ấy, sẽ có một bạn thuộc về mình. Nhưng cuối cùng vẫn là ra về tay không rồi ...',
      'Hành trình leo núi đã khép lại, cảnh đẹp đã ngắm, bùn đất đã lấm lem, cơ bắp cũng mỏi nhừ ... chỉ riêng tình trạng FA là vẫn còn vẹn nguyên, không cách nào lay chuyển.',
      'P/s: Cảm ơn anh Duy vì đã chụp giúp em một bức hình trông rất "đời".',
    ],
  },
  {
    slug: 'lung-cung-2024',
    title: 'Lùng Cúng',
    year: '2024',
    date: '2024-01-01',
    region: 'Mù Cang Chải',
    elevation: '2,913 m',
    excerptEn:
      'In memory of a day of lovely sunshine and the gentle weather of the Northwest mountains. I set foot on Lùng Cúng, one of the high and rugged mountains of Mù Cang Chải district. Remote and rugged as it is, it is also home to many ethnic minority people: the Mông, the Thái…',
    paragraphs: [
      'Kỷ niệm một ngày nắng đẹp, tiết trời dịu nhẹ của núi rừng Tây Bắc. Mình đã đặt chân tới Lùng Cúng, một trong những ngọn núi cao và hiểm trở thuộc huyện Mù Cang Chải. Xa xôi hiểm trở là như vậy, nhưng đó lại là ngôi nhà, nơi sinh sống của nhiều đồng bào dân tộc thiểu số: người Mông, người Thái…',
      'Bước đến Yên Bái, mình phần nào cảm nhận được cuộc sống thường nhật của những con người nơi đây. Nhất là khi được băng qua những con đường lầy lội ngập tràn đá tảng và bùn đất, …. Có thể bởi vì mình đã quen với những con đường bằng phẳng, láng mịn của thành phố, nên khi phải băng qua những cung đường gồ ghề sỏi đá ấy lại khiến mình thấy thương, thấy mến, thấy cảm phục những con người đã và đang sinh sống ở vùng núi non hiểm trở này. Những nghĩ suy và cảm xúc ấy đã đồng hành với mình trên những cung đường leo núi, có thể là bây giờ và mãi mãi về sau nữa. Chuyến leo núi lần này giúp mình cảm nhận được rõ ràng hơn về con người và cuộc sống của núi rừng Tây Bắc, mình dần hiểu được từng cung bậc cảm xúc trong những ca khúc của Đen (Nấu ăn cho em, Đi theo bóng mặt trời, …)',
      'Thật thà mà nói, mình không có quá nhiều đam mê với độ cao, với việc băng đèo, vượt núi, với thiên nhiên hùng vĩ … Vì trong tâm khảm của mình, những cảnh sắc đẹp nhất luôn gắn với tâm hồn, với những hồi ức đẹp, với tình người. Suy cho cùng, chỉ có những điều xuất phát từ trái tim mới chạm đến được trái tim mà, phải không? 🤔',
      'Mình vốn là một thanh niên kiệm lời, ngại giao tiếp, không thích chia sẻ quá nhiều về cuộc sống của bản thân. Ấy vậy mà khi leo núi, gặp ai mình cũng muốn mở lời trò chuyện để quên đi cái đầu gối còn đau, quên đi những cơn uể oải đang bủa vây trong tâm trí mình. Đúng là khi đối diện với những khó khăn của cuộc đời, con người ta dễ mở lòng với nhau hơn, những cảm xúc tinh khôi cũng nhờ đó mà được nuôi lớn dần theo năm tháng 🤔',
    ],
  },
];

// Summits climbed but with no written note yet
export type Summit = { title: string; region: string; elevation: string; year: string };

export const vietnamSummits: Summit[] = [
  { title: 'Hàm Lợn', region: 'Sóc Sơn, Hà Nội', elevation: '462 m', year: '2025' },
];

export const japanSummits: Summit[] = [
  { title: 'Tateyama', region: 'Northern Japan Alps', elevation: '3,003 m', year: '2026' },
  { title: 'Mt. Fuji', region: 'Shizuoka · Yamanashi', elevation: '3,776 m', year: '2026' },
  { title: 'Mt. Omuro', region: 'Izu', elevation: '580 m', year: '2026' },
];
