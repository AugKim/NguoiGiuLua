'use strict';
/* Chương 4 — Hang Sư Tử
   Ký hiệu bản đồ: xem chú thích ở đầu file js/data.js */
CHAPTERS.push({name:'Hang Sư Tử',book:'Sách Đanien',theme:'cave',hazard:'lion',
 intro:'Đanien bị ném vào hang sư tử vì vẫn trung thành cầu nguyện. Hãy tìm đường trong hang tối, tránh những con sư tử, và giải các câu đố về lòng trung tín.',
 npc:{name:'Đanien',face:'🙏',lines:['Tôi là Đanien. Vì vẫn cầu nguyện với Thiên Chúa dù có lệnh cấm, tôi đã bị ném vào hang này.','Sư tử đi lại trong hang — hãy tránh xa! Nếu chạm phải, con sẽ phải lùi về lối vào.','Ba dấu ✦ sẽ chỉ lối ra. Đừng quên mảnh cuộn sách trong một hốc đá.']},
 scrollHint:'Có một hốc đá nhỏ ở phía nam hang — cuộn sách nằm trong đó.',
 items:{},
 puzzles:{
  '1':{type:'quiz',title:'Nhịp cầu nguyện',q:'Dù biết lệnh cấm đã được ký, Đanien vẫn quỳ gối cầu nguyện mỗi ngày mấy lần?',options:['Một lần','Hai lần','Ba lần','Bảy lần'],correct:2,hint:'Sáng, trưa, chiều…',explain:'Đanien vẫn quỳ gối cầu nguyện, ngợi khen Thiên Chúa ngày ba lần như ông vẫn làm. Lòng trung thành được nuôi dưỡng bằng thói quen cầu nguyện bền bỉ.',ref:'Đn 6,11'},
  '2':{type:'explore',title:'Cửa sổ hướng về đâu',q:'Trong phòng trên lầu, Đanien mở cửa sổ hướng về thành nào khi cầu nguyện? Hãy đến đúng ô cửa và nhấn E.',targets:{x:['Cửa sổ hướng về Babylon','🪟'],y:['Cửa sổ hướng về Giêrusalem','🪟'],z:['Cửa sổ hướng về Ai Cập','🪟']},correct:'y',hint:'Thành có Đền Thờ, quê hương mà người lưu đày luôn mong nhớ.',explain:'Cửa sổ phòng Đanien mở về phía Giêrusalem, nơi có Đền Thờ. Dù sống lưu đày, lòng ông vẫn hướng về Thiên Chúa của cha ông.',ref:'Đn 6,11'},
  '3':{type:'quiz',title:'Ai bịt miệng sư tử',q:'Sáng hôm sau, Đanien thưa với vua Đariô rằng ông được bình an là nhờ đâu?',options:['Vua Đariô đã ra lệnh cho lính canh','Thiên Chúa đã sai thiên sứ đến bịt miệng sư tử','Sư tử đã ăn no từ trước','Đanien đã trốn vào góc hang'],correct:1,hint:'Một sứ giả từ trời.',explain:'Đanien thưa: Thiên Chúa của tôi đã sai thiên sứ đến bịt miệng sư tử, vì tôi vô tội trước mặt Người. Vua Đariô liền tuyên xưng Thiên Chúa của Đanien là Thiên Chúa hằng sống.',ref:'Đn 6,23-27'}},
 map:["####################",
      "#P.....#######.....#",
      "#..N...#..x..#..1..#",
      "#......#.....#.....#",
      "##.##..#..L..#..o..#",
      "#...#.............##",
      "#.o.#...L.....y....#",
      "#...####....3......#",
      "#......#..####..L..#",
      "#......#..#S.#.....G",
      "#....z......2...A..#",
      "####################"]});
