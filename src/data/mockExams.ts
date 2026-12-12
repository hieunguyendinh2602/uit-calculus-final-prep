import type { MockExam } from '../types/study';

export const MOCK_EXAMS: MockExam[] = [
  {
    id: 'mock-1',
    title: 'Đề thi thử số 1 — Chuẩn cấu trúc mới 4 câu (MA006.R19)',
    subtitle: 'Bám sát 4 chương trọng tâm: Tích phân kép + Bội ba + PTVP + Tối ưu KKT & Gradient Descent.',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        id: 'm1-q1',
        numberLabel: 'Câu 1',
        title: 'Tích phân kép: Đổi thứ tự & Tọa độ cực',
        points: 2.5,
        moduleId: 'm2-double',
        statement:
          'a) (1.25đ) Đổi thứ tự lấy tích phân:\n$$I = \\int_0^1 dx \\int_0^{2x^2} f(x;y)\\,dy + \\int_1^3 dx \\int_0^{3-x} f(x;y)\\,dy$$\nb) (1.25đ) Tính tích phân $J = \\iint_R \\frac{dx\\,dy}{1 + x^2 + y^2}$ với $R = \\{(x,y): x \\ge 0,\\; y \\ge 0,\\; x^2 + y^2 \\le 3\\}$.',
        rubric: [
          { id: 'm1-q1-r1', label: '1a. Phác thảo đúng miền R và xác định giao điểm (1,2)', points: 0.5, moduleId: 'm2-double' },
          { id: 'm1-q1-r2', label: '1a. Đổi cận đúng thành 1 tích phân từ y=0..2, x=√(y/2)..(3-y)', points: 0.75, moduleId: 'm2-double' },
          { id: 'm1-q1-r3', label: '1b. Đổi tọa độ cực đúng cận (0≤φ≤π/2, 0≤r≤√3) và đủ Jacobian r', points: 0.75, moduleId: 'm2-double' },
          { id: 'm1-q1-r4', label: '1b. Tính đúng nguyên hàm (1/2)ln(1+r²) và ra kết quả (π ln 2)/2', points: 0.5, moduleId: 'm2-double' },
        ],
        examSolution: [
          'a) Miền $R = R_1 \\cup R_2$ nối nhau tại $(1, 2)$. Chiếu lên $Oy$: $0 \\le y \\le 2$, biên trái $x = \\sqrt{y/2}$, biên phải $x = 3-y$.',
          '$$I = \\int_0^2 dy \\int_{\\sqrt{y/2}}^{3-y} f(x;y)\\,dx.$$',
          'b) Đặt $x = r\\cos\\phi, y = r\\sin\\phi$ ($|J|=r$). Miền $R$: $0 \\le \\phi \\le \\frac{\\pi}{2}$, $0 \\le r \\le \\sqrt{3}$.',
          '$$J = \\int_0^{\\pi/2} d\\phi \\int_0^{\\sqrt{3}} \\frac{r\\,dr}{1+r^2} = \\frac{\\pi}{2} \\cdot \\left.\\frac{1}{2}\\ln(1+r^2)\\right|_0^{\\sqrt{3}} = \\frac{\\pi}{4}\\ln 4 = \\frac{\\pi\\ln 2}{2}.$$',
        ],
        beginnerSolution: [
          '**Ý a:** Vẽ nhánh parabol $y=2x^2$ đi từ $(0,0)$ lên $(1,2)$ và đường thẳng $y=3-x$ đi từ $(1,2)$ xuống $(3,0)$. Khi quét ngang theo $y$, biên trái luôn là $\\sqrt{y/2}$, biên phải luôn là $3-y$.',
          '**Ý b:** Vì miền là góc phần tư thứ nhất của hình tròn tâm $O$ bán kính $\\sqrt{3}$ nên góc $\\phi \\in [0, \\pi/2]$. Khi đổi biến nhớ nhân $r$ để tử thành $r\\,dr = \\frac{1}{2}d(1+r^2)$, ra nguyên hàm $\\frac{1}{2}\\ln(1+r^2)$.',
        ],
        casioTip: 'Bấm $\\int_0^{\\sqrt{3}} \\frac{X}{1+X^2} dX$ nhân $\\pi/2$ ra $1.088793$, đối chiếu với $\\frac{\\pi\\ln 2}{2} \\approx 1.088793$.',
      },
      {
        id: 'm1-q2',
        numberLabel: 'Câu 2',
        title: 'Tích phân bội ba (Tọa độ trụ)',
        points: 2.0,
        moduleId: 'm3-triple',
        statement:
          'Tính tích phân $K = \\iiint_V z\\,dx\\,dy\\,dz$ với $V$ là miền giới hạn bởi hai mặt paraboloid $z = x^2 + y^2$ và $z = 2 - x^2 - y^2$.',
        rubric: [
          { id: 'm1-q2-r1', label: 'Tìm giao tuyến hai paraboloid: x² + y² = 1 (hình chiếu D là hình tròn R=1)', points: 0.5, moduleId: 'm3-triple' },
          { id: 'm1-q2-r2', label: 'Thiết lập đúng tích phân lặp với cận z từ x²+y² đến 2-(x²+y²)', points: 0.5, moduleId: 'm3-triple' },
          { id: 'm1-q2-r3', label: 'Đổi sang tọa độ trụ đủ r dr dφ dz và cận đúng', points: 0.5, moduleId: 'm3-triple' },
          { id: 'm1-q2-r4', label: 'Tính đúng kết quả cuối K = π', points: 0.5, moduleId: 'm3-triple' },
        ],
        examSolution: [
          'Giao tuyến hai mặt cong: $x^2 + y^2 = 2 - x^2 - y^2 \\iff x^2 + y^2 = 1$.',
          'Hình chiếu của $V$ lên $Oxy$ là $D = \\{(x,y): x^2+y^2 \\le 1\\}$, với $x^2+y^2 \\le z \\le 2 - x^2 - y^2$.',
          'Chuyển sang tọa độ trụ $x = r\\cos\\phi, y = r\\sin\\phi, z = z$ ($|J|=r$): $0 \\le \\phi \\le 2\\pi$, $0 \\le r \\le 1$, $r^2 \\le z \\le 2 - r^2$.',
          '$$K = \\int_0^{2\\pi} d\\phi \\int_0^1 r\\,dr \\int_{r^2}^{2-r^2} z\\,dz = 2\\pi \\int_0^1 r \\cdot \\frac{(2-r^2)^2 - r^4}{2}\\,dr = \\pi \\int_0^1 (4r - 4r^3)\\,dr = \\pi\\left[2r^2 - r^4\\right]_0^1 = \\pi.$$',
        ],
        beginnerSolution: [
          'Mặt $z = x^2+y^2$ là paraboloid ngửa lên trên (đáy tại $z=0$), mặt $z = 2 - (x^2+y^2)$ là paraboloid úp xuống (đỉnh tại $z=2$). Hai cái chén úp vào nhau cắt nhau tại độ cao $z=1$ với hình chiếu tròn $x^2+y^2 \\le 1$.',
          'Trong hệ trụ, dùng hằng đẳng thức $(2-r^2)^2 - r^4 = 4 - 4r^2$ để rút gọn cực nhanh trước khi lấy nguyên hàm.',
        ],
      },
      {
        id: 'm1-q3',
        numberLabel: 'Câu 3',
        title: 'Phương trình vi phân Cấp 1 & Cấp 2',
        points: 3.0,
        moduleId: 'm4-ode',
        statement:
          'Giải các phương trình vi phân sau:\na) (1.5đ) $y\' - \\frac{2}{x}y = x^2 e^x$ ($x > 0$)\nb) (1.5đ) $y\'\' - 4y\' + 4y = (x + 1)e^{2x}$',
        rubric: [
          { id: 'm1-q3-r1', label: '3a. Nhận dạng đúng tuyến tính cấp 1, tính đúng P(x) = -2 ln x', points: 0.75, moduleId: 'm4-ode' },
          { id: 'm1-q3-r2', label: '3a. Tính đúng Q(x) = e^x và kết luận y = (e^x + K)x²', points: 0.75, moduleId: 'm4-ode' },
          { id: 'm1-q3-r3', label: '3b. Giải đúng PT đặc trưng nghiệm kép k=2 và viết Y_1 = e^{2x}(C_1+C_2 x)', points: 0.5, moduleId: 'm4-ode' },
          { id: 'm1-q3-r4', label: '3b. Đặt đúng dạng cộng hưởng kép Y_2 = x²(Ax+B)e^{2x} (không thiếu x²)', points: 0.5, moduleId: 'm4-ode' },
          { id: 'm1-q3-r5', label: '3b. Giải đúng A=1/6, B=1/2 và kết luận đủ y = Y_1 + Y_2', points: 0.5, moduleId: 'm4-ode' },
        ],
        examSolution: [
          'a) PTVP tuyến tính cấp 1 với $p(x) = -\\frac{2}{x},\\; q(x) = x^2 e^x$ ($x>0$).',
          'Có $P(x) = \\int -\\frac{2}{x}dx = -2\\ln x \\implies e^{P(x)} = x^{-2}$.',
          '$$Q(x) = \\int x^2 e^x \\cdot x^{-2}\\,dx = \\int e^x\\,dx = e^x \\implies y = (e^x + K)x^2.$$',
          'b) PT đặc trưng: $k^2 - 4k + 4 = 0 \\iff k = 2$ (nghiệm kép) $\\implies Y_1 = e^{2x}(C_1 + C_2 x)$.',
          'Vì $a = 2$ là **nghiệm kép**, đặt $Y_2 = x^2(Ax + B)e^{2x} = (Ax^3 + Bx^2)e^{2x}$.',
          'Thay vào vế trái (hoặc dùng công thức rút gọn $(u\'\')e^{2x} = (x+1)e^{2x}$): $(6Ax + 2B)e^{2x} = (x+1)e^{2x} \\implies A = \\frac{1}{6},\\; B = \\frac{1}{2}$.',
          'Vậy $y = e^{2x}\\left(C_1 + C_2 x + \\frac{1}{6}x^3 + \\frac{1}{2}x^2\\right)$.',
        ],
        beginnerSolution: [
          '**Ý a:** Nhớ $e^{-2\\ln x} = e^{\\ln(x^{-2})} = x^{-2}$ (phải đưa $-2$ lên số mũ trước khi triệt tiêu $e^{\\ln}$!).',
          '**Ý b:** Đây là bẫy cộng hưởng bậc 2 ($k=2$ là nghiệm kép), nên bắt buộc nhân $x^2$ vào đa thức $(Ax+B)$ mới tìm được hệ số.',
        ],
      },
      {
        id: 'm1-q4',
        numberLabel: 'Câu 4',
        title: 'Bài toán tối ưu KKT & Gradient Descent Armijo (OP_nopause)',
        points: 2.5,
        moduleId: 'm5-opt',
        statement:
          'a) (1.5đ) Giải bài toán tối ưu bằng điều kiện KKT:\n$$\\min f(x_1, x_2) = x_1^2 + x_2^2 - 4x_1 - 2x_2 \\quad \\text{với điều kiện: } x_1 + x_2 \\le 4,\\; x_1 \\ge 0,\\; x_2 \\ge 0.$$\nb) (1.0đ) Thực hiện 1 bước đầu tiên ($x_1$) của thuật toán Gradient Descent theo kỹ thuật Backtracking Line Search cho hàm $h(x_1, x_2) = (x_1 - 1)^4 + (x_2 - 2)^2$, xuất phát từ $x_0 = (0, 0)$ với $\\rho = 0.5,\\; c = 10^{-2}$.',
        rubric: [
          { id: 'm1-q4-r1', label: '4a. Chứng minh bài toán tối ưu lồi (Hessian 2I_2 ≻ 0 và các ràng buộc affine)', points: 0.5, moduleId: 'm5-opt' },
          { id: 'm1-q4-r2', label: '4a. Lập đúng hàm Lagrange L(x, α) và viết đủ 4 nhóm điều kiện KKT', points: 0.5, moduleId: 'm5-opt' },
          { id: 'm1-q4-r3', label: '4a. Giải đúng nghiệm duy nhất x* = (2, 1) và min f = -5', points: 0.5, moduleId: 'm5-opt' },
          { id: 'm1-q4-r4', label: '4b. Tính đúng h(x_0)=5, g_0=(-4,-4), ||g_0||²=32', points: 0.5, moduleId: 'm5-opt' },
          { id: 'm1-q4-r5', label: '4b. Kiểm tra Armijo t=1 (loại), t=0.5 (thỏa) → x_1 = (2, 2)', points: 0.5, moduleId: 'm5-opt' },
        ],
        examSolution: [
          'a) Ràng buộc chuẩn: $g_1 = x_1 + x_2 - 4 \\le 0$, $g_2 = -x_1 \\le 0$, $g_3 = -x_2 \\le 0$ (đều là affine nên không cần xét Slater). $H_f = 2I_2 \\succ 0 \\implies f$ lồi chặt.',
          '$L(x, \\alpha) = x_1^2 + x_2^2 - 4x_1 - 2x_2 + \\alpha_1(x_1+x_2-4) - \\alpha_2 x_1 - \\alpha_3 x_2$.',
          'Hệ KKT: $2x_1 - 4 + \\alpha_1 - \\alpha_2 = 0$, $2x_2 - 2 + \\alpha_1 - \\alpha_3 = 0$, cùng các điều kiện bù độ lệch và $\\alpha_i \\ge 0, g_i \\le 0$.',
          'Xét $\\alpha_1 = \\alpha_2 = \\alpha_3 = 0 \\implies x_1 = 2 \\ge 0,\\; x_2 = 1 \\ge 0$, kiểm tra $2+1-4 = -1 \\le 0$ (thỏa!). Do $f$ lồi chặt, $x^* = (2, 1)$ là nghiệm duy nhất, $\\min f = -5$.',
          'b) Ta có $\\nabla h(x_1,x_2) = (4(x_1-1)^3,\\; 2(x_2-2))$. Tại $x_0=(0,0)$: $h(x_0) = 5$, $g_0 = (-4, -4)$, $\\|g_0\\|^2 = 32$.',
          '• Thử $t = 1$: $x_0 - g_0 = (4, 4) \\implies h(4,4) = 85 > 5 - 0.01(1)(32) = 4.68$ (loại).',
          '• Thử $t = 0.5$: $x_0 - 0.5g_0 = (2, 2) \\implies h(2,2) = 1 \\le 5 - 0.01(0.5)(32) = 4.84$ (thỏa!). Chốt $t_0 = 0.5$, $x_1 = (2, 2)$.',
        ],
        beginnerSolution: [
          '**Ý a:** Nhớ ghi rõ bước $H_f = 2I_2 \\succ 0$ để giải thích vì sao chỉ cần tìm được 1 nghiệm thỏa KKT là kết luận ngay nghiệm toàn cục duy nhất!',
          '**Ý b:** Đừng quên dùng Casio nhập $(A-1)^4 + (B-2)^2$ rồi `CALC` tại $(4,4)$ và $(2,2)$ cho nhanh và chính xác.',
        ],
      },
    ],
  },
  {
    id: 'mock-2',
    title: 'Đề thi thử số 2 — Tổng hợp Đề thi thật UIT & KKT R³',
    subtitle: 'Kết hợp các câu hay ra bẫy nhất từ đề thi UIT HK1 22-23, 23-24 cùng bài toán KKT trong R³ (Ví dụ 4.16 OP_nopause).',
    durationMinutes: 90,
    totalPoints: 10,
    questions: [
      {
        id: 'm2-q1',
        numberLabel: 'Câu 1',
        title: 'Đổi thứ tự lấy tích phân (Đề UIT HK1 22-23)',
        points: 2.0,
        moduleId: 'm2-double',
        statement:
          'Vẽ miền lấy tích phân và đổi thứ tự lấy tích phân sau:\n$$I = \\int_0^{1/2} dy \\int_1^{1+\\sqrt{2y-y^2}} f(x;y)\\,dx + \\int_{1/2}^1 dy \\int_{2y}^{1+\\sqrt{2y-y^2}} f(x;y)\\,dx$$',
        rubric: [
          { id: 'm2-q1-r1', label: 'Biến đổi đúng phương trình đường tròn (x-1)² + (y-1)² = 1', points: 0.5, moduleId: 'm2-double' },
          { id: 'm2-q1-r2', label: 'Vẽ đúng miền R và xác định 3 đỉnh (1,0), (1, 1/2), (2,1)', points: 0.75, moduleId: 'm2-double' },
          { id: 'm2-q1-r3', label: 'Đổi cận đúng thành 1 tích phân từ x=1..2, y = 1 - √(2x-x²) đến x/2', points: 0.75, moduleId: 'm2-double' },
        ],
        examSolution: [
          'Đường biên phải $x = 1 + \\sqrt{2y-y^2} \\iff (x-1)^2 + (y-1)^2 = 1$ ($x\\ge 1, y\\in[0,1]$), rút ra $y = 1 - \\sqrt{2x-x^2}$.',
          'Đường biên trái của $R_2$ là $x = 2y \\iff y = \\frac{x}{2}$. Giao điểm tại $(1, 1/2)$ và $(2, 1)$.',
          'Chiếu theo $Ox$ ($1 \\le x \\le 2$), cận dưới $y = 1 - \\sqrt{2x-x^2}$, cận trên $y = \\frac{x}{2}$:',
          '$$I = \\int_1^2 dx \\int_{1-\\sqrt{2x-x^2}}^{x/2} f(x;y)\\,dy.$$',
        ],
        beginnerSolution: [
          'Xem lại giải thích chi tiết và kéo thanh trượt minh họa của bài này ngay trong Module 2 (Bài 5).',
        ],
      },
      {
        id: 'm2-q2',
        numberLabel: 'Câu 2',
        title: 'Thể tích khối Nón – Cầu (Đề UIT HK1 22-23)',
        points: 2.0,
        moduleId: 'm3-triple',
        statement:
          'Tính thể tích của khối vật thể $V$ giới hạn bởi:\n$$\\begin{cases} x^2 + y^2 \\le \\frac{z^2}{3}, \\quad z \\ge 0 \\\\ x^2 + y^2 + z^2 \\le 4 \\end{cases}$$',
        rubric: [
          { id: 'm2-q2-r1', label: 'Đổi tọa độ cầu đúng và ghi đủ |J| = ρ² sin θ', points: 0.75, moduleId: 'm3-triple' },
          { id: 'm2-q2-r2', label: 'Xác định đúng cận: 0≤ρ≤2, 0≤θ≤π/6, 0≤φ≤2π', points: 0.75, moduleId: 'm3-triple' },
          { id: 'm2-q2-r3', label: 'Tính đúng kết quả 8π(2 - √3)/3', points: 0.5, moduleId: 'm3-triple' },
        ],
        examSolution: [
          'Đặt tọa độ cầu ($|J| = \\rho^2\\sin\\theta$). Có $0 \\le \\rho \\le 2$, $0 \\le \\phi \\le 2\\pi$, và $\\tan\\theta \\le \\frac{1}{\\sqrt{3}} \\implies 0 \\le \\theta \\le \\frac{\\pi}{6}$.',
          '$$V = \\int_0^{2\\pi} d\\phi \\int_0^{\\pi/6} \\sin\\theta\\,d\\theta \\int_0^2 \\rho^2\\,d\\rho = \\frac{8\\pi(2 - \\sqrt{3})}{3}.$$',
        ],
        beginnerSolution: [
          'Khi bấm Casio kiểm tra kết quả: $\\frac{8\\pi(2 - \\sqrt{3})}{3} \\approx 2.244766$.',
        ],
      },
      {
        id: 'm2-q3',
        numberLabel: 'Câu 3',
        title: 'PTVP Bernoulli x\'(y) & Cộng hưởng Cấp 2',
        points: 3.0,
        moduleId: 'm4-ode',
        statement:
          'Giải các phương trình vi phân sau:\na) (1.5đ) $x\' - 2xy = x^4 y^3$\nb) (1.5đ) $y\'\' - 2y\' - 3y = e^{3x}(x^2 + 1)$',
        rubric: [
          { id: 'm2-q3-r1', label: '3a. Xác định đúng x(y), xét x=0 và đặt z = x^{-3} đưa về z\' + 6yz = -3y³', points: 0.75, moduleId: 'm4-ode' },
          { id: 'm2-q3-r2', label: '3a. Tính đúng Q(y) = -(3y²-1)e^{3y²}/6 và nghiệm tổng quát', points: 0.75, moduleId: 'm4-ode' },
          { id: 'm2-q3-r3', label: '3b. Giải đúng PT đặc trưng k=-1, k=3 → Y_1 = C_1 e^{-x} + C_2 e^{3x}', points: 0.5, moduleId: 'm4-ode' },
          { id: 'm2-q3-r4', label: '3b. Đặt đúng cộng hưởng Y_2 = x(Ax²+Bx+C)e^{3x} và tính A=1/12, B=-1/16, C=9/32', points: 1.0, moduleId: 'm4-ode' },
        ],
        examSolution: [
          'a) $x=0$ là nghiệm. Với $x \\neq 0$, chia $x^4$, đặt $z = x^{-3} \\implies z\' + 6yz = -3y^3 \\implies x^{-3} = -\\frac{3y^2-1}{6} + Ke^{-3y^2}$.',
          'b) $k^2 - 2k - 3 = 0 \\iff k = -1, k = 3 \\implies Y_1 = C_1 e^{-x} + C_2 e^{3x}$.',
          'Vì $a = 3$ là nghiệm đơn, đặt $Y_2 = (Ax^3 + Bx^2 + Cx)e^{3x} = u(x)e^{3x}$.',
          'Thế vào PT được $(u\'\' + 4u\')e^{3x} = (x^2+1)e^{3x} \\iff 12Ax^2 + (6A+8B)x + (2B+4C) = x^2 + 1$.',
          'Giải hệ: $A = \\frac{1}{12},\\; B = -\\frac{1}{16},\\; C = \\frac{9}{32}$. Vậy $y = C_1 e^{-x} + C_2 e^{3x} + \\left(\\frac{1}{12}x^3 - \\frac{1}{16}x^2 + \\frac{9}{32}x\\right)e^{3x}$.',
        ],
        beginnerSolution: [
          'Mẹo tính cực nhanh cho dạng $Y_2 = u(x)e^{3x}$: khi thay $u(x)e^{3x}$ vào $y\'\' - 2y\' - 3y$, phần $u\\cdot(3^2 - 2\\cdot 3 - 3)$ tự động triệt tiêu bằng $0$, chỉ còn $(u\'\' + (2\\cdot 3 - 2)u\')e^{3x} = (u\'\' + 4u\')e^{3x}$!',
        ],
      },
      {
        id: 'm2-q4',
        numberLabel: 'Câu 4',
        title: 'Bài toán KKT trong R³ & Kiểm tra Hessian',
        points: 3.0,
        moduleId: 'm5-opt',
        statement:
          'a) (2.0đ) Giải bài toán tối ưu trong $\\mathbb{R}^3$ (`OP_nopause.pdf` Ví dụ 4.16):\n$$\\min f(x) = 2x_1^2 + x_2^2 + x_3^2 - 2x_1 - 2x_2 x_3 \\quad \\text{với điều kiện: } 2x_1 + x_2 + x_3 = 2,\\; x_2 \\le 1,\\; x_3 \\ge 0.$$\nb) (1.0đ) Chứng minh $h(x_1, x_2) = x_1^2 + 4x_2^2 - 2x_1x_2 + 2x_1 - 8x_2$ là hàm lồi chặt và tìm điểm cực tiểu toàn cục của $h$.',
        rubric: [
          { id: 'm2-q4-r1', label: '4a. Lập Hessian H_f chứng minh f lồi (nửa XĐD) & ràng buộc affine', points: 0.5, moduleId: 'm5-opt' },
          { id: 'm2-q4-r2', label: '4a. Viết đúng L(x,α,β) và hệ KKT đầy đủ', points: 0.5, moduleId: 'm5-opt' },
          { id: 'm2-q4-r3', label: '4a. Xét các trường hợp α_1, α_2 và kết luận x*=(1/2, 1/2, 1/2), min=-1/2', points: 1.0, moduleId: 'm5-opt' },
          { id: 'm2-q4-r4', label: '4b. Chứng minh H_h ≻ 0 và giải ∇h=0 tìm được (0, 1)', points: 1.0, moduleId: 'm5-opt' },
        ],
        examSolution: [
          'a) $H_f = \\begin{bmatrix} 4 & 0 & 0 \\\\ 0 & 2 & -2 \\\\ 0 & -2 & 2 \\end{bmatrix} \\succeq 0$ nên $f$ lồi; $g_1=x_2-1 \\le 0, g_2=-x_3 \\le 0, h_1=2x_1+x_2+x_3-2=0$ đều affine.',
          '$L = f + \\alpha_1(x_2-1) - \\alpha_2 x_3 + \\beta_1(2x_1+x_2+x_3-2)$.',
          'Hệ KKT: $4x_1-2+2\\beta_1=0$; $2x_2-2x_3+\\alpha_1+\\beta_1=0$; $-2x_2+2x_3-\\alpha_2+\\beta_1=0$; $2x_1+x_2+x_3=2$.',
          '• $\\alpha_1=0, \\alpha_2=0 \\implies x_2=x_3, \\beta_1=0 \\implies x_1=x_2=x_3=\\frac{1}{2}$ (thỏa KKT!).\n• Các trường hợp $\\alpha_1>0$ hoặc $\\alpha_2>0$ đều cho $\\alpha_i < 0$ (loại).\nVậy $x^* = \\left(\\frac{1}{2}, \\frac{1}{2}, \\frac{1}{2}\\right)$ và $\\min f = -\\frac{1}{2}$.',
          'b) $H_h = \\begin{bmatrix} 2 & -2 \\\\ -2 & 8 \\end{bmatrix}$ có $\\Delta_1=2>0, \\Delta_2=12>0 \\implies h$ lồi chặt. Giải $\\nabla h = (2x_1-2x_2+2, 8x_2-2x_1-8) = (0,0) \\implies x^* = (0, 1)$.',
        ],
        beginnerSolution: [
          '**Ý a:** Cộng phương trình thứ 2 và thứ 3 của hệ KKT lại sẽ thấy $x_2, x_3$ triệt tiêu nhau ngay thành $\\alpha_1 - \\alpha_2 + 2\\beta_1 = 0$, cực kỳ dễ giải 4 trường hợp!',
          '**Ý b:** Áp dụng Định lý 4.6 (`OP_nopause.pdf` tr. 41): với hàm lồi khả vi trên $\\mathbb{R}^n$, chỉ cần giải $\\nabla h = 0$ là ra ngay điểm cực tiểu toàn cục duy nhất!',
        ],
      },
    ],
  },
];
