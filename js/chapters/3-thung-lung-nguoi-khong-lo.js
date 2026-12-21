'use strict';
/* Chương 3 — Thung Lũng Người Khổng Lồ
   Ký hiệu bản đồ: xem chú thích ở đầu file js/data.js */
CHAPTERS.push({name:'Thung Lũng Người Khổng Lồ',book:'Sách Samuen',theme:'valley',hazard:'soldier',
 intro:'Gôliát người Philitinh thách thức đạo binh Israel. Hãy giúp cậu bé Đavít tìm năm viên đá nhẵn dưới lòng suối, và can đảm tránh những toán lính tuần tra.',
 npc:{name:'Đavít',face:'🧒',lines:['Tôi là Đavít, con út ông Giêsê. Tôi chỉ là một người chăn chiên.','Hãy giúp tôi tìm năm viên đá nhẵn quanh dòng suối. Tôi không cậy vào gươm giáo, nhưng cậy vào Đức Chúa.','Cẩn thận lính Philitinh tuần tra! Chạm phải chúng, con sẽ phải trở lại điểm xuất phát.']},
 scrollHint:'Cuộn sách rơi gần trại lính phía nam thung lũng.',
 items:{a:{id:'stone',name:'Viên đá nhẵn',icon:'🪨'},
        b:{id:'armor',name:'Áo giáp vua Saun',icon:'🛡️',note:'Đavít đã thử mặc áo giáp của vua Saun nhưng cởi ra, vì không quen (1 Sm 17,38-39).'},
        c:{id:'sword',name:'Thanh gươm',icon:'⚔️',note:'Đavít ra trận không có gươm trong tay; ông thắng nhờ ná và đá (1 Sm 17,50).'}},
 puzzles:{
  '1':{type:'quiz',title:'Người được xức dầu',q:'Ai đã xức dầu cho cậu bé Đavít giữa các anh của cậu?',options:['Ngôn sứ Samuen','Vua Saun','Ngôn sứ Êlia','Ông Giêsê'],correct:0,hint:'Vị ngôn sứ được Thiên Chúa gọi từ khi còn là cậu bé ở đền thờ Silô.',explain:'Ông Samuen lấy sừng dầu xức cho Đavít giữa các anh. Thiên Chúa không nhìn theo dáng vẻ bên ngoài: Người nhìn tận đáy lòng.',ref:'1 Sm 16,7.13'},
  '2':{type:'quiz',title:'Lời của người chăn chiên',q:'Đavít nói với Gôliát rằng anh ta đến với gươm, giáo và lao; còn Đavít đến nhân danh ai?',options:['Vua Saun','Đạo quân Israel','Đức Chúa các đạo binh','Sức mạnh của chính mình'],correct:2,hint:'Đavít không cậy vào loài người, cũng không cậy vào bản thân.',explain:'Đavít đến nhân danh Đức Chúa các đạo binh, Thiên Chúa của hàng ngũ Israel. Chiến thắng thuộc về Thiên Chúa, chứ không do gươm giáo.',ref:'1 Sm 17,45-47'},
  '3':{type:'item',title:'Bị của người chăn chiên',q:'Đavít chọn mang gì theo khi ra đối đầu với Gôliát? Hãy chọn vật phẩm đúng — và đủ số lượng.',need:{stone:5},hint:'Đủ năm, không hơn không kém — và đều nhặt từ lòng suối.',explain:'Đavít chọn năm hòn đá nhẵn dưới suối, bỏ vào bị chăn chiên, tay cầm ná tiến về phía Gôliát. Ông chỉ cần một viên đá — vì ông tin cậy Thiên Chúa.',ref:'1 Sm 17,40.49'},
  '4':{type:'order',title:'Con đường của Đavít',q:'Hãy sắp xếp các biến cố trong cuộc đời Đavít theo đúng thứ tự.',items:['Ngôn sứ Samuen xức dầu cho Đavít','Đavít gảy đàn cho vua Saun','Đavít hạ Gôliát','Đavít được tôn làm vua toàn cõi Israel'],hint:'Từ đồng cỏ đến cung điện, rồi ra chiến trường, và cuối cùng là ngai vàng.',explain:'Được xức dầu (1 Sm 16,13) → gảy đàn cho vua Saun (1 Sm 16,23) → hạ Gôliát (1 Sm 17) → làm vua toàn cõi Israel (2 Sm 5,3). Thiên Chúa dẫn dắt người khiêm hạ từng bước.',ref:'1 Sm 16–17; 2 Sm 5'}},
 map:["####################",
      "#P..#....o....#....#",
      "#...#..1......#.2..#",
      "#.N.....L.........##",
      "#...........##.....#",
      "#~~~~a~~~~~~##..a..#",
      "#..a...........a...#",
      "##...###..L....###.G",
      "#..o.#...3.....#...#",
      "#....#..b..S...#.A.#",
      "#..4.....a..c......#",
      "####################"]});
