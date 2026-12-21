'use strict';
/* Chương 5 — Ngôi Sao Bêlem
   Ký hiệu bản đồ: xem chú thích ở đầu file js/data.js */
CHAPTERS.push({name:'Ngôi Sao Bêlem',book:'Các Tin Mừng',theme:'night',star:true,
 intro:'Đêm Bêlem, một ngôi sao dẫn đường. Hãy theo ánh sao, tìm nơi Hài Nhi nằm, gom các lễ vật quý và giải câu đố về mầu nhiệm Giáng Sinh.',
 npc:{name:'Mục đồng',face:'🐑',lines:['Đêm nay chúng tôi đang canh giữ đàn chiên thì vinh quang Chúa chiếu tỏa chung quanh!','Thiên sứ bảo: Đấng Cứu Độ đã sinh ra cho anh em. Hãy theo ánh sao mà tìm Người.','Các nhà chiêm tinh đánh rơi lễ vật quanh làng. Hãy nhặt lại — nhưng coi chừng, có một món không thuộc về họ.']},
 scrollHint:'Phía nam làng Bêlem, gần con đường dẫn ra đồng cỏ.',
 items:{a:{id:'gold',name:'Vàng',icon:'🪙'},b:{id:'incense',name:'Nhũ hương',icon:'🏺'},c:{id:'myrrh',name:'Mộc dược',icon:'⚱️'},
        d:{id:'oil',name:'Bình dầu ô-liu',icon:'🫒',note:'Dầu ô-liu rất quý, nhưng không có trong lễ vật của các nhà chiêm tinh.'}},
 puzzles:{
  '1':{type:'explore',title:'Nơi Hài Nhi nằm',q:'Bà Maria sinh con trai đầu lòng, lấy tã bọc con và đặt nằm ở đâu? Hãy theo ánh sao, đến đúng nơi và nhấn E.',targets:{x:['Quán trọ','🏠'],y:['Máng cỏ','🌾'],z:['Cung điện vua Hêrôđê','🏛️']},correct:'y',hint:'Không có chỗ trong nhà trọ… Hãy nhìn nơi ngôi sao dừng lại.',explain:'Bà Maria đặt Hài Nhi nằm trong máng cỏ, vì hai ông bà không tìm được chỗ trong nhà trọ. Con Thiên Chúa đến với chúng ta trong khiêm hạ.',ref:'Lc 2,7'},
  '2':{type:'item',title:'Bảo tráp các nhà chiêm tinh',q:'Các nhà chiêm tinh mở bảo tráp và dâng Hài Nhi những lễ vật gì? Hãy chọn đủ các lễ vật rồi dâng.',need:{gold:1,incense:1,myrrh:1},hint:'Ba lễ vật — một quý kim, hai loại hương liệu.',explain:'Các nhà chiêm tinh sấp mình thờ lạy Hài Nhi và dâng vàng, nhũ hương và mộc dược. Truyền thống Giáo Hội thấy ở đó: vàng dâng Vua, nhũ hương dâng Thiên Chúa, mộc dược báo trước cuộc khổ nạn.',ref:'Mt 2,11'},
  '3':{type:'order',title:'Những ngày Giáng Sinh',q:'Hãy sắp xếp các biến cố theo đúng thứ tự Tin Mừng thuật lại.',items:['Sứ thần truyền tin cho Đức Maria','Đức Giêsu sinh ra tại Bêlem','Các mục đồng đến thăm Hài Nhi','Các nhà chiêm tinh đến thờ lạy','Thánh Giuse đưa gia đình trốn sang Ai Cập'],hint:'Mục đồng đến ngay trong đêm; các nhà chiêm tinh đi đường xa nên đến sau.',explain:'Truyền tin (Lc 1,26-38) → Giáng Sinh (Lc 2,1-7) → mục đồng (Lc 2,8-20) → các nhà chiêm tinh (Mt 2,1-12) → trốn sang Ai Cập (Mt 2,13-15).',ref:'Lc 1–2; Mt 2'}},
 map:["####################",
      "#P....#......o.....#",
      "#..N..#..x.....1...#",
      "#.....#.......##...#",
      "#..a.....##...##.c.#",
      "###..###.##........#",
      "#........o....y....G",
      "#.b..##......###...#",
      "#....##..2.......d.#",
      "#..z.........S.....#",
      "#o......3.....A....#",
      "####################"]});
