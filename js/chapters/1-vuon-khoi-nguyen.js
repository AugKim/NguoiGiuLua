'use strict';
/* Chương 1 — Vườn Khởi Nguyên
   Ký hiệu bản đồ: xem chú thích ở đầu file js/data.js */
CHAPTERS.push({name:'Vườn Khởi Nguyên',book:'Sách Sáng Thế',theme:'garden',
 intro:'Thuở ban đầu, Thiên Chúa phán và muôn vật được dựng nên. Nay khu vườn chìm trong bóng tối. Hãy gặp Ađam, giải các câu đố về công trình sáng tạo, tìm đúng vật phẩm và thắp ngọn lửa đầu tiên.',
 npc:{name:'Ađam',face:'🧔',lines:['Chào người giữ ánh sáng! Ta là Ađam. Khu vườn này đã chìm vào bóng tối.','Quanh vườn có bốn dấu ✦ — mỗi dấu là một câu đố. Hãy giải hết, tìm mảnh cuộn sách bị thất lạc, rồi đến bàn thờ 🔥 để thắp ngọn lửa chân lý.','Nhặt những quả cầu sáng để đèn của con soi xa hơn. Khi bối rối, cứ quay lại hỏi ta.']},
 scrollHint:'Mảnh cuộn sách nằm ở phía nam khu vườn, giữa hai lùm cây thấp.',
 items:{a:{id:'olive',name:'Lá ô-liu',icon:'🌿',note:'Lá ô-liu là chiếc lá chim bồ câu ngậm về tàu ông Nôê sau lụt (St 8,11), không phải vật để nặn ra con người.'},
        b:{id:'dust',name:'Nắm bụi đất',icon:'🟤'},
        c:{id:'apple',name:'Trái táo',icon:'🍎',note:'Thú vị: Kinh Thánh chỉ nói “trái cây”, không hề nói đó là trái táo!'}},
 puzzles:{
  '1':{type:'quiz',title:'Lời đầu tiên',q:'Ngày thứ nhất của công trình sáng tạo, Thiên Chúa đã phán lời gì?',options:['“Phải có đất khô.”','“Phải có ánh sáng.”','“Hãy sinh sôi nảy nở.”','“Phải có các vì sao.”'],correct:1,hint:'Hãy nhìn tên trò chơi của chúng ta…',explain:'Thiên Chúa phán “Phải có ánh sáng”, và liền có ánh sáng. Người thấy ánh sáng là tốt đẹp và tách ánh sáng ra khỏi bóng tối. Mọi hành trình đức tin đều bắt đầu từ ánh sáng Thiên Chúa ban.',ref:'St 1,3-4'},
  '2':{type:'explore',title:'Cây giữa vườn',q:'Thiên Chúa truyền cho con người không được ăn trái của cây nào? Hãy đi đến đúng cây trong vườn và nhấn E.',targets:{x:['Cây trường sinh','🌳'],y:['Cây biết điều thiện điều ác','🌲'],z:['Cây vả','🌴']},correct:'y',hint:'Tên của cây nói về việc biết điều tốt và điều xấu.',explain:'Giữa vườn có cây trường sinh và cây biết điều thiện điều ác. Thiên Chúa cho con người ăn mọi cây trong vườn, chỉ trừ cây biết điều thiện điều ác. Giới răn ấy mời con người sống trong tin tưởng, nhận biết mình là thụ tạo.',ref:'St 2,9.16-17'},
  '3':{type:'quiz',title:'Con tàu Nôê',q:'Sau khi ông Nôê, gia đình và các loài vật đã vào tàu, ai đã đóng cửa tàu lại?',options:['Môsê','Nôê','Thiên Chúa','Ápraham'],correct:2,hint:'Một cử chỉ chăm sóc và che chở đến từ trên cao.',explain:'Sách Sáng Thế ghi rằng chính Đức Chúa đóng cửa tàu lại sau khi ông Nôê vào. Một chi tiết nhỏ cho thấy Thiên Chúa tự tay gìn giữ những ai tin cậy Người.',ref:'St 7,16'},
  '4':{type:'item',title:'Bệ đá của con người',q:'Thiên Chúa đã lấy gì để nặn ra con người, trước khi thổi sinh khí vào lỗ mũi? Hãy chọn vật phẩm đúng trong túi và đặt lên bệ đá.',need:{dust:1},hint:'Một thứ rất bình thường dưới chân con, ở góc tây nam khu vườn.',explain:'Đức Chúa là Thiên Chúa lấy bụi từ đất nặn ra con người, thổi sinh khí vào lỗ mũi, và con người trở nên một sinh vật. Con người vừa mỏng manh như bụi đất, vừa mang hơi thở của Thiên Chúa.',ref:'St 2,7'}},
 map:["####################",
      "#P...#.....o....#..#",
      "#....#..x.......#a.#",
      "#.1.......##.......#",
      "#....o....##..y..2.#",
      "###..###...........G",
      "#..N..#...z...o#...#",
      "#.....#....A...#.3.#",
      "#.##.......##......#",
      "#.##..b..S.##..c...#",
      "#o.......4.........#",
      "####################"]});
