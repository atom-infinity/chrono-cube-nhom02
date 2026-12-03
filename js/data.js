/* ==========================================================================
   CHRONO CUBE · Nhóm 02 – Cay 5 môn
   Structured Data Layer (Single Source of Truth)
   ========================================================================== */

window.CHRONO_DATA = {
  team: {
    number: 'Nhóm 02',
    name: 'Cay 5 môn',
    fullName: 'Nhóm 02 – Cay 5 môn',
    slogan: 'Lật mở sự tập trung, làm chủ nhịp điệu của riêng bạn',
    meaning:
      'Tên gọi "Cay 5 môn" vừa thể hiện sự hài hước, chân thực của sinh viên năm nhất Khoa Công nghệ Thông tin khi đồng thời chinh phục 5 môn học cốt lõi đầy áp lực, vừa là nguồn cảm hứng trực tiếp ra đời CHRONO CUBE — chiếc khối lập phương tích hợp 5 phương pháp quản lý thời gian khoa học giúp vượt qua "cơn cay" deadline bằng sự tập trung sâu và kỷ luật nhẹ nhàng.',
    course: 'Kỹ năng mềm & Nhập môn Công nghệ Thông tin',
    classCode: '26C10',
    school: 'ĐH Khoa học Tự nhiên – ĐHQG-HCM (HCMUS)',
    advisors: 'Cô Lê Thu Thảo & Thầy Đặng Hoài Thương',
    academicYear: '2025 – 2026',
    groupPhoto: 'assets/images/team-group-photo.svg',
    groupPhotoCaption:
      'Tập thể Nhóm 02 – Cay 5 môn (Lớp 26C10) trong buổi triển khai đồ án CHRONO CUBE học kỳ 2025–2026 tại ĐH Khoa học Tự nhiên – ĐHQG-HCM.',
    mission:
      'Xây dựng môi trường làm việc nhóm minh bạch, tôn trọng phản biện và cùng nhau tạo ra giải pháp công nghệ hữu ích, giải quyết trực diện nỗi đau trì hoãn và mất tập trung của học sinh, sinh viên.',
    vision:
      'Đưa CHRONO CUBE từ mô hình thiết kế 3D thành một công cụ vật lý tối giản "không màn hình" (screen-free), giúp mỗi người tìm thấy nhịp điệu học tập khoa học và bền vững của riêng mình.'
  },

  /* 6 faces of the 3D CHRONO CUBE (mapped to the exact faces of chrono-cube.glb) */
  modes: [
    {
      id: 'pomodoro',
      faceIndex: 1,
      facePosition: 'Mặt Trên (+Y)',
      name: 'Pomodoro',
      shortLabel: '25 / 5',
      tagline: 'Phá vỡ trì hoãn bằng phiên 25 phút',
      color: '#3b82f6',
      workSeconds: 25 * 60,
      breakSeconds: 5 * 60,
      countUp: false,
      defaultDisplay: '25:00',
      iconType: 'tomato',
      cycleSpec: '25 phút tập trung · 5 phút nghỉ ngắn',
      bestFor: 'Ôn bài, đọc tài liệu, hoàn thành bài tập nhỏ, khởi động khi đang trì hoãn.',
      principle:
        'Kỹ thuật Pomodoro (Francesco Cirillo) chia thời gian thành các "quả cà chua" 25 phút không gián đoạn, xen kẽ 5 phút nghỉ ngắn và 15–30 phút nghỉ dài sau 4 chu kỳ. Việc giới hạn phiên ở ngưỡng ngắn làm giảm áp lực tâm lý khi bắt đầu (hiệu ứng Zeigarnik & quy tắc 5 phút).',
      howToUse: [
        'Đặt mặt POMODORO hướng lên trên — viền LED chuyển Xanh dương và màn hình E-ink hiển thị 25:00.',
        'Nhấn nút vật lý mặt trước (hoặc bấm mô phỏng) để bắt đầu đếm ngược hoặc chuyển đổi phiên Làm việc / Nghỉ ngắn 5:00.',
        'Khi kết thúc chu kỳ, viền LED nhấp nháy nhẹ nhắc bạn rời mắt khỏi bàn học để não bộ tái tạo năng lượng.'
      ]
    },
    {
      id: 'rule5217',
      faceIndex: 2,
      facePosition: 'Mặt Trước (+Z)',
      name: 'Quy tắc 52/17',
      shortLabel: '52 / 17',
      tagline: 'Tập trung sâu chuẩn khoa học năng suất',
      color: '#2dd4bf',
      workSeconds: 52 * 60,
      breakSeconds: 17 * 60,
      countUp: false,
      defaultDisplay: '52:00',
      iconType: 'hourglass',
      cycleSpec: '52 phút Deep Work · 17 phút phục hồi hoàn toàn',
      bestFor: 'Lập trình, viết báo cáo, giải toán thuật toán hoặc bài tập đòi hỏi tư duy sâu.',
      principle:
        'Nghiên cứu thống kê của DeskTime cho thấy nhóm 10% người làm việc hiệu quả nhất không làm việc lâu hơn mà làm việc theo nhịp 52 phút tập trung toàn lực và 17 phút tách hẳn khỏi màn hình. Đủ dài để vào mạch tư duy sâu (Deep Work), đủ nghỉ để tránh cạn kiệt nhận thức.',
      howToUse: [
        'Lật mặt 52/17 (có biểu tượng đồng hồ cát) lên trên — LED chuyển màu Ngọc lam dịu mắt.',
        'Bấm nút để kích hoạt bộ đếm 52:00, hoặc bấm chuyển sang đồng hồ nghỉ 17:00 để đi lại, uống nước.',
        'Không dùng điện thoại trong 17 phút nghỉ để đảm bảo não bộ thật sự hồi phục trước phiên kế tiếp.'
      ]
    },
    {
      id: 'marathon',
      faceIndex: 3,
      facePosition: 'Mặt Sau (-Z)',
      name: 'Marathon',
      shortLabel: '90–120p',
      tagline: 'Phiên bền bỉ cho dự án lớn & đề thi thử',
      color: '#3867d6',
      workSeconds: 90 * 60,
      breakSeconds: 20 * 60,
      altSeconds: 120 * 60,
      countUp: false,
      defaultDisplay: '1:30:00',
      iconType: 'mountain',
      cycleSpec: '90 – 120 phút liên tục · Nghỉ sâu 20–30 phút',
      bestFor: 'Làm bài thi thử, thiết kế 3D/đồ án, viết tiểu luận dài hoặc sprint giải quyết bài toán lớn.',
      principle:
        'Chế độ Marathon tận dụng trọn vẹn một chu kỳ siêu nhịp (Ultradian Cycle) từ 90 đến 120 phút — khoảng thời gian tối đa vỏ não trước trán duy trì sự tập trung cao độ trước khi suy giảm hiệu suất. Nhấn nút vật lý để chuyển linh hoạt giữa mốc 90 phút (1:30:00) và 120 phút (2:00:00).',
      howToUse: [
        'Lật mặt MARATHON (biểu tượng đỉnh núi) — viền LED chuyển Xanh Royal đậm tạo không gian tĩnh tại.',
        'Nhấn nút chế độ để chọn nhanh khung 90 phút, 120 phút hoặc 3:00:00 (như phiên mô phỏng đề thi).',
        'Khi hoàn tất, bắt buộc dành 20–30 phút nghỉ sâu để phòng tránh kiệt sức (Burnout).'
      ]
    },
    {
      id: 'timeboxing',
      faceIndex: 4,
      facePosition: 'Mặt Trái (-X)',
      name: 'Timeboxing',
      shortLabel: 'Khung giờ',
      tagline: 'Đóng khung thời gian cố định cho từng đầu việc',
      color: '#f97316',
      workSeconds: 30 * 60,
      breakSeconds: 15 * 60,
      countUp: false,
      defaultDisplay: '15:00 / 30:00',
      iconType: 'bars',
      cycleSpec: 'Khung 30 / 45 / 60 phút · Thanh tiến độ trực quan',
      bestFor: 'Chống chủ nghĩa cầu toàn (perfectionism), xử lý danh sách đầu việc có deadline rõ ràng.',
      principle:
        'Dựa trên Định luật Parkinson ("Công việc tự giãn ra để lấp đầy quỹ thời gian cho phép"), Timeboxing cấp một hộp thời gian cố định cho từng nhiệm vụ kèm thanh tiến độ E-ink trực quan. Khi hết khung giờ, bạn dừng lại đánh giá và chuyển việc thay vì sa đà vô tận.',
      howToUse: [
        'Lật mặt TIMEBOXING — viền LED sáng Cam hổ phách, màn hình E-ink hiển thị thanh tiến độ cùng tỷ lệ thời gian (ví dụ 15:00 / 30:00).',
        'Nhấn nút vật lý để bắt đầu hoặc xoay vòng mốc khung giờ 30 phút / 45 phút / 60 phút.',
        'Quan sát thanh tiến độ thu hẹp giúp ước lượng tốc độ làm việc mà không cần nhìn điện thoại.'
      ]
    },
    {
      id: 'flowtime',
      faceIndex: 5,
      facePosition: 'Mặt Phải (+X)',
      name: 'Flowtime',
      shortLabel: 'Đếm tiến',
      tagline: 'Đếm tiến linh hoạt tôn trọng trạng thái Dòng chảy',
      color: '#a78bfa',
      workSeconds: 0,
      breakSeconds: 10 * 60,
      countUp: true,
      defaultDisplay: '00:00 ↑',
      iconType: 'stopwatch',
      cycleSpec: 'Đếm tiến tự do · Gợi ý thời gian nghỉ tương ứng (~20%)',
      bestFor: 'Sáng tạo thiết kế, viết lách, nghiên cứu sáng tạo — nơi chuông báo cắt ngang dễ phá vỡ cảm hứng.',
      principle:
        'Kỹ thuật Flowtime (Zoe Read-Bivens) khắc phục nhược điểm ngắt mạch của Pomodoro: đồng hồ đếm tiến từ 00:00 cho đến khi bạn tự cảm thấy giảm tập trung. Sau khi bấm dừng, CHRONO CUBE tự đề xuất quãng nghỉ tương ứng (5p nếu làm <25p, 10p nếu 25–50p, 15p nếu >50p).',
      howToUse: [
        'Lật mặt FLOWTIME (biểu tượng đồng hồ bấm giờ) — viền LED chuyển Tím oải hương nhẹ nhàng.',
        'Bấm nút để bắt đầu đếm tiến mà không có áp lực đếm ngược.',
        'Khi cảm thấy mệt, bấm nút chuyển sang chế độ Nghỉ để máy tính toán tự động quãng nghỉ tối ưu.'
      ]
    },
    {
      id: 'ultradian',
      faceIndex: 6,
      facePosition: 'Mặt Đáy (-Z)',
      name: 'Ultradian & Base',
      shortLabel: '90 / 20 · E-Ink',
      tagline: 'Chu kỳ sinh học 90/20 & Chân đế chống trượt',
      color: '#7dd3fc',
      workSeconds: 90 * 60,
      breakSeconds: 20 * 60,
      countUp: false,
      defaultDisplay: '90 / 20',
      iconType: 'wave',
      cycleSpec: 'Nhịp sinh học Ultradian 90/20 · 4 đệm silicone + USB-C',
      bestFor: 'Theo dõi nhịp sinh học tổng thể, xem trạng thái pin/chế độ chờ và bảo vệ mặt bàn.',
      principle:
        'Mặt thứ 6 vừa đóng vai trò chân đế vững chắc với 4 đệm cao su chống trượt, cảm biến gia tốc 6 trục (IMU) nhận diện góc lật tức thì, vừa tích hợp trạng thái nghỉ/tổng quan chu kỳ Ultradian Rhythms (90 phút hoạt động đỉnh cao – 20 phút phục hồi sinh học theo nghiên cứu của Nathaniel Kleitman).',
      howToUse: [
        'Úp mặt đáy khi đặt ở chế độ chờ (Standby) hoặc lật ngược để kiểm tra thông số pin, nhịp Ultradian 90/20 và phiên tập trung trong ngày.',
        'Bấm nút nguồn mặt trước 3 giây để bật/tắt thiết bị, sạc nhanh qua cổng USB-C phía dưới phải.',
        'Màn hình E-ink tiết kiệm điện năng giữ nguyên nội dung hiển thị ngay cả khi nghỉ, thời lượng pin lên đến nhiều tuần.'
      ]
    }
  ],

  /* 5 Official Members of Nhóm 02 – Cay 5 môn */
  members: [
    {
      id: 'huynh-thi-thanh-van',
      name: 'Huỳnh Thị Thanh Vân',
      shortName: 'Thanh Vân',
      mssv: '26127498',
      classCode: '26C10',
      email: '26127498@student.hcmus.edu.vn',
      roleShort: 'Nhóm trưởng · 3D & Poster',
      roleFull: 'Nhóm trưởng (tiếp nhận điều phối), Thiết kế 3D & Poster',
      accent: '#3b82f6',
      avatar: 'assets/images/member-van.jpg',
      bio: 'Đảm nhận vai trò đầu mối điều phối cùng ban cán sự nhóm, đồng thời là người trực tiếp thổi hồn thẩm mỹ cho mô hình 3D Blender và Poster truyền thông chính thức của CHRONO CUBE.',
      skills: ['Thiết kế 3D (Blender)', 'Thiết kế Poster & Đồ họa', 'Điều phối dự án', 'Thuyết trình trực quan'],
      hobbies: ['Vẽ minh họa & thiết kế sản phẩm', 'Chụp ảnh góc tối giản', 'Nghe nhạc Lo-fi khi chạy deadline'],
      motto: '“Thiết kế tốt không chỉ để ngắm nhìn, mà để giải quyết một vấn đề có thật một cách tinh tế.”',
      contributions: [
        'Dựng mô hình 3D CHRONO CUBE (file .blend / .stl) với 6 mặt chức năng, màn hình E-ink và viền LED.',
        'Thiết kế Poster CHRONO CUBE 5-in-1 và hệ thống nhận diện màu sắc, logo của Nhóm 02.',
        'Tiếp nhận thông tin từ giảng viên, điều phối phân công và kiểm duyệt chất lượng đầu ra trước mỗi mốc nộp.'
      ],
      classActivityRole: 'Thiết kế khung kết cấu trong thử thách Xây cầu giấy và phác thảo cơ chế giảm chấn cho Thử thách Thả trứng.'
    },
    {
      id: 'hoang-nguyen-phu-minh',
      name: 'Hoàng Nguyễn Phú Minh',
      shortName: 'Phú Minh',
      mssv: '26127283',
      classCode: '26C10',
      email: '26127283@student.hcmus.edu.vn',
      roleShort: 'Nhóm trưởng · Kỹ thuật Web',
      roleFull: 'Nhóm trưởng (Điều phối chung & Kỹ thuật Website)',
      accent: '#2dd4bf',
      avatar: 'assets/images/member-minh.jpg',
      bio: 'Đồng nhóm trưởng phụ trách tổ chức họp định kỳ, xây dựng kiến trúc website, tối ưu mô hình 3D lên web (Three.js / GLB) và quản lý mã nguồn trên GitHub.',
      skills: ['Phát triển Web (HTML/CSS/JS)', 'Three.js & Đồ họa 3D Web', 'Quản lý Git/GitHub', 'Tổ chức & Quản trị nhóm'],
      hobbies: ['Xây dựng sản phẩm web tương tác', 'Tìm hiểu công cụ năng suất', 'Cầu lông & nghe podcast công nghệ'],
      motto: '“Kỷ luật nhỏ lặp lại mỗi ngày tạo nên sự khác biệt lớn khi về đích.”',
      contributions: [
        'Điều phối tiến độ chung, xây dựng Sitemap website và triển khai mã nguồn trang web giới thiệu Nhóm 02.',
        'Tối ưu hóa mô hình 3D CHRONO CUBE sang định dạng GLB nhẹ mượt và lập trình trình diễn 3D tương tác 6 mặt.',
        'Thiết lập kho lưu trữ GitHub và quy trình cộng tác tài nguyên cho cả nhóm.'
      ],
      classActivityRole: 'Điều phối thời gian thi đấu, phân chia công đoạn lắp ráp trong thử thách Xây cầu giấy và kiểm thử độ bền Thả trứng.'
    },
    {
      id: 'nguyen-tuan-anh',
      name: 'Nguyễn Tuấn Anh',
      shortName: 'Tuấn Anh',
      mssv: '26127026',
      classCode: '26C10',
      email: '26127026@student.hcmus.edu.vn',
      roleShort: 'Thành viên · Nghiên cứu',
      roleFull: 'Thành viên – Nghiên cứu phương pháp & Nội dung học thuật',
      accent: '#3867d6',
      avatar: 'assets/images/member-anh.jpg',
      bio: 'Chuyên trách tìm hiểu cơ sở tâm lý học đằng sau sự trì hoãn, mất tập trung, Burnout và hệ thống hóa 5 phương pháp quản lý thời gian khoa học tích hợp trong CHRONO CUBE.',
      skills: ['Nghiên cứu tài liệu', 'Tổng hợp & Biên tập nội dung', 'Tư duy phản biện', 'Phân tích tâm lý học hành vi'],
      hobbies: ['Đọc sách tâm lý học & khoa học', 'Chơi cờ vua', 'Khám phá quán cà phê yên tĩnh học bài'],
      motto: '“Hiểu đúng cơ chế vận hành của bộ não là bước đầu tiên để làm chủ thời gian.”',
      contributions: [
        'Nghiên cứu và đối chiếu cơ sở khoa học của Pomodoro, 52/17, Marathon/Ultradian, Timeboxing và Flowtime.',
        'Biên soạn nội dung phân tích Tính khả thi, góc độ tâm lý học và trải nghiệm "Không màn hình" (Screen-free).',
        'Xây dựng kịch bản thuyết trình và bộ câu hỏi phản biện cho buổi báo cáo đồ án.'
      ],
      classActivityRole: 'Tính toán phân bố tải trọng dầm giấy trong thử thách Xây cầu giấy và ghi nhận nhật ký thử nghiệm tại lớp.'
    },
    {
      id: 'nguyen-van-trong-tin',
      name: 'Nguyễn Văn Trọng Tín',
      shortName: 'Trọng Tín',
      mssv: '26127463',
      classCode: '26C10',
      email: '26127463@student.hcmus.edu.vn',
      roleShort: 'Thành viên · Ý tưởng & UX',
      roleFull: 'Thành viên – Phát triển ý tưởng sản phẩm & Trải nghiệm người dùng',
      accent: '#f97316',
      avatar: 'assets/images/member-tin.jpg',
      bio: 'Đóng góp ý tưởng cốt lõi về cơ chế "Lật mặt là chạy", thiết kế luồng tương tác nút bấm vật lý, trải nghiệm E-ink và hoàn thiện tài liệu quy tắc vận hành nhóm.',
      skills: ['Tư duy thiết kế sản phẩm (UX)', 'Lập kế hoạch & Điều phối nội dung', 'Sáng tạo giải pháp', 'Làm việc nhóm linh hoạt'],
      hobbies: ['Khám phá đồ công nghệ tối giản', 'Bóng đá & thể thao ngoài trời', 'Xem phim khoa học viễn tưởng'],
      motto: '“Công nghệ tốt nhất là công nghệ biến mất khỏi tầm mắt để bạn toàn tâm với việc đang làm.”',
      contributions: [
        'Đề xuất cơ chế tương tác vật lý không cần ứng dụng điện thoại: lật mặt kích hoạt chế độ, viền LED báo trạng thái.',
        'Hoàn thiện hướng dẫn sử dụng chi tiết 5 chế độ + mặt E-ink và soạn thảo Hợp đồng thành lập nhóm (Team Charter).',
        'Tham gia thiết kế cấu trúc thông tin cho mục Giới thiệu nhóm và Kế hoạch giao tiếp.'
      ],
      classActivityRole: 'Chế tạo giàn tam giác chịu lực trong thử thách Xây cầu giấy và lắp ráp khung ống hút bảo vệ trứng.'
    },
    {
      id: 'nguyen-phuoc-bao',
      name: 'Nguyễn Phước Bảo',
      shortName: 'Phước Bảo',
      mssv: '26127048',
      classCode: '26C10',
      email: '26127048@student.hcmus.edu.vn',
      roleShort: 'Thành viên · Kiểm thử & Media',
      roleFull: 'Thành viên – Kiểm thử giải pháp, Tư liệu & Thư viện hoạt động',
      accent: '#a78bfa',
      avatar: 'assets/images/member-bao.jpg',
      bio: 'Phụ trách ghi lại tư liệu hình ảnh các hoạt động trên lớp, kiểm thử trải nghiệm website trên nhiều thiết bị và tổng hợp bài học rút ra sau từng thử thách nhóm.',
      skills: ['Kiểm thử UI/UX đa thiết bị', 'Biên tập hình ảnh & Tư liệu', 'Quản lý biên bản họp', 'Hỗ trợ kỹ thuật'],
      hobbies: ['Nhiếp ảnh di động', 'Chơi game chiến thuật', 'Nghe nhạc Acoustic'],
      motto: '“Mỗi lần thử nghiệm thất bại trong lớp học là một dữ liệu quý giá cho sản phẩm thật.”',
      contributions: [
        'Lưu trữ, phân loại tư liệu hoạt động trên lớp (Xây cầu giấy, Thả trứng, họp nhóm đồ án).',
        'Kiểm thử giao diện website trên máy tính và điện thoại, rà soát lỗi hiển thị và chính tả nội dung.',
        'Ghi chép biên bản họp tuần cuối tuần và theo dõi danh sách công việc đã hoàn thành của 5 thành viên.'
      ],
      classActivityRole: 'Thực hiện kiểm tra chịu tải thử thách Xây cầu giấy và trực tiếp thả thử nghiệm khung bảo vệ ở Thử thách Thả trứng.'
    }
  ],

  /* Class Activities Albums (Requirement 2.4) */
  activities: [
    {
      id: 'paper-bridge',
      tabLabel: 'Thử thách Xây cầu giấy',
      badge: 'Hoạt động 01 · Tư duy kết cấu & Phối hợp',
      title: 'Thử thách Xây cầu giấy chịu tải',
      date: 'Tuần học Kỹ năng mềm · Lớp 26C10',
      summary:
        'Chỉ với giấy báo, băng keo và thời gian giới hạn tại lớp, Nhóm 02 phải thiết kế và lắp ráp một cây cầu bắc qua khoảng trống có khả năng chịu tải lớn nhất có thể.',
      objective:
        'Rèn luyện tư duy thiết kế kỹ thuật dưới áp lực thời gian, phân chia công đoạn sản xuất song song và kiểm định giả thuyết bằng thử nghiệm thực tế.',
      process:
        'Nhóm thống nhất phương án cuộn ống giấy hình trụ kết hợp giàn tam giác (truss) ở hai bên thành cầu để phân tán lực nén. Các thành viên chia 3 tổ: đo cắt – cuộn trụ lõi chắc – lắp ráp mối nối băng keo và thử tải tăng dần.',
      lessons:
        'Bản vẽ thống nhất ngay từ 5 phút đầu giúp tiết kiệm hơn 40% thời gian chỉnh sửa. Sức bền cây cầu phụ thuộc mạnh vào các điểm nối — cũng giống như hiệu suất nhóm phụ thuộc vào cách giao tiếp giữa các mắt xích.',
      photos: [
        {
          src: 'assets/images/activity-bridge-1.svg',
          caption: 'Đo đạc kích thước nhịp cầu, cắt giấy báo và cuộn ống trụ tăng độ cứng dọc.'
        },
        {
          src: 'assets/images/activity-bridge-2.svg',
          caption: 'Lắp ráp giàn cầu tam giác hoàn chỉnh và kiểm tra khả năng chịu tải tại lớp.'
        }
      ]
    },
    {
      id: 'egg-drop',
      tabLabel: 'Thử thách Thả trứng',
      badge: 'Hoạt động 02 · Sáng tạo & Quản trị rủi ro',
      title: 'Thử thách Thả trứng an toàn',
      date: 'Tuần học Kỹ năng mềm · Lớp 26C10',
      summary:
        'Thiết kế khung bảo vệ từ ống hút nhựa và băng keo để quả trứng sống nguyên vẹn khi thả rơi tự do từ độ cao quy định ngay tại lớp học.',
      objective:
        'Thực hành phương pháp động não (Brainstorming), giải quyết vấn đề sáng tạo với vật liệu giới hạn và phản biện chọn phương án tối ưu.',
      process:
        'Từ 3 ý tưởng ban đầu (dù hãm, hộp đệm dày, khung đa diện), nhóm chọn thiết kế lồng tứ diện/bát diện bằng ống hút treo quả trứng ở tâm nhằm phân tán xung lực va chạm theo nhiều hướng thay vì truyền thẳng vào vỏ trứng.',
      lessons:
        'Đừng vội chọn giải pháp phức tạp nhất: một cấu trúc nhẹ, cân đối trọng tâm và biết hấp thụ lực tốt luôn hiệu quả hơn việc bọc thật dày. Khả năng lắng nghe phản biện giúp nhóm tránh điểm yếu ở phần đáy khung.',
      photos: [
        {
          src: 'assets/images/activity-egg-1.svg',
          caption: 'Thiết kế khung bảo vệ bằng ống hút – băng keo theo mô hình giảm chấn đa hướng.'
        },
        {
          src: 'assets/images/activity-egg-2.svg',
          caption: 'Khoảnh khắc thả thử nghiệm thực tế tại lớp và kiểm tra kết quả quả trứng.'
        }
      ]
    },
    {
      id: 'project-meetings',
      tabLabel: 'Họp nhóm & Đồ án',
      badge: 'Hoạt động 03 · Triển khai CHRONO CUBE',
      title: 'Các buổi họp nhóm & Phát triển CHRONO CUBE',
      date: 'Hàng tuần · Học kỳ 2025–2026',
      summary:
        'Chuỗi buổi họp định kỳ cuối tuần (trực tuyến qua Google Meet/Discord và trực tiếp tại trường) để chốt ý tưởng, dựng 3D, thiết kế Poster và phát triển website.',
      objective:
        'Duy trì nhịp độ làm việc ổn định, đồng bộ thiết kế giữa các mảng 3D – Poster – Nội dung – Website và đảm bảo mọi mốc nộp đúng hạn.',
      process:
        'Mỗi buổi họp đều có agenda trước 24 giờ, phân rõ người phụ trách từng hạng mục (RACI thu gọn), chốt bản dựng 3D Blender và cập nhật tiến độ trực tiếp lên Google Drive và GitHub.',
      lessons:
        'Áp dụng chính các phương pháp trong CHRONO CUBE (như Timeboxing 30 phút cho mỗi phiên họp) giúp cuộc họp không lan man và luôn kết thúc bằng danh sách hành động cụ thể.',
      photos: [
        {
          src: 'assets/images/activity-meeting-1.svg',
          caption: 'Phiên họp brainstorm ý tưởng 5 phương pháp quản lý thời gian & vẽ Sitemap website.'
        },
        {
          src: 'assets/images/activity-meeting-2.svg',
          caption: 'Rà soát mô hình 3D Blender, tinh chỉnh Poster và kiểm thử giao diện website.'
        }
      ]
    }
  ],

  /* Team Charter, Working Rules & Communication Plan (Requirement 2.5) */
  governance: {
    charter: [
      {
        num: 'Điều 01',
        title: 'Cam kết mục tiêu & Tinh thần chung',
        items: [
          'Cả 5 thành viên Nhóm 02 – Cay 5 môn cùng hướng đến sản phẩm đồ án CHRONO CUBE hoàn chỉnh, sáng tạo và trung thực học thuật.',
          'Mọi thành viên đều có quyền đề xuất ý tưởng, đặt câu hỏi phản biện trên tinh thần xây dựng và biểu quyết công bằng theo nguyên tắc đa số (≥ 3/5).'
        ]
      },
      {
        num: 'Điều 02',
        title: 'Trách nhiệm & Quyền lợi thành viên',
        items: [
          'Nhóm trưởng điều phối lịch họp, tổng hợp tiến độ, kết nối giảng viên và hỗ trợ tháo gỡ vướng mắc kịp thời.',
          'Thành viên chủ động hoàn thành phần việc được giao đúng tiêu chuẩn chất lượng, báo sớm ít nhất 24 giờ nếu gặp khó khăn kỹ thuật.',
          'Mọi đóng góp đều được ghi nhận minh bạch trong nhật ký công việc và phản ánh công bằng vào điểm đánh giá chéo cuối kỳ.'
        ]
      },
      {
        num: 'Điều 03',
        title: 'Sở hữu chung & Minh bạch tài nguyên',
        items: [
          'Toàn bộ file nguồn (Blender 3D, Poster, hình ảnh, văn bản, source code web) được lưu trữ tập trung trên Google Drive và GitHub của nhóm.',
          'Đặt tên file rõ ràng theo quy ước phiên bản để mọi thành viên có thể tra cứu, kiểm tra và kế thừa bất cứ lúc nào.'
        ]
      },
      {
        num: 'Điều 04',
        title: 'Cơ chế xử lý vi phạm & Giải quyết xung đột',
        items: [
          'Mức 1 (Nhắc nhở): Trễ deadline nội bộ lần đầu hoặc vắng họp không báo trước — nhóm trưởng trao đổi riêng và hỗ trợ sắp xếp lại tiến độ.',
          'Mức 2 (Cảnh báo): Tái phạm lần 2 hoặc nộp sản phẩm sơ sài — ghi nhận biên bản họp nhóm và yêu cầu bổ sung phần việc bù đắp trong 48 giờ.',
          'Mức 3 (Điều chỉnh đánh giá): Không hợp tác kéo dài ảnh hưởng tiến độ chung — cả nhóm họp biểu quyết minh bạch điều chỉnh tỷ trọng đóng góp và báo cáo GVHD.'
        ]
      }
    ],
    rules: [
      {
        title: 'Kỷ luật Deadline (Quy tắc -24 giờ)',
        desc: 'Mọi hạng mục đều đặt mốc hoàn thành nội bộ sớm hơn hạn nộp chính thức tối thiểu 24 giờ để có thời gian rà soát, ghép nối và kiểm thử tổng thể.'
      },
      {
        title: 'Thời gian họp định kỳ ngắn gọn',
        desc: 'Mỗi phiên họp giới hạn 45–60 phút (áp dụng Timeboxing), có nội dung chuẩn bị trước và chốt biên bản gồm: Việc cần làm – Người phụ trách – Thời hạn.'
      },
      {
        title: 'Tiêu chuẩn nộp sản phẩm (Definition of Done)',
        desc: 'Sản phẩm nộp phải đúng định dạng yêu cầu, không lỗi chính tả, có chú thích rõ ràng và đã được ít nhất 1 thành viên khác kiểm tra chéo (peer review).'
      },
      {
        title: 'Văn hóa tôn trọng & Phản biện văn minh',
        desc: 'Phản biện vào ý tưởng và giải pháp, không công kích cá nhân. Mọi góp ý đều đi kèm ít nhất một đề xuất cải thiện cụ thể.'
      }
    ],
    communication: [
      {
        channel: 'Zalo / Messenger',
        purpose: 'Trao đổi nhanh hàng ngày, nhắc mốc deadline, cập nhật trạng thái công việc khẩn cấp.',
        sla: 'Phản hồi trong vòng 4 giờ (tối đa 12 giờ); xác nhận đã đọc bằng reaction hoặc tin nhắn ngắn.'
      },
      {
        channel: 'Google Meet / Discord',
        purpose: 'Họp nhóm trực tuyến cố định vào tối Thứ Bảy hoặc Chủ Nhật hàng tuần để rà soát tiến độ và demo sản phẩm.',
        sla: 'Tham gia đúng giờ (sai số tối đa 5 phút); nếu bận đột xuất phải báo trước tối thiểu 3 giờ.'
      },
      {
        channel: 'Google Drive',
        purpose: 'Lưu trữ tài liệu học thuật, Poster, hình ảnh hoạt động trên lớp, biên bản họp và file Blender 3D.',
        sla: 'Cập nhật ngay sau mỗi mốc hoàn thành theo cấu trúc thư mục chung của Nhóm 02.'
      },
      {
        channel: 'GitHub Repository',
        purpose: 'Quản lý mã nguồn website CHRONO CUBE, theo dõi thay đổi và triển khai trực tiếp lên GitHub Pages.',
        sla: 'Commit rõ ràng theo tính năng, kiểm tra chạy ổn định trước khi gộp vào nhánh chính.'
      }
    ]
  }
};
