// Personal essays written by Hoàng Anh. The Vietnamese text is kept exactly as written;
// only paragraph breaks were added where sentences ran together.
// A paragraph starting with "> " is shown as a quote.

export type Essay = {
  slug: string;
  date: string;
  dateLabel: string;
  title: { vi: string; en: string };
  paragraphs: { vi: string[]; en: string[] };
  photo?: string; // an album photo id, shown next to the excerpt on the home page
  offHome?: true; // keep this one out of "Dạo này" on the home page
};

export const essays: Essay[] = [
  {
    slug: 'kamikochi-2026',
    date: '2026-09-10',
    dateLabel: '2026',
    title: { vi: 'Kamikochi, 2026', en: 'Kamikochi, 2026' },
    photo: 'turquoise-river',
    paragraphs: {
      vi: [
        'Một chuyến đi đầy bất ngờ, những người bạn tình cờ quen biết qua công việc, vậy mà lại hợp nhau đến lạ kỳ. Thích nghe nhạc, thích hát karaoke, thích chụp ảnh, thích những hoạt động ngoài trời và thích được gần gũi với thiên nhiên.',
        'Có lẽ chính những điểm chung ấy đã đưa chúng ta đến gần nhau hơn. Gần đến mức... phải hẹn nhau gặp mặt ở tận Kamikochi. 🚞🌄',
        'Cảm nhận của mình là cảnh sắc nơi này rất đẹp, rất yên bình, rất healing, rất chữa lành. Ở đây mình đã gặp nhiều cụ ông, cụ bà dù chân đi không vững, họ vẫn chống gậy đi thưởng ngoạn, ngắm non xanh, nước biếc. Nhìn họ chậm rãi bước giữa núi rừng, mình lại thấy hoá ra, cuộc sống cũng chẳng cần phải vội vàng đến vậy.',
        'Hôm mình đến Kamikochi, ở Tokyo mưa miên man cả ngày không ngớt. Thật may là chuyến đi của mình vẫn ổn, trời quang mưa tạnh, chỉ là hơi nhiều mây thôi. Nếu trời có thêm chút nắng, thêm chút trong xanh thì chắc những khung hình sẽ đẹp hơn, chuyến đi cũng có cảm giác trọn vẹn hơn. Nhưng không sao, cảnh sắc nào cũng có nét độc đáo riêng ấy mà... 🌫️',
        'Có lẽ sau này khi ngồi nhìn lại những tấm hình, mình sẽ lại nhớ những ngọn núi, những con đường, những dòng sông chảy màu xanh biếc, và nhớ cả những người bạn Nhật Bản nhiệt tình. Cảm ơn mọi người vì chuyến đi này nhé. Cảm ơn vì đã rủ mình đi, đã lái xe, đã cùng nhau đi một quãng đường xa như vậy. (~500km)',
        'Đến đây, mình lại nhớ đến quẻ mình đã bốc được ở chùa, trong những ngày đầu năm mới:',
        '> “Chờ khi trăng đã tròn rồi đó,\nRa khỏi đường quan gặp cố nhân.”',
        'Đúng là từ khi sang Nhật, mình đã có khá nhiều lần “gặp lại”, có những người mới quen, có những người bạn cũ đã lâu không còn trò chuyện. Dù chỉ là một chuyến công tác ngắn ngày, nhưng vẫn kịp hẹn nhau một lần gặp gỡ, để biết các bạn mình vẫn đang sống ổn ở nơi đất khách quê người.',
      ],
      en: [
        'A trip full of surprises, with friends I happened to meet through work and somehow got along with uncannily well. We all like music, karaoke, taking photos, being outdoors and staying close to nature.',
        'Maybe it was those things in common that brought us closer. So close that... we had to arrange to meet all the way out in Kamikochi. 🚞🌄',
        'To me the scenery here is so beautiful, so peaceful, so healing. I met many elderly men and women who, though unsteady on their feet, still came with their walking sticks to enjoy the green mountains and blue water. Watching them stroll slowly through the mountains and forest, I realised that life doesn’t need to be in such a hurry after all.',
        'The day I got to Kamikochi, it rained in Tokyo all day without a break. Luckily our trip was fine: the rain had stopped and the sky had cleared, just a little cloudy. With a bit more sun and a bit more blue, the photos would probably have been prettier and the trip would have felt more complete. But that’s all right, every kind of scenery has a charm of its own... 🌫️',
        'Maybe one day, when I sit and look back at these photos, I’ll miss the mountains, the roads, the rivers running emerald blue, and my warm-hearted Japanese friends too. Thank you all for this trip. Thank you for inviting me, for driving, for going such a long way together. (~500km)',
        'Which brings me back to the fortune I drew at a pagoda in the first days of the new year:',
        '> “Wait until the moon has come round and full,\nstep off the mandarin road and meet an old friend.”',
        'It’s true that since coming to Japan I’ve had quite a few “reunions”: some with people I had just met, some with old friends I hadn’t talked to in a long time. It was only a short business trip, but we still found the time to meet up once, and to know that my friends are doing all right in a land far from home.',
      ],
    },
  },
  {
    slug: 'bach-khoa',
    date: '2020-08-01',
    dateLabel: '2020',
    title: { vi: 'Những năm tháng Bách Khoa', en: 'My years at Bách Khoa' },
    paragraphs: {
      vi: [
        'Những năm tháng đại học đã để lại trong mình nhiều kỷ niệm: có vui, có buồn, nhiều khi cũng trầm ngâm lặng nhìn cuộc sống ... Dần dà mình nhận ra được điểm mạnh của bản thân là gì, có được một hai người anh em kề vai sát cánh. Đây là quãng thời gian mình bắt đầu hiểu hơn về quy luật vận hành của cuộc đời, rằng:',
        '> "Cuộc đời của mình nó gắn liền với từng giai đoạn, và trong từng giai đoạn đó có những thứ phù hợp với mình. Những thứ phù hợp đó, có thể là sắp tới, tương lai nó sẽ không còn phù hợp nữa, nhưng ít nhất là nó phù hợp với mình trong giai đoạn đó."',
        'Bởi hiểu được rằng có hợp có tan, bữa tiệc nào rồi cũng đến lúc phải tàn, nên mình không có quá nhiều tiếc nuối. Vì phút giây đó mình ý thức được niềm vui của mình sẽ không kéo dài, ý thức được những người bạn ấy trong tương lai có thể sẽ không đồng hành với mình nữa. Mình phải trân trọng và dành sự quan tâm đến họ nhiều hơn, chắt chiu giữ lại từng cảm xúc mình đã có với mọi người, rồi gói gém lại cất nó vào một góc thật sâu trong tâm hồn.',
        'Với mình, Bách Khoa là nơi lưu giữ nhiều kỷ niệm thật đẹp. Gắn bó với trường 4 năm, mình cũng đã dạo quanh từng ngóc ngách của nơi này. Kể ra thì trường mình cũng có nhiều cây xanh lắm, không khí trong lành và bình yên đến lạ. Ở Bách Khoa mình có thật nhiều bạn bè đồng cảm, những người sẵn sàng ngồi lại nghe mình tỷ tê, tâm sự. Nhờ họ, mình lại có thêm niềm tin vào cuộc đời, có thêm động lực để ngẩng cao đầu hướng về phía trước. Cảm ơn các bạn thật nhiều.',
        'Vậy là quãng đời sinh viên của mình khép lại cùng với những suy tư, với dịch Covid và một hành trình dài miệt mài học tập.',
      ],
      en: [
        'My university years left me with so many memories: happy ones, sad ones, and plenty of quiet moments just sitting and watching life go by... Little by little I figured out what I was actually good at, and I found one or two friends who stood shoulder to shoulder with me. It was the time I started to understand a bit more about how life works:',
        '> "My life is tied to its seasons, and in each season there are things that fit me. Those things may stop fitting someday, maybe soon, but at least they fit me in that season."',
        'Because I understood that people meet and part, and every party has to end sometime, I don’t carry many regrets. Even in those moments I knew the joy wouldn’t last forever, and that those friends might not walk beside me in the future. So I tried to cherish them more and care for them more, to hold on to every feeling I had shared with them, then wrap it up and keep it somewhere deep in my heart.',
        'To me, Bách Khoa is a place that keeps so many beautiful memories. In four years there I wandered through every corner of the campus. It has more trees than you’d think, and the air feels fresh and strangely peaceful. At Bách Khoa I found so many friends who understood me, people who would sit down and listen to me pour my heart out. Because of them I believed in life a little more, and found the will to lift my head and keep going. Thank you all, so much.',
        'And so my student years came to a close, with all those thoughts, with Covid, and with a long road of hard study behind me.',
      ],
    },
  },
];
