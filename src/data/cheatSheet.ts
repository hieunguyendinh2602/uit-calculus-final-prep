export interface CheatSheetBlock {
  id: string;
  title: string;
  badge: string;
  items: {
    label: string;
    formula: string;
    note?: string;
  }[];
}

export const CHEAT_SHEET_BLOCKS: CheatSheetBlock[] = [
  {
    id: 'cs-double',
    title: '1. Tích phân kép & Tọa độ cực (ch5.pdf)',
    badge: '~20–25% điểm',
    items: [
      {
        label: 'Đổi thứ tự tích phân',
        formula:
          '\\int_a^b dx \\int_{y_1(x)}^{y_2(x)} f(x,y)\\,dy = \\int_c^d dy \\int_{x_1(y)}^{x_2(y)} f(x,y)\\,dx',
        note: 'Bắt buộc phác thảo miền $R$ và tìm giao điểm trước khi viết cận mới.',
      },
      {
        label: 'Tọa độ cực (lưu ý góc $\\phi$)',
        formula:
          '\\begin{cases} x = r\\cos\\phi \\\\ y = r\\sin\\phi \\end{cases}, \\quad x^2+y^2=r^2, \\quad |J|=r \\implies dx\\,dy = r\\,dr\\,d\\phi',
        note: 'Đừng bao giờ quên chữ $r$ trước $dr\\,d\\phi$!',
      },
      {
        label: 'Đường tròn lệch tâm hay ra',
        formula: 'x^2 + y^2 \\le 2ay \\iff r \\le 2a\\sin\\phi \\;(\\phi \\in [0,\\pi]); \\quad x^2+y^2 \\le 2ax \\iff r \\le 2a\\cos\\phi \\;(\\phi \\in [-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}])',
      },
    ],
  },
  {
    id: 'cs-triple',
    title: '2. Tích phân bội ba: Trụ & Cầu (ch5.pdf)',
    badge: '~20–25% điểm',
    items: [
      {
        label: 'Chiếu xuống $Oxy$',
        formula:
          '\\iiint_V f(x,y,z)\\,dxdydz = \\iint_D dxdy \\int_{f_1(x,y)}^{f_2(x,y)} f(x,y,z)\\,dz',
      },
      {
        label: 'Tọa độ trụ',
        formula:
          '\\begin{cases} x = r\\cos\\phi \\\\ y = r\\sin\\phi \\\\ z = z \\end{cases}, \\quad dxdydz = r\\,dr\\,d\\phi\\,dz',
        note: 'Dùng cho hình trụ, paraboloid, mặt nón khi chiếu xuống $Oxy$ dễ.',
      },
      {
        label: 'Tọa độ cầu (ký hiệu thầy Đức: $\\rho, \\theta, \\phi$)',
        formula:
          '\\begin{cases} x = \\rho\\sin\\theta\\cos\\phi \\\\ y = \\rho\\sin\\theta\\sin\\phi \\\\ z = \\rho\\cos\\theta \\end{cases}, \\quad |J|=\\rho^2\\sin\\theta, \\quad \\theta \\in [0,\\pi], \\; \\phi \\in [0,2\\pi]',
        note: '$\\theta$ đo từ trục $Oz^+$ xuống: nón $z = \\sqrt{x^2+y^2} \\implies \\theta = \\pi/4$; nón $z = \\sqrt{3(x^2+y^2)} \\implies \\theta = \\pi/6$.',
      },
    ],
  },
  {
    id: 'cs-ode',
    title: '3. Phương trình vi phân (ch6.pdf)',
    badge: '~25–30% điểm · Ăn chắc nhất',
    items: [
      {
        label: 'Tuyến tính cấp 1: $y\' + p(x)y = q(x)$',
        formula:
          'y = \\left[\\int q(x)e^{\\int p(x)dx}\\,dx + K\\right] e^{-\\int p(x)dx}',
        note: 'Nếu gặp $x\' + p(y)x = q(y)$ thì đảo vai trò $x$ và $y$.',
      },
      {
        label: 'Bernoulli: $y\' + p(x)y = q(x)y^{\\alpha}$',
        formula:
          '\\text{Chia } y^{\\alpha},\\; \\text{đặt } z = y^{1-\\alpha} \\implies z\' + (1-\\alpha)p(x)z = (1-\\alpha)q(x)',
        note: 'Nhớ kiểm tra thêm nghiệm $y = 0$ nếu $\\alpha > 0$.',
      },
      {
        label: 'PTVP toàn phần: $P(x,y)dx + Q(x,y)dy = 0$',
        formula:
          '\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x} \\implies u(x,y) = \\int_{x_0}^x P(t,y_0)dt + \\int_{y_0}^y Q(x,s)ds = C',
      },
      {
        label: 'Cấp 2 hệ số hằng thuần nhất: $y\'\' + py\' + qy = 0$',
        formula:
          'k^2+pk+q=0: \\; \\Delta>0 \\Rightarrow C_1e^{k_1x}+C_2e^{k_2x}; \\; \\Delta=0 \\Rightarrow e^{kx}(C_1+C_2x); \\; \\Delta<0 \\Rightarrow e^{ax}(C_1\\cos bx + C_2\\sin bx)',
      },
      {
        label: 'Nghiệm riêng $Y_2$ với $f(x) = e^{ax}P_n(x)$',
        formula:
          'Y_2 = x^s Q_n(x)e^{ax} \\quad (s = 0\\text{ nếu } a\\text{ không là nghiệm ĐT},\\; s=1\\text{ nếu đơn},\\; s=2\\text{ nếu kép})',
      },
      {
        label: 'Nghiệm riêng $Y_2$ với $f(x) = P_m(x)\\cos bx + P_n(x)\\sin bx$',
        formula:
          'Y_2 = x^s\\left(Q_M(x)\\cos bx + R_M(x)\\sin bx\\right), \\; M=\\max(m,n), \\; (s=1\\text{ nếu }\\pm ib\\text{ là nghiệm ĐT})',
      },
    ],
  },
  {
    id: 'cs-opt',
    title: '4. Bài toán tối ưu, KKT & Gradient Descent (OP_nopause.pdf)',
    badge: '~25–30% điểm',
    items: [
      {
        label: 'Kiểm tra hàm lồi qua Hessian $H_f = \\nabla^2 f(x)$',
        formula:
          'H_f \\succeq 0 \\;(\\text{nửa xác định dương}) \\iff \\text{mọi định thức con chính (kể cả không liền kề) } \\ge 0 \\;(\\text{hoặc mọi trị riêng } \\lambda_i \\ge 0)',
        note: 'Nếu mọi định thức con chính đầu cấp $1..n > 0$ thì xác định dương ($\\implies$ lồi chặt, nghiệm duy nhất).',
      },
      {
        label: 'Hàm Lagrange & Hệ KKT chuẩn ký hiệu thầy Đức',
        formula:
          'L(x,\\alpha,\\beta) = f(x) + \\sum_{i=1}^m \\alpha_i g_i(x) + \\sum_{j=1}^p \\beta_j h_j(x), \\quad \\begin{cases} \\nabla_x L = \\vec{0}, \\; h_j(x) = 0 \\\\ \\alpha_i g_i(x) = 0, \\; \\alpha_i \\ge 0, \\; g_i(x) \\le 0 \\end{cases}',
        note: 'Chuyển mọi $\\max f$ thành $\\min(-f)$, mọi $g(x) \\ge 0$ thành $-g(x) \\le 0$ trước khi lập $L$!',
      },
      {
        label: 'Gradient Descent & Backtracking Armijo',
        formula:
          'x_{k+1} = x_k - t_k\\nabla f(x_k); \\quad \\text{Thử } t=1, \\; t:=\\rho t \\text{ đến khi } f(x_k - t\\nabla f(x_k)) \\le f(x_k) - ct\\|\\nabla f(x_k)\\|^2',
      },
    ],
  },
];

export const EXAM_90MIN_STRATEGY = [
  '**Phút 0–5:** Đọc lướt cả 4 câu, khoanh dấu hiệu nhận dạng (PTVP có cộng hưởng hay $x\'(y)$ không? KKT có bao nhiêu ràng buộc? Miền tích phân là nón/cầu hay lệch tâm?).',
  '**Phút 5–30:** Làm Câu PTVP trước (dễ ăn trọn 2.5–3đ nhất vì theo công thức). Xong thử lại bằng đạo hàm hoặc Casio tại 1 điểm $x$ cụ thể.',
  '**Phút 30–55:** Làm Câu Bài toán tối ưu (chứng minh lồi bằng Hessian, kiểm tra Slater, viết đủ 4 dòng hệ KKT rồi chia $2^m$ trường hợp $\\alpha_i = 0$ hoặc $> 0$; hoặc lặp Armijo cẩn thận 6 số thập phân).',
  '**Phút 55–75:** Làm Câu Đổi thứ tự / Tích phân kép (vẽ hình thật to, rõ trục $Ox, Oy$ và tọa độ giao điểm trước khi đặt cận).',
  '**Phút 75–90:** Làm Câu Tích phân bội ba (Trụ/Cầu) và kiểm tra lại toàn bộ dấu, chữ $r$, $\\rho^2\\sin\\theta$, cộng $+Y_1$ và điều kiện $\\alpha_i \\ge 0$.',
];
