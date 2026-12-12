import type { StudyModule } from '../types/study';

export const MODULES_PART_2: StudyModule[] = [
  {
    id: 'm3-triple',
    code: 'Module 3',
    title: 'Tích phân bội ba, Tọa độ trụ & Tọa độ cầu',
    subtitle: 'Trụ cột Câu 2 (~20–25% điểm): Mặt bậc 2, chiếu khối V xuống Oxy, đổi biến tọa độ trụ (J=r) và tọa độ cầu (|J|=ρ² sin θ).',
    examWeight: '20–25% (Chắc chắn ra)',
    estimatedTime: '3 giờ',
    has3DCoordDiagram: true,
    sourceRefs: [
      {
        title: 'ch5.pdf — Mục 5.1 & 5.3: Mặt bậc 2 & Tích phân bội ba (tr. 3–8, 39–55)',
        location: 'Courses UIT — MA006.R19 (TS. Phùng Minh Đức)',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=2729',
      },
      {
        title: 'Đề thi Cuối kỳ Giải tích UIT HK1 2022-2023 (Câu 2)',
        location: 'Video Nguyễn Văn Thùy',
        url: 'https://www.youtube.com/watch?v=co1lnrl7yBk&t=1937s',
      },
    ],
    videoRefs: [
      { videoId: 'sAck3KyiwiA', label: 'Câu 2 HK1 24-25 (Thể tích/Bội ba)', timeLabel: '19:45', startSeconds: 1185, relevance: 'core' },
      { videoId: 'JHIfufV6FM0', label: 'Câu 2 HK1 23-24 (Nón & Cầu)', timeLabel: '21:25', startSeconds: 1285, relevance: 'core' },
      { videoId: 'co1lnrl7yBk', label: 'Câu 2 HK1 22-23 (Nón & Cầu)', timeLabel: '32:17', startSeconds: 1937, relevance: 'core' },
    ],
    sections: [
      {
        id: 'm3-s1',
        title: '1. Nhận diện nhanh Mặt bậc 2 & Chiếu khối V xuống Oxy',
        intuition:
          'Mọi bài tính thể tích hay tích phân bội ba đều bắt đầu bằng việc biết đề đang nói về "cái chén" (paraboloid), "cái nón" (cone), "quả bóng" (sphere) hay "ống trụ" (cylinder). Sau đó ta chọn chiến thuật: **chiếu xuống Oxy + Trụ** hoặc **dùng thẳng Tọa độ cầu**.',
        formulas: [
          {
            id: 'm3-f1',
            name: '4 mặt bậc 2 hay thi nhất tại UIT (ch5.pdf tr. 3–8)',
            formula:
              '\\text{Cầu: } x^2+y^2+z^2=R^2; \\quad \\text{Trụ: } x^2+y^2=R^2; \\quad \\text{Paraboloid: } z=x^2+y^2; \\quad \\text{Nón: } z=\\sqrt{x^2+y^2}',
            whenToUse: 'Nhìn nhanh phương trình để chọn Trụ (có trụ / paraboloid / mặt phẳng z=a) hay Cầu (có mặt cầu + mặt nón).',
            priority: 'bat-buoc',
          },
          {
            id: 'm3-f2',
            name: 'Công thức thể tích khối V',
            formula: 'V = \\iiint_V 1\\,dx\\,dy\\,dz',
            whenToUse: 'Khi đề hỏi "Tính thể tích khối giới hạn bởi...", hàm dưới dấu tích phân chính là $f(x,y,z) = 1$.',
            priority: 'bat-buoc',
          },
        ],
        uitTemplateTitle: 'Bảng chọn nhanh: Khi nào dùng Tọa độ Trụ vs Tọa độ Cầu?',
        uitTemplateSteps: [
          'Chọn **Tọa độ Trụ** khi miền $V$ bị chặn bởi **mặt phẳng $z=a$**, **mặt trụ $x^2+y^2=R^2$ (hoặc $2y$)**, hoặc **paraboloid $z = x^2+y^2$**.',
          'Chọn **Tọa độ Cầu** khi miền $V$ bị chặn bởi **mặt cầu $x^2+y^2+z^2=R^2$** kết hợp với **mặt nón $z = k\\sqrt{x^2+y^2}$** hoặc nằm giữa 2 mặt cầu đồng tâm.',
        ],
      },
      {
        id: 'm3-s2',
        title: '2. Công thức Tọa độ Trụ & Tọa độ Cầu (Chuẩn ký hiệu ρ, θ, φ)',
        intuition:
          'Tọa độ Trụ chỉ là Tọa độ Cực của $Oxy$ gắn thêm chiều cao $z$ nên Jacobian vẫn là $r$. Còn Tọa độ Cầu dùng khoảng cách từ gốc $O$ là $\\rho$, góc nghiêng so với trục $Oz^+$ là $\\theta \\in [0,\\pi]$ và góc quay quanh đáy là $\\phi \\in [0,2\\pi]$; Jacobian là $\\rho^2\\sin\\theta$.',
        formulas: [
          {
            id: 'm3-f3',
            name: 'Tọa độ Trụ (ch5.pdf tr. 48)',
            formula:
              '\\begin{cases} x = r\\cos\\phi \\\\ y = r\\sin\\phi \\\\ z = z \\end{cases}, \\quad |J| = r \\implies \\iiint_V f(x,y,z)\\,dxdydz = \\iiint_{V\'} f(r\\cos\\phi, r\\sin\\phi, z)\\,r\\,dr\\,d\\phi\\,dz',
            whenToUse: 'Khối trụ tròn xoay, paraboloid, giao mặt phẳng và nón khi chiếu lên Oxy dễ.',
            priority: 'bat-buoc',
          },
          {
            id: 'm3-f4',
            name: 'Tọa độ Cầu (ch5.pdf tr. 50–51)',
            formula:
              '\\begin{cases} x = \\rho\\sin\\theta\\cos\\phi \\\\ y = \\rho\\sin\\theta\\sin\\phi \\\\ z = \\rho\\cos\\theta \\end{cases}, \\quad |J| = \\rho^2\\sin\\theta \\implies dxdydz = \\rho^2\\sin\\theta\\,d\\rho\\,d\\theta\\,d\\phi',
            whenToUse: 'Mặt cầu $x^2+y^2+z^2 \\le R^2$ ($\\rho \\le R$), nửa cầu trên ($0 \\le \\theta \\le \\pi/2$), nón ($\\tan\\theta = \\frac{\\sqrt{x^2+y^2}}{z}$).',
            priority: 'bat-buoc',
            trapNote: 'Cấm nhầm góc $\\theta$ (đo từ $Oz^+$, chạy $[0,\\pi]$) với góc kinh độ $\\phi$ (trên $Oxy$, chạy $[0,2\\pi]$)!',
          },
        ],
        uitTemplateTitle: '4 bước giải chuẩn bài Thể tích Nón – Cầu trong đề UIT',
        uitTemplateSteps: [
          'Bước 1: Đặt $x = \\rho\\sin\\theta\\cos\\phi$, $y = \\rho\\sin\\theta\\sin\\phi$, $z = \\rho\\cos\\theta$ ($\\rho \\ge 0, 0\\le \\theta \\le \\pi, 0\\le \\phi \\le 2\\pi$) và ghi rõ $|J| = \\rho^2\\sin\\theta$.',
          'Bước 2: Thay vào bất phương trình mặt cầu để rút cận $\\rho$, thay vào mặt nón để tìm góc $\\theta$ (dùng $x^2+y^2 = \\rho^2\\sin^2\\theta$ và $z = \\rho\\cos\\theta$).',
          'Bước 3: Xem đề có giới hạn $x\\ge 0, y\\ge 0$ không để chốt cận $\\phi$ (không có điều kiện gì thì $0 \\le \\phi \\le 2\\pi$).',
          'Bước 4: Tách thành tích 3 tích phân $\\left(\\int d\\phi\\right)\\left(\\int \\sin\\theta\\,d\\theta\\right)\\left(\\int \\rho^2\\,d\\rho\\right)$ nếu các cận đều là hằng số.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm3-ex1',
        moduleId: 'm3-triple',
        title: 'Chiếu Oxy cơ bản trên tứ diện (Đính chính lỗi in slide)',
        difficulty: 'basic',
        sourceLabel: 'ch5.pdf — Ví dụ 5.9 (tr. 44)',
        statement:
          'Tính $I = \\iiint_V (x + y)\\,dx\\,dy\\,dz$ với $V$ là miền giới hạn bởi các mặt phẳng tọa độ ($x=0, y=0, z=0$) và mặt phẳng $x + y + z = 1$.',
        hints: [
          'Miền $V = \\{(x,y,z): 0 \\le x \\le 1,\\; 0 \\le y \\le 1-x,\\; 0 \\le z \\le 1-x-y\\}$.',
          'Tích phân trong theo $z$ ra $(x+y)(1-x-y)$, sau đó tính tiếp theo $y$ và $x$. *(Lưu ý: slide ch5 tr.44 in nhầm đáp số cuối là 1/18, giá trị đúng là 1/12.)*',
        ],
        examSolution: [
          'Ta có $V = \\{(x,y,z): 0 \\le x \\le 1,\\; 0 \\le y \\le 1-x,\\; 0 \\le z \\le 1-x-y\\}$.',
          '$$I = \\int_0^1 dx \\int_0^{1-x} dy \\int_0^{1-x-y} (x+y)\\,dz = \\int_0^1 dx \\int_0^{1-x} (x+y)(1-x-y)\\,dy.$$',
          'Tính tích phân theo $y$: $\\int_0^{1-x}\\left[x(1-x) + (1-2x)y - y^2\\right]dy = \\frac{1}{6}(1-x)^2(1+2x)$.',
          '$$I = \\frac{1}{6}\\int_0^1 (1 - 3x^2 + 2x^3)\\,dx = \\frac{1}{6}\\left(1 - 1 + \\frac{1}{2}\\right) = \\frac{1}{12}.$$',
        ],
        beginnerSolution: [
          'Để xác định cận của tứ diện $x\\ge 0, y\\ge 0, z\\ge 0, x+y+z \\le 1$: giữ cố định $x,y$ cho $z$ chạy từ mặt đáy $z=0$ lên mặt phẳng nghiêng $z = 1-x-y$.',
          'Chiếu xuống $Oxy$ (cho $z=0$ vào mặt phẳng) ta được tam giác $x\\ge 0, y\\ge 0, x+y\\le 1$, tức $0\\le x\\le 1$ và $0\\le y\\le 1-x$.',
        ],
      },
      {
        id: 'm3-ex2',
        moduleId: 'm3-triple',
        title: 'Tích phân bội ba dùng Tọa độ Trụ lệch tâm',
        difficulty: 'medium',
        sourceLabel: 'ch5.pdf — Ví dụ 5.11 (tr. 49)',
        statement:
          'Tính $I = \\iiint_V \\sqrt{x^2+y^2}\\,z\\,dx\\,dy\\,dz$ với $V$ là miền trụ giới hạn bởi mặt phẳng $Oxy$ ($z=0$), mặt phẳng $z = a$ ($a>0$) và mặt trụ $x^2 + y^2 = 2y$.',
        hints: [
          'Dùng Tọa độ trụ: $x=r\\cos\\phi, y=r\\sin\\phi, z=z, dxdydz = r\\,dr\\,d\\phi\\,dz$.',
          'Từ $x^2+y^2 \\le 2y \\implies r^2 \\le 2r\\sin\\phi \\implies 0 \\le r \\le 2\\sin\\phi$ và $0 \\le \\phi \\le \\pi$.',
        ],
        examSolution: [
          'Đặt tọa độ trụ $x = r\\cos\\phi, y = r\\sin\\phi, z = z$ ($|J|=r$).',
          'Từ $x^2+y^2 \\le 2y$ suy ra $0 \\le r \\le 2\\sin\\phi$, $\\sin\\phi \\ge 0 \\implies 0 \\le \\phi \\le \\pi$, và $0 \\le z \\le a$.',
          '$$I = \\int_0^{\\pi} d\\phi \\int_0^{2\\sin\\phi} r \\cdot r\\,dr \\int_0^a z\\,dz = \\left(\\frac{a^2}{2}\\right)\\int_0^{\\pi} \\frac{8\\sin^3\\phi}{3}\\,d\\phi = \\frac{4a^2}{3}\\cdot \\frac{4}{3} = \\frac{16a^2}{9}.$$',
        ],
        beginnerSolution: [
          'Hàm dưới dấu tích phân có $\\sqrt{x^2+y^2} = r$, kết hợp với $J = r$ trong công thức đổi biến thành $r^2\\,z\\,dr\\,d\\phi\\,dz$.',
          'Phần tích phân $\\int_0^\\pi \\sin^3\\phi\\,d\\phi$ tính y hệt bài khởi động ở Module 0 (ra $4/3$).',
        ],
      },
      {
        id: 'm3-ex3',
        moduleId: 'm3-triple',
        title: 'Đề thi UIT HK1 23-24 (Câu 2): Thể tích giao Mặt nón & Mặt cầu',
        difficulty: 'uit-exam',
        sourceLabel: 'Đề thi Cuối kỳ Giải tích UIT — HK1 2023-2024',
        statement:
          'Tính thể tích khối vật thể $\\Omega$ giới hạn bởi:\n$$\\begin{cases} \\sqrt{x^2+y^2} \\le z \\\\ x^2+y^2+z^2 \\le 1 \\end{cases}$$',
        directionCheck: {
          prompt: 'Với mặt nón $z \\ge \\sqrt{x^2+y^2}$ trong tọa độ cầu, góc $\\theta$ chạy trong khoảng nào?',
          options: [
            {
              id: 'a',
              label: '$0 \\le \\theta \\le \\frac{\\pi}{4}$',
              isCorrect: true,
              feedback: 'Chính xác! Vì $z \\ge \\sqrt{x^2+y^2} \\implies \\rho\\cos\\theta \\ge \\rho\\sin\\theta \\implies \\tan\\theta \\le 1$ (với $\\theta \\in [0, \\pi/2]$) $\\implies 0 \\le \\theta \\le \\pi/4$.',
            },
            {
              id: 'b',
              label: '$\\frac{\\pi}{4} \\le \\theta \\le \\frac{\\pi}{2}$',
              isCorrect: false,
              feedback: 'Ngược rồi! Khoảng đó ứng với $z \\le \\sqrt{x^2+y^2}$ (bên ngoài mặt nón).',
            },
          ],
        },
        hints: [
          'Đổi sang tọa độ cầu: $x^2+y^2+z^2 \\le 1 \\implies 0 \\le \\rho \\le 1$.',
          'Điều kiện $z \\ge \\sqrt{x^2+y^2} \\ge 0 \\implies \\cos\\theta \\ge \\sin\\theta > 0 \\implies 0 \\le \\theta \\le \\frac{\\pi}{4}$. Không ràng buộc $x, y \\implies 0 \\le \\phi \\le 2\\pi$.',
        ],
        examSolution: [
          'Thể tích $V = \\iiint_{\\Omega} dx\\,dy\\,dz$. Đặt tọa độ cầu: $x = \\rho\\sin\\theta\\cos\\phi$, $y = \\rho\\sin\\theta\\sin\\phi$, $z = \\rho\\cos\\theta$ ($|J| = \\rho^2\\sin\\theta$).',
          'Điều kiện miền $\\Omega$: $0 \\le \\rho \\le 1$; $\\rho\\cos\\theta \\ge \\rho\\sin\\theta \\implies 0 \\le \\theta \\le \\frac{\\pi}{4}$; $0 \\le \\phi \\le 2\\pi$.',
          '$$V = \\int_0^{2\\pi} d\\phi \\int_0^{\\pi/4} \\sin\\theta\\,d\\theta \\int_0^1 \\rho^2\\,d\\rho = 2\\pi \\cdot \\left[-\\cos\\theta\\right]_0^{\\pi/4} \\cdot \\frac{1}{3} = \\frac{2\\pi}{3}\\left(1 - \\frac{\\sqrt{2}}{2}\\right) = \\frac{\\pi(2 - \\sqrt{2})}{3}.$$',
        ],
        beginnerSolution: [
          'Góc $\\theta$ đo từ trục $Oz^+$ hướng thẳng đứng xuống. Ngay trên trục $Oz^+$ thì $\\theta = 0$, càng xòe ra ngoài thì $\\theta$ càng tăng. Mặt nón $z = \\sqrt{x^2+y^2}$ nghiêng $45^{\\circ}$ ($\\pi/4$) so với trục $Oz$, và vì $z \\ge \\sqrt{x^2+y^2}$ (nằm phía trên/bên trong lòng nón) nên $\\theta$ quét từ $0$ đến $\\pi/4$.',
        ],
        casioTip: 'Bấm Casio kiểm tra $\\frac{\\pi(2-\\sqrt{2})}{3} \\approx 0.613434$.',
        videoRef: { videoId: 'JHIfufV6FM0', label: 'Thầy Thùy chữa Câu 2 HK1 23-24', timeLabel: '21:25', startSeconds: 1285, relevance: 'core' },
      },
      {
        id: 'm3-ex4',
        moduleId: 'm3-triple',
        title: 'Đề thi UIT HK1 22-23 (Câu 2): Thể tích Nón 30° & Mặt cầu R=2',
        difficulty: 'uit-exam',
        sourceLabel: 'Đề thi Cuối kỳ Giải tích UIT — HK1 2022-2023 (1.5đ)',
        statement:
          'Tính thể tích của khối vật thể $V$ giới hạn bởi:\n$$\\begin{cases} x^2+y^2 \\le \\frac{z^2}{3}, \\quad z \\ge 0 \\\\ x^2+y^2+z^2 \\le 4 \\end{cases}$$',
        hints: [
          'Mặt cầu bán kính $R = 2 \\implies 0 \\le \\rho \\le 2$.',
          'Từ $x^2+y^2 \\le \\frac{z^2}{3}$ và $z \\ge 0 \\implies \\rho^2\\sin^2\\theta \\le \\frac{\\rho^2\\cos^2\\theta}{3} \\implies \\tan\\theta \\le \\frac{1}{\\sqrt{3}} \\implies 0 \\le \\theta \\le \\frac{\\pi}{6}$.',
        ],
        examSolution: [
          'Đặt tọa độ cầu ($|J| = \\rho^2\\sin\\theta$). Từ $x^2+y^2+z^2 \\le 4 \\implies 0 \\le \\rho \\le 2$.',
          'Từ $z \\ge 0$ và $x^2+y^2 \\le \\frac{z^2}{3} \\implies \\tan^2\\theta \\le \\frac{1}{3}$ với $\\theta \\in [0, \\pi/2] \\implies 0 \\le \\theta \\le \\frac{\\pi}{6}$. Góc $0 \\le \\phi \\le 2\\pi$.',
          '$$V = \\int_0^{2\\pi} d\\phi \\int_0^{\\pi/6} \\sin\\theta\\,d\\theta \\int_0^2 \\rho^2\\,d\\rho = 2\\pi \\left(1 - \\frac{\\sqrt{3}}{2}\\right)\\frac{8}{3} = \\frac{8\\pi(2 - \\sqrt{3})}{3}.$$',
        ],
        beginnerSolution: [
          'Chú ý đề ghi $z \\ge 0$ để loại nửa nón phía dưới mặt phẳng $Oxy$! Chỉ thay đúng công thức tọa độ cầu vào $x^2+y^2 = \\rho^2\\sin^2\\theta$ và $z^2 = \\rho^2\\cos^2\\theta$ là rút gọn $\\rho^2$ ngay, ra $\\tan\\theta \\le \\frac{1}{\\sqrt{3}}$, bấm `SHIFT tan` được $\\theta = \\pi/6$ ($30^{\\circ}$).',
        ],
        videoRef: { videoId: 'co1lnrl7yBk', label: 'Thầy Thùy chữa Câu 2 HK1 22-23', timeLabel: '32:17', startSeconds: 1937, relevance: 'core' },
      },
    ],
    errorSpots: [
      {
        id: 'm3-err1',
        moduleId: 'm3-triple',
        title: 'Bắt lỗi bài giải: Quên sin θ trong Jacobian Tọa độ cầu',
        problemStatement: 'Tính thể tích hình cầu bán kính $R = 2$ bằng tọa độ cầu.',
        steps: [
          { label: 'Bước 1', content: 'Đặt tọa độ cầu $x = \\rho\\sin\\theta\\cos\\phi$, $y = \\rho\\sin\\theta\\sin\\phi$, $z = \\rho\\cos\\theta$.' },
          { label: 'Bước 2', content: 'Cận: $0 \\le \\rho \\le 2$, $0 \\le \\theta \\le \\pi$, $0 \\le \\phi \\le 2\\pi$.' },
          { label: 'Bước 3', content: 'Thay $|J| = \\rho^2$: $V = \\int_0^{2\\pi} d\\phi \\int_0^{\\pi} d\\theta \\int_0^2 \\rho^2\\,d\\rho = 2\\pi \\cdot \\pi \\cdot \\frac{8}{3} = \\frac{16\\pi^2}{3}$.' },
        ],
        buggyStepIndices: [2],
        deductedPoints: 'Mất 0.75–1.0 điểm (sai công thức Jacobian cầu)',
        explanation:
          'Thấy kết quả có $\\pi^2$ là biết ngay bị sai (thể tích cầu là $\\frac{4}{3}\\pi R^3 = \\frac{32\\pi}{3}$)! Lý do: Jacobian của tọa độ cầu là $\\rho^2 \\sin\\theta$, thiếu $\\sin\\theta$!',
        correctedStep: '$V = \\int_0^{2\\pi} d\\phi \\int_0^{\\pi} \\sin\\theta\\,d\\theta \\int_0^2 \\rho^2\\,d\\rho = 2\\pi \\cdot 2 \\cdot \\frac{8}{3} = \\frac{32\\pi}{3}$.',
      },
      {
        id: 'm3-err2',
        moduleId: 'm3-triple',
        title: 'Bắt lỗi bài giải: Nhầm góc θ của mặt nón đo từ mặt phẳng Oxy thay vì trục Oz',
        problemStatement: 'Xác định cận tọa độ cầu cho miền $V: \\sqrt{x^2+y^2} \\le z \\le \\sqrt{4-x^2-y^2}$ với $x \\ge 0, y \\ge 0$.',
        steps: [
          { label: 'Bước 1', content: 'Chuyển mặt cầu $z \\le \\sqrt{4-x^2-y^2}$ thành $0 \\le \\rho \\le 2$.' },
          { label: 'Bước 2', content: 'Vì $x \\ge 0, y \\ge 0$ nên $0 \\le \\phi \\le \\frac{\\pi}{2}$.' },
          { label: 'Bước 3', content: 'Mặt nón $z = \\sqrt{x^2+y^2}$ tạo góc $\\pi/4$ với $Oz$, miền nằm trên nón nên lấy $\\frac{\\pi}{4} \\le \\theta \\le \\frac{\\pi}{2}$.' },
        ],
        buggyStepIndices: [2],
        deductedPoints: 'Mất 0.5–0.75 điểm sai cận tích phân',
        explanation:
          'Nếu hiểu $\\theta$ từ mặt phẳng $Oxy$ lên mới là $[\\pi/4, \\pi/2]$. Theo quy ước chuẩn của thầy Đức (`ch5.pdf` tr. 50), $\\theta$ đo từ trục $Oz^+$ đi xuống ($\\theta = 0$ ngay trên trục $Oz$), nên phần **trên** mặt nón ứng với $0 \\le \\theta \\le \\frac{\\pi}{4}$!',
        correctedStep: 'Vì $z \\ge \\sqrt{x^2+y^2} \\implies \\cos\\theta \\ge \\sin\\theta \\implies 0 \\le \\theta \\le \\frac{\\pi}{4}$.',
      },
    ],
  },
  {
    id: 'm4-ode',
    code: 'Module 4',
    title: 'Phương trình vi phân Cấp 1 & Cấp 2',
    subtitle: 'Câu dễ ăn trọn 2.5–3.0 điểm nhất: Tuyến tính cấp 1, Bernoulli (bẫy x\'(y)), PTVP toàn phần và Cấp 2 hệ số hằng + Cộng hưởng.',
    examWeight: '25–30% (Dễ ăn trọn điểm)',
    estimatedTime: '3 giờ',
    sourceRefs: [
      {
        title: 'ch6.pdf — Chương 6: Phương trình vi phân (toàn bộ 38 trang)',
        location: 'Courses UIT — MA006.R19 (TS. Phùng Minh Đức)',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=2729',
      },
      {
        title: 'Đề thi Cuối kỳ Giải tích UIT HK1 22-23 (Câu 5) & Video ôn UIT Knowledge',
        location: 'cpKgTsVsXQ8 & co1lnrl7yBk',
        url: 'https://www.youtube.com/watch?v=cpKgTsVsXQ8&t=1209s',
      },
    ],
    videoRefs: [
      { videoId: 'cpKgTsVsXQ8', label: 'Ôn tập PTVP cấp 1', timeLabel: '20:09', startSeconds: 1209, relevance: 'core' },
      { videoId: 'cpKgTsVsXQ8', label: 'Giải bài PTVP cấp 1', timeLabel: '30:24', startSeconds: 1824, relevance: 'core' },
      { videoId: 'cpKgTsVsXQ8', label: 'Ôn & giải PTVP cấp 2', timeLabel: '38:13', startSeconds: 2293, relevance: 'core' },
      { videoId: 'ceBpZ_HbDbI', label: 'Chữa Câu 5a, 5b HK1 22-23 (Dễ hiểu)', timeLabel: '14:08', startSeconds: 848, relevance: 'core' },
      { videoId: 'co1lnrl7yBk', label: 'Thầy Thùy chữa Câu 5 HK1 22-23', timeLabel: '1:48:01', startSeconds: 6481, relevance: 'core' },
      { videoId: 'JHIfufV6FM0', label: 'Thầy Thùy chữa Câu 5 HK1 23-24', timeLabel: '1:01:57', startSeconds: 3717, relevance: 'core' },
    ],
    sections: [
      {
        id: 'm4-s1',
        title: '1. Bản đồ nhận dạng PTVP Cấp 1 (ch6.pdf 6.2)',
        intuition:
          'Khi gặp một phương trình vi phân cấp 1, bạn đừng vội lao vào tính ngay. Hãy nhìn lướt trong 5 giây xem nó thuộc khuôn nào trong 5 khuôn sau: **Phân ly** (tách riêng $x$ về $dx$, $y$ về $dy$) → **Đẳng cấp** ($y\' = f(y/x)$) → **Tuyến tính** ($y\'+p(x)y=q(x)$) → **Bernoulli** ($+q(x)y^\\alpha$) → **Toàn phần** ($P\'_y=Q\'_x$).',
        formulas: [
          {
            id: 'm4-f1',
            name: 'PTVP Tuyến tính cấp 1 (ch6.pdf tr. 16)',
            formula:
              'y\' + p(x)y = q(x) \\implies y = \\left[\\int q(x)e^{P(x)}\\,dx + K\\right]e^{-P(x)}, \\quad P(x) = \\int p(x)\\,dx',
            whenToUse: 'Bậc của $y$ và $y\'$ đều bằng 1, không nhân lẫn $y\\cdot y\'$.',
            priority: 'bat-buoc',
          },
          {
            id: 'm4-f2',
            name: 'PTVP Bernoulli (ch6.pdf tr. 17)',
            formula:
              'y\' + p(x)y = q(x)y^{\\alpha} \\xrightarrow{\\div y^{\\alpha},\\; z=y^{1-\\alpha}} z\' + (1-\\alpha)p(x)z = (1-\\alpha)q(x)',
            whenToUse: 'Giống tuyến tính nhưng vế phải có thêm $y^{\\alpha}$ ($\\alpha \\neq 0, 1$). Chú ý xét trường hợp đảo vai trò $x(y)$!',
            priority: 'bat-buoc',
            trapNote: 'Đề UIT hay cho $x\' - 2xy = x^4 y^3$ (hàm $x$ theo biến $y$, chia cho $x^4$, đặt $z=x^{-3}$).',
          },
          {
            id: 'm4-f3',
            name: 'PTVP Toàn phần (ch6.pdf tr. 18–19)',
            formula:
              'P(x,y)dx + Q(x,y)dy = 0 \\;\\text{với } \\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x} \\implies u(x,y) = \\int_{x_0}^x P(t,y_0)dt + \\int_{y_0}^y Q(x,s)ds = C',
            whenToUse: 'Phương trình viết dạng $P\\,dx + Q\\,dy = 0$ mà không tách biến hay đưa về tuyến tính dễ được.',
            priority: 'an-diem-cao',
          },
        ],
        uitTemplateTitle: 'Khung trình bày PTVP Bernoulli (chuẩn tự luận UIT)',
        uitTemplateSteps: [
          'Bước 1: Xác định rõ đâu là hàm, đâu là biến ($y(x)$ hay $x(y)$). Kiểm tra nghiệm tầm thường $y = 0$ (nếu $\\alpha > 0$).',
          'Bước 2: Với $y \\neq 0$, chia cả hai vế cho $y^{\\alpha}$, rồi đặt $z = y^{1-\\alpha} \\implies z\' = (1-\\alpha)y^{-\\alpha}y\'$.',
          'Bước 3: Giải PTVP tuyến tính theo biến mới $z$, tìm được $z$, sau đó thay trả lại $z = y^{1-\\alpha}$ để kết luận nghiệm tổng quát (và ghép nghiệm $y=0$ nếu có).',
        ],
      },
      {
        id: 'm4-s2',
        title: '2. PTVP Cấp 2 Hệ số hằng & Phương pháp Hệ số bất định (ch6.pdf 6.3)',
        intuition:
          'Đây là phần dễ kiếm điểm tuyệt đối nhất toàn đề thi vì 100% có công thức mẫu! Nghiệm tổng quát luôn gồm 2 mảnh ghép: $y = Y_1 + Y_2$, trong đó $Y_1$ giải từ vế phải $= 0$, còn $Y_2$ đoán dạng giống hệt vế phải $f(x)$ (chỉ cần kiểm tra xem có bị "đụng hàng / cộng hưởng" với nghiệm phương trình đặc trưng hay không để nhân thêm $x$ hoặc $x^2$).',
        formulas: [
          {
            id: 'm4-f4',
            name: 'Nghiệm tổng quát PT thuần nhất Y_1 từ k² + pk + q = 0',
            formula:
              '\\begin{cases} \\Delta > 0: Y_1 = C_1 e^{k_1 x} + C_2 e^{k_2 x} \\\\ \\Delta = 0: Y_1 = e^{kx}(C_1 + C_2 x) \\\\ \\Delta < 0\\; (k = a\\pm ib): Y_1 = e^{ax}(C_1\\cos bx + C_2\\sin bx) \\end{cases}',
            whenToUse: 'Bước 1 của mọi bài PTVP cấp 2 hệ số hằng.',
            priority: 'bat-buoc',
          },
          {
            id: 'm4-f5',
            name: 'Đoán dạng nghiệm riêng Y_2 (ch6.pdf tr. 36)',
            formula:
              'f(x) = e^{ax}P_n(x) \\implies Y_2 = x^s Q_n(x)e^{ax}; \\qquad f(x) = P_m\\cos bx + P_n\\sin bx \\implies Y_2 = x^s(Q_M\\cos bx + R_M\\sin bx)',
            whenToUse: '$s$ là số lần $a$ (hoặc $\\pm ib$) xuất hiện làm nghiệm của PT đặc trưng ($s \\in \\{0, 1, 2\\}$).',
            priority: 'bat-buoc',
            trapNote: 'Đề UIT cực hay gài $s=1$ (cộng hưởng đơn) hoặc $s=2$ (cộng hưởng kép)!',
          },
        ],
        uitTemplateTitle: '5 bước giải PTVP cấp 2 hệ số hằng không bao giờ sót điểm',
        uitTemplateSteps: [
          'Bước 1: Viết phương trình đặc trưng $k^2 + pk + q = 0$, tìm nghiệm $k_1, k_2$ và viết ngay $Y_1$.',
          'Bước 2: So sánh $a$ (hoặc $\\pm ib$) ở vế phải $f(x)$ với $k_1, k_2$ để chọn đúng bậc cộng hưởng $x^s$ và viết rõ dạng $Y_2$ (VD: $Y_2 = x(Ax+B)e^{2x}$).',
          'Bước 3: Tính $Y\'_2$ và $Y\'\'_2$ thật cẩn thận (dùng quy tắc đạo hàm tích), thay vào vế trái $Y\'\'_2 + pY\'_2 + qY_2 = f(x)$.',
          'Bước 4: Đồng nhất hệ số các số hạng ($x^2, x, 1$ hoặc $\\cos bx, \\sin bx$) để giải tìm $A, B, C$ (dùng Casio `Menu 9` kiểm tra!).',
          'Bước 5: Kết luận $y = Y_1 + Y_2$ (và nếu có điều kiện Cauchy $y(x_0), y\'(x_0)$ thì mới thay vào $y$ toàn phần ở cuối cùng để tìm $C_1, C_2$).',
        ],
      },
    ],
    exercises: [
      {
        id: 'm4-ex1',
        moduleId: 'm4-ode',
        title: 'PTVP Đẳng cấp (Thuần nhất cấp 1)',
        difficulty: 'basic',
        sourceLabel: 'ch6.pdf — Mục 6.2.3',
        statement: 'Giải phương trình vi phân: $x y\' = y + x e^{y/x}$ (với $x > 0$).',
        hints: [
          'Chia 2 vế cho $x$: $y\' = \\frac{y}{x} + e^{y/x}$, nhận ra dạng $y\' = f(y/x)$.',
          'Đặt $u = \\frac{y}{x} \\implies y = xu \\implies y\' = u + xu\'$.',
        ],
        examSolution: [
          'Chia hai vế cho $x > 0$: $y\' = \\frac{y}{x} + e^{y/x}$.',
          'Đặt $u = \\frac{y}{x} \\implies y = xu \\implies y\' = u + x\\frac{du}{dx}$. Phương trình trở thành:',
          '$$u + x\\frac{du}{dx} = u + e^u \\iff e^{-u}\\,du = \\frac{dx}{x}.$$',
          'Lấy tích phân hai vế: $-e^{-u} = \\ln x + C \\iff e^{-y/x} + \\ln x = C_1$.',
        ],
        beginnerSolution: [
          'Dấu hiệu nhận biết ngay: thấy cụm $\\frac{y}{x}$ nằm trong $e^{y/x}$. Theo đúng `ch6.pdf` tr. 12, đặt $y = xu$ rồi thay $y\' = u + xu\'$. Chữ $u$ ở hai vế tự động triệt tiêu, còn lại phương trình tách biến rất đẹp!',
        ],
      },
      {
        id: 'm4-ex2',
        moduleId: 'm4-ode',
        title: 'PTVP Toàn phần P dx + Q dy = 0',
        difficulty: 'basic',
        sourceLabel: 'ch6.pdf — Mục 6.2.6',
        statement: 'Giải phương trình vi phân: $(2xy + 3x^2)\\,dx + (x^2 + 4y^3)\\,dy = 0$.',
        hints: [
          'Kiểm tra $\\frac{\\partial P}{\\partial y} = 2x$ và $\\frac{\\partial Q}{\\partial x} = 2x$ — bằng nhau!',
          'Chọn $(x_0, y_0) = (0, 0)$ thay vào công thức tích phân $u(x,y) = \\int_0^x P(t, 0)dt + \\int_0^y Q(x, s)ds = C$.',
        ],
        examSolution: [
          'Đặt $P(x,y) = 2xy + 3x^2$, $Q(x,y) = x^2 + 4y^3$. Ta có $\\frac{\\partial P}{\\partial y} = 2x = \\frac{\\partial Q}{\\partial x}$, nên đây là PTVP toàn phần trên $\\mathbb{R}^2$.',
          'Chọn $(x_0, y_0) = (0, 0)$:',
          '$$u(x,y) = \\int_0^x 3t^2\\,dt + \\int_0^y (x^2 + 4s^3)\\,ds = x^3 + x^2 y + y^4.$$',
          'Tích phân tổng quát của phương trình là: $x^3 + x^2 y + y^4 = C$.',
        ],
        beginnerSolution: [
          'Công thức $u(x,y)$ của thầy Đức trong `ch6.pdf` tr. 19 cực kỳ tiện lợi: lấy $(x_0, y_0) = (0,0)$ thay vào $P(x,0)$ (nghĩa là cho $y=0$ trong $P$, tích phân theo $x$) cộng với $Q(x,y)$ tích phân theo $y$ (coi $x$ là hằng số). Thử đạo hàm lại $u\'_x = 3x^2+2xy = P$ và $u\'_y = x^2+4y^3 = Q$ thấy khớp 100%!',
        ],
      },
      {
        id: 'm4-ex3',
        moduleId: 'm4-ode',
        title: 'Đề thi UIT HK1 23-24 (Câu 5a): PTVP Tuyến tính cấp 1',
        difficulty: 'uit-exam',
        sourceLabel: 'Đề thi Cuối kỳ Giải tích UIT — HK1 2023-2024',
        statement: 'Giải phương trình vi phân: $y\' - 6xy = e^{3x^2}(3x^2 + 1)$.',
        hints: [
          'PTVP tuyến tính cấp 1 với $p(x) = -6x$, $q(x) = e^{3x^2}(3x^2+1)$.',
          'Tính $P(x) = \\int (-6x)\\,dx = -3x^2$. Khi nhân $q(x)e^{P(x)}$ sẽ rút gọn hết $e^{3x^2}$!',
        ],
        examSolution: [
          'Đây là PTVP tuyến tính cấp 1 với $p(x) = -6x$, $q(x) = e^{3x^2}(3x^2+1)$.',
          'Ta có $P(x) = \\int (-6x)\\,dx = -3x^2$.',
          '$$Q(x) = \\int q(x)e^{P(x)}\\,dx = \\int e^{3x^2}(3x^2+1)e^{-3x^2}\\,dx = \\int (3x^2+1)\\,dx = x^3 + x.$$',
          'Vậy nghiệm tổng quát là: $y = (x^3 + x + K)e^{3x^2}$ ($K \\in \\mathbb{R}$).',
        ],
        beginnerSolution: [
          'Thấy $y\'$ và $y$ đứng riêng (bậc 1) là áp dụng ngay công thức đóng khung ở `ch6.pdf` tr. 16: tìm $P(x) = \\int p(x)dx$ trước (nhớ mang dấu trừ của $-6x$!), rồi thay vào $\\left[\\int q(x)e^{P(x)}dx + K\\right]e^{-P(x)}$. Đề UIT luôn thiết kế để $e^{3x^2} \\cdot e^{-3x^2} = 1$ triệt tiêu sạch sẽ!',
        ],
        videoRef: { videoId: 'JHIfufV6FM0', label: 'Thầy Thùy chữa Câu 5 HK1 23-24', timeLabel: '1:01:57', startSeconds: 3717, relevance: 'core' },
      },
      {
        id: 'm4-ex4',
        moduleId: 'm4-ode',
        title: 'Đề thi UIT HK1 22-23 (Câu 5a): Bẫy Bernoulli đảo biến x\'(y)',
        difficulty: 'uit-exam',
        sourceLabel: 'Đề thi Cuối kỳ Giải tích UIT — HK1 2022-2023 (1.5đ)',
        statement: 'Giải phương trình vi phân: $x\' - 2xy = x^4 y^3$.',
        directionCheck: {
          prompt: 'Trong phương trình $x\' - 2xy = x^4 y^3$, biến nào đóng vai trò là hàm số?',
          options: [
            {
              id: 'a',
              label: '$x = x(y)$ là hàm, $y$ là biến độc lập (Bernoulli với $\\alpha = 4$)',
              isCorrect: true,
              feedback: 'Chính xác! Vì viết $x\'$ tức $\\frac{dx}{dy}$, $x$ là hàm theo $y$.',
            },
            {
              id: 'b',
              label: '$y = y(x)$ là hàm, $x$ là biến độc lập',
              isCorrect: false,
              feedback: 'Sai! Đề viết $x\'$ chứ không phải $y\'$. Nhầm vai trò biến là sai toàn bộ bài!',
            },
          ],
        },
        hints: [
          'Nhận $x = 0$ là một nghiệm. Với $x \\neq 0$, chia 2 vế cho $x^4$: $x^{-4}x\' - 2y\\,x^{-3} = y^3$.',
          'Đặt $z = x^{-3} \\implies z\' = -3x^{-4}x\'$, đưa về $z\' + 6yz = -3y^3$.',
        ],
        examSolution: [
          'Xét $x = x(y)$. Nhận thấy $x = 0$ là một nghiệm của phương trình.',
          'Với $x \\neq 0$, chia 2 vế cho $x^4$: $x^{-4}x\' - 2y\\,x^{-3} = y^3$.',
          'Đặt $z = x^{-3} \\implies z\' = -3x^{-4}x\'$, ta được PTVP tuyến tính cấp 1 theo $z(y)$: $z\' + 6yz = -3y^3$.',
          'Có $P(y) = \\int 6y\\,dy = 3y^2$. Tính $Q(y) = \\int -3y^3 e^{3y^2}\\,dy$: đặt $u = 3y^2 \\implies du = 6y\\,dy$:',
          '$$Q(y) = -\\frac{1}{6}\\int u e^u\\,du = -\\frac{1}{6}(u-1)e^u = -\\frac{1}{6}(3y^2-1)e^{3y^2}.$$',
          'Suy ra $z = x^{-3} = \\left[-\\frac{1}{6}(3y^2-1)e^{3y^2} + K\\right]e^{-3y^2} = -\\frac{3y^2-1}{6} + K e^{-3y^2}$ (và $x=0$).',
        ],
        beginnerSolution: [
          'Đây là bẫy kinh điển của UIT! Thấy chữ $x\'$ ở đầu câu thì lập tức khoanh tròn và tự nhắc: **"Hàm là $x$, biến là $y$!"**',
          'Khi tính nguyên hàm $\\int -3y^3 e^{3y^2}dy$, tách $y^3 dy = y^2 \\cdot (y\\,dy)$, đặt $u = 3y^2 \\implies y^2 = u/3$ và $y\\,dy = du/6$, đưa về $\\int u e^u du = (u-1)e^u$.',
        ],
        videoRef: { videoId: 'ceBpZ_HbDbI', label: 'Chữa Câu 5a HK1 22-23 (Dễ hiểu)', timeLabel: '14:08', startSeconds: 848, relevance: 'core' },
      },
      {
        id: 'm4-ex5',
        moduleId: 'm4-ode',
        title: 'Đề thi UIT HK1 22-23 (Câu 5b): PTVP Cấp 2 Cộng hưởng bậc 1',
        difficulty: 'uit-exam',
        sourceLabel: 'Đề thi Cuối kỳ Giải tích UIT — HK1 2022-2023 (1.5đ)',
        statement: 'Giải phương trình vi phân: $y\'\' - 5y\' + 6y = 3xe^{2x}$.',
        hints: [
          'PT đặc trưng $k^2 - 5k + 6 = 0 \\implies k_1 = 2, k_2 = 3 \\implies Y_1 = C_1 e^{2x} + C_2 e^{3x}$.',
          'Vế phải có $a = 2$ trùng **nghiệm đơn** $k_1 = 2$ nên đặt $Y_2 = x(Ax + B)e^{2x} = (Ax^2 + Bx)e^{2x}$.',
        ],
        examSolution: [
          'PT đặc trưng $k^2 - 5k + 6 = 0 \\iff k = 2$ hoặc $k = 3 \\implies Y_1 = C_1 e^{2x} + C_2 e^{3x}$.',
          'Vì $a = 2$ là nghiệm đơn của PT đặc trưng, đặt nghiệm riêng dạng $Y_2 = (Ax^2 + Bx)e^{2x}$.',
          'Tính đạo hàm: $Y\'_2 = (2Ax^2 + (2A+2B)x + B)e^{2x}$; $Y\'\'_2 = (4Ax^2 + (8A+4B)x + 2A+4B)e^{2x}$.',
          'Thay vào PT: $Y\'\'_2 - 5Y\'_2 + 6Y_2 = (-2Ax + 2A - B)e^{2x} = 3xe^{2x}$.',
          'Đồng nhất hệ số: $\\begin{cases} -2A = 3 \\\\ 2A - B = 0 \\end{cases} \\implies A = -\\frac{3}{2},\\; B = -3$.',
          'Vậy nghiệm tổng quát: $y = C_1 e^{2x} + C_2 e^{3x} - \\left(\\frac{3}{2}x^2 + 3x\\right)e^{2x}$.',
        ],
        beginnerSolution: [
          'Mẹo kiểm tra nhanh không sai khi thế vào $Y\'\'_2 - 5Y\'_2 + 6Y_2$: hệ số của $x^2 e^{2x}$ BẮT BUỘC phải tự triệt tiêu bằng $0$! Nếu lúc thế vào bạn vẫn còn $x^2 e^{2x}$ thì chắc chắn đã tính nhầm đạo hàm $Y\'_2$ hoặc $Y\'\'_2$ ở bước trên.',
        ],
        casioTip: 'Kiểm tra kết quả $Y_2$ trên Casio: bấm $\\frac{d^2}{dx^2}$ hoặc thay $C_1=C_2=0$, lấy $y(0.5)$ xấp xỉ đạo hàm kiểm tra xem $Y\'\'_2 - 5Y\'_2 + 6Y_2$ tại $x=0.5$ có bằng $3(0.5)e^{1} \\approx 4.077423$ không!',
        videoRef: { videoId: 'ceBpZ_HbDbI', label: 'Chữa Câu 5b HK1 22-23 (Dễ hiểu)', timeLabel: '23:02', startSeconds: 1382, relevance: 'core' },
      },
      {
        id: 'm4-ex6',
        moduleId: 'm4-ode',
        title: 'PTVP Cấp 2 vế phải Lượng giác cộng hưởng',
        difficulty: 'medium',
        sourceLabel: 'ch6.pdf — Mục 6.3.3 Trường hợp 2',
        statement: 'Giải bài toán Cauchy: $y\'\' + 4y = 8\\cos 2x$, với $y(0) = 1,\\; y\'(0) = 2$.',
        hints: [
          'PT đặc trưng $k^2 + 4 = 0 \\implies k = \\pm 2i \\implies Y_1 = C_1\\cos 2x + C_2\\sin 2x$.',
          'Vì $\\pm 2i$ trùng đúng nghiệm ĐT nên phải nhân $x$: $Y_2 = x(A\\cos 2x + B\\sin 2x)$.',
        ],
        examSolution: [
          'PT đặc trưng $k^2 + 4 = 0 \\implies k = \\pm 2i \\implies Y_1 = C_1\\cos 2x + C_2\\sin 2x$.',
          'Vì $\\pm 2i$ là nghiệm ĐT, đặt $Y_2 = x(A\\cos 2x + B\\sin 2x)$.',
          'Có $Y\'_2 = A\\cos 2x + B\\sin 2x + x(-2A\\sin 2x + 2B\\cos 2x)$; $Y\'\'_2 = -4A\\sin 2x + 4B\\cos 2x - 4x(A\\cos 2x + B\\sin 2x)$.',
          'Thay vào PT: $Y\'\'_2 + 4Y_2 = -4A\\sin 2x + 4B\\cos 2x = 8\\cos 2x \\implies A = 0, B = 2 \\implies Y_2 = 2x\\sin 2x$.',
          'Nghiệm tổng quát: $y = C_1\\cos 2x + C_2\\sin 2x + 2x\\sin 2x$.',
          'Thay điều kiện ban đầu: $y(0) = C_1 = 1$; $y\'(0) = 2C_2 + 0 = 2 \\implies C_2 = 1$. Vậy $y = \\cos 2x + (2x+1)\\sin 2x$.',
        ],
        beginnerSolution: [
          'Lưu ý cực quan trọng với bài toán Cauchy ($y(0)=1, y\'(0)=2$): **KHÔNG** thay $y(0), y\'(0)$ vào $Y_1$ ngay sau bước 1! Phải tìm xong cả $Y_1 + Y_2$ thành $y$ hoàn chỉnh rồi mới thay điều kiện ban đầu để tìm $C_1, C_2$.',
        ],
      },
    ],
    errorSpots: [
      {
        id: 'm4-err1',
        moduleId: 'm4-ode',
        title: 'Bắt lỗi bài giải: Quên nhân x khi cộng hưởng trong PTVP cấp 2',
        problemStatement: 'Giải phương trình $y\'\' - 2y\' - 3y = e^{3x}(x^2 + 1)$ (Đề UIT HK1 23-24 Câu 5b).',
        steps: [
          { label: 'Bước 1', content: 'PT đặc trưng $k^2 - 2k - 3 = 0 \\iff k = -1$ hoặc $k = 3 \\implies Y_1 = C_1 e^{-x} + C_2 e^{3x}$.' },
          { label: 'Bước 2', content: 'Thấy vế phải có dạng $e^{3x}P_2(x)$, đặt ngay nghiệm riêng $Y_2 = (Ax^2 + Bx + C)e^{3x}$.' },
        ],
        buggyStepIndices: [1],
        deductedPoints: 'Mất trọn 1.0 điểm phần tìm nghiệm riêng (thay vào hệ vô nghiệm)',
        explanation:
          'Số $a = 3$ ở mũ $e^{3x}$ trùng với **nghiệm đơn $k = 3$** của PT đặc trưng! Phải nhân thêm $x$ thì mới giải ra hệ số $A, B, C$ được.',
        correctedStep: 'Vì $a = 3$ là nghiệm đơn của PT đặc trưng, đặt $Y_2 = x(Ax^2 + Bx + C)e^{3x}$.',
      },
      {
        id: 'm4-err2',
        moduleId: 'm4-ode',
        title: 'Bắt lỗi bài giải: Thay điều kiện Cauchy vào Y_1 trước khi cộng Y_2',
        problemStatement: 'Tìm nghiệm riêng thỏa $y(0) = 2, y\'(0) = 0$ của $y\'\' - y = 4e^{2x}$.',
        steps: [
          { label: 'Bước 1', content: 'PT đặc trưng $k^2 - 1 = 0 \\implies Y_1 = C_1 e^x + C_2 e^{-x}$.' },
          { label: 'Bước 2', content: 'Thay $y(0)=2, y\'(0)=0$ vào $Y_1$ được $C_1+C_2=2, C_1-C_2=0 \\implies C_1=C_2=1$.' },
          { label: 'Bước 3', content: 'Tìm nghiệm riêng $Y_2 = \\frac{4}{3}e^{2x}$, rồi kết luận $y = e^x + e^{-x} + \\frac{4}{3}e^{2x}$.' },
        ],
        buggyStepIndices: [1],
        deductedPoints: 'Mất 0.5–0.75 điểm (nghiệm kết luận không thỏa y(0)=2)',
        explanation:
          'Điều kiện ban đầu $y(0)=2, y\'(0)=0$ là điều kiện của nghiệm **tổng quát** $y = Y_1 + Y_2$, không phải của riêng $Y_1$! Thử lại ở Bước 3 sẽ thấy $y(0) = 1 + 1 + 4/3 = 10/3 \\neq 2$.',
        correctedStep: 'Tìm $Y_2 = \\frac{4}{3}e^{2x}$ trước, lập $y = C_1 e^x + C_2 e^{-x} + \\frac{4}{3}e^{2x}$, rồi mới giải $y(0)=2, y\'(0)=0$ ra $C_1=-1, C_2=5/3$.',
      },
    ],
  },
  {
    id: 'm5-opt',
    code: 'Module 5',
    title: 'Bài toán Tối ưu: Hessian, KKT & Gradient Descent',
    subtitle: 'Trọng tâm mới cập nhật (OP_nopause.pdf đăng 10/12/2026): Chứng minh lồi qua Hessian, hệ KKT L(x, α, β) + Slater và Backtracking Armijo.',
    examWeight: '25–30% (Slide mới 10/12)',
    estimatedTime: '3 giờ',
    sourceRefs: [
      {
        title: 'OP_nopause.pdf — Slide Bài toán tối ưu mới nhất (73 trang, 10/12/2026)',
        location: 'Courses UIT — MA006.R19 (TS. Phùng Minh Đức)',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=4663',
      },
      {
        title: 'ch4.pdf — Chương 4: Bài toán tối ưu (81 trang)',
        location: 'Courses UIT — MA006.R19',
        url: 'https://courses.uit.edu.vn/mod/forum/discuss.php?d=2729',
      },
    ],
    videoRefs: [
      { videoId: 'WjRRxO4HSqM', label: 'BHTCNPM Training CK1 25-26 Buổi 1', timeLabel: '0:00', startSeconds: 0, relevance: 'core' },
      { videoId: 'SOXtEKEmQ_M', label: 'BHTCNPM Training CK1 25-26 Buổi 2', timeLabel: '0:00', startSeconds: 0, relevance: 'core' },
    ],
    sections: [
      {
        id: 'm5-s1',
        title: '1. Kiểm tra Hàm lồi bằng Ma trận Hessian H_f = ∇²f(x)',
        intuition:
          'Tại sao phải kiểm tra hàm lồi? Vì nếu bài toán là **Tối ưu lồi**, mọi điểm thỏa mãn điều kiện KKT sẽ lập tức là **nghiệm tối ưu toàn cục** mà không cần thử thêm gì nữa! Để kiểm tra $f$ lồi, ta lập ma trận đạo hàm cấp 2 $H_f$ (đối xứng) và kiểm tra mọi định thức con chính có $\\ge 0$ hay không.',
        formulas: [
          {
            id: 'm5-f1',
            name: 'Ma trận Hessian & Tiêu chuẩn lồi cấp 2 (OP_nopause tr. 25–26)',
            formula:
              'H_f(x) = \\nabla^2 f(x) = \\left[\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}\\right]_{n\\times n} \\succeq 0 \\;(\\text{nửa XĐD}) \\implies f \\text{ lồi}',
            whenToUse: 'Nếu mọi định thức con chính đầu $>0$ thì $H_f \\succ 0$ (xác định dương $\\implies$ lồi chặt, nghiệm duy nhất). Để kiểm tra nửa XĐD ($\\succeq 0$), xét tất cả các định thức con chính $\\ge 0$ hoặc mọi trị riêng $\\lambda_i \\ge 0$.',
            priority: 'bat-buoc',
          },
          {
            id: 'm5-f2',
            name: 'Điều kiện bài toán Tối ưu lồi (OP)',
            formula:
              '(OP):\\; \\min f(x) \\;\\text{s.t. } g_i(x) \\le 0,\\; h_j(x) = 0 \\quad \\text{là lồi khi } f, g_i \\text{ lồi và } h_j \\text{ affine}',
            whenToUse: 'Bước 1 bắt buộc trước khi giải hệ KKT. Lưu ý $h_j(x) = a^T x + b$ phải là bậc nhất (affine)!',
            priority: 'bat-buoc',
          },
        ],
        uitTemplateTitle: 'Kiểm tra nhanh Ma trận 2×2 và 3×3 xác định dương / nửa xác định dương',
        uitTemplateSteps: [
          'Với ma trận $2\\times 2$: $A = \\begin{bmatrix} a & b \\\\ b & c \\end{bmatrix}$ là nửa XĐD $\\iff a \\ge 0,\\; c \\ge 0,\\; ac - b^2 \\ge 0$; và XĐD $\\iff a > 0,\\; ac - b^2 > 0$.',
          'Với ma trận $3\\times 3$: kiểm tra 3 phần tử đường chéo chính $\\ge 0$, 3 định thức con chính cấp 2 $\\ge 0$, và $\\det(A) \\ge 0$ (hoặc giải $\\det(A - \\lambda I)=0$ thấy mọi $\\lambda \\ge 0$).',
        ],
      },
      {
        id: 'm5-s2',
        title: '2. Hàm Lagrange, Điều kiện Slater & Hệ KKT (OP_nopause tr. 46–55)',
        intuition:
          'KKT là bản nâng cấp của nhân tử Lagrange để xử lý cả ràng buộc dấu $\\le 0$. Ý tưởng trực giác: mỗi ràng buộc $g_i(x) \\le 0$ đi kèm một hệ số phạt $\\alpha_i \\ge 0$. Nếu nghiệm không chạm vào tường $g_i(x) < 0$ thì không cần phạt ($\\alpha_i = 0$); nếu nghiệm ép sát tường $g_i(x) = 0$ thì có thể bật lực đẩy $\\alpha_i \\ge 0$. Hai điều này gộp thành phương trình bù độ lệch $\\alpha_i g_i(x) = 0$.',
        formulas: [
          {
            id: 'm5-f3',
            name: 'Hàm Lagrange & Hệ KKT chuẩn ký hiệu thầy Đức',
            formula:
              'L(x,\\alpha,\\beta) = f(x) + \\sum_{i=1}^m \\alpha_i g_i(x) + \\sum_{j=1}^p \\beta_j h_j(x) \\implies \\begin{cases} L\'_{x_k}(x,\\alpha,\\beta) = 0 \\;(\\forall k) \\\\ h_j(x) = 0, \\; g_i(x) \\le 0 \\\\ \\alpha_i \\ge 0, \\; \\alpha_i g_i(x) = 0 \\end{cases}',
            whenToUse: 'Áp dụng cho mọi bài toán tối ưu lồi có ràng buộc bất đẳng thức/đẳng thức.',
            priority: 'bat-buoc',
            trapNote: 'Thầy Đức dùng $\\alpha_i$ cho BĐT $g_i \\le 0$ và $\\beta_j$ cho ĐT $h_j = 0$. Nếu đề hỏi $\\max f$, đổi sang $\\min(-f)$ trước!',
          },
        ],
        uitTemplateTitle: 'Quy trình 5 bước giải trọn điểm một bài KKT UIT',
        uitTemplateSteps: [
          'Bước 1: Đưa bài toán về dạng chuẩn $\\min f(x)$ với $g_i(x) \\le 0$ và $h_j(x) = 0$ (nhớ đổi $\\ge 0$ thành $\\le 0$ bằng cách nhân $-1$).',
          'Bước 2: Chứng minh bài toán tối ưu lồi ($H_f \\succeq 0$, $g_i$ lồi, $h_j$ affine) và kiểm tra điều kiện **Slater** (nếu có $g_i$ không affine, chỉ ra 1 điểm $u \\in D$ sao cho $g_i(u) < 0$).',
          'Bước 3: Viết hàm Lagrange $L(x, \\alpha, \\beta)$ và liệt kê đầy đủ 4 nhóm điều kiện của hệ KKT.',
          'Bước 4: Chia đủ $2^m$ trường hợp $\\alpha_i = 0$ hoặc $\\alpha_i > 0$ để giải hệ, kiểm tra kỹ dấu $\\alpha_i \\ge 0$ và tính khả thi $g_i(x) \\le 0$.',
          'Bước 5: Kết luận nghiệm tối ưu $x^*$ và giá trị tối ưu $f(x^*)$ (nếu $f$ lồi chặt thì nhấn mạnh nghiệm là duy nhất).',
        ],
      },
      {
        id: 'm5-s3',
        title: '3. Thuật toán Gradient Descent & Backtracking Armijo (OP_nopause tr. 61–72)',
        intuition:
          'Khi phương trình $\\nabla f(x) = 0$ quá khó để giải tay (như chứa cả $e^{x_1}$ lẫn $x_1$), ta đi dần xuống dốc từ điểm $x_0$ theo hướng ngược gradient $-\\nabla f(x_k)$. Ở mỗi bước, kỹ thuật **Backtracking Line Search** thử độ dài bước $t=1$, nếu chưa làm $f$ giảm đủ mức Armijo thì cắt đôi (nhân $\\rho$, thường $\\rho=0.5$) cho đến khi đạt.',
        formulas: [
          {
            id: 'm5-f4',
            name: 'Công thức cập nhật & Điều kiện Armijo (tr. 61, 63)',
            formula:
              'x_{k+1} = x_k - t_k \\nabla f(x_k); \\qquad f(x_k - t\\nabla f(x_k)) \\le f(x_k) - c\\,t\\,\\|\\nabla f(x_k)\\|^2',
            whenToUse: 'Tính tay 2–5 bước lặp (thường với $\\rho = 0.5$, $c \\in [10^{-4}, 10^{-1}]$, làm tròn 6 chữ số thập phân bằng Casio).',
            priority: 'bat-buoc',
            trapNote: 'Rất dễ quên bình phương chuẩn $\\|\\nabla f(x_k)\\|^2 = g_1^2 + g_2^2$ ở vế phải Armijo!',
          },
        ],
        uitTemplateTitle: 'Mẹo bấm Casio 580/880 tính nhanh Backtracking Armijo không sai số',
        uitTemplateSteps: [
          'Nhập biểu thức hàm $f(A, B)$ vào màn hình chính Casio.',
          'Tại bước $k$, lưu tọa độ $x_k$ và tính $g_k = \\nabla f(x_k)$, tính $\\|g_k\\|^2 = g_{1,k}^2 + g_{2,k}^2$.',
          'Khi thử từng giá trị $t$ ($1 \\to 0.5 \\to 0.25 \\dots$), bấm `CALC` cho $A = x_{1,k} - t\\cdot g_{1,k}$ và $B = x_{2,k} - t\\cdot g_{2,k}$ để ra ngay vế trái $f(x_k - t g_k)$, rồi so với $f(x_k) - c\\cdot t\\cdot \\|g_k\\|^2$.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm5-ex1',
        moduleId: 'm5-opt',
        title: 'Kiểm tra tính lồi của hàm số qua Ma trận Hessian',
        difficulty: 'basic',
        sourceLabel: 'OP_nopause.pdf — Bài tập tr. 34 (Bài 1 & 6)',
        statement:
          'Kiểm tra tính lồi trên $\\mathbb{R}^n$ của hai hàm số sau:\na) $f(x_1, x_2) = x_1^2 + 4x_2^2 - 2x_1x_2$\nb) $g(x_1, x_2, x_3) = 2x_1^2 + x_2^2 + x_3^2 - 2x_1 - 2x_2 x_3$',
        hints: [
          'Tính đạo hàm riêng cấp 2 rồi xếp vào ma trận $H$.',
          'Ý a ra ma trận $2\\times 2$ $\\begin{bmatrix} 2 & -2 \\\\ -2 & 8 \\end{bmatrix}$; Ý b ra ma trận $3\\times 3$ $\\begin{bmatrix} 4 & 0 & 0 \\\\ 0 & 2 & -2 \\\\ 0 & -2 & 2 \\end{bmatrix}$.',
        ],
        examSolution: [
          'a) $H_f = \\begin{bmatrix} 2 & -2 \\\\ -2 & 8 \\end{bmatrix}$. Các định thức con chính đầu: $\\Delta_1 = 2 > 0$, $\\Delta_2 = 2\\cdot 8 - (-2)^2 = 12 > 0 \\implies H_f \\succ 0$ (xác định dương) $\\implies f$ **lồi chặt** trên $\\mathbb{R}^2$.',
          'b) $H_g = \\begin{bmatrix} 4 & 0 & 0 \\\\ 0 & 2 & -2 \\\\ 0 & -2 & 2 \\end{bmatrix}$. Với mọi $z=(z_1,z_2,z_3)\\in\\mathbb{R}^3$: $\\langle z, H_g z\\rangle = 4z_1^2 + 2(z_2 - z_3)^2 \\ge 0$ (hoặc kiểm tra mọi định thức con chính đều $\\ge 0$, có $\\det H_g = 0$) $\\implies H_g \\succeq 0$ (nửa xác định dương) $\\implies g$ **lồi** (không lồi chặt) trên $\\mathbb{R}^3$.',
        ],
        beginnerSolution: [
          'Mẹo tính nhanh $H$: phần tử ở hàng $i$, cột $j$ là $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}$. Chú ý hệ số của $x_i^2$ trong hàm bậc 2 sẽ nhân đôi lên trên đường chéo chính (vd $2x_1^2 \\to 4$), còn hệ số của $x_i x_j$ ($i \\neq j$) giữ nguyên ở 2 ô đối xứng (vd $-2x_2x_3 \\to -2$ ở $(2,3)$ và $(3,2)$).',
          'Với câu b, viết thành tổng bình phương $4z_1^2 + 2(z_2-z_3)^2 \\ge 0$ vừa nhanh vừa không sợ sót định thức con chính không liền kề!',
        ],
      },
      {
        id: 'm5-ex2',
        moduleId: 'm5-opt',
        title: 'Giải bài toán KKT chuẩn trong R³ (Trùng đề ôn UIT 2025-2026)',
        difficulty: 'uit-exam',
        sourceLabel: 'OP_nopause.pdf — Ví dụ 4.17 (tr. 52–55)',
        statement:
          'Giải bài toán tối ưu sau:\n$$(OP)\\; \\min f(x) = e^{x_1} + e^{x_2} + \\frac{1}{2}x_3^2 \\quad \\text{với điều kiện: } x_1 + x_2 = 2,\\; x_1 \\ge 0,\\; x_3^2 \\le 1.$$',
        directionCheck: {
          prompt: 'Bài toán có cần kiểm tra điều kiện Slater không, và điểm $u$ nào thỏa mãn Slater?',
          options: [
            {
              id: 'a',
              label: 'Cần kiểm tra vì $g_2(x) = x_3^2 - 1$ không phải hàm affine; chọn $u = (2, 0, 0)$ có $g_2(u) = -1 < 0$',
              isCorrect: true,
              feedback: 'Chính xác! Ràng buộc $g_1(x) = -x_1$ là affine nên không cần xét Slater, chỉ cần $g_2(u) < 0$ với $u$ thỏa $h_1(u)=0, g_1(u)\\le 0$.',
            },
            {
              id: 'b',
              label: 'Không cần kiểm tra Slater vì cả 3 ràng buộc đều là affine',
              isCorrect: false,
              feedback: 'Sai! $g_2(x) = x_3^2 - 1$ là hàm bậc 2, không phải hàm affine.',
            },
          ],
        },
        hints: [
          'Viết lại ràng buộc chuẩn: $g_1(x) = -x_1 \\le 0$, $g_2(x) = x_3^2 - 1 \\le 0$, $h_1(x) = x_1 + x_2 - 2 = 0$.',
          'Hessian $H_f = \\operatorname{diag}(e^{x_1}, e^{x_2}, 1) \\succ 0 \\implies f$ lồi chặt. Lập $L = f + \\alpha_1(-x_1) + \\alpha_2(x_3^2-1) + \\beta_1(x_1+x_2-2)$.',
          'Thử trường hợp $\\alpha_1 = 0, \\alpha_2 = 0$ trước: từ $L\'_{x_1}=L\'_{x_2}=0$ được $e^{x_1} = e^{x_2} = -\\beta_1 \\implies x_1 = x_2 = 1$.',
        ],
        examSolution: [
          'Đưa về dạng chuẩn: $g_1(x) = -x_1 \\le 0$ (affine), $g_2(x) = x_3^2 - 1 \\le 0$ ($H_{g_2} = \\operatorname{diag}(0,0,2) \\succeq 0$ nên $g_2$ lồi), $h_1(x) = x_1 + x_2 - 2 = 0$ (affine).',
          'Kiểm tra $H_f = \\operatorname{diag}(e^{x_1}, e^{x_2}, 1) \\succ 0 \\implies f$ lồi chặt. Chọn $u=(2,0,0) \\in D$ có $g_2(u) = -1 < 0 \\implies$ thỏa điều kiện Slater. Vậy $(OP)$ là bài toán tối ưu lồi.',
          'Hàm Lagrange: $L(x, \\alpha, \\beta) = e^{x_1} + e^{x_2} + \\frac{1}{2}x_3^2 - \\alpha_1 x_1 + \\alpha_2(x_3^2 - 1) + \\beta_1(x_1 + x_2 - 2)$.',
          'Hệ KKT: $\\begin{cases} e^{x_1} - \\alpha_1 + \\beta_1 = 0 \\; (1) \\\\ e^{x_2} + \\beta_1 = 0 \\; (2) \\\\ x_3 + 2\\alpha_2 x_3 = 0 \\; (3) \\\\ x_1 + x_2 - 2 = 0 \\; (4) \\\\ \\alpha_1(-x_1) = 0, \\; \\alpha_1 \\ge 0, \\; x_1 \\ge 0 \\; (5) \\\\ \\alpha_2(x_3^2 - 1) = 0, \\; \\alpha_2 \\ge 0, \\; x_3^2 \\le 1 \\; (6) \\end{cases}$',
          'Từ $(3)$: $x_3(1 + 2\\alpha_2) = 0$. Vì $\\alpha_2 \\ge 0 \\implies 1 + 2\\alpha_2 \\ge 1 > 0 \\implies x_3 = 0$, kéo theo $x_3^2 - 1 = -1 \\neq 0 \\implies \\alpha_2 = 0$.',
          'Xét 2 trường hợp cho $\\alpha_1$:\n• $\\alpha_1 = 0$: từ $(1),(2) \\implies e^{x_1} = e^{x_2} = -\\beta_1 \\implies x_1 = x_2$. Kết hợp $(4) \\implies x_1 = x_2 = 1 \\ge 0, \\beta_1 = -e$ (thỏa KKT!).\n• $\\alpha_1 > 0 \\implies x_1 = 0, x_2 = 2 \\implies \\beta_1 = -e^2$, từ $(1): \\alpha_1 = 1 - e^2 < 0$ (loại).',
          'Vì $f$ lồi chặt nên nghiệm là duy nhất: $x^* = (1, 1, 0)$ và $\\min f = 2e$.',
        ],
        beginnerSolution: [
          'Mẹo thông minh khi giải hệ KKT trong bài này: nhìn vào phương trình $(3)$ thấy $x_3(1 + 2\\alpha_2) = 0$. Vì $\\alpha_2$ bắt buộc $\\ge 0$ nên $1 + 2\\alpha_2$ luôn dương, lập tức suy ra $x_3 = 0$ và $\\alpha_2 = 0$ luôn mà không cần xét 4 trường hợp dài dòng!',
          'Sau đó chỉ còn 2 trường hợp $\\alpha_1 = 0$ hoặc $\\alpha_1 > 0$ — giải cực nhanh trong 3 phút.',
        ],
      },
      {
        id: 'm5-ex3',
        moduleId: 'm5-opt',
        title: 'Giải bài tập KKT 2 biến (OP_nopause tr. 59 Bài 1)',
        difficulty: 'medium',
        sourceLabel: 'OP_nopause.pdf — Bài tập tr. 59 (Bài 1)',
        statement:
          'Giải bài toán tối ưu:\n$$\\min f(x_1, x_2) = x_1 + x_2 \\quad \\text{với điều kiện } x_1^2 + x_2^2 \\le 1.$$',
        hints: [
          'Ràng buộc $g_1(x) = x_1^2 + x_2^2 - 1 \\le 0$ là hàm lồi ($H_{g_1} = 2I \\succ 0$), thỏa Slater tại $u = (0,0)$.',
          'Lập $L = x_1 + x_2 + \\alpha_1(x_1^2 + x_2^2 - 1)$ ($\alpha_1 \\ge 0$).',
        ],
        examSolution: [
          '$f(x_1, x_2) = x_1 + x_2$ là hàm affine nên lồi. $g_1(x) = x_1^2 + x_2^2 - 1$ có $H_{g_1} = 2I_2 \\succ 0$ nên lồi; điểm $u=(0,0)$ thỏa $g_1(u) = -1 < 0$ (thỏa Slater).',
          'Hàm Lagrange: $L(x, \\alpha_1) = x_1 + x_2 + \\alpha_1(x_1^2 + x_2^2 - 1)$.',
          'Hệ KKT: $\\begin{cases} 1 + 2\\alpha_1 x_1 = 0 \\; (1) \\\\ 1 + 2\\alpha_1 x_2 = 0 \\; (2) \\\\ \\alpha_1(x_1^2 + x_2^2 - 1) = 0, \\; \\alpha_1 \\ge 0, \\; x_1^2 + x_2^2 \\le 1 \\; (3) \\end{cases}$',
          'Từ $(1)$ rõ ràng $\\alpha_1 \\neq 0 \\implies \\alpha_1 > 0 \\implies x_1^2 + x_2^2 = 1$ và $x_1 = x_2 = -\\frac{1}{2\\alpha_1} < 0$.',
          'Thay vào $x_1^2 + x_2^2 = 1 \\implies 2x_1^2 = 1 \\implies x_1 = x_2 = -\\frac{1}{\\sqrt{2}}$ (ứng với $\\alpha_1 = \\frac{\\sqrt{2}}{2} > 0$).',
          'Vậy nghiệm tối ưu $x^* = \\left(-\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}\\right)$ và $\\min f = -\\sqrt{2}$.',
        ],
        beginnerSolution: [
          'Nhìn phương trình $1 + 2\\alpha_1 x_1 = 0$: nếu $\\alpha_1 = 0$ thì $1 = 0$ (vô lý ngay!), nên khỏi phải xét trường hợp $\\alpha_1 = 0$. Chỉ còn $\\alpha_1 > 0$, rút $x_1 = x_2 = -\\frac{1}{2\\alpha_1}$ (chắc chắn âm) rồi thế vào đường tròn $x_1^2 + x_2^2 = 1$ là xong.',
        ],
      },
      {
        id: 'm5-ex4',
        moduleId: 'm5-opt',
        title: 'Giải bài toán KKT hỗn hợp Đẳng thức & Bất đẳng thức (OP_nopause tr. 59 Bài 2)',
        difficulty: 'uit-exam',
        sourceLabel: 'OP_nopause.pdf — Bài tập tr. 59 (Bài 2)',
        statement:
          'Giải bài toán tối ưu:\n$$\\min f(x_1, x_2) = (x_1 - 4)^2 + (x_2 - 2)^2 \\quad \\text{với điều kiện } x_1, x_2 \\ge 0;\\; x_1 - 2x_2 = 1.$$',
        hints: [
          'Đặt $g_1(x) = -x_1 \\le 0$, $g_2(x) = -x_2 \\le 0$, $h_1(x) = x_1 - 2x_2 - 1 = 0$. Vì $g_1, g_2$ đều là affine nên không cần kiểm tra Slater.',
          'Thử $\\alpha_1 = 0, \\alpha_2 = 0$ trước: giải hệ $2(x_1-4)+\\beta_1=0$, $2(x_2-2)-2\\beta_1=0$, $x_1-2x_2=1$.',
        ],
        examSolution: [
          'Có $H_f = 2I_2 \\succ 0$ nên $f$ lồi chặt. Các ràng buộc $g_1=-x_1 \\le 0$, $g_2=-x_2 \\le 0$, $h_1=x_1-2x_2-1=0$ đều là hàm affine $\\implies$ bài toán tối ưu lồi (không cần kiểm tra Slater).',
          'Hàm Lagrange: $L = (x_1-4)^2 + (x_2-2)^2 - \\alpha_1 x_1 - \\alpha_2 x_2 + \\beta_1(x_1 - 2x_2 - 1)$.',
          'Hệ KKT: $\\begin{cases} 2(x_1-4) - \\alpha_1 + \\beta_1 = 0 \\; (1) \\\\ 2(x_2-2) - \\alpha_2 - 2\\beta_1 = 0 \\; (2) \\\\ x_1 - 2x_2 - 1 = 0 \\; (3) \\\\ \\alpha_1 x_1 = 0, \\; \\alpha_2 x_2 = 0, \\; \\alpha_1, \\alpha_2 \\ge 0, \\; x_1, x_2 \\ge 0 \\end{cases}$',
          'Xét $\\alpha_1 = 0, \\alpha_2 = 0$: từ $(1),(2) \\implies x_1 - 4 = -\\frac{\\beta_1}{2}$, $x_2 - 2 = \\beta_1 \\implies 2(x_1 - 4) + (x_2 - 2) = 0 \\iff 2x_1 + x_2 = 10$.',
          'Kết hợp $(3)$ ($x_1 - 2x_2 = 1$): giải ra $x_1 = \\frac{21}{5} = 4.2 \\ge 0$, $x_2 = \\frac{8}{5} = 1.6 \\ge 0$, $\\beta_1 = -\\frac{2}{5}$. Thỏa toàn bộ hệ KKT!',
          'Do $f$ lồi chặt nên nghiệm duy nhất: $x^* = \\left(\\frac{21}{5}, \\frac{8}{5}\\right)$, $\\min f = \\frac{1}{5}$.',
        ],
        beginnerSolution: [
          'Nhớ câu chú ý cực lợi hại trong `OP_nopause.pdf` tr. 48: **Nếu $f$ lồi chặt, chỉ cần tìm ra 1 điểm thỏa hệ KKT là có thể kết luận ngay đó là nghiệm duy nhất** mà không cần ngồi giải tiếp 3 trường hợp còn lại!',
        ],
      },
      {
        id: 'm5-ex5',
        moduleId: 'm5-opt',
        title: 'Gradient Descent Backtracking Armijo (OP_nopause tr. 71 Bài 1)',
        difficulty: 'uit-exam',
        sourceLabel: 'OP_nopause.pdf — Bài tập tr. 71 (Bài 1)',
        statement:
          'Tìm nghiệm xấp xỉ đến $x_2$ của bài toán:\n$$\\min f(x_1, x_2) = e^{x_1} + x_1^2 + 2x_2^2 - 2x_1 - 2x_1 x_2$$\nvới điểm xuất phát $x_0 = (0, 0)$, $\\rho = 0.5$, $c = 10^{-4}$ (làm tròn 6 chữ số thập phân).',
        hints: [
          'Tính $\\nabla f(x_1, x_2) = (e^{x_1} + 2x_1 - 2 - 2x_2,\\; 4x_2 - 2x_1)$.',
          'Tại $x_0=(0,0)$: $f(x_0) = 1$, $g_0 = (-1, 0)$, $\\|g_0\\|^2 = 1$. Thử $t=1$ không đạt ($1.718282 > 0.999900$), thử $t=0.5$ đạt!',
          'Tại $x_1 = (0.5, 0)$: tiếp tục thử $t=1, 0.5$ (đều không đạt), đến $t=0.25$ mới thỏa Armijo!',
        ],
        examSolution: [
          'Ta có $\\nabla f(x_1, x_2) = (e^{x_1} + 2x_1 - 2 - 2x_2,\\; 4x_2 - 2x_1)$.',
          '**Bước $k = 0$:** $x_0 = (0, 0) \\implies f(x_0) = 1.000000$, $g_0 = (-1, 0)$, $\\|g_0\\|^2 = 1$.',
          '• Thử $t = 1$: $x_0 - 1\\cdot g_0 = (1, 0) \\implies f(1,0) = e - 1 \\approx 1.718282 > 1 - 10^{-4}(1)(1) = 0.999900$ (loại).',
          '• Thử $t = 0.5$: $x_0 - 0.5\\cdot g_0 = (0.5, 0) \\implies f(0.5,0) = e^{0.5} + 0.25 - 1 \\approx 0.898721 \\le 1 - 10^{-4}(0.5)(1) = 0.999950$ (thỏa!). Chốt $t_0 = 0.5$, $x_1 = (0.500000, 0.000000)$.',
          '**Bước $k = 1$:** $x_1 = (0.5, 0) \\implies f(x_1) \\approx 0.898721$, $g_1 = (e^{0.5} - 1, -1) \\approx (0.648721, -1.000000)$, $\\|g_1\\|^2 \\approx 1.420839$.',
          '• Thử $t = 1$: $f(-0.148721, 1) \\approx 3.478812 > 0.898579$ (loại).',
          '• Thử $t = 0.5$: $f(0.175639, 0.5) \\approx 1.195939 > 0.898650$ (loại).',
          '• Thử $t = 0.25$: $x_1 - 0.25 g_1 \\approx (0.337820, 0.250000) \\implies f \\approx 0.796461 \\le 0.898686$ (thỏa!). Vậy $x_2 \\approx (0.337820, 0.250000)$.',
        ],
        beginnerSolution: [
          'Đừng ngại phần chữ số thập phân dài — Casio 580/880 làm trong 30 giây! Chỉ cần kiểm tra thật kỹ hai chỗ hay sai:\n1. Dấu trừ ở $x_k - t\\cdot g_k$ (ví dụ $g_1$ có thành phần thứ 2 là $-1$, nên $0 - t(-1) = +t$!).\n2. Vế phải Armijo luôn dùng $\\|g_k\\|^2 = g_{1,k}^2 + g_{2,k}^2$ (đã bình phương, KHÔNG lấy căn).',
        ],
        casioTip: 'Nhập `e^A + A^2 + 2B^2 - 2A - 2AB` vào Casio, sau đó bấm `CALC` cho mỗi giá trị $t$ thử nghiệm.',
      },
    ],
    errorSpots: [
      {
        id: 'm5-err1',
        moduleId: 'm5-opt',
        title: 'Bắt lỗi bài giải: Viết nhầm dấu nhân tử α_i và quên chứng minh lồi trong KKT',
        problemStatement: 'Giải $\\min f(x_1, x_2) = x_1^2 + x_2^2$ với điều kiện $x_1 + x_2 \\ge 2$.',
        steps: [
          { label: 'Bước 1', content: 'Lập hàm Lagrange $L(x, \\alpha) = x_1^2 + x_2^2 + \\alpha_1(x_1 + x_2 - 2)$ với $\\alpha_1 \\ge 0$.' },
          { label: 'Bước 2', content: 'Giải hệ $2x_1 + \\alpha_1 = 0$, $2x_2 + \\alpha_1 = 0$, $x_1+x_2-2=0 \\implies x_1=x_2=1$, $\\alpha_1 = -2$, kết luận nghiệm là $(1,1)$.' },
        ],
        buggyStepIndices: [0, 1],
        deductedPoints: 'Mất 0.75–1.0 điểm (sai dạng chuẩn g_1(x) ≤ 0 và thiếu bước lồi)',
        explanation:
          'Ràng buộc đề bài là $x_1 + x_2 \\ge 2$, khi đưa về chuẩn $g_1(x) \\le 0$ phải là **$g_1(x) = 2 - x_1 - x_2 \\le 0$** (không phải $x_1+x_2-2$)! Vì lập sai dấu $g_1$ nên ra $\\alpha_1 = -2 < 0$ vi phạm $\\alpha_1 \\ge 0$ mà vẫn kết luận nghiệm! Ngoài ra còn thiếu bước chỉ ra $H_f = 2I_2 \\succ 0$ để khẳng định bài toán lồi.',
        correctedStep: 'Chứng minh $H_f = 2I_2 \\succ 0$ ($f$ lồi chặt), viết $g_1(x) = 2 - x_1 - x_2 \\le 0$ (affine) $\\implies L = x_1^2+x_2^2+\\alpha_1(2-x_1-x_2) \\implies x_1=x_2=1, \\alpha_1 = 2 > 0$.',
      },
      {
        id: 'm5-err2',
        moduleId: 'm5-opt',
        title: 'Bắt lỗi bài giải: Quên bình phương ||∇f(x_k)|| trong điều kiện Armijo',
        problemStatement: 'Kiểm tra bước $t = 1$ với $x_0 = (0,0)$, $f(x_0) = 1$, $g_0 = (3, -4)$, $c = 0.1$.',
        steps: [
          { label: 'Bước 1', content: 'Tính chuẩn gradient $\\|g_0\\| = \\sqrt{3^2 + (-4)^2} = 5$.' },
          { label: 'Bước 2', content: 'Kiểm tra điều kiện Armijo tại $t=1$: $f(x_0 - g_0) \\le f(x_0) - c \\cdot t \\cdot \\|g_0\\| = 1 - 0.1(1)(5) = 0.5$.' },
        ],
        buggyStepIndices: [1],
        deductedPoints: 'Mất 0.5 điểm (chấp nhận hoặc loại sai bước t_k, kéo sai x_1, x_2)',
        explanation:
          'Điều kiện Armijo trong `OP_nopause.pdf` tr. 63 là $f(x_k - t\\nabla f(x_k)) \\le f(x_k) - ct\\|\\nabla f(x_k)\\|^2$ (có **bình phương** $\\|g_0\\|^2 = 25$, không phải $\\|g_0\\| = 5$)!',
        correctedStep: 'Vế phải đúng là $1 - 0.1(1)(25) = -1.5$.',
      },
    ],
  },
];
