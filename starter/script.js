// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Danh sách việc của nhóm chị Linh, dùng chung cho các bài tập Session 01.
const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
  { id: 'T4', title: 'Chốt danh sách khách mời', due: '2026-12-08', done: false },
  { id: 'T5', title: 'Đặt phòng họp', due: '2026-12-07', done: true },
  { id: 'T6', title: 'Gửi biên bản họp', due: '2026-12-08', done: false },
  { id: 'T7', title: 'Tổng kết năm', due: '2027-01-01', done: false },
  { id: 'T8', title: 'Viết tài liệu hướng dẫn', due: null, done: false },
];

// Ngày hôm nay theo giờ của máy, dạng 'YYYY-MM-DD' (bản đúng chốt ở Lesson 01).
function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Việc quá hạn: chưa xong và có hạn trước hôm nay.
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N1. Sắp xếp việc theo hạn =====
// sortByDue(list)
//   Đầu vào: list - mảng việc { id, title, due ('YYYY-MM-DD' hoặc null), done }.
//   Đầu ra:  mảng việc mới theo quy tắc của chị Linh (xem đề); list không bị đổi
//            (cả thứ tự lẫn từng việc trong list).
function sortByDue(list) {
  return list
      .map((item, index) => ({ item: { ...item }, index }))
      .sort((a, b) => {
        // 1. Việc chưa xong (done: false) trước, việc đã xong (done: true) sau
        if (a.item.done !== b.item.done) {
          return a.item.done ? 1 : -1;
        }

        // 2. Trong cùng nhóm trạng thái: việc có hạn trước, due: null đứng sau
        const aHasDue = a.item.due !== null && a.item.due !== undefined;
        const bHasDue = b.item.due !== null && b.item.due !== undefined;

        if (!aHasDue && !bHasDue) {
          return a.index - b.index;
        }
        if (!aHasDue) {
          return 1;
        }
        if (!bHasDue) {
          return -1;
        }

        // 3. Cả hai đều có hạn dạng 'YYYY-MM-DD': hạn sớm trước
        if (a.item.due !== b.item.due) {
          return a.item.due < b.item.due ? -1 : 1;
        }

        // 4. Cùng hạn: giữ nguyên thứ tự ban đầu
        return a.index - b.index;
      })
      .map(entry => entry.item);
}

module.exports = { tasks, todayLocal, overdue, sortByDue };

if (require.main === module) {
  console.log('Sau khi xếp:', sortByDue(tasks).map(t => t.id).join(','));
  console.log('Danh sách gốc:', tasks.map(t => t.id).join(','));
}