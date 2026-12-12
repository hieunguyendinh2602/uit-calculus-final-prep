import type { RoadmapDay } from '../types/study';

export const ROADMAP_DAYS: RoadmapDay[] = [
  {
    day: 1,
    week: 1,
    title: 'Khởi động: Cầu nối 1 biến & Đạo hàm riêng / Gradient',
    goal: 'Lấy lại cảm giác đạo hàm, nguyên hàm vàng trong 15 phút và nắm vững đạo hàm riêng + vector Gradient (nền cho mọi chương sau).',
    durationLabel: '2 giờ',
    moduleIds: ['m0-bridge', 'm1-multivar'],
    checklist: [
      { id: 'd1-1', label: 'Đọc Module 0: Bảng vàng đạo hàm/nguyên hàm & 3 mẹo Casio 580/880', type: 'lesson', targetView: 'modules', targetId: 'm0-bridge' },
      { id: 'd1-2', label: 'Đọc Module 1 (Phần 1): Đạo hàm riêng cấp 1–2, vi phân & Gradient', type: 'lesson', targetView: 'modules', targetId: 'm1-multivar' },
      { id: 'd1-3', label: 'Làm 2 bài tập cơ bản ở Module 0 & Module 1', type: 'exercise', targetView: 'modules', targetId: 'm1-multivar' },
      { id: 'd1-4', label: 'Xem 10 phút đầu video UIT Knowledge để hiểu bức tranh đề thi mới', type: 'video', targetView: 'videos', targetId: 'cpKgTsVsXQ8' },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Phân tích cấu trúc đề thi UIT', timeLabel: '0:56', startSeconds: 56, relevance: 'core' },
    ],
  },
  {
    day: 2,
    week: 1,
    title: 'Cực trị 2 biến, Ma trận Hessian & Tính lồi',
    goal: 'Thành thạo xét cực trị thầy Đức (r, s, t, rt-s^2) và kiểm tra ma trận Hessian nửa xác định dương (bước 1 của mọi bài KKT).',
    durationLabel: '2.5 giờ',
    moduleIds: ['m1-multivar', 'm5-opt'],
    checklist: [
      { id: 'd2-1', label: 'Học Module 1 (Phần 2): Cực trị tự do (rt - s^2) & nhân tử Lagrange', type: 'lesson', targetView: 'modules', targetId: 'm1-multivar' },
      { id: 'd2-2', label: 'Học Module 5 (Phần 1): Tính lồi & kiểm tra Hessian (OP_nopause tr. 25–34)', type: 'lesson', targetView: 'modules', targetId: 'm5-opt' },
      { id: 'd2-3', label: 'Làm bài tập Hessian & thử bài "Tìm lỗi sai" ở Module 1', type: 'exercise', targetView: 'modules', targetId: 'm5-opt' },
    ],
    videoRefs: [
      { videoId: 'rSzVhoy_f3E', label: 'Ôn Cực trị hàm 2 biến (tham khảo)', timeLabel: '13:30', startSeconds: 810, relevance: 'core' },
    ],
  },
  {
    day: 3,
    week: 1,
    title: 'Tích phân kép cơ bản & Kỹ năng vẽ miền R',
    goal: 'Hiểu bản chất Định lý Fubini, vẽ chính xác đường thẳng, parabol, đường tròn trên mặt phẳng Oxy để đọc đúng cận trên–dưới, trái–phải.',
    durationLabel: '2.5 giờ',
    moduleIds: ['m2-double'],
    checklist: [
      { id: 'd3-1', label: 'Đọc Module 2 (Phần 1): Fubini & cách xác định cận trên miền R', type: 'lesson', targetView: 'modules', targetId: 'm2-double' },
      { id: 'd3-2', label: 'Thử công cụ SVG Tương tác bật/tắt lớp chiếu Ox <-> Oy', type: 'lesson', targetView: 'modules', targetId: 'm2-double' },
      { id: 'd3-3', label: 'Giải Bài 1 & Bài 2 trong Module 2 (miền tam giác & parabol-thẳng)', type: 'exercise', targetView: 'modules', targetId: 'm2-double' },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Ôn tập đổi thứ tự tích phân', timeLabel: '1:46', startSeconds: 106, relevance: 'core' },
    ],
  },
  {
    day: 4,
    week: 1,
    title: 'Đổi thứ tự lấy tích phân — Ăn trọn Câu 1',
    goal: 'Giải trơn tru dạng ghép 2 miền (như đề UIT HK1 22-23, HK1 23-24) và không bao giờ nhầm cận biến thiên với cận hằng số.',
    durationLabel: '3 giờ',
    moduleIds: ['m2-double'],
    checklist: [
      { id: 'd4-1', label: 'Xem video giải bài đổi thứ tự (UIT Knowledge + Thùy HK1 23-24)', type: 'video', targetView: 'videos', targetId: 'JHIfufV6FM0' },
      { id: 'd4-2', label: 'Giải Bài 3, 4 trong Module 2 (Ví dụ 5.5 & Đề UIT HK1 23-24 Câu 1)', type: 'exercise', targetView: 'modules', targetId: 'm2-double' },
      { id: 'd4-3', label: 'Hoàn thành bài Tìm lỗi sai (đổi thứ tự tích phân)', type: 'exercise', targetView: 'modules', targetId: 'm2-double' },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Giải bài đổi thứ tự', timeLabel: '7:01', startSeconds: 421, relevance: 'core' },
      { videoId: 'JHIfufV6FM0', label: 'Câu 1 Đề UIT HK1 23-24', timeLabel: '01:50', startSeconds: 110, relevance: 'core' },
    ],
  },
  {
    day: 5,
    week: 1,
    title: 'Tích phân kép trong Tọa độ cực (Jacobian r)',
    goal: 'Thuộc lòng hệ thức x = r cos φ, y = r sin φ, không quên r dr dφ và biết xử lý đường tròn lệch tâm x^2+y^2 = 2y.',
    durationLabel: '2.5 giờ',
    moduleIds: ['m2-double'],
    checklist: [
      { id: 'd5-1', label: 'Đọc Module 2 (Phần 2): Tọa độ cực & đường tròn lệch tâm (Ví dụ 5.7)', type: 'lesson', targetView: 'modules', targetId: 'm2-double' },
      { id: 'd5-2', label: 'Giải Bài 5 & Bài 6 Module 2 (Tọa độ cực & Đề HK1 22-23 Câu 1)', type: 'exercise', targetView: 'modules', targetId: 'm2-double' },
      { id: 'd5-3', label: 'Ôn 5 Flashcard phần Tích phân kép', type: 'flashcard', targetView: 'flashcards' },
    ],
    videoRefs: [
      { videoId: 'co1lnrl7yBk', label: 'Câu 1 Đề HK1 22-23 (đường tròn lệch tâm)', timeLabel: '02:21', startSeconds: 141, relevance: 'core' },
    ],
  },
  {
    day: 6,
    week: 1,
    title: 'Tích phân bội ba & Tọa độ trụ',
    goal: 'Nhận diện được 7 mặt bậc 2, biết chiếu khối V xuống mặt phẳng Oxy để lấy cận z và chuyển sang tọa độ trụ.',
    durationLabel: '3 giờ',
    moduleIds: ['m3-triple'],
    checklist: [
      { id: 'd6-1', label: 'Đọc Module 3 (Phần 1 & 2): Mặt bậc 2, chiếu Oxy & Tọa độ trụ', type: 'lesson', targetView: 'modules', targetId: 'm3-triple' },
      { id: 'd6-2', label: 'Xem sơ đồ SVG 3D phân biệt Trụ (r, φ, z) vs Cầu (ρ, θ, φ)', type: 'lesson', targetView: 'modules', targetId: 'm3-triple' },
      { id: 'd6-3', label: 'Giải Bài 1, 2, 3 trong Module 3 (Tứ diện, nửa cầu, miền trụ lệch tâm)', type: 'exercise', targetView: 'modules', targetId: 'm3-triple' },
    ],
    videoRefs: [
      { videoId: 'sAck3KyiwiA', label: 'Câu 2 Đề UIT HK1 24-25 (Thể tích/Bội ba)', timeLabel: '19:45', startSeconds: 1185, relevance: 'core' },
    ],
  },
  {
    day: 7,
    week: 1,
    title: 'Tọa độ cầu (ρ² sin θ) & Tổng ôn Tuần 1',
    goal: 'Chốt gọn bài toán giao mặt nón và mặt cầu kinh điển trong đề thi UIT và hệ thống hóa toàn bộ kiến thức Tuần 1.',
    durationLabel: '3 giờ',
    moduleIds: ['m3-triple'],
    checklist: [
      { id: 'd7-1', label: 'Đọc Module 3 (Phần 3): Tọa độ cầu & cách tính góc θ của mặt nón', type: 'lesson', targetView: 'modules', targetId: 'm3-triple' },
      { id: 'd7-2', label: 'Giải Bài 4 & 5 Module 3 (Đề UIT HK1 22-23 Câu 2 & HK1 23-24 Câu 2)', type: 'exercise', targetView: 'modules', targetId: 'm3-triple' },
      { id: 'd7-3', label: 'Làm hết 2 bài Tìm lỗi sai Module 3 & rà Flashcard Tuần 1', type: 'flashcard', targetView: 'flashcards' },
    ],
    videoRefs: [
      { videoId: 'JHIfufV6FM0', label: 'Câu 2 HK1 23-24 (nón & mặt cầu)', timeLabel: '21:25', startSeconds: 1285, relevance: 'core' },
      { videoId: 'co1lnrl7yBk', label: 'Câu 2 HK1 22-23 (nón & mặt cầu)', timeLabel: '32:17', startSeconds: 1937, relevance: 'core' },
    ],
  },
  {
    day: 8,
    week: 2,
    title: 'PTVP Cấp 1: Phân ly, Đẳng cấp & Toàn phần',
    goal: 'Nhận dạng nhanh trong 5 giây 3 dạng PTVP cấp 1 cơ bản của Chương 6 và làm sạch không sai dấu.',
    durationLabel: '2.5 giờ',
    moduleIds: ['m4-ode'],
    checklist: [
      { id: 'd8-1', label: 'Đọc Module 4 (Phần 1): PTVP Phân ly, Đẳng cấp (y=xu) & Toàn phần', type: 'lesson', targetView: 'modules', targetId: 'm4-ode' },
      { id: 'd8-2', label: 'Giải Bài 1 & Bài 2 trong Module 4', type: 'exercise', targetView: 'modules', targetId: 'm4-ode' },
      { id: 'd8-3', label: 'Xem phần ôn PTVP cấp 1 của UIT Knowledge', type: 'video', targetView: 'videos', targetId: 'cpKgTsVsXQ8' },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Ôn tập PTVP cấp 1', timeLabel: '20:09', startSeconds: 1209, relevance: 'core' },
    ],
  },
  {
    day: 9,
    week: 2,
    title: 'PTVP Cấp 1: Tuyến tính & Bernoulli (Né bẫy x\'(y))',
    goal: 'Thuộc nằm lòng công thức nghiệm tuyến tính, biến đổi Bernoulli và nhận ra ngay khi đề đảo vai trò x(y) như đề HK1 22-23.',
    durationLabel: '3 giờ',
    moduleIds: ['m4-ode'],
    checklist: [
      { id: 'd9-1', label: 'Đọc Module 4 (Phần 2): PTVP Tuyến tính cấp 1 & Bernoulli', type: 'lesson', targetView: 'modules', targetId: 'm4-ode' },
      { id: 'd9-2', label: 'Giải Bài 3 & Bài 4 Module 4 (Đề HK1 23-24 Câu 5a & HK1 22-23 Câu 5a)', type: 'exercise', targetView: 'modules', targetId: 'm4-ode' },
      { id: 'd9-3', label: 'Làm bài Tìm lỗi sai Bernoulli & xem video chữa Câu 5a', type: 'video', targetView: 'videos', targetId: 'ceBpZ_HbDbI' },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Giải PTVP cấp 1', timeLabel: '30:24', startSeconds: 1824, relevance: 'core' },
      { videoId: 'ceBpZ_HbDbI', label: 'Chữa Câu 5a HK1 22-23 (Dễ hiểu)', timeLabel: '14:08', startSeconds: 848, relevance: 'core' },
    ],
  },
  {
    day: 10,
    week: 2,
    title: 'PTVP Cấp 2 Hệ số hằng & Bẫy Cộng hưởng',
    goal: 'Ăn trọn điểm phần PTVP cấp 2 bằng bảng mẫu 3 trường hợp Δ và quy tắc nhân x / x² khi cộng hưởng.',
    durationLabel: '3 giờ',
    moduleIds: ['m4-ode'],
    checklist: [
      { id: 'd10-1', label: 'Đọc Module 4 (Phần 3): PT đặc trưng & Phương pháp hệ số bất định', type: 'lesson', targetView: 'modules', targetId: 'm4-ode' },
      { id: 'd10-2', label: 'Giải Bài 5 & Bài 6 Module 4 (Cộng hưởng mũ & Lượng giác)', type: 'exercise', targetView: 'modules', targetId: 'm4-ode' },
      { id: 'd10-3', label: 'Làm bài Tìm lỗi sai PTVP cấp 2 & ôn Flashcard Chương 6', type: 'flashcard', targetView: 'flashcards' },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Ôn & giải PTVP cấp 2', timeLabel: '38:13', startSeconds: 2293, relevance: 'core' },
      { videoId: 'ceBpZ_HbDbI', label: 'Chữa Câu 5b HK1 22-23', timeLabel: '23:02', startSeconds: 1382, relevance: 'core' },
    ],
  },
  {
    day: 11,
    week: 2,
    title: 'Bài toán Tối ưu có ràng buộc — Điều kiện KKT',
    goal: 'Trình bày chuẩn chỉnh từ A–Z một bài KKT theo đúng ký hiệu thầy Đức L(x, α, β), kiểm tra lồi Hessian, điều kiện Slater và xét đủ trường hợp.',
    durationLabel: '3 giờ',
    moduleIds: ['m5-opt'],
    checklist: [
      { id: 'd11-1', label: 'Đọc Module 5 (Phần 2): Hàm Lagrange, Slater & 4 nhóm điều kiện KKT', type: 'lesson', targetView: 'modules', targetId: 'm5-opt' },
      { id: 'd11-2', label: 'Giải Bài 2, 3, 4 Module 5 (Ví dụ 4.17, Bài 1 & Bài 2 tr. 59 OP_nopause)', type: 'exercise', targetView: 'modules', targetId: 'm5-opt' },
      { id: 'd11-3', label: 'Làm bài Tìm lỗi sai KKT (quên α >= 0 và Slater)', type: 'exercise', targetView: 'modules', targetId: 'm5-opt' },
    ],
    videoRefs: [
      { videoId: 'WjRRxO4HSqM', label: 'BHTCNPM Training CK1 25-26 Buổi 1', timeLabel: '0:00', startSeconds: 0, relevance: 'core' },
    ],
  },
  {
    day: 12,
    week: 2,
    title: 'Gradient Descent (Backtracking Armijo) & Rà KKT',
    goal: 'Thành thạo lặp Gradient Descent x_{k+1} = x_k - t_k ∇f(x_k) và bấm Casio 580/880 kiểm tra điều kiện Armijo chính xác 6 số thập phân.',
    durationLabel: '3 giờ',
    moduleIds: ['m5-opt'],
    checklist: [
      { id: 'd12-1', label: 'Đọc Module 5 (Phần 3): Exact vs Backtracking Line Search (Armijo)', type: 'lesson', targetView: 'modules', targetId: 'm5-opt' },
      { id: 'd12-2', label: 'Giải Bài 5 & Bài 6 Module 5 (Bài tập tr. 71–72 OP_nopause bằng Casio)', type: 'exercise', targetView: 'modules', targetId: 'm5-opt' },
      { id: 'd12-3', label: 'Làm bài Tìm lỗi sai Backtracking Armijo', type: 'exercise', targetView: 'modules', targetId: 'm5-opt' },
    ],
    videoRefs: [
      { videoId: 'SOXtEKEmQ_M', label: 'BHTCNPM Training CK1 25-26 Buổi 2', timeLabel: '0:00', startSeconds: 0, relevance: 'core' },
    ],
  },
  {
    day: 13,
    week: 2,
    title: 'Thi thử Đề 1 (90 phút) & Vá lỗ hổng theo Barem',
    goal: 'Làm bài nghiêm túc 90 phút trên giấy theo đúng cấu trúc mới 4 câu, tự chấm barem từng ý 0.25đ để phát hiện chương yếu nhất.',
    durationLabel: '3 giờ',
    moduleIds: ['m2-double', 'm3-triple', 'm4-ode', 'm5-opt'],
    checklist: [
      { id: 'd13-1', label: 'Bấm giờ 90 phút giải Đề thi thử 1 trên giấy (không mở tài liệu)', type: 'exam', targetView: 'exam', targetId: 'mock-1' },
      { id: 'd13-2', label: 'Chấm điểm theo barem 0.25đ/0.5đ và lưu kết quả', type: 'exam', targetView: 'exam', targetId: 'mock-1' },
      { id: 'd13-3', label: 'Ôn lại chuyên đề bị mất điểm nhiều nhất', type: 'lesson', targetView: 'modules' },
    ],
    videoRefs: [
      { videoId: 'sAck3KyiwiA', label: 'Tham khảo đề HK1 24-25 (Câu 1, 2, 5)', timeLabel: '02:25', startSeconds: 145, relevance: 'core' },
    ],
  },
  {
    day: 14,
    week: 2,
    title: 'Thi thử Đề 2 (90 phút), Flashcard & Cheat Sheet',
    goal: 'Tối ưu tốc độ trình bày, rà lại toàn bộ công thức đóng tài liệu và tâm lý phòng thi trước giờ G.',
    durationLabel: '2.5 giờ',
    moduleIds: ['m2-double', 'm3-triple', 'm4-ode', 'm5-opt'],
    checklist: [
      { id: 'd14-1', label: 'Bấm giờ 90 phút làm Đề thi thử 2 & tự chấm barem', type: 'exam', targetView: 'exam', targetId: 'mock-2' },
      { id: 'd14-2', label: 'Lật hết các Flashcard còn đánh dấu "Cần ôn lại"', type: 'flashcard', targetView: 'flashcards' },
      { id: 'd14-3', label: 'Xem 12 phút Lời dặn dò trước khi đi thi & rà Cheat Sheet 1 trang', type: 'video', targetView: 'videos', targetId: 'xuIu2sndqDo' },
    ],
    videoRefs: [
      { videoId: 'xuIu2sndqDo', label: 'Lời dặn dò & thứ tự làm bài 90 phút', timeLabel: '10:30', startSeconds: 630, relevance: 'strategy' },
    ],
  },
];
