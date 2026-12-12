export interface Sprint24Phase {
  id: string;
  windowLabel: string;
  title: string;
  goal: string;
  items: {
    id: string;
    label: string;
    detail: string;
    targetModuleId?: string;
  }[];
}

export interface ExamTrapItem {
  id: string;
  moduleId: string;
  moduleTag: string;
  title: string;
  wrongPattern: string;
  correctPattern: string;
}

export const SPRINT_24H_PHASES: Sprint24Phase[] = [
  {
    id: 'sprint-evening',
    windowLabel: '19:00 – 22:30 (Tối trước ngày thi)',
    title: 'Chặng 1: Vá 4 lỗ hổng lớn & chốt công thức bắt buộc',
    goal: 'Không học dàn trải — chỉ ôn đúng dạng ăn điểm chắc trong đề 4 câu MA006.R19.',
    items: [
      {
        id: 'sprint24-1',
        label: 'Đọc lướt Bảng công thức 1 trang (Cheat Sheet) và tự nhẩm không nhìn',
        detail: 'Thuộc Jacobian $r$ (cực/trụ), $\\rho^2\\sin\\theta$ (cầu), công thức PTVP tuyến tính cấp 1 và hệ KKT.',
        targetModuleId: 'm2-double',
      },
      {
        id: 'sprint24-2',
        label: 'Làm lại 2 bài đổi thứ tự tích phân kép (chiếu $Ox \\leftrightarrow Oy$)',
        detail: 'Tự vẽ giao điểm $(x,y)$ trên giấy, kiểm tra xem nhánh trái/phải hay trên/dưới có phải tách miền không.',
        targetModuleId: 'm2-double',
      },
      {
        id: 'sprint24-3',
        label: 'Ôn phân loại tọa độ trụ vs cầu cho khối Nón – Cầu – Paraboloid',
        detail: 'Nhớ góc $\\theta$ tính từ tia $+Oz$ ($\\tan\\theta = \\frac{\\sqrt{x^2+y^2}}{z}$), đừng nhầm góc từ mặt phẳng $Oxy$.',
        targetModuleId: 'm3-triple',
      },
      {
        id: 'sprint24-4',
        label: 'Luyện 1 bài PTVP Bernoulli + 1 bài cộng hưởng kép cấp 2',
        detail: 'Kiểm tra bước biến đổi $e^{-2\\ln x} = x^{-2}$ và nhân đúng $x$ hoặc $x^2$ khi $a$ trùng nghiệm đặc trưng.',
        targetModuleId: 'm4-ode',
      },
      {
        id: 'sprint24-5',
        label: 'Chốt trình tự trình bày KKT + 1 bước Gradient Descent Armijo',
        detail: 'Viết đủ Hessian $H_f \\succeq 0$ (hoặc $\\succ 0$), $L(x,\\alpha,\\beta)$, 4 nhóm điều kiện KKT và kiểm tra bất đẳng thức Armijo.',
        targetModuleId: 'm5-opt',
      },
    ],
  },
  {
    id: 'sprint-morning',
    windowLabel: '06:00 – 09:00 (Sáng ngày thi)',
    title: 'Chặng 2: Làm nóng tay & rà điểm yếu từ đề thi thử',
    goal: 'Giữ đầu óc tỉnh táo, làm nhanh 2–3 bài đại diện rồi đối chiếu lại đáp số Casio.',
    items: [
      {
        id: 'sprint24-6',
        label: 'Xem lại các mục đỏ/cam ở bảng Phân tích điểm yếu bên trên',
        detail: 'Mở thẳng chuyên đề bị mất điểm nhiều nhất, đọc phần "Giải thích chi tiết" cho 1–2 câu hay sai.',
      },
      {
        id: 'sprint24-7',
        label: 'Ôn 1 lượt các câu ErrorSpot (Tìm lỗi sai trong bài giải mẫu)',
        detail: 'Quét mắt qua từng bẫy trừ $0.25$–$0.5$đ để vào phòng thi tự giác né ngay.',
        targetModuleId: 'm5-opt',
      },
      {
        id: 'sprint24-8',
        label: 'Kiểm tra máy tính Casio fx-580VN X / 880BTG để chế độ Radian (`R`)',
        detail: 'Cực kỳ quan trọng khi bấm tích phân lượng giác $\\sin, \\cos$ để kiểm tra kết quả!',
        targetModuleId: 'm0-bridge',
      },
    ],
  },
  {
    id: 'sprint-gate',
    windowLabel: '30 phút trước khi vào phòng thi',
    title: 'Chặng 3: Chiến thuật 90 phút & Checklist giấy thi',
    goal: 'Khóa lại 10 bẫy mất điểm oan rồi dừng học, nghỉ ngơi giữ bình tĩnh.',
    items: [
      {
        id: 'sprint24-9',
        label: 'Nhẩm chiến lược phân bổ thời gian: Câu dễ trước (20p/câu), KKT & Armijo 25p',
        detail: 'Không sa lầy quá 15 phút vào 1 ý tích phân phức tạp — làm chắc tất cả các ý thiết lập cận trước để ăn điểm thành phần.',
      },
      {
        id: 'sprint24-10',
        label: 'Đọc nhanh 10 bẫy mất điểm oan bên dưới rồi cất tài liệu',
        detail: 'Phòng thi đóng tài liệu — tự tin làm gọn, sạch, đóng khung kết quả cuối từng câu.',
      },
    ],
  },
];

export const TOP_10_EXAM_TRAPS: ExamTrapItem[] = [
  {
    id: 'trap-1',
    moduleId: 'm2-double',
    moduleTag: 'Tích phân kép',
    title: 'Quên Jacobian $r$ khi đổi sang tọa độ cực',
    wrongPattern: 'Viết $dx\\,dy = dr\\,d\\phi$.',
    correctPattern: 'Luôn phải nhân $|J| = r$: $dx\\,dy = r\\,dr\\,d\\phi$.',
  },
  {
    id: 'trap-2',
    moduleId: 'm3-triple',
    moduleTag: 'Tích phân bội 3',
    title: 'Quên $\\rho^2 \\sin\\theta$ hoặc nhầm góc $\\theta$ trong tọa độ cầu',
    wrongPattern: 'Viết $dV = \\rho\\sin\\theta\\,d\\rho\\,d\\theta\\,d\\phi$ hoặc lấy $\\theta$ từ mặt phẳng $Oxy$.',
    correctPattern: 'Theo ký hiệu TS. Phùng Minh Đức: $dV = \\rho^2\\sin\\theta\\,d\\rho\\,d\\theta\\,d\\phi$, với $\\theta \\in [0, \\pi]$ đo từ tia $+Oz$.',
  },
  {
    id: 'trap-3',
    moduleId: 'm2-double',
    moduleTag: 'Tích phân kép',
    title: 'Xác định sai khoảng góc $\\phi$ cho đường tròn lệch tâm $x^2+y^2 \\le 2x$',
    wrongPattern: 'Thấy nửa trên $y \\ge 0$ nên lấy đại $\\phi \\in [0, \\pi]$.',
    correctPattern: 'Từ $r \\le 2\\cos\\phi$ và $r \\ge 0 \\implies \\cos\\phi \\ge 0$, kết hợp $y \\ge 0 \\implies \\phi \\in [0, \\frac{\\pi}{2}]$.',
  },
  {
    id: 'trap-4',
    moduleId: 'm4-ode',
    moduleTag: 'PTVP Cấp 1',
    title: 'Rút gọn sai $e^{-2\\ln x}$ khi tìm thừa số tích phân',
    wrongPattern: 'Viết $e^{-2\\ln x} = -2x$ hoặc $-x^2$.',
    correctPattern: 'Đưa hệ số vào số mũ trước khi triệt tiêu: $e^{-2\\ln x} = e^{\\ln(x^{-2})} = x^{-2}$ (hoặc $\\frac{1}{x^2}$).',
  },
  {
    id: 'trap-5',
    moduleId: 'm4-ode',
    moduleTag: 'PTVP Cấp 1',
    title: 'Bỏ sót nghiệm tầm thường $y \\equiv 0$ ở phương trình Bernoulli',
    wrongPattern: 'Chia cả hai vế cho $y^\\alpha$ mà không xét $y = 0$.',
    correctPattern: 'Với $\\alpha > 0$, luôn kiểm tra và kết luận riêng trường hợp $y \\equiv 0$ trước khi chia.',
  },
  {
    id: 'trap-6',
    moduleId: 'm4-ode',
    moduleTag: 'PTVP Cấp 2',
    title: 'Thiếu nhân tử $x$ hoặc $x^2$ khi gặp cộng hưởng',
    wrongPattern: 'Đặt $Y_2 = Ae^{kx}$ ngay cả khi $k$ là nghiệm đơn hoặc kép của PT đặc trưng.',
    correctPattern: 'Nhân thêm $x$ nếu $a$ là nghiệm đơn; nhân $x^2$ nếu $a$ là nghiệm kép (với vế phải $P_n(x)e^{ax}$).',
  },
  {
    id: 'trap-7',
    moduleId: 'm5-opt',
    moduleTag: 'Tối ưu KKT',
    title: 'Giải hệ KKT xong kết luận ngay cực tiểu mà quên chứng minh lồi',
    wrongPattern: 'Tìm được $(x^*, \\alpha^*)$ thỏa KKT rồi kết luận $\\min f$ luôn.',
    correctPattern: 'KKT mới là điều kiện cần; phải tính Hessian $H_f \\succeq 0$ (hoặc $\\succ 0$) và chỉ ra ràng buộc lồi/affine để khẳng định cực tiểu toàn cục.',
  },
  {
    id: 'trap-8',
    moduleId: 'm5-opt',
    moduleTag: 'Tối ưu KKT',
    title: 'Viết sai dấu bất đẳng thức chuẩn hoặc điều kiện $\\alpha_i \\ge 0$',
    wrongPattern: 'Giữ nguyên $x_1 \\ge 0$ viết $+\\alpha_2 x_1$ nhưng vẫn đòi $\\alpha_2 \\ge 0$.',
    correctPattern: 'Đưa mọi bất đẳng thức về dạng chuẩn $g_i(x) \\le 0$ (ví dụ $-x_1 \\le 0$) rồi mới cộng $+\\alpha_i g_i(x)$ với $\\alpha_i \\ge 0$.',
  },
  {
    id: 'trap-9',
    moduleId: 'm5-opt',
    moduleTag: 'Gradient Armijo',
    title: 'Nhầm chiều hoặc thiếu $\\|g_k\\|^2$ trong điều kiện Backtracking Armijo',
    wrongPattern: 'Kiểm tra $f(x_k - t g_k) \\le f(x_k) - c t \\|g_k\\|$ (thiếu bình phương).',
    correctPattern: 'Phải có bình phương chuẩn gradient: $f(x_k - t g_k) \\le f(x_k) - c\\,t\\,\\|\\nabla f(x_k)\\|^2$, nếu không thỏa thì giảm $t \\leftarrow \\rho t$.',
  },
  {
    id: 'trap-10',
    moduleId: 'm0-bridge',
    moduleTag: 'Casio & Bấm máy',
    title: 'Để máy Casio ở chế độ Degree (`D`) khi kiểm tra tích phân lượng giác',
    wrongPattern: 'Bấm $\\int_0^{\\pi/2} \\cos(X)\\,dX$ khi màn hình hiện chữ `D`.',
    correctPattern: 'Chuyển sang `R` (`SHIFT -> MENU -> Angle Unit -> Radian`) trước khi bấm kiểm tra tích phân và tính giá trị $\\sin/\\cos$.',
  },
];
