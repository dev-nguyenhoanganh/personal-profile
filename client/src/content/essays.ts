// Personal essays written by Hoàng Anh. The Vietnamese text is kept exactly as written;
// only paragraph breaks were added where sentences ran together.
// A paragraph starting with "> " is shown as a quote.

export type Essay = {
  slug: string;
  date: string;
  dateLabel: string;
  title: { vi: string; en: string };
  paragraphs: { vi: string[]; en: string[] };
};

export const essays: Essay[] = [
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
