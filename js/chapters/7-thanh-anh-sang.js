'use strict';
/* Chương 7 — Thành Ánh Sáng
   Ký hiệu bản đồ: xem chú thích ở đầu file js/data.js */
CHAPTERS.push({name:'Thành Ánh Sáng',book:'Sách Khải Huyền',theme:'city',
 intro:'Trời mới đất mới, thành Giêrusalem mới từ trời xuống. Hãy giải những câu đố cuối cùng, thắp ngọn lửa thứ bảy và mở Cổng Ánh Sáng.',
 npc:{name:'Gioan',face:'🧓',lines:['Tôi là Gioan. Trên đảo Pátmô, tôi được thấy trời mới đất mới và thành thánh từ trời xuống.','Thành này không cần mặt trời, vì đã có một Ánh Sáng khác chiếu soi.','Khi đủ bảy ngọn lửa chân lý, Cổng Ánh Sáng sẽ mở — và con sẽ ghép lại Lời đã được trao qua bảy mảnh cuộn sách.']},
 scrollHint:'Trong một góc tường thành phía tây nam.',
 items:{},
 puzzles:{
  '1':{type:'quiz',title:'Điều không còn nữa',q:'Trong thị kiến về Giêrusalem mới, điều gì sẽ không còn nữa?',options:['Niềm vui và hy vọng','Sự sống và ánh sáng','Sự chết, tang tóc, kêu than và đau khổ','Lời ca tụng Thiên Chúa'],correct:2,hint:'Thiên Chúa sẽ lau khô mọi giọt lệ…',explain:'Thiên Chúa sẽ lau khô mọi giọt lệ trên mắt họ; sự chết không còn nữa, cũng chẳng còn tang tóc, kêu than và đau khổ, vì những điều cũ đã biến mất.',ref:'Kh 21,4'},
  '2':{type:'quiz',title:'Ngọn đèn của thành',q:'Thành thánh không cần mặt trời hay mặt trăng chiếu sáng. Vì sao vậy?',options:['Vì thành được xây bằng vàng ròng','Vì vinh quang Thiên Chúa chiếu sáng và Con Chiên là ngọn đèn của thành','Vì ở đó luôn có ngàn vì sao','Vì các thiên thần cầm đuốc canh thành'],correct:1,hint:'Ngọn đèn ấy là Đấng đã chịu sát tế.',explain:'Vinh quang Thiên Chúa chiếu sáng thành, và Con Chiên là ngọn đèn của thành. Mọi ngọn đèn nhỏ chúng ta giữ trên hành trình đều hướng về Ánh Sáng ấy.',ref:'Kh 21,23'},
  '3':{type:'explore',title:'Dòng chảy từ ngai',q:'Từ ngai Thiên Chúa và Con Chiên chảy ra điều gì, trong suốt như pha lê? Hãy đến đúng nơi và nhấn E.',targets:{x:['Dòng sông nước trường sinh','💧'],y:['Kho châu báu','💎'],z:['Tháp canh','🗼']},correct:'x',hint:'Hãy tìm nơi có nước, ở góc đông bắc của thành.',explain:'Thiên thần chỉ cho Gioan thấy dòng sông nước trường sinh chảy ra từ ngai Thiên Chúa và Con Chiên. Hai bên bờ có cây trường sinh — chính cây của Vườn Khởi Nguyên, nay được trao lại cho con người.',ref:'Kh 22,1-2'}},
 map:["####################",
      "#P...#.....o...~~~.#",
      "#.N..#..1......~~~x#",
      "#....#.........~~~.#",
      "#.........##...~~~.#",
      "###..##...##.......#",
      "#..y.......2....o..#",
      "#.....###.....###..#",
      "#.o...#S......#z...#",
      "#.....#....3..#....#",
      "#.....A............G",
      "####################"]});
