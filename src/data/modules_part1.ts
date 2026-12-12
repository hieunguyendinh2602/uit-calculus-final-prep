import type { StudyModule } from '../types/study';

export const MODULES_PART_1: StudyModule[] = [
  {
    id: 'm0-bridge',
    code: 'Module 0',
    title: 'Cầu nối 15 phút: 1 biến → Giải tích Đại học',
    subtitle: 'Ôn lại đúng phần đạo hàm, nguyên hàm và 3 mẹo Casio 580/880 dùng xuyên suốt khi giải Tích phân bội, PTVP và Tối ưu.',
    examWeight: 'Nền tảng bắt buộc',
    estimatedTime: '20 phút',
    sourceRefs: [
      {
        title: 'Slide Chương 1 (ch1.pdf) — Đạo hàm & Tích phân hàm 1 biến',
        location: 'Courses UIT — MA006.R19 (TS. Phùng Minh Đức)',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=2729',
      },
      {
        title: 'Tổng kết nội dung thi GK (tongket_GK.pdf)',
        location: 'Courses UIT — MA006.R19',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=3656',
      },
    ],
    videoRefs: [
      {
        videoId: 'cpKgTsVsXQ8',
        label: 'Phân tích cấu trúc đề thi UIT',
        timeLabel: '0:56',
        startSeconds: 56,
        relevance: 'core',
      },
    ],
    sections: [
      {
        id: 'm0-s1',
        title: 'Bảng vàng Đạo hàm & Nguyên hàm dùng nhiều nhất trong Đề cuối kỳ',
        intuition:
          'Bạn không cần học lại hết Giải tích lớp 12. Trong đề cuối kỳ UIT, 90% phép tính tích phân bội và PTVP chỉ xoay quanh 6 công thức nguyên hàm và 2 kỹ thuật (đổi biến nhanh + từng phần) dưới đây.',
        formulas: [
          {
            id: 'm0-f1',
            name: 'Nguyên hàm lũy thừa & phân thức bậc 1',
            formula:
              '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}+C \\; (n\\neq -1); \\quad \\int \\frac{dx}{x} = \\ln|x|+C; \\quad \\int \\frac{dx}{x^2+a^2} = \\frac{1}{a}\\arctan\\frac{x}{a}+C',
            whenToUse: 'Xuất hiện liên tục sau khi đổi cận tích phân kép, trụ và PTVP phân ly.',
            priority: 'bat-buoc',
          },
          {
            id: 'm0-f2',
            name: 'Nguyên hàm hàm mũ & lượng giác hay gặp',
            formula:
              '\\int e^{kx}\\,dx = \\frac{1}{k}e^{kx}+C; \\quad \\int \\sin(kx)\\,dx = -\\frac{1}{k}\\cos(kx)+C; \\quad \\int \\cos(kx)\\,dx = \\frac{1}{k}\\sin(kx)+C',
            whenToUse: 'Dùng trong tọa độ cực, cầu (tích phân sin θ, sin³ φ) và PTVP tuyến tính.',
            priority: 'bat-buoc',
            trapNote: 'Hay quên chia 1/k ở mẫu hoặc nhầm dấu âm của nguyên hàm sin.',
          },
          {
            id: 'm0-f3',
            name: 'Công thức tích phân từng phần ("Nhất log, nhì đa, tam lượng, tứ mũ")',
            formula: '\\int u\\,dv = uv - \\int v\\,du',
            whenToUse: 'Khi giải PTVP tuyến tính gặp dạng $\\int x e^{kx} dx$ hoặc $\\int e^{ax}\\cos(bx)dx$.',
            priority: 'bat-buoc',
          },
        ],
        uitTemplateTitle: '3 Mẹo Casio fx-580VN X / 880BTG chống mất điểm tính toán',
        uitTemplateSteps: [
          'Kiểm tra đạo hàm riêng / nguyên hàm: Nhập $\\frac{d}{dx}(\\text{nguyên hàm tìm được})\\big|_{x=1.23}$ bằng phím $\\frac{d}{dx}$, trừ cho biểu thức ban đầu tại $x=1.23$. Nếu ra $0$ là bạn đã lấy nguyên hàm đúng!',
          'Kiểm tra tích phân xác định cuối bài: Bấm phím $\\int_a^b$ trực tiếp cho tích phân 1 biến sau khi đã đổi cận lần cuối — so sánh với kết quả bạn tính tay (VD: $\\pi/18 + \\sqrt{3} - 16/9 \\approx 0.128806$).',
          'Kiểm tra nghiệm PTVP hoặc giải hệ KKT / Hệ số bất định: Dùng `Menu 9` giải hệ phương trình 2–4 ẩn để tìm nhanh hệ số $A, B, C$ trong phương pháp hệ số bất định mà không bị sai số học.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm0-ex1',
        moduleId: 'm0-bridge',
        title: 'Khởi động nhanh: Tích phân từng phần & Đổi biến vi phân',
        difficulty: 'basic',
        sourceLabel: 'Kỹ năng nền — hay dùng trong PTVP & Tọa độ trụ',
        statement:
          'Tính hai nguyên hàm thường xuất hiện trong bài PTVP và tích phân tọa độ trụ:\na) $I_1 = \\int x e^{2x}\\,dx$\nb) $I_2 = \\int_0^{\\pi} \\sin^3\\phi\\,d\\phi$',
        directionCheck: {
          prompt: 'Với $I_1 = \\int x e^{2x}dx$, nên đặt $u$ là thành phần nào?',
          options: [
            {
              id: 'a',
              label: 'Đặt $u = x$, $dv = e^{2x}dx$ (Nhất log, nhì đa...)',
              isCorrect: true,
              feedback: 'Chính xác! Đa thức đứng trước mũ nên đặt $u = x$ để đạo hàm giảm bậc về $1$.',
            },
            {
              id: 'b',
              label: 'Đặt $u = e^{2x}$, $dv = x\\,dx$',
              isCorrect: false,
              feedback: 'Nếu đặt vậy $v = x^2/2$ sẽ làm bậc đa thức tăng lên, tính không ra.',
            },
          ],
        },
        hints: [
          'Ý a: Đặt $u = x \\implies du = dx$, $dv = e^{2x}dx \\implies v = \\frac{1}{2}e^{2x}$.',
          'Ý b: Tách $\\sin^3\\phi\\,d\\phi = (1 - \\cos^2\\phi)\\sin\\phi\\,d\\phi = -(1 - \\cos^2\\phi)\\,d(\\cos\\phi)$.',
        ],
        examSolution: [
          'a) Đặt $u = x, dv = e^{2x}dx \\implies du = dx, v = \\frac{1}{2}e^{2x}$.',
          '$$I_1 = \\frac{1}{2}xe^{2x} - \\int \\frac{1}{2}e^{2x}dx = \\frac{1}{2}xe^{2x} - \\frac{1}{4}e^{2x} + C$$',
          'b) $I_2 = \\int_0^{\\pi} (1 - \\cos^2\\phi)\\sin\\phi\\,d\\phi = -\\int_0^{\\pi} (1 - \\cos^2\\phi)\\,d(\\cos\\phi) = \\left[-\\cos\\phi + \\frac{\\cos^3\\phi}{3}\\right]_0^{\\pi} = \\frac{4}{3}.$',
        ],
        beginnerSolution: [
          '**Ý a:** Ta thấy có tích của đa thức ($x$) và hàm mũ ($e^{2x}$). Theo quy tắc *Nhì đa — Tứ mũ*, đặt $u = x$ (để đạo hàm biến mất) và phần còn lại là $dv = e^{2x}dx$.',
          'Lấy nguyên hàm $v = \\int e^{2x}dx = \\frac{1}{2}e^{2x}$ (nhớ chia $2$!). Áp dụng $uv - \\int v\\,du$ ta được $\\frac{1}{2}xe^{2x} - \\frac{1}{4}e^{2x} + C$.',
          '**Ý b (gặp y hệt trong `ch5.pdf` Ví dụ 5.11):** Với $\\sin^3\\phi$ (mũ lẻ), ta giữ lại một $\\sin\\phi$ ghép với $d\\phi$ để thành $-d(\\cos\\phi)$, phần $\\sin^2\\phi$ đổi thành $1 - \\cos^2\\phi$. Thay cận $\\phi=\\pi \\implies \\cos\\pi = -1$ và $\\phi=0 \\implies \\cos 0 = 1$, ta ra $\\left(1 - \\frac{1}{3}\\right) - \\left(-1 + \\frac{1}{3}\\right) = \\frac{4}{3}$.',
        ],
        casioTip: 'Bấm Casio $\\int_0^{\\pi} (\\sin(X))^3 dX$ (chế độ Radian) sẽ ra ngay $1.333333 = 4/3$.',
      },
    ],
    errorSpots: [],
  },
  {
    id: 'm1-multivar',
    code: 'Module 1',
    title: 'Hàm nhiều biến, Gradient & Cực trị nền tảng',
    subtitle: 'Đạo hàm riêng cấp 1–2, đạo hàm theo hướng, Gradient ∇f, cực trị tự do (r, s, t) và nhân tử Lagrange λ — cầu nối sang Tối ưu.',
    examWeight: 'Nền trực tiếp Ch.4–5',
    estimatedTime: '2.5 giờ',
    sourceRefs: [
      {
        title: 'ch3.pdf — Chương 3: Phép tính vi phân hàm nhiều biến (tr. 18–31)',
        location: 'Courses UIT — MA006.R19',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=2729',
      },
      {
        title: 'ch4.pdf — Mục 4.1: Cực trị tự do & có điều kiện (tr. 3–18)',
        location: 'Courses UIT — MA006.R19',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=2729',
      },
    ],
    videoRefs: [
      {
        videoId: 'rSzVhoy_f3E',
        label: 'Ôn Cực trị hàm 2 biến (UIT Knowledge)',
        timeLabel: '13:30',
        startSeconds: 810,
        relevance: 'core',
      },
    ],
    sections: [
      {
        id: 'm1-s1',
        title: '1. Đạo hàm riêng, Gradient ∇f & Đạo hàm theo hướng (ch3.pdf 3.3)',
        intuition:
          'Khi tính đạo hàm riêng theo biến $x$, hãy xem các biến khác ($y, z$) như hằng số bình thường. Vector Gradient $\\nabla f$ gom các đạo hàm riêng lại và luôn chỉ hướng mà hàm số tăng nhanh nhất (còn $-\\nabla f$ là hướng giảm nhanh nhất dùng trong Gradient Descent!).',
        formulas: [
          {
            id: 'm1-f1',
            name: 'Vector Gradient',
            formula: '\\nabla f(M_0) = \\operatorname{grad}(f(M_0)) = \\left(f\'_x(M_0),\\; f\'_y(M_0),\\; f\'_z(M_0)\\right)',
            whenToUse: 'Dùng ở cả đạo hàm theo hướng, điều kiện dừng KKT và thuật toán Gradient Descent.',
            priority: 'bat-buoc',
          },
          {
            id: 'm1-f2',
            name: 'Đạo hàm theo hướng (ch3.pdf Định lý 3.3)',
            formula: 'f\'(M_0, \\vec{u}) = \\nabla f(M_0) \\cdot \\vec{u} = f\'_x(M_0)u_1 + f\'_y(M_0)u_2 + f\'_z(M_0)u_3, \\quad |\\vec{u}|=1',
            whenToUse: 'Tính tốc độ biến thiên của $f$ tại $M_0$ theo hướng vector $\\vec{v} \\neq \\vec{0}$ (phải chia $\\vec{u} = \\frac{\\vec{v}}{|\\vec{v}|}$).',
            priority: 'an-diem-cao',
            trapNote: 'Nếu quên chuẩn hóa $|\\vec{u}| = 1$, đáp số sẽ sai đúng bằng độ dài $|\\vec{v}|$.',
          },
        ],
        uitTemplateTitle: 'Khung trình bày Đạo hàm theo hướng (chuẩn Ví dụ 3.11)',
        uitTemplateSteps: [
          'Bước 1: Xác định vector chỉ phương $\\vec{v}$ (vd $\\overrightarrow{M_0 M_1}$) và chuẩn hóa thành vector đơn vị $\\vec{u} = \\frac{\\vec{v}}{|\\vec{v}|}$.',
          'Bước 2: Tính các đạo hàm riêng $f\'_x, f\'_y, f\'_z$ rồi thay tọa độ $M_0$ vào để có $\\nabla f(M_0)$.',
          'Bước 3: Nhân vô hướng $f\'(M_0, \\vec{u}) = \\nabla f(M_0)\\cdot \\vec{u}$.',
        ],
      },
      {
        id: 'm1-s2',
        title: '2. Cực trị tự do (r, s, t) & Cực trị có điều kiện (ch4.pdf 4.1)',
        intuition:
          'Để tìm cực trị hàm 2 biến, bước 1 tìm điểm "phẳng ngang" ($p = f\'_x = 0, q = f\'_y = 0$), bước 2 kiểm tra độ cong tại đó bằng $rt - s^2$. Với cực trị trên đường cong $g(x,y)=0$, ta lập hàm Lagrange $L = f + \\lambda g$ để biến bài toán có điều kiện thành giải hệ không điều kiện.',
        formulas: [
          {
            id: 'm1-f3',
            name: 'Tiêu chuẩn cực trị tự do (ký hiệu thầy Đức)',
            formula: 'r = f\'\'_{x^2}(M_0), \\; s = f\'\'_{xy}(M_0), \\; t = f\'\'_{y^2}(M_0) \\implies \\text{xét } \\Delta = rt - s^2',
            whenToUse: '$rt-s^2 > 0$ có cực trị ($r>0$ cực tiểu, $r<0$ cực đại); $rt-s^2 < 0$ không phải cực trị.',
            priority: 'bat-buoc',
            trapNote: 'Thầy Đức ký hiệu $r, s, t$ (tương đương $A, B, C$ và $AC - B^2$ trong các video bên ngoài).',
          },
          {
            id: 'm1-f4',
            name: 'Phương pháp nhân tử Lagrange cho ràng buộc đẳng thức',
            formula: '\\begin{cases} f\'_x(x_0, y_0) + \\lambda g\'_x(x_0, y_0) = 0 \\\\ f\'_y(x_0, y_0) + \\lambda g\'_y(x_0, y_0) = 0 \\\\ g(x_0, y_0) = 0 \\end{cases}',
            whenToUse: 'Tìm cực trị trên biên $g(x,y)=0$ hoặc tìm GTLN/GTNN trên miền đóng $D$.',
            priority: 'an-diem-cao',
          },
        ],
        uitTemplateTitle: 'Khung tìm GTLN & GTNN trên miền đóng bị chặn D = {(x,y): g(x,y) ≤ 0}',
        uitTemplateSteps: [
          'Bước 1: Giải $f\'_x = 0, f\'_y = 0$ lấy các điểm tới hạn nằm **bên trong** miền $D$.',
          'Bước 2: Xét trên biên $\\partial D = \\{(x,y): g(x,y)=0\\}$ bằng phương pháp nhân tử Lagrange (hoặc rút biến thế vào $f$).',
          'Bước 3: Tính giá trị $f$ tại tất cả các điểm vừa tìm, so sánh để kết luận $\\max_D f$ và $\\min_D f$.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm1-ex1',
        moduleId: 'm1-multivar',
        title: 'Đạo hàm theo hướng & Gradient (Ví dụ 3.11 ch3.pdf)',
        difficulty: 'basic',
        sourceLabel: 'ch3.pdf — Ví dụ 3.11 (tr. 29)',
        statement:
          'Tính đạo hàm của hàm số $f(x, y, z) = (x^2 + y^2)z$ tại điểm $M_0(1, 2, -1)$ theo hướng xác định bởi vector $\\overrightarrow{M_0M_1}$ với $M_1(0, 4, -3)$.',
        directionCheck: {
          prompt: 'Trước khi nhân với $\\nabla f(M_0)$, ta phải làm gì với vector $\\overrightarrow{M_0M_1} = (-1, 2, -2)$?',
          options: [
            {
              id: 'a',
              label: 'Chia cho độ dài $|\\overrightarrow{M_0M_1}| = 3$ để chuẩn hóa thành vector đơn vị $\\vec{u}$',
              isCorrect: true,
              feedback: 'Chính xác! Định nghĩa đạo hàm theo hướng bắt buộc $|\\vec{u}| = 1$.',
            },
            {
              id: 'b',
              label: 'Nhân vô hướng trực tiếp $\\nabla f(M_0) \\cdot (-1, 2, -2)$',
              isCorrect: false,
              feedback: 'Sai! Nếu không chuẩn hóa bạn sẽ bị dư hệ số $|\\overrightarrow{M_0M_1}| = 3$.',
            },
          ],
        },
        hints: [
          'Tính $\\overrightarrow{M_0M_1} = (0-1, 4-2, -3-(-1)) = (-1, 2, -2)$ và $|\\overrightarrow{M_0M_1}| = \\sqrt{1+4+4}=3$.',
          'Tính $f\'_x = 2xz$, $f\'_y = 2yz$, $f\'_z = x^2+y^2$ rồi thay $M_0(1, 2, -1)$.',
        ],
        examSolution: [
          'Ta có $\\overrightarrow{M_0M_1} = (-1, 2, -2) \\implies |\\overrightarrow{M_0M_1}| = \\sqrt{(-1)^2+2^2+(-2)^2} = 3$.',
          'Vector đơn vị: $\\vec{u} = \\left(-\\frac{1}{3}, \\frac{2}{3}, -\\frac{2}{3}\\right)$.',
          'Các đạo hàm riêng tại $M_0(1, 2, -1)$: $f\'_x(M_0) = 2(1)(-1) = -2$; $f\'_y(M_0) = 2(2)(-1) = -4$; $f\'_z(M_0) = 1^2+2^2 = 5$.',
          '$$f\'(M_0, \\vec{u}) = (-2)\\left(-\\frac{1}{3}\\right) + (-4)\\left(\\frac{2}{3}\\right) + 5\\left(-\\frac{2}{3}\\right) = -\\frac{16}{3}.$$',
        ],
        beginnerSolution: [
          '1. Tìm vector chỉ hướng từ $M_0$ tới $M_1$ bằng cách lấy tọa độ $M_1 - M_0 = (-1, 2, -2)$. Vì công thức cần **vector đơn vị** (độ dài bằng 1), ta chia từng thành phần cho $\\sqrt{(-1)^2 + 2^2 + (-2)^2} = 3$, được $\\vec{u} = (-1/3, 2/3, -2/3)$.',
          '2. Tính đạo hàm riêng: coi $y, z$ là hằng số $\\implies f\'_x = 2xz$; coi $x, z$ là hằng số $\\implies f\'_y = 2yz$; coi $x, y$ là hằng số $\\implies f\'_z = x^2+y^2$.',
          '3. Thế $(1, 2, -1)$ vào được $\\nabla f(M_0) = (-2, -4, 5)$, sau đó nhân từng cặp tọa độ với $\\vec{u}$ và cộng lại được $-16/3$.',
        ],
      },
      {
        id: 'm1-ex2',
        moduleId: 'm1-multivar',
        title: 'Cực trị tự do hàm 2 biến (Đề GK UIT 2024)',
        difficulty: 'medium',
        sourceLabel: 'DE GIAI TICH GK 2024.pdf — Câu 4',
        statement: 'Tìm cực trị tự do của hàm số $f(x, y) = e^{x-y}(x^2 + 2y^2)$.',
        hints: [
          'Tính $f\'_x = e^{x-y}(x^2 + 2y^2 + 2x) = 0$ và $f\'_y = e^{x-y}(-x^2 - 2y^2 + 4y) = 0$.',
          'Cộng hai phương trình trong ngoặc để rút $2x + 4y = 0 \\implies x = -2y$, rồi thế lại tìm 2 điểm dừng.',
        ],
        examSolution: [
          'Ta có $p = f\'_x = e^{x-y}(x^2 + 2y^2 + 2x)$, $q = f\'_y = e^{x-y}(-x^2 - 2y^2 + 4y)$.',
          'Giải hệ $p=0, q=0$: cộng vế theo vế hai đa thức trong ngoặc được $2x + 4y = 0 \\iff x = -2y$. Thế vào $x^2+2y^2+2x=0 \\implies 6y^2 - 4y = 0 \\implies y=0$ hoặc $y=\\frac{2}{3}$.',
          'Hai điểm dừng: $M_1(0, 0)$ và $M_2\\left(-\\frac{4}{3}, \\frac{2}{3}\\right)$.',
          'Đạo hàm cấp 2: $r = e^{x-y}(x^2+2y^2+4x+2)$, $s = e^{x-y}(-x^2-2y^2-2x+4y)$, $t = e^{x-y}(x^2+2y^2-8y+4)$.',
          '- Tại $M_1(0,0)$: $r=2, s=0, t=4 \\implies rt-s^2 = 8 > 0$ và $r=2>0 \\implies M_1(0,0)$ là **điểm cực tiểu**, $f_{CT} = 0$.',
          '- Tại $M_2(-4/3, 2/3)$: $x^2+2y^2 = 8/3$, $r = -\\frac{2}{3}e^{-2}$, $s = \\frac{8}{3}e^{-2}$, $t = \\frac{4}{3}e^{-2} \\implies rt - s^2 = -\\frac{72}{9}e^{-4} < 0 \\implies M_2$ **không** phải cực trị.',
        ],
        beginnerSolution: [
          'Khi đạo hàm tích $e^{x-y} \\cdot (x^2+2y^2)$, hãy dùng $(uv)\' = u\'v + uv\'$ rồi đặt $e^{x-y}$ làm nhân tử chung (vì $e^{x-y} > 0$ luôn khác 0 nên triệt tiêu được ngay khi giải $=0$).',
          'Mẹo giải hệ nhanh: thấy $+x^2+2y^2$ và $-x^2-2y^2$ triệt tiêu nhau khi cộng hai phương trình $\\implies$ ra ngay quan hệ bậc nhất $x = -2y$.',
          'Sau khi tìm được $M_1(0,0)$ và $M_2(-4/3, 2/3)$, tính $r, s, t$ theo đúng ký hiệu thầy Đức và kiểm tra dấu của $rt - s^2$.',
        ],
        casioTip: 'Với $M_2$, gán $X = -4/3$, $Y = 2/3$ vào Casio rồi bấm kiểm tra giá trị của $r, s, t$ và $rt - s^2$ để tránh cộng trừ phân số nhầm.',
      },
      {
        id: 'm1-ex3',
        moduleId: 'm1-multivar',
        title: 'Cực trị có điều kiện bằng nhân tử Lagrange (ch4.pdf)',
        difficulty: 'medium',
        sourceLabel: 'ch4.pdf — Ví dụ 4.5 (tr. 14)',
        statement: 'Tìm cực trị của hàm số $f(x, y) = x^2 + y^2$ với điều kiện $x - 2y - 2 = 0$.',
        hints: [
          'Đặt $g(x,y) = x - 2y - 2 = 0$ và lập hệ $\\begin{cases} 2x + \\lambda = 0 \\\\ 2y - 2\\lambda = 0 \\\\ x - 2y - 2 = 0 \\end{cases}$.',
        ],
        examSolution: [
          'Đặt $g(x, y) = x - 2y - 2$. Giải hệ Lagrange:',
          '$$\\begin{cases} f\'_x + \\lambda g\'_x = 2x + \\lambda = 0 \\\\ f\'_y + \\lambda g\'_y = 2y - 2\\lambda = 0 \\\\ x - 2y - 2 = 0 \\end{cases} \\iff \\begin{cases} \\lambda = -4/5 \\\\ x = 2/5 \\\\ y = -4/5 \\end{cases}$$',
          'Kiểm tra điều kiện đủ ($d^2 L = 2dx^2 + 2dy^2 > 0$): hàm đạt **cực tiểu** tại $M_0\\left(\\frac{2}{5}, -\\frac{4}{5}\\right)$ với $f(M_0) = \\frac{4}{5}$.',
        ],
        beginnerSolution: [
          'Từ hai phương trình đầu rút $x = -\\lambda/2$ và $y = \\lambda$, thay vào ràng buộc $x - 2y - 2 = 0$ được $-\\frac{5}{2}\\lambda = 2 \\implies \\lambda = -\\frac{4}{5}$.',
          'Về mặt hình học, $x^2+y^2$ là bình phương khoảng cách từ gốc $O$ đến đường thẳng $x-2y-2=0$, nên điểm gần $O$ nhất chắc chắn là cực tiểu (tương ứng khoảng cách ngắn nhất).',
        ],
      },
    ],
    errorSpots: [
      {
        id: 'm1-err1',
        moduleId: 'm1-multivar',
        title: 'Bắt lỗi bài giải: Kết luận nhầm khi rt - s² < 0',
        problemStatement: 'Tìm cực trị của $f(x, y) = xy + \\frac{1}{x} + \\frac{1}{y}$ ($x, y \\neq 0$).',
        steps: [
          { label: 'Bước 1', content: 'Tính $p = f\'_x = y - \\frac{1}{x^2} = 0$, $q = f\'_y = x - \\frac{1}{y^2} = 0 \\implies$ điểm dừng $M_0(1, 1)$.' },
          { label: 'Bước 2', content: 'Tính $r = f\'\'_{x^2} = \\frac{2}{x^3}$, $s = f\'\'_{xy} = 1$, $t = f\'\'_{y^2} = \\frac{2}{y^3}$. Tại $M_0(1,1)$: $r=2, s=1, t=2$.' },
          { label: 'Bước 3', content: 'Tính $rt - s^2 = 2\\cdot 2 - 1^2 = 3 > 0$, nhưng lỡ nhìn nhầm sang $s^2 - rt = -3 < 0$ rồi kết luận $M_0$ không phải điểm cực trị.' },
        ],
        buggyStepIndices: [2],
        deductedPoints: 'Mất 0.5–0.75 điểm kết luận cuối bài',
        explanation:
          'Công thức chuẩn của thầy Đức là xét dấu $rt - s^2$ (bằng $AC - B^2$). Ở đây $rt - s^2 = 3 > 0$ và $r = 2 > 0$, nên $M_0(1,1)$ là **điểm cực tiểu**!',
        correctedStep: 'Tại $M_0(1,1)$: $rt - s^2 = 2\\cdot 2 - 1^2 = 3 > 0$ và $r = 2 > 0 \\implies M_0(1,1)$ là điểm cực tiểu địa phương, $f(1,1) = 3$.',
      },
    ],
  },
  {
    id: 'm2-double',
    code: 'Module 2',
    title: 'Tích phân kép, Đổi thứ tự & Tọa độ cực',
    subtitle: 'Trụ cột Câu 1 (~20–25% điểm): Vẽ miền R, chuyển đổi hai chiều dx dy ↔ dy dx và đổi biến tọa độ cực (r, φ).',
    examWeight: '20–25% (Chắc chắn ra)',
    estimatedTime: '3 giờ',
    hasRegionVisualizer: true,
    sourceRefs: [
      {
        title: 'ch5.pdf — Mục 5.2: Tích phân kép & Tọa độ cực (tr. 9–38)',
        location: 'Courses UIT — MA006.R19 (TS. Phùng Minh Đức)',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=2729',
      },
      {
        title: 'Đề thi Cuối kỳ Giải tích UIT HK1 2022-2023 (Câu 1)',
        location: 'Link từ video Nguyễn Văn Thùy & UIT Knowledge',
        url: 'https://www.youtube.com/watch?v=co1lnrl7yBk&t=141s',
      },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Ôn tập đổi thứ tự tích phân', timeLabel: '1:46', startSeconds: 106, relevance: 'core' },
      { videoId: 'cpKgTsVsXQ8', label: 'Giải bài đổi thứ tự', timeLabel: '7:01', startSeconds: 421, relevance: 'core' },
      { videoId: 'JHIfufV6FM0', label: 'Câu 1 Đề HK1 23-24 (2 miền ghép)', timeLabel: '01:50', startSeconds: 110, relevance: 'core' },
      { videoId: 'co1lnrl7yBk', label: 'Câu 1 Đề HK1 22-23 (đường tròn lệch tâm)', timeLabel: '02:21', startSeconds: 141, relevance: 'core' },
      { videoId: 'ceBpZ_HbDbI', label: 'Chữa Câu 1 HK1 22-23 (Dễ hiểu)', timeLabel: '1:21', startSeconds: 81, relevance: 'core' },
      { videoId: 'sAck3KyiwiA', label: 'Câu 1 Đề HK1 24-25', timeLabel: '02:25', startSeconds: 145, relevance: 'core' },
    ],
    sections: [
      {
        id: 'm2-s1',
        title: '1. Quy trình 3 bước Đổi thứ tự lấy tích phân (Ăn trọn Câu 1)',
        intuition:
          'Đừng bao giờ đổi cận bằng cách đoán mò! Một tích phân kép luôn mô tả một hình phẳng $R$ trên mặt phẳng $Oxy$. Để đổi từ $dy\\,dx$ (chiếu theo dải đứng $Ox$) sang $dx\\,dy$ (chiếu theo dải ngang $Oy$), bạn chỉ cần: vẽ hình $R$ → gạch dải ngang từ trái sang phải → đọc cận ngoài ($y$) là hằng số, cận trong ($x$) là hàm theo $y$.',
        formulas: [
          {
            id: 'm2-f1',
            name: 'Đổi từ dải đứng (dy dx) sang dải ngang (dx dy)',
            formula:
              '\\int_a^b dx \\int_{y_1(x)}^{y_2(x)} f(x,y)\\,dy \\;\\Longleftrightarrow\\; \\int_c^d dy \\int_{x_1(y)}^{x_2(y)} f(x,y)\\,dx',
            whenToUse: 'Cận ngoài LUÔN là hằng số; cận trong là hàm của biến ngoài.',
            priority: 'bat-buoc',
            trapNote: 'Nếu đường biên trái hoặc phải bị đổi công thức giữa chừng, phải tách làm 2 tích phân cộng lại!',
          },
          {
            id: 'm2-f2',
            name: 'Tách biến trên miền hình chữ nhật R = [a,b] × [c,d]',
            formula:
              '\\iint_R f_1(x)f_2(y)\\,dx\\,dy = \\left(\\int_a^b f_1(x)\\,dx\\right)\\left(\\int_c^d f_2(y)\\,dy\\right)',
            whenToUse: 'Chỉ được tách tích như thế này khi CẢ 4 cận đều là hằng số và hàm dưới dấu tích phân tách thành tích $f_1(x)f_2(y)$.',
            priority: 'an-diem-cao',
          },
        ],
        uitTemplateTitle: 'Khung trình bày tự luận chuẩn cho bài Đổi thứ tự tích phân',
        uitTemplateSteps: [
          'Bước 1: Viết lại hệ bất phương trình mô tả miền $R$ từ các cận đề bài cho (nếu có 2 tích phân thì ghi $R = R_1 \\cup R_2$).',
          'Bước 2: Phác thảo hình vẽ miền $R$ trên hệ trục $Oxy$, ghi rõ tọa độ các giao điểm.',
          'Bước 3: Chiếu miền $R$ lên trục còn lại (tìm $\\min, \\max$ hằng số cho cận ngoài; mũi tên quét từ đường biên nhỏ đến đường biên lớn cho cận trong), rút $x$ theo $y$ (hoặc $y$ theo $x$) đúng nhánh dấu $\\pm\\sqrt{\\cdot}$ rồi viết biểu thức tích phân mới.',
        ],
      },
      {
        id: 'm2-s2',
        title: '2. Đổi biến sang Tọa độ cực (Ký hiệu góc φ của thầy Đức)',
        intuition:
          'Khi miền $R$ có biên hình tròn hoặc hàm dưới dấu tích phân chứa $x^2+y^2$, tính bằng tọa độ $(x,y)$ sẽ dính căn bậc hai cực kỳ xấu. Đổi sang tọa độ cực $(r, \\phi)$ biến đường tròn thành hình chữ nhật đơn giản! Chỉ cần nhớ: một điểm xác định bởi khoảng cách $r$ tới gốc $O$ và góc $\\phi$ hợp với tia $Ox^+$, kèm "phí chuyển đổi" Jacobian $J = r$.',
        formulas: [
          {
            id: 'm2-f3',
            name: 'Công thức tọa độ cực (ch5.pdf tr. 31)',
            formula:
              '\\begin{cases} x = r\\cos\\phi \\\\ y = r\\sin\\phi \\end{cases} \\implies \\iint_R f(x,y)\\,dx\\,dy = \\int_{\\alpha}^{\\beta} d\\phi \\int_{r_1(\\phi)}^{r_2(\\phi)} f(r\\cos\\phi, r\\sin\\phi)\\,r\\,dr',
            whenToUse: 'Miền hình tròn, hình quạt, hình vành khăn hoặc xuất hiện $x^2+y^2$.',
            priority: 'bat-buoc',
            trapNote: 'Quên chữ $r$ trước $dr\\,d\\phi$ là mất gần nửa số điểm phần tính toán.',
          },
          {
            id: 'm2-f4',
            name: 'Đường tròn lệch tâm (hay gài trong đề UIT)',
            formula:
              'x^2 + y^2 - 2ay = 0 \\iff r = 2a\\sin\\phi; \\quad x^2 + y^2 - 2ax = 0 \\iff r = 2a\\cos\\phi',
            whenToUse: 'Thay $x^2+y^2 = r^2$, $y = r\\sin\\phi$ để tìm cận $r$ phụ thuộc vào $\\phi$, sau đó cho $r \\ge 0$ để tìm miền góc $\\phi$.',
            priority: 'an-diem-cao',
          },
        ],
        uitTemplateTitle: 'Cách tìm cận (r, φ) không bao giờ sai',
        uitTemplateSteps: [
          'Bước 1 (Tìm góc $\\phi$): Đứng ở gốc $O(0,0)$ quét tia bán kính từ nhỏ đến lớn qua toàn bộ miền $R$ (dùng góc phần tư: góc I $[0, \\pi/2]$, nửa trên $[0, \\pi]$, cả mặt phẳng $[0, 2\\pi]$).',
          'Bước 2 (Tìm bán kính $r$): Với mỗi tia góc $\\phi$, tia đi vào miền tại $r_1(\\phi)$ và thoát ra khỏi miền tại $r_2(\\phi)$. Nếu gốc $O$ nằm trong hoặc trên biên $R$ thì thường $r_1 = 0$.',
          'Bước 3: Viết đủ $r\\,dr\\,d\\phi$ và kiểm tra lại xem cận $r$ có luôn $\\ge 0$ không.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm2-ex1',
        moduleId: 'm2-double',
        title: 'Tính & Đổi thứ tự cơ bản: Parabol và Đường thẳng',
        difficulty: 'basic',
        sourceLabel: 'ch5.pdf — Ví dụ 5.4 (tr. 26–27)',
        statement:
          'Cho $I = \\iint_R (4 - x - y)\\,dx\\,dy$ trên miền $R$ giới hạn bởi các đường $y = 2x$ và $y = x^2$. Hãy thiết lập tích phân theo cả hai thứ tự ($dy\\,dx$ và $dx\\,dy$) và tính giá trị $I$.',
        hints: [
          'Tìm giao điểm: $x^2 = 2x \\implies x = 0$ hoặc $x = 2$, tức $A(0,0)$ và $B(2,4)$.',
          'Trên $[0,2]$, đường thẳng $y=2x$ nằm trên parabol $y=x^2$. Khi đổi sang $dx\\,dy$, rút $x = y/2$ và $x = \\sqrt{y}$.',
        ],
        examSolution: [
          'Giao điểm của $y=2x$ và $y=x^2$: $x^2=2x \\iff x=0, x=2 \\implies A(0,0), B(2,4)$.',
          'Cách 1 ($dy\\,dx$): $R = \\{0 \\le x \\le 2,\\; x^2 \\le y \\le 2x\\}$.',
          '$$I = \\int_0^2 dx \\int_{x^2}^{2x} (4 - x - y)\\,dy = \\int_0^2 \\left(8x - 8x^2 + x^3 + \\frac{1}{2}x^4\\right)dx = \\frac{28}{15}.$$',
          'Cách 2 ($dx\\,dy$): Với $y \\in [0, 4]$, ta có $\\frac{y}{2} \\le x \\le \\sqrt{y}$:',
          '$$I = \\int_0^4 dy \\int_{y/2}^{\\sqrt{y}} (4 - x - y)\\,dx = \\frac{28}{15}.$$',
        ],
        beginnerSolution: [
          '1. Vẽ nhanh trên nháp: parabol $y=x^2$ đi qua $(0,0), (1,1), (2,4)$; đường thẳng $y=2x$ đi qua $(0,0)$ và $(2,4)$. Thử điểm $x=1$: $y_{\\text{thẳng}} = 2 > y_{\\text{parabol}} = 1$, nên đường thẳng ở **trên**, parabol ở **dưới**.',
          '2. Khi đổi sang quét ngang (từ trái sang phải), đường ở bên **trái** là đường thẳng $y=2x \\implies x = y/2$, đường ở bên **phải** là nhánh phải parabol $y=x^2$ ($x\\ge 0$) $\\implies x = \\sqrt{y}$. Chiều cao $y$ chạy từ $0$ đến $4$.',
        ],
        casioTip: 'Bấm Casio $\\int_0^2 (8X - 8X^2 + X^3 + 0.5X^4)dX$ kiểm tra ra $1.866666... = 28/15$.',
      },
      {
        id: 'm2-ex2',
        moduleId: 'm2-double',
        title: 'Gộp 2 tích phân thành 1 khi đổi thứ tự',
        difficulty: 'medium',
        sourceLabel: 'ch5.pdf — Ví dụ 5.5 (tr. 28)',
        statement:
          'Đổi thứ tự lấy tích phân của:\n$$I = \\int_0^1 dx \\int_0^{x^2} f(x,y)\\,dy + \\int_1^2 dx \\int_0^{2-x} f(x,y)\\,dy$$',
        directionCheck: {
          prompt: 'Sau khi ghép hai miền $R_1 \\cup R_2$ và đổi sang thứ tự $dx\\,dy$, kết quả gồm mấy tích phân?',
          options: [
            {
              id: 'a',
              label: 'Chỉ còn 1 tích phân duy nhất với $0 \\le y \\le 1$',
              isCorrect: true,
              feedback: 'Chính xác! Vì cả hai dải đều nằm trên $[0,1]$ theo $y$, biên trái luôn là $\\sqrt{y}$ và biên phải luôn là $2-y$.',
            },
            {
              id: 'b',
              label: 'Vẫn phải tách thành 2 tích phân theo $y$',
              isCorrect: false,
              feedback: 'Không cần! Lý do đề cho 2 tích phân ban đầu là để sau khi đổi thứ tự nó gộp gọn lại thành 1 tích phân.',
            },
          ],
        },
        hints: [
          'Miền $R_1$: $0\\le x\\le 1, 0\\le y\\le x^2$. Miền $R_2$: $1\\le x\\le 2, 0\\le y\\le 2-x$.',
          'Hai đường $y=x^2$ và $y=2-x$ giao nhau đúng tại $(1,1)$. Quét ngang theo $y\\in[0,1]$: $x$ đi từ $\\sqrt{y}$ tới $2-y$.',
        ],
        examSolution: [
          'Miền lấy tích phân $R = R_1 \\cup R_2$ với:\n$R_1 = \\{(x,y): 0 \\le x \\le 1,\\; 0 \\le y \\le x^2\\}$,\n$R_2 = \\{(x,y): 1 \\le x \\le 2,\\; 0 \\le y \\le 2-x\\}$.',
          'Vẽ miền $R$: khi $y \\in [0,1]$, đường biên trái là $x = \\sqrt{y}$ (từ $y=x^2, x\\ge 0$) và biên phải là $x = 2-y$ (từ $y=2-x$).',
          '$$\\implies R = \\{(x,y): 0 \\le y \\le 1,\\; \\sqrt{y} \\le x \\le 2-y\\} \\implies I = \\int_0^1 dy \\int_{\\sqrt{y}}^{2-y} f(x,y)\\,dx.$$',
        ],
        beginnerSolution: [
          'Bạn hãy mở ngay **Công cụ SVG Tương tác** ngay phía trên và chọn mẫu **Ví dụ 5.5** rồi kéo thanh trượt ở chế độ $Oy$! Bạn sẽ thấy tia ngang luôn chạm parabol $x=\\sqrt{y}$ ở bên trái và chạm đường thẳng $x=2-y$ ở bên phải suốt từ $y=0$ lên $y=1$, không hề bị đứt đoạn.',
        ],
      },
      {
        id: 'm2-ex3',
        moduleId: 'm2-double',
        title: 'Đề thi UIT HK1 23-24 (Câu 1): Đổi thứ tự ghép parabol & đường thẳng',
        difficulty: 'uit-exam',
        sourceLabel: 'Đề thi Cuối kỳ Giải tích UIT — HK1 2023-2024',
        statement:
          'Vẽ miền lấy tích phân và đổi thứ tự lấy tích phân:\n$$I = \\int_0^1 dx \\int_0^{2x^2} f(x;y)\\,dy + \\int_1^3 dx \\int_0^{3-x} f(x;y)\\,dy$$',
        hints: [
          'Tại $x=1$: $2(1)^2 = 2$ và $3-1 = 2$ — hai mảnh nối khít tại $(1,2)$!',
          'Rút $x$ theo $y$: từ $y = 2x^2$ ($x\\ge 0$) suy ra $x = \\sqrt{y/2}$; từ $y = 3-x$ suy ra $x = 3-y$.',
        ],
        examSolution: [
          'Miền $R = R_1 \\cup R_2$ với $R_1 = \\{0\\le x\\le 1, 0\\le y\\le 2x^2\\}$ và $R_2 = \\{1\\le x\\le 3, 0\\le y\\le 3-x\\}$.',
          'Hai đường $y=2x^2$ và $y=3-x$ cắt nhau tại $(1,2)$. Chiếu lên $Oy$ được $0 \\le y \\le 2$.',
          'Với mỗi $y \\in [0,2]$: $x$ chạy từ $\\sqrt{\\frac{y}{2}}$ đến $3-y$. Vậy:',
          '$$I = \\int_0^2 dy \\int_{\\sqrt{y/2}}^{3-y} f(x;y)\\,dx.$$',
        ],
        beginnerSolution: [
          'Cực kỳ giống Ví dụ 5.5 của thầy Đức! Chỉ khác hệ số: $y=2x^2$ rút ra $x^2 = y/2 \\implies x = \\sqrt{y/2}$ (lấy dấu $+$ vì $x \\in [0,1]$). Cận $y$ cao nhất tại giao điểm $(1,2)$ nên $y \\in [0,2]$.',
        ],
        videoRef: { videoId: 'JHIfufV6FM0', label: 'Thầy Thùy chữa Câu 1 HK1 23-24', timeLabel: '01:50', startSeconds: 110, relevance: 'core' },
      },
      {
        id: 'm2-ex4',
        moduleId: 'm2-double',
        title: 'Tích phân kép Tọa độ cực có đường tròn lệch tâm',
        difficulty: 'medium',
        sourceLabel: 'ch5.pdf — Ví dụ 5.7 (tr. 33)',
        statement:
          'Tính $I = \\iint_R \\sqrt{x^2+y^2}\\,dx\\,dy$ trên miền $R = \\{(x,y): x,y \\ge 0,\\; x^2+y^2 \\le 1,\\; x^2+y^2-2y \\ge 0\\}$.',
        hints: [
          'Đặt $x=r\\cos\\phi, y=r\\sin\\phi$. Điều kiện $x^2+y^2 \\le 1 \\implies r \\le 1$, và $x^2+y^2-2y\\ge 0 \\implies r \\ge 2\\sin\\phi$.',
          'Tìm giao điểm của $r=1$ và $r=2\\sin\\phi$: $2\\sin\\phi = 1 \\implies \\phi = \\frac{\\pi}{6}$. Vì $x,y\\ge 0$ và phải có $2\\sin\\phi \\le 1$ nên $0 \\le \\phi \\le \\frac{\\pi}{6}$.',
        ],
        examSolution: [
          'Đặt $x = r\\cos\\phi, y = r\\sin\\phi$ ($J=r$).',
          'Từ điều kiện miền $R$: $\\begin{cases} x^2+y^2 = r^2 \\le 1 \\\\ r^2 - 2r\\sin\\phi \\ge 0 \\end{cases} \\implies 2\\sin\\phi \\le r \\le 1$.',
          'Điều kiện tồn tại $r$: $2\\sin\\phi \\le 1 \\iff \\sin\\phi \\le \\frac{1}{2}$. Kết hợp $x, y \\ge 0$ ($\\phi \\in [0,\\pi/2]$) suy ra $0 \\le \\phi \\le \\frac{\\pi}{6}$.',
          '$$I = \\int_0^{\\pi/6} d\\phi \\int_{2\\sin\\phi}^1 r \\cdot r\\,dr = \\frac{1}{3}\\int_0^{\\pi/6} (1 - 8\\sin^3\\phi)\\,d\\phi = \\frac{\\pi}{18} + \\sqrt{3} - \\frac{16}{9}.$$',
        ],
        beginnerSolution: [
          'Chú ý dấu của hàm tích phân: $\\sqrt{x^2+y^2} = r$, nhân thêm Jacobian $r$ thành $r^2\\,dr\\,d\\phi$.',
          'Nhiều bạn nhầm góc $\\phi$ chạy hết $[0, \\pi/2]$, nhưng nếu $\\phi > \\pi/6$ thì $2\\sin\\phi > 1$, tức hình tròn $x^2+y^2 \\le 1$ đã nằm **bên trong** hình tròn $x^2+y^2 \\le 2y$ rồi nên không còn phần giao thỏa $x^2+y^2-2y \\ge 0$ nữa!',
        ],
        casioTip: 'Bấm $\\int_0^{\\pi/6} \\frac{1}{3}(1 - 8\\sin(X)^3)dX \\approx 0.128806$; kiểm tra $\\frac{\\pi}{18}+\\sqrt{3}-\\frac{16}{9} \\approx 0.128806$.',
      },
      {
        id: 'm2-ex5',
        moduleId: 'm2-double',
        title: 'Đề thi UIT HK1 22-23 (Câu 1): Đổi thứ tự có biên đường tròn lệch tâm',
        difficulty: 'uit-exam',
        sourceLabel: 'Đề thi Cuối kỳ Giải tích UIT — HK1 2022-2023 (1.5đ)',
        statement:
          'Đổi thứ tự lấy tích phân sau:\n$$I = \\int_0^{1/2} dy \\int_1^{1+\\sqrt{2y-y^2}} f(x;y)\\,dx + \\int_{1/2}^1 dy \\int_{2y}^{1+\\sqrt{2y-y^2}} f(x;y)\\,dx$$',
        directionCheck: {
          prompt: 'Đường cong $x = 1 + \\sqrt{2y - y^2}$ thực chất là nửa bên nào của đường tròn nào?',
          options: [
            {
              id: 'a',
              label: 'Nửa phải ($x \\ge 1$) của đường tròn $(x-1)^2 + (y-1)^2 = 1$',
              isCorrect: true,
              feedback: 'Chính xác! Bình phương $(x-1)^2 = 2y - y^2 \\iff (x-1)^2 + (y-1)^2 = 1$, tâm $(1,1)$, bán kính $1$.',
            },
            {
              id: 'b',
              label: 'Đường tròn tâm $(0,1)$, bán kính $1$',
              isCorrect: false,
              feedback: 'Chưa đúng! Vì có $1 + \\sqrt{...}$ nên tâm theo $x$ bị dịch sang $x=1$: $(x-1)^2 + (y-1)^2 = 1$.',
            },
          ],
        },
        hints: [
          'Chuyển $x = 1 + \\sqrt{2y-y^2} \\iff (x-1)^2 + (y-1)^2 = 1$ với $x \\ge 1$, rút $y$ theo $x$: $y = 1 - \\sqrt{1-(x-1)^2} = 1 - \\sqrt{2x-x^2}$ (vì trên hình $y \\le 1$).',
          'Khi chiếu theo $Ox$ ($x$ từ $1$ đến $2$): biên dưới luôn là nửa dưới đường tròn $y = 1 - \\sqrt{2x-x^2}$, còn biên trên là đường thẳng $x = 2y \\iff y = x/2$!',
        ],
        examSolution: [
          'Miền $R = R_1 \\cup R_2$ với:\n$R_1: 0\\le y\\le \\frac{1}{2},\\; 1\\le x\\le 1+\\sqrt{2y-y^2}$;\n$R_2: \\frac{1}{2}\\le y\\le 1,\\; 2y\\le x\\le 1+\\sqrt{2y-y^2}$.',
          'Đường cong $x = 1 + \\sqrt{2y-y^2} \\iff (x-1)^2 + (y-1)^2 = 1$ ($x \\ge 1, y \\in [0,1]$ — cung phần tư dưới-phải), suy ra $y = 1 - \\sqrt{2x-x^2}$.',
          'Giao của $x=2y$ và đường tròn tại $y=1, x=2$ (và $y=1/2, x=1$). Khi $x \\in [1,2]$, cận dưới của $y$ là $1 - \\sqrt{2x-x^2}$, cận trên là $\\frac{x}{2}$.',
          '$$\\implies I = \\int_1^2 dx \\int_{1-\\sqrt{2x-x^2}}^{x/2} f(x;y)\\,dy.$$',
        ],
        beginnerSolution: [
          'Bài này là câu hay gặp để phân loại khá–giỏi ở Câu 1! Bí quyết: đừng sợ cái căn $1+\\sqrt{2y-y^2}$. Cứ chuyển số $1$ sang trái rồi bình phương: $(x-1)^2 = 2y - y^2 \\implies (x-1)^2 + (y-1)^2 = 1$. Đó là đường tròn tâm $(1,1)$ bán kính $1$.',
          'Vì $y$ chỉ chạy từ $0$ đến $1$ (tức nửa dưới của đường tròn, dưới tâm $y=1$) và $x \\ge 1$ (nửa phải), nên khi rút $y$ theo $x$ ta **bắt buộc chọn dấu trừ**: $y = 1 - \\sqrt{1-(x-1)^2} = 1 - \\sqrt{2x-x^2}$.',
          'Hãy thử chọn mẫu **Đề UIT HK1 22-23** trong Công cụ SVG ngay phía trên để nhìn trực quan hình mảnh trăng này!',
        ],
        videoRef: { videoId: 'co1lnrl7yBk', label: 'Thầy Thùy chữa Câu 1 HK1 22-23', timeLabel: '02:21', startSeconds: 141, relevance: 'core' },
      },
    ],
    errorSpots: [
      {
        id: 'm2-err1',
        moduleId: 'm2-double',
        title: 'Bắt lỗi bài giải: Quên Jacobian r khi đổi sang Tọa độ cực',
        problemStatement: 'Tính $I = \\iint_R (x^2+y^2)\\,dx\\,dy$ với $R = \\{(x,y): x^2+y^2 \\le 4\\}$.',
        steps: [
          { label: 'Bước 1', content: 'Đặt $x = r\\cos\\phi$, $y = r\\sin\\phi$. Vì miền $R$ là cả hình tròn bán kính $2$ nên $0 \\le r \\le 2$, $0 \\le \\phi \\le 2\\pi$.' },
          { label: 'Bước 2', content: 'Thay vào tích phân: $I = \\int_0^{2\\pi} d\\phi \\int_0^2 r^2\\,dr\\,d\\phi$.' },
          { label: 'Bước 3', content: 'Tính ra $I = 2\\pi \\cdot \\left.\\frac{r^3}{3}\\right|_0^2 = \\frac{16\\pi}{3}$.' },
        ],
        buggyStepIndices: [1],
        deductedPoints: 'Mất 0.5–0.75 điểm (sai cả kết quả phía sau)',
        explanation:
          'Ở Bước 2 đã thay $x^2+y^2 = r^2$ và $dx\\,dy = dr\\,d\\phi$ mà **quên nhân định thức Jacobi $|J| = r$**! Đúng phải là $r^2 \\cdot r\\,dr = r^3\\,dr$.',
        correctedStep: '$I = \\int_0^{2\\pi} d\\phi \\int_0^2 r^2 \\cdot r\\,dr = 2\\pi \\cdot \\left.\\frac{r^4}{4}\\right|_0^2 = 8\\pi$.',
      },
      {
        id: 'm2-err2',
        moduleId: 'm2-double',
        title: 'Bắt lỗi bài giải: Đổi thứ tự nhưng giữ cả 2 cận là hằng số',
        problemStatement: 'Đổi thứ tự tích phân $I = \\int_0^1 dx \\int_{x}^1 f(x,y)\\,dy$.',
        steps: [
          { label: 'Bước 1', content: 'Miền $R = \\{(x,y): 0 \\le x \\le 1,\\; x \\le y \\le 1\\}$ là tam giác vuông trên đường $y=x$.' },
          { label: 'Bước 2', content: 'Đổi thứ tự lấy tích phân: $I = \\int_0^1 dy \\int_y^1 f(x,y)\\,dx$.' },
        ],
        buggyStepIndices: [1],
        deductedPoints: 'Mất trọn 1.0–1.5 điểm câu Đổi thứ tự',
        explanation:
          'Nhầm miền! Vì $x \\le y \\le 1$ và $x \\ge 0$, nên với mỗi $y \\in [0,1]$, biến $x$ phải chạy từ đường $x=0$ đến đường $x=y$ (không phải từ $y$ đến $1$).',
        correctedStep: 'Đúng phải là $I = \\int_0^1 dy \\int_0^y f(x,y)\\,dx$.',
      },
    ],
  },
];
