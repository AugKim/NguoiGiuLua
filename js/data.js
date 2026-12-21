'use strict';
/* ================= DỮ LIỆU GAME =================
   Bản đồ 20×12 ô. Ký hiệu:
   #  tường / cây / đá (không đi qua)   ~ nước   = cầu, ván gỗ   . đất
   P  điểm xuất phát   N  nhân vật Kinh Thánh   A  bàn thờ ngọn lửa   G  cổng ra
   S  mảnh cuộn sách   o  quả cầu ánh sáng   1-4  trạm câu đố ✦
   x y z  địa điểm cho câu đố khám phá   L  chướng ngại di chuyển (sư tử, sóng, lính)
   chữ thường khác  vật phẩm (định nghĩa trong items)                         */
const VERSE=['Ánh sáng','chiếu soi','trong bóng tối,','và bóng tối','đã không','diệt được','ánh sáng.'];
const VERSE_REF='Ga 1,5';
const TYPE={quiz:['❓','Đố kiến thức'],item:['🎒','Đố tìm đồ vật'],order:['🧩','Đố suy luận'],explore:['🧭','Đố khám phá']};

/* Mỗi chương nằm trong một file riêng ở thư mục js/chapters/ và tự thêm vào danh sách này. */
const CHAPTERS=[];
