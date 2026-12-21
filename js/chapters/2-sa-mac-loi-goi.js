'use strict';
/* Chương 2 — Sa Mạc Lời Gọi
   Ký hiệu bản đồ: xem chú thích ở đầu file js/data.js */
CHAPTERS.push({name:'Sa Mạc Lời Gọi',book:'Sách Xuất Hành',theme:'desert',
 intro:'Giữa sa mạc, một bụi gai bốc cháy mà không bị thiêu rụi. Hãy cùng Aharon tìm nơi Thiên Chúa gọi Môsê, khám phá danh Người, và vượt qua Biển Đỏ.',
 npc:{name:'Aharon',face:'👴',lines:['Ta là Aharon, anh của Môsê. Em ta đang chăn chiên ở mạn sa mạc thì Thiên Chúa gọi.','Hãy tìm các vật phẩm trên cát: không phải vật nào cũng đúng. Có một vật Môsê sẽ giơ lên trên mặt biển.','Bốn dấu ✦ đang chờ con. Giải xong, nhớ tìm mảnh cuộn sách rồi thắp lửa ở bàn thờ.']},
 scrollHint:'Hãy tìm ở bãi cát phía nam, không xa bờ biển.',
 items:{a:{id:'staff',name:'Cây gậy',icon:'🪵'},
        b:{id:'sandals',name:'Đôi dép',icon:'🩴',note:'Đôi dép nhắc lúc Môsê phải cởi dép vì đứng trên đất thánh (Xh 3,5) — nhưng không phải vật giơ lên trên biển.'},
        c:{id:'sword',name:'Thanh gươm',icon:'🗡️',note:'Dân không vượt biển nhờ vũ khí, nhưng nhờ quyền năng Thiên Chúa.'}},
 puzzles:{
  '1':{type:'explore',title:'Nơi Thiên Chúa gọi',q:'Khi Môsê chăn chiên gần núi Thiên Chúa, Người đã tỏ mình và gọi ông từ đâu? Hãy đi đến đúng nơi và nhấn E.',targets:{x:['Bụi gai bốc cháy','🔥'],y:['Giếng nước','🪣'],z:['Lều mục tử','⛺']},correct:'x',hint:'Một ngọn lửa lạ: cháy mà không thiêu rụi.',explain:'Thiên thần của Đức Chúa hiện ra với Môsê trong ngọn lửa từ giữa bụi cây; bụi cây cháy mà không bị thiêu rụi. Thiên Chúa gọi “Môsê! Môsê!” và bảo ông cởi dép, vì nơi ông đứng là đất thánh.',ref:'Xh 3,1-5'},
  '2':{type:'quiz',title:'Danh Thánh',q:'Khi Môsê hỏi danh Thiên Chúa, Người đã trả lời thế nào?',options:['“Ta là Đấng Hiện Hữu.”','“Ta là Thiên Chúa toàn năng.”','“Ta là Mục Tử nhân lành.”','“Ta là ánh sáng thế gian.”'],correct:0,hint:'Danh xưng ấy nói về Đấng luôn có đó, hằng hiện diện với dân Người.',explain:'Thiên Chúa mạc khải danh Người: “Ta là Đấng Hiện Hữu”. Người là Đấng luôn hiện diện và đồng hành với dân trên hành trình giải phóng. (Hai câu “Mục Tử nhân lành” và “ánh sáng thế gian” là lời Đức Giêsu trong Tin Mừng Gioan.)',ref:'Xh 3,13-15'},
  '3':{type:'item',title:'Bờ Biển Đỏ',q:'Dân Israel bị kẹt giữa biển và quân Pharaô. Thiên Chúa bảo Môsê giơ vật gì lên và đưa tay trên mặt biển? Hãy dâng đúng vật phẩm.',need:{staff:1},hint:'Vật mà Môsê vẫn cầm khi chăn chiên.',explain:'Thiên Chúa bảo Môsê giơ gậy lên, đưa tay trên biển và rẽ nước ra, để con cái Israel đi giữa lòng biển như trên đất khô.',ref:'Xh 14,16.21-22'},
  '4':{type:'order',title:'Hành trình Xuất Hành',q:'Hãy sắp xếp các biến cố theo đúng thứ tự trong sách Xuất Hành.',items:['Thiên Chúa gọi Môsê từ bụi gai','Mười tai ương giáng xuống Ai Cập','Dân Israel vượt qua Biển Đỏ','Thiên Chúa ban Mười Điều Răn trên núi Xinai'],hint:'Thiên Chúa giải phóng dân trước, rồi mới ban Lề Luật.',explain:'Bụi gai (Xh 3) → các tai ương (Xh 7–11) → vượt biển (Xh 14) → giao ước tại Xinai (Xh 19–20). Thiên Chúa giải phóng dân trước, rồi ban Lề Luật để họ sống tự do như dân của Người.',ref:'Xh 3–20'}},
 map:["####################",
      "#P....#.....o...####",
      "#.....#..x.........#",
      "#..N.....##....2...#",
      "#..4.....##........#",
      "##..###.......#....G",
      "#o..#...y..1..#....#",
      "#...#.......a.#..o.#",
      "#.....b.....###....#",
      "#..z.....S......~~~#",
      "#...c...A.....3.~~~#",
      "####################"]});
