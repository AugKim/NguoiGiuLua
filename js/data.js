'use strict';
/* ================= DỮ LIỆU GAME =================
   Bản đồ 32×20 ô, mỗi chương 20 nhiệm vụ. Ký hiệu:
   #  tường / cây / đá (không đi qua)   ~ nước   = cầu, ván gỗ   . đất
   P  điểm xuất phát   N  nhân vật Kinh Thánh   A  bàn thờ ngọn lửa   G  cổng ra
   S  mảnh cuộn sách   o  quả cầu ánh sáng   L  chướng ngại di chuyển (sư tử, sóng, lính)
   chữ HOA khác (B C D E F H …)  trạm nhiệm vụ ✦ — khóa trong puzzles
   chữ thường khác  địa điểm khám phá (khóa trong targets) hoặc vật phẩm (khóa trong items)
   Có thể sửa bản đồ bằng tay: mỗi dòng đúng 32 ký tự, giữ tường # quanh viền.   */
const VERSE=['Ánh sáng','chiếu soi','trong bóng tối,','và bóng tối','đã không','diệt được','ánh sáng.'];
const VERSE_REF='Ga 1,5';
const TYPE={quiz:['❓','Đố kiến thức'],item:['🎒','Đố tìm đồ vật'],order:['🧩','Đố suy luận'],explore:['🧭','Đố khám phá']};

/* Mỗi chương nằm trong một file riêng ở thư mục js/chapters/ và tự thêm vào danh sách này. */
const CHAPTERS=[];
