'use strict';
/* Chương 6 — Biển Hồ Trong Bão
   Ký hiệu bản đồ: xem chú thích ở đầu file js/data.js */
CHAPTERS.push({name:'Biển Hồ Trong Bão',book:'Tin Mừng',theme:'sea',hazard:'wave',hazardOn:'=',rain:true,
 intro:'Gió ngược, sóng lớn, thuyền các môn đệ chao đảo. Hãy vượt qua những con sóng trên cầu ván, gom bánh và cá, và giải câu đố về phép lạ và lời giảng của Đức Giêsu.',
 npc:{name:'Phêrô',face:'🎣',lines:['Tôi là Simôn Phêrô. Đêm ấy sóng gió ngược chiều, thuyền chúng tôi bị chao đảo giữa biển hồ…','Bánh và cá rơi vãi khắp hai bờ: năm chiếc bánh, hai con cá. Hãy gom đủ!','Cẩn thận những con sóng trên cầu ván. Mảnh cuộn sách nằm trên hòn đảo nhỏ giữa hồ.']},
 scrollHint:'Trên hòn đảo nhỏ giữa biển hồ — đi theo cầu ván dọc.',
 items:{a:{id:'bread',name:'Bánh',icon:'🍞'},b:{id:'fish',name:'Cá',icon:'🐟'}},
 puzzles:{
  '1':{type:'item',title:'Bờ hồ hoang vắng',q:'Trước đêm bão, Đức Giêsu cầm lấy những gì, ngước mắt lên trời, dâng lời chúc tụng rồi bẻ ra cho dân chúng ăn no? Hãy dâng đủ vật phẩm.',need:{bread:5,fish:2},hint:'Năm và hai.',explain:'Chỉ có năm chiếc bánh và hai con cá, nhưng Đức Giêsu đã cho đám đông ăn no, còn thu lại mười hai thúng đầy. Ngay sau đó, Người bắt các môn đệ xuống thuyền qua bờ bên kia.',ref:'Mt 14,17-22'},
  '2':{type:'quiz',title:'Bước đi trên mặt nước',q:'Phêrô xin Thầy truyền cho ông đi trên mặt nước mà đến với Thầy. Đức Giêsu đáp lại bằng lời nào?',options:['“Hãy đứng dậy!”','“Đừng sợ!”','“Hãy đến!”','“Hãy đi theo Thầy!”'],correct:2,hint:'Chỉ một lời mời ngắn gọn — và Phêrô bước ra khỏi thuyền.',explain:'Đức Giêsu mời Phêrô đến với Người, và Phêrô bước đi trên mặt nước. Lời “Đừng sợ!” Người đã nói với tất cả các môn đệ ngay trước đó (c. 27). Khi thấy gió mạnh, Phêrô sợ và bắt đầu chìm; Đức Giêsu nắm lấy tay ông và trách ông kém tin (c. 30-31).',ref:'Mt 14,27-31'},
  '3':{type:'quiz',title:'Bên bờ giếng Giacóp',q:'Đức Giêsu đã xin người phụ nữ Samari điều gì bên bờ giếng?',options:['Cho tôi xin chút bánh','Cho tôi xin chút nước uống','Hãy dẫn tôi vào thành','Hãy gọi chồng chị đến đây'],correct:1,hint:'Một điều rất bình thường, nhưng mở đầu cho cuộc gặp gỡ làm thay đổi cuộc đời.',explain:'Đức Giêsu mở đầu bằng một lời xin rất đời thường: cho tôi xin chút nước uống. Từ đó Người dẫn chị đến với “nước hằng sống”. Lời “Hãy gọi chồng chị đến đây” chỉ đến sau trong cuộc trò chuyện.',ref:'Ga 4,7.10.16'}},
 map:["####################",
      "#P...~~~~~~~~~~~...#",
      "#.N..~~~~~~~~~~~.2.#",
      "#.a..=====L=====.a.#",
      "#....~~~~~=~~~~~...#",
      "#.1..~~~~...~~~~.b.#",
      "#.a..~~~~.S.~~~~...G",
      "#..o.~~~~...~~~~.a.#",
      "#.b..~~~~~=~~~~~...#",
      "#.a..=====L=====.3.#",
      "#.A..~~~~~~~~~~~.o.#",
      "####################"]});
