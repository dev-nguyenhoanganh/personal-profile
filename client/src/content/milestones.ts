// Workplaces and schools on the Work page. The Vietnamese is the site owner's own writing, kept
// word for word: don't edit, shorten or fix it. Only `en` is a translation. A school's title is just
// its name, since the line below already has the major and the class year.
import type { When } from '@/components/Journey';
import type { Lang } from './copy';

type Words = Record<Lang, string>;

export type Milestone = {
  // picks the round logo in logos.ts
  id: string;
  title: Words;
  when: When;
  // the place, or what was studied
  detail?: Words;
  note?: Words;
  classes?: { name: string; note?: Words }[];
};

const same = (text: string): Words => ({ vi: text, en: text });

export const workplaces: Milestone[] = [
  {
    id: 'luvina-software',
    title: same('Frontend Developer at Luvina Software JSC.'),
    when: { before: 'July', year: '2021', after: '- Present' },
    detail: same('Hanoi, Vietnam'),
    note: same('Work with Adobe XD, Figma, React.js ...'),
  },
  {
    id: 'luvina-academy',
    title: same('Former Collaborator at Luvina Academy'),
    when: { before: 'October 16', year: '2020', after: '- July 2021' },
    detail: same('Hanoi, Vietnam'),
    note: same('Work with: Apache Tomcat, GlassFish, Java, Struts 2 Framework'),
  },
  {
    id: 'sanslab',
    title: same('Former Hardware Design Collaborator at Sanslab - Smart Application And Network System Lab'),
    when: { before: 'December', year: '2019', after: '- September 2020' },
    detail: same('Hanoi, Vietnam'),
    note: same('Work with Altium Designer software, C Embedded Language and Electronic components'),
  },
  {
    id: 'minh-ha-group',
    title: same('Former Collaborator at MinhHaGroup'),
    when: { before: 'July 17', year: '2019', after: '- November 8, 2019' },
    detail: same('Hanoi, Vietnam'),
    note: same('Work with Altium Designer software, C Embedded Language and Electronic components'),
  },
];

export const schools: Milestone[] = [
  {
    id: 'hust',
    title: { vi: 'Đại học Bách khoa Hà Nội', en: 'Hanoi University of Science and Technology' },
    when: { before: 'Class of', year: '2020' },
    detail: {
      vi: 'Cử nhân công nghệ Điện tử - Viễn thông',
      en: 'Bachelor of Electronics and Telecommunications Technology',
    },
    note: {
      vi: `Những năm tháng đại học đã để lại trong mình nhiều kỷ niệm: có vui, có buồn, nhiều khi cũng trầm ngâm lặng nhìn cuộc sống ... Dần dà mình nhận ra được điểm mạnh của bản thân là gì, có được một hai người anh em kề vai sát cánh. Đây là quãng thời gian mình bắt đầu hiểu hơn về quy luật vận hành của cuộc đời, rằng:
"Cuộc đời của mình nó gắn liền với từng giai đoạn, và trong từng giai đoạn đó có những thứ phù hợp với mình. Những thứ phù hợp đó, có thể là sắp tới, tương lai nó sẽ không còn phù hợp nữa, nhưng ít nhất là nó phù hợp với mình trong giai đoạn đó."
Bởi hiểu được rằng có hợp có tan, bữa tiệc nào rồi cũng đến lúc phải tàn, nên mình không có quá nhiều tiếc nuối. Vì phút giây đó mình ý thức được niềm vui của mình sẽ không kéo dài, ý thức được những người bạn ấy trong tương lai có thể sẽ không đồng hành với mình nữa. Mình phải trân trọng và dành sự quan tâm đến họ nhiều hơn, chắt chiu giữ lại từng cảm xúc mình đã có với mọi người, rồi gói gém lại cất nó vào một góc thật sâu trong tâm hồn.

Với mình, Bách Khoa là nơi lưu giữ nhiều kỷ niệm thật đẹp. Gắn bó với trường 4 năm, mình cũng đã dạo quanh từng ngóc ngách của nơi này. Kể ra thì trường mình cũng có nhiều cây xanh lắm, không khí trong lành và bình yên đến lạ. Ở Bách Khoa mình có thật nhiều bạn bè đồng cảm, những người sẵn sàng ngồi lại nghe mình tỷ tê, tâm sự. Nhờ họ, mình lại có thêm niềm tin vào cuộc đời, có thêm động lực để ngẩng cao đầu hướng về phía trước. Cảm ơn các bạn thật nhiều.

Vậy là quãng đời sinh viên của mình khép lại cùng với những suy tư, với dịch Covid và một hành trình dài miệt mài học tập.`,
      en: `My university years left me with many memories: some happy, some sad, and many times when I just sat quietly and watched life go by ... Little by little I came to see what my strengths were, and found one or two friends who stood by me like brothers. It was the time I began to understand a little more about how life works, that:
"My life is bound up with each of its stages, and in each stage there are things that suit me. Those things may no longer suit me soon, or in the future, but at least they suit me in that stage."
Knowing that people come together and part, and that every party has to end at some point, I don't have too many regrets. In those moments I was aware that my joy wouldn't last, and that those friends might not walk alongside me in the future. I had to treasure them and care about them more, hold on to every feeling I had shared with everyone, then wrap it all up and put it away in a very deep corner of my soul.

To me, Bách Khoa is a place that keeps many beautiful memories. In my 4 years there I wandered through every nook and cranny of the place. Come to think of it, my university has a lot of trees, and the air is fresh and strangely peaceful. At Bách Khoa I had so many friends who understood me, people who were ready to sit down and listen to me pour my heart out. Thanks to them, I found more faith in life, and more strength to hold my head high and look ahead. Thank you all so much.

And so my student days came to a close, along with my musings, with Covid, and with a long journey of studying hard.`,
    },
  },
  {
    id: 'nguyen-thi-minh-khai',
    title: same('Trường THPT Nguyễn Thị Minh Khai - Hà Nội'),
    when: { before: 'Class of', year: '2016' },
    note: {
      vi: `Thanh xuân của mình thực sự đã khép lại ở nơi này.
Nói thế nào nhỉ :v Đó là quãng đời mình nhớ nhất chăng? Hay phải gọi là không nỡ quên đây? :v
---
Mối tình đầu tiên của mình được sinh ra, lớn lên và kết thúc cũng dưới bóng cây nơi này. Tính tới thời điểm mình đang ngồi và gõ lại những dòng này thì thấm thoắt cũng đã gần 5 năm trôi qua rồi. Nên những gì mình nhớ chỉ là những gam màu mờ nhạt. Những giấc mơ chưa trọn vẹn! Mà thôi =))
Chuyện đã qua rồi thì xin phép mình cứ giữ nó trong lòng vậy :v
---
Năm cuối cấp thì mình mới bắt đầu sống thả phanh :v Bắt đầu làm quen với mọi người trong lớp, cố gắng sống hoà đồng nhất có thể, và . . . tất nhiên là phải tập trung để ôn thi rồi =))
Những ngày cuối cùng, cũng kịp xin được đôi ba dòng lưu bút của các bạn, may ghê gớm :'>
Bây giờ khi thoảng mình cũng lôi ra để đọc và nhớ về mà chẹp miệng: "Mình của ngày xưa đã từng là một người như thế", khẽ cười một tiếng rồi lắc đầu và tiếp tục quay cuồng với mớ bòng bong của thực tại =))
=> Hôm nay chỉ tán dóc tới đây thôi :3`,
      en: `My youth truly came to a close in this place.
How should I put it :v Is it the part of my life I miss the most? Or should I say the part I can't bear to forget? :v
---
My first love was born, grew up and ended under the shade of the trees here. By the time I'm sitting here typing these lines, almost 5 years have slipped by. So all I remember are some faded shades of color. Dreams that never came whole! Oh well =))
What's past is past, so let me just keep it in my heart :v
---
Only in my last year did I start to let loose :v I began getting to know everyone in class, tried to be as sociable as I could, and . . . of course I had to focus on studying for the exams =))
In the final days I still managed to get a few lines from my friends in my farewell notebook, so lucky :'>
Now and then I still take it out to read, look back and sigh: "The me of those days used to be someone like that", then smile a little, shake my head and go back to spinning in the tangle of the present =))
=> That's enough chit-chat for today :3`,
    },
    classes: [
      {
        name: '10A4',
        note: {
          vi: `Lớp 10, ông nào ông nấy cũng thẫn thẫn thờ thờ. Nhìn mặt thì ngu ngơ, nhưng bây giờ thì đỡ rồi :v
Có thể vẫn "ngu" nhưng mà chắc chắn là không còn "ngơ" như trước :v`,
          en: `Grade 10, every one of us was in a daze. We looked so clueless, but it's better now :v
Maybe still "dumb", but definitely not as "lost" as before :v`,
        },
      },
      {
        name: '11A4',
        note: {
          vi: `Trải qua nhiều cú shock tinh thần thì con người ta cũng sẽ tự biết cách đứng lên ấy mà :v
Thế nhưng mình cứ nằm hoài một chỗ mới ghê chứ :v`,
          en: `After enough emotional shocks, people learn how to get back up on their own :v
And yet I just kept lying there in the same spot, can you believe it :v`,
        },
      },
      {
        name: '12A4',
        note: {
          vi: `Năm cuối cùng, và cũng là năm nhiều kỷ niệm nhất =)) Các bạn chắc đã quên rồi :v
Nhưng mình sẽ vẫn nhớ về cậu bạn đã kéo mình vào một con đường "toàn tội lỗi" =))`,
          en: `The last year, and also the one with the most memories =)) You've all probably forgotten by now :v
But I'll still remember the friend who dragged me down a path "full of sin" =))`,
        },
      },
    ],
  },
  {
    id: 'my-dinh-2',
    title: same('Trường THCS Mỹ Đình 2'),
    when: { before: 'Class of', year: '2013' },
    note: {
      vi: `Để dễ nhớ về, mình sẽ đặt tên đây là "cột mốc".
Vốn là một cậu nhóc thều thều thào, thân hình thì rệu rạo, học hành lại chẳng ra sao . . . Bước sang một môi trường mới, mình nghĩ rằng phần nhân cách này phải thay đổi đi thôi. Và thế là mình bắt đầu tập chống đẩy, gập bụng, lên xà . . . Tuy rằng nó không đem lại cho mình quá nhiều kết quả :v Nhưng cũng giúp mình có thêm chút sinh lực để tiếp tục lăn lộn với dòng đời.
Môi trường mới và những người bạn mới, 2 năm đó có lẽ chưa đủ dài. Có lẽ các bạn cũng quên mất mình là ai, nhưng thôi. Không sao cả, khi nào họp lớp nhớ gọi mình nha :v`,
      en: `To make it easy to look back on, I'll name this one "the milestone".
I was a kid with a faint little voice, a rickety body, and not much to show at school . . . Stepping into a new environment, I thought this side of me had to change. And so I started doing push-ups, sit-ups, pull-ups . . . It didn't bring me all that much :v But it did give me a bit more energy to keep tumbling along with life.
A new environment and new friends, those 2 years were perhaps not long enough. Maybe you've all forgotten who I am, but oh well. It's all right, just remember to call me when there's a class reunion :v`,
    },
    classes: [{ name: '8C' }, { name: '9C' }],
  },
  {
    id: 'me-tri-secondary',
    title: same('THCS Mễ Trì'),
    when: { before: 'Class of', year: '2011' },
    note: {
      vi: `Ngoài những người bạn thời cấp 1, mình đã biết thêm một vài cậu bạn mới. Chơi với nhau cũng có thể gọi là thân vì cứ tới lớp thì chỉ mong tới giờ ra chơi để được cùng nhau lần mò tới sân trường. 2 cậu nhóc gầy nhom, lom khom dưới một khoảng trời đầy nắng :v
Chơi nhiều quá nên đứa nào cũng đen như mực, nhưng mà không sao :v Da hạt dẻ nhìn mới cute mà, phải không? =))
-----
Giai đoạn giao thời từ cấp 1 lên cấp 2, học hành thì tệ hại, nhưng mà được cái là bạn bè ai cũng thân thiện và tốt bụng. Nên khi phải ra đi, cứ lưu luyến không thôi, cứ bồi hồi một góc.`,
      en: `Besides my friends from primary school, I got to know a few new boys. You could call us close, because once in class all we wanted was for break time to come so we could find our way out to the schoolyard together. 2 skinny kids, hunched over under a sky full of sun :v
We played so much that we were all as dark as ink, but that's fine :v Chestnut skin is what looks cute, right? =))
-----
It was the in-between time from primary to secondary school. My studies were terrible, but at least all my friends were friendly and kind. So when I had to leave, I couldn't let go, and a corner of me kept aching.`,
    },
    classes: [{ name: '7D' }, { name: '6D' }],
  },
  {
    id: 'me-tri-primary',
    title: same('Trường Tiểu học Mễ Trì'),
    when: { before: 'Class of', year: '2009' },
    note: {
      vi: `Cột mốc đầu đời, đánh dấu bước chuyển mình của một cậu nhóc nghịch ngợm, ham chơi, thích la cà :v
Âu cũng là cái duyên, cái phận nên lận đận mấy thì cũng có cái hay của nó. Khi nhớ về quãng thời gian này, có một người mà mình sẽ không muốn quên đó là cô Liên - chủ nhiệm lớp mình từ Greade 4 đến Greade 5. Hồi đó mình khá chăm học, nên cũng dễ hiểu khi mình khá quý cô mà, phải không ạ? :v
----
Có một câu chuyện trường kỳ khá hay, nội dung nó thế này: Ngày đầu tiên chuyển tới trường, mình có duyên được gặp một cậu bạn lớp bên cạnh :v Người đã dẫn mình vào con đường tội lỗi :v Đã mua cho mình một cốc kem chanh, một cái nem chua :v
Và từ đó tới giờ mình cứ nhớ mãi :v
Tiếc là chưa giúp gì được cho bạn thì chúng ta đã phải chia xa rồi :v Nhưng nếu có duyên chắc sẽ gặp được nhau thôi :v
Lúc đó chúng ta sẽ có nhiều câu thứ để nhớ về lắm nhỉ :v`,
      en: `The first milestone of my life, marking the turning point of a mischievous kid who loved to play and wander about :v
I suppose it was fate, so however bumpy it was, it had its own charm. When I think back on this time, there is one person I don't want to forget: Ms. Liên, my homeroom teacher from Grade 4 to Grade 5. I was quite a hard-working student back then, so it's easy to see why I was so fond of her, isn't it? :v
----
There's a rather nice long-running story that goes like this: on my first day at the new school, fate had me meet a boy from the class next door :v The one who led me down the path of sin :v He bought me a cup of lemon ice cream and a nem chua :v
And I've remembered it ever since :v
It's a pity we had to part before I could do anything for you :v But if it's meant to be, we'll surely meet again :v
We'll have so many things to look back on then, won't we :v`,
    },
    classes: [{ name: '5A' }, { name: '4A' }],
  },
  {
    id: 'phu-kim',
    title: same('Tiểu học Phú Kim'),
    when: { before: 'Class of', year: '2006' },
    note: {
      vi: `Ngôi trường làng thân thuộc, gắn với tuổi thơ của tớ :v
Những trưa nắng gắt, bỏ bê giấc ngủ mà rủ nhau ra đồng :v Mấy đứa nhóc nghịch ngợm, quậy phá :v Rủ nhau chơi mấy trò ngây dại =)) Như là đốt đống rơm, đốt pháo :v Uýnh nhau rách áo, rách quần . . .
----
Cũng gọi là có cái tuổi thơ dữ dội, ngồi nhớ về cũng có cái để bồi hồi :v
Chỉ tiếc là tới nay đã 13 năm trôi qua rồi, các bạn đã không còn nhớ mình là ai nữa :v
Mỗi lần về quê lại thèm một chút cảm giác bạn bè thân thiết, rủ nhau ngồi dưới khóm tre làng, mà hàn huyên :v Nhưng mà có vẻ nó hơi xa vời rồi :v`,
      en: `The familiar village school, tied to my childhood :v
On scorching middays we'd skip our naps and head out to the fields together :v A bunch of naughty, rowdy kids :v Playing all sorts of silly games =)) Like burning haystacks and setting off firecrackers :v Fighting until our shirts and trousers were torn . . .
----
You could say it was a wild childhood, one that still stirs something when I sit and look back :v
It's just a pity that 13 years have gone by, and my friends no longer remember who I am :v
Every time I go back to my home village I long for that feeling of close friends, sitting together under the village bamboo and catching up :v But it seems a bit out of reach now :v`,
    },
  },
];
