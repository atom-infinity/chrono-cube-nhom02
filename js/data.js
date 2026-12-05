/* ==========================================================================
   CHRONO CUBE · Nhóm 02 – Cay 5 môn
   Structured Data Layer (Single Source of Truth)
   Synced with official 7 Meeting Minutes PDFs, Poster & Class Media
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
    groupPhoto: 'assets/images/team-group-meet.png',
    groupPhotoCaption:
      'Ảnh tập thể đầy đủ 5 thành viên Nhóm 02 – Cay 5 môn (Lớp 26C10) trong buổi họp trực tuyến Google Meet triển khai đồ án CHRONO CUBE.',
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
        'Lật mặt POMODORO hướng lên trên — cảm biến lật IMU tự nhận diện, viền LED chuyển Xanh dương và bộ đếm 25:00 tự động chạy ngay lập tức.',
        'Lật sang mặt khác bất kỳ lúc nào để chuyển phương pháp, hoặc chạm nhẹ vào mặt trên nếu muốn tạm dừng / chuyển phiên nghỉ 5:00.',
        'Khi kết thúc chu kỳ, viền LED nhấp nháy dịu nhắc bạn rời mắt khỏi bàn học để tái tạo năng lượng.'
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
        'Lật mặt 52/17 (biểu tượng đồng hồ cát) hướng lên trên — viền LED chuyển Ngọc lam và bộ đếm 52:00 tự động kích hoạt ngay.',
        'Không cần thao tác mở điện thoại hay bấm nút khởi động rườm rà.',
        'Dành trọn 17 phút nghỉ rời khỏi màn hình để não bộ hồi phục hoàn toàn trước phiên tiếp theo.'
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
        'Chế độ Marathon tận dụng trọn vẹn một chu kỳ siêu nhịp (Ultradian Cycle) từ 90 đến 120 phút — khoảng thời gian tối đa vỏ não trước trán duy trì sự tập trung cao độ trước khi suy giảm hiệu suất. Có thể chuyển linh hoạt giữa mốc 90 phút, 120 phút hoặc 3:00:00.',
      howToUse: [
        'Lật mặt MARATHON (biểu tượng đỉnh núi) lên trên — viền LED sáng Xanh Royal đậm và tự động đếm ngược phiên tập trung sâu.',
        'Có thể đổi nhanh mốc 90 phút / 120 phút / 180 phút trong bảng điều khiển phụ bên cạnh.',
        'Sau khi kết thúc phiên Marathon, dành 20–30 phút nghỉ sâu để phòng tránh kiệt sức (Burnout).'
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
        'Lật mặt TIMEBOXING lên trên — viền LED chuyển Cam hổ phách và thanh tiến độ E-ink bắt đầu chạy tự động.',
        'Quan sát thanh tiến độ thu hẹp giúp cảm nhận tốc độ làm việc mà không cần nhìn đồng hồ điện thoại.',
        'Có thể chuyển đổi nhanh giữa các hộp thời gian 30 phút, 45 phút hoặc 60 phút.'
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
        'Kỹ thuật Flowtime (Zoe Read-Bivens) khắc phục nhược điểm ngắt mạch của Pomodoro: đồng hồ tự động đếm tiến từ 00:00 cho đến khi bạn tự cảm thấy giảm tập trung. Khi dừng, CHRONO CUBE tự đề xuất quãng nghỉ tương ứng (5p nếu làm <25p, 10p nếu 25–50p, 15p nếu >50p).',
      howToUse: [
        'Lật mặt FLOWTIME (biểu tượng đồng hồ bấm giờ) lên trên — LED chuyển Tím oải hương và tự đếm tiến không gây áp lực.',
        'Tận hưởng trọn vẹn mạch sáng tạo (Flow State) mà không bị chuông cắt ngang.',
        'Khi thấy mệt, chuyển sang phiên Nghỉ hoặc úp mặt đáy để nhận gợi ý thời gian hồi phục phù hợp.'
      ]
    },
    {
      id: 'ultradian',
      faceIndex: 6,
      facePosition: 'Mặt Đáy (-Y)',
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
      bestFor: 'Theo dõi nhịp sinh học tổng thể, chế độ chờ Standby và bảo vệ mặt bàn.',
      principle:
        'Mặt thứ 6 vừa đóng vai trò chân đế vững chắc với 4 đệm cao su chống trượt, cảm biến gia tốc 6 trục (IMU) nhận diện góc lật tức thì, vừa tích hợp màn hình E-ink hiển thị chu kỳ Ultradian Rhythms (90 phút hoạt động đỉnh cao – 20 phút phục hồi sinh học theo Nathaniel Kleitman).',
      howToUse: [
        'Lật mặt đáy lên trên để xem nhanh thông số nhịp Ultradian 90/20, tình trạng pin và cảm biến IMU.',
        'Úp mặt đáy xuống bàn khi đặt ở trạng thái nghỉ hoặc sạc nhanh qua cổng USB-C mặt trước.',
        'Màn hình E-ink tiết kiệm điện năng giữ nguyên nội dung hiển thị rõ nét như giấy in.'
      ]
    }
  ],

  /* 5 Official Members (1 Trưởng nhóm duy nhất: Phú Minh · Thư ký: Phước Bảo · 3 Thành viên) */
  members: [
    {
      id: 'hoang-nguyen-phu-minh',
      name: 'Hoàng Nguyễn Phú Minh',
      shortName: 'Phú Minh',
      mssv: '26127283',
      classCode: '26C10',
      email: 'minh231008@gmail.com',
      roleShort: 'Trưởng nhóm · Web & Điều phối',
      roleFull: 'Trưởng nhóm – Điều phối chung, Sitemap & Kỹ thuật Website',
      accent: '#2dd4bf',
      avatar: 'assets/images/member-minh.jpg',
      bio: 'Trưởng nhóm duy nhất của Nhóm 02 – Cay 5 môn, phụ trách điều phối toàn bộ 7 phiên họp tuần, soạn thảo Biên bản thành lập nhóm bằng LaTeX, xây dựng kiến trúc Sitemap, phát triển & kiểm thử Website CHRONO CUBE 3D và tổng hợp báo cáo.',
      skills: ['Quản trị & Điều phối nhóm', 'Phát triển Web (HTML/CSS/JS)', 'Three.js & Đồ họa 3D Web', 'LaTeX & Quản lý GitHub'],
      hobbies: ['Xây dựng sản phẩm web tương tác', 'Tìm hiểu công cụ năng suất', 'Cầu lông & công nghệ'],
      motto: '“Kỷ luật nhỏ lặp lại mỗi ngày tạo nên sự khác biệt lớn khi về đích.”',
      contributions: [
        'Điều hành 7 buổi họp nhóm định kỳ, phân công nhiệm vụ và đánh giá tiến độ hàng tuần (ký xác nhận vai trò Trưởng nhóm).',
        'Soạn thảo Biên bản thành lập nhóm trên Overleaf (LaTeX), phác thảo Sitemap và lập trình hoàn thiện Website CHRONO CUBE 3D.',
        'Tối ưu hóa mô hình 3D sang định dạng GLB nhẹ mượt, kiểm thử đa thiết bị và phụ trách phần Giới thiệu & rà soát tổng thể cuốn báo cáo.'
      ],
      classActivityRole: 'Điều phối thời gian thi đấu, phân chia công đoạn gấp sóng giấy & lắp ráp trụ cầu trong thử thách Xây cầu giấy và kiểm thử Thả trứng.'
    },
    {
      id: 'nguyen-phuoc-bao',
      name: 'Nguyễn Phước Bảo',
      shortName: 'Phước Bảo',
      mssv: '26127048',
      classCode: '26C10',
      email: 'phuocbao13012008@gmail.com',
      roleShort: 'Thư ký · Kịch bản & Media',
      roleFull: 'Thư ký – Ghi chép biên bản họp, Kịch bản Video/Animation & Website',
      accent: '#a78bfa',
      avatar: 'assets/images/member-bao.jpg',
      bio: 'Thư ký chính thức của Nhóm 02 – Cay 5 môn, đồng hành ghi nhận đầy đủ 7 biên bản họp nhóm, xây dựng kịch bản thuyết trình – video – animation, lồng tiếng sản phẩm, tham gia hoàn thiện Website và rà soát chính tả toàn bộ báo cáo.',
      skills: ['Thư ký & Biên bản chuyên nghiệp', 'Viết kịch bản Video & Animation', 'Lồng tiếng & Kiểm duyệt nội dung', 'Hỗ trợ Website & Quản lý tư liệu'],
      hobbies: ['Nhiếp ảnh & quay dựng tư liệu', 'Viết kịch bản sáng tạo', 'Nghe nhạc Acoustic'],
      motto: '“Ghi chép minh bạch và chuẩn bị kịch bản kỹ lưỡng giúp cả nhóm luôn đi đúng quỹ đạo.”',
      contributions: [
        'Đảm nhận vai trò Thư ký cuộc họp (ký xác nhận toàn bộ 7 Biên bản họp nhóm từ 21/10 đến 29/11/2026).',
        'Lên script thuyết trình, chuẩn bị danh sách thiết bị & bối cảnh quay, viết kịch bản cho cả phương án quay phim và animation vẽ tay.',
        'Tham gia hoàn thiện Website, thực hiện lồng tiếng & kiểm duyệt video hoàn chỉnh, viết chương Kết quả – Kết luận và soát lỗi chính tả cuốn báo cáo.'
      ],
      classActivityRole: 'Ghi nhận tư liệu ảnh/video các thử thách tại lớp (Xây cầu giấy, Thả trứng) và trực tiếp tham gia thử nghiệm thả trứng thực tế.'
    },
    {
      id: 'huynh-thi-thanh-van',
      name: 'Huỳnh Thị Thanh Vân',
      shortName: 'Thanh Vân',
      mssv: '26127498',
      classCode: '26C10',
      email: 'tvan250608@gmail.com',
      roleShort: 'Thành viên · 3D, Animation & Poster',
      roleFull: 'Thành viên – Thiết kế 3D Blender, Vẽ Animation & Poster',
      accent: '#3b82f6',
      avatar: 'assets/images/member-van.jpg',
      bio: 'Thành viên chủ lực về mỹ thuật và tạo hình của Nhóm 02: lên ý tưởng sản phẩm, trực tiếp dựng và lên màu mô hình 3D CHRONO CUBE trên Blender, thiết kế Poster chính thức, vẽ tay video Animation và định dạng cuốn báo cáo.',
      skills: ['Thiết kế 3D (Blender)', 'Vẽ tay Animation', 'Thiết kế Poster & Nhận diện', 'Phân tích sản phẩm & Trình bày báo cáo'],
      hobbies: ['Vẽ minh họa & hoạt hình 2D', 'Thiết kế đồ họa tối giản', 'Nghe nhạc Lo-fi khi làm việc'],
      motto: '“Thiết kế tốt không chỉ để ngắm nhìn, mà để giải quyết một vấn đề có thật một cách tinh tế.”',
      contributions: [
        'Lên ý tưởng sản phẩm CHRONO CUBE, hoàn thiện bộ tài liệu phân tích 3 vấn đề cốt lõi & 5 phương pháp quản lý thời gian.',
        'Dựng mô hình 3D Blender (file .blend / .stl), phối hợp lên màu mô hình và thiết kế Poster truyền thông CHRONO CUBE 5-in-1.',
        'Thực hiện vẽ tay toàn bộ khung hình Animation, bàn giao tài nguyên dựng video và viết/định dạng phần Thiết kế 3D & Animation trong báo cáo.'
      ],
      classActivityRole: 'Đề xuất ý tưởng kết cấu cho thử thách Xây cầu giấy và thiết kế khung giảm chấn trong Thử thách Thả trứng.'
    },
    {
      id: 'nguyen-tuan-anh',
      name: 'Nguyễn Tuấn Anh',
      shortName: 'Tuấn Anh',
      mssv: '26127026',
      classCode: '26C10',
      email: 'nguyentuananh26082008@gmail.com',
      roleShort: 'Thành viên · Sitemap, Web & Nội dung',
      roleFull: 'Thành viên – Nghiên cứu nội dung, Sitemap, Website & Slide',
      accent: '#3867d6',
      avatar: 'assets/images/member-anh.jpg',
      bio: 'Thành viên phụ trách mảng nội dung học thuật, cùng xây dựng Sitemap và hoàn thiện Website nhóm, đồng thời tổng hợp tài liệu báo cáo và thiết kế Slide thuyết trình cuối kỳ.',
      skills: ['Nghiên cứu & Biên tập nội dung', 'Thiết kế Sitemap & Website', 'Thiết kế Slide & Thuyết trình', 'Tư duy phản biện'],
      hobbies: ['Đọc sách tâm lý học & khoa học', 'Chơi cờ vua', 'Khám phá không gian tự học yên tĩnh'],
      motto: '“Hiểu đúng cơ chế vận hành của bộ não là bước đầu tiên để làm chủ thời gian.”',
      contributions: [
        'Hoàn thành xuất sắc (trước thời hạn) toàn bộ nội dung học thuật về các phương pháp quản lý thời gian tích hợp trong CHRONO CUBE.',
        'Cùng Trưởng nhóm phác thảo, tinh chỉnh Sitemap Website và tham gia xây dựng hoàn thiện giao diện trang web nhóm.',
        'Tổng hợp nội dung, hoàn thiện Slide thuyết trình cuối kỳ và viết chương Thiết kế – Xây dựng Website trong cuốn báo cáo.'
      ],
      classActivityRole: 'Đại diện nhóm thuyết trình trên lớp, tính toán cân bằng tải trọng giấy trong thử thách Xây cầu giấy.'
    },
    {
      id: 'nguyen-van-trong-tin',
      name: 'Nguyễn Văn Trọng Tín',
      shortName: 'Trọng Tín',
      mssv: '26127463',
      classCode: '26C10',
      email: 'trongtinnguyenvan@gmail.com',
      roleShort: 'Thành viên · Mô hình 3D & Video',
      roleFull: 'Thành viên – Dựng/lên màu mô hình 3D, Nhãn 6 mặt & Dựng Video',
      accent: '#f97316',
      avatar: 'assets/images/member-tin.jpg',
      bio: 'Thành viên đảm nhận khâu hiện thực hóa sản phẩm và hậu kỳ truyền thông: thiết kế bộ nhãn giao diện 6 mặt, đồng dựng và lên màu hoàn thiện mô hình 3D, dựng/edit video Animation kèm âm thanh – hiệu ứng.',
      skills: ['Dựng & Lên màu 3D', 'Thiết kế giao diện 6 mặt E-ink', 'Dựng Video & Xử lý âm thanh', 'Thuyết trình & Làm việc nhóm'],
      hobbies: ['Khám phá đồ công nghệ tối giản', 'Chỉnh sửa video & hiệu ứng', 'Thể thao ngoài trời'],
      motto: '“Công nghệ tốt nhất là công nghệ biến mất khỏi tầm mắt để bạn toàn tâm với việc đang làm.”',
      contributions: [
        'Thiết kế bộ nhãn giao diện E-ink 6 mặt cho các chế độ Pomodoro, 52/17, Marathon, Timeboxing, Flowtime.',
        'Cùng Thanh Vân dựng mô hình 3D và hoàn thiện khâu lên màu mô hình chính thức đúng tiến độ.',
        'Đảm nhận dựng/edit video Animation, ghép âm thanh – hiệu ứng và viết phần Quy trình dựng video, chèn hình minh họa cho cuốn báo cáo.'
      ],
      classActivityRole: 'Cùng nhóm thuyết trình trên lớp, trực tiếp cuộn trụ giấy, gia cố mối nối băng keo cầu giấy và lắp khung bảo vệ trứng.'
    }
  ],

  /* Class Activities Albums (Real Classroom Photos + Real Egg-Drop Video + Real Meet Photos) */
  activities: [
    {
      id: 'paper-bridge',
      tabLabel: 'Thử thách Xây cầu giấy',
      badge: 'Hoạt động 01 · Ảnh thực tế tại lớp',
      title: 'Thử thách Xây cầu giấy chịu tải',
      date: 'Buổi thực hành Kỹ năng mềm · Lớp 26C10',
      summary:
        'Chỉ với giấy báo, băng keo và thời gian giới hạn ngay tại giảng đường, Nhóm 02 đã thiết kế và hoàn thiện cây cầu giấy với mặt cầu gấp nếp zích-zắc tăng độ cứng kết hợp hệ thống chân trụ cuộn tròn chịu lực.',
      objective:
        'Rèn luyện tư duy thiết kế kỹ thuật dưới áp lực thời gian, phân chia công đoạn sản xuất song song và kiểm định giả thuyết bằng thử nghiệm thực tế.',
      process:
        'Nhóm thống nhất phương án gấp sóng (accordion) nhiều lớp cho mặt dầm cầu để chống võng kết hợp 6 trụ giấy báo cuộn chặt bọc băng keo phân đều ở hai đầu và giữa nhịp cầu, kèm thanh giằng ngang chống xoắn.',
      lessons:
        'Bản phác thảo kết cấu thống nhất ngay từ những phút đầu giúp tránh lãng phí giấy và băng keo. Độ chịu tải của cầu nằm ở cách phân bổ trụ đỡ và mối dán — giống như hiệu suất nhóm phụ thuộc vào sự liên kết ăn ý giữa các thành viên.',
      photos: [
        {
          src: 'assets/images/activity-bridge-1.jpg',
          caption: 'Góc nhìn ngang cây cầu giấy hoàn chỉnh của Nhóm 02: mặt cầu gấp nếp nhiều lớp chịu lực kết hợp hệ trụ giấy cuộn chặt gia cố băng keo.'
        },
        {
          src: 'assets/images/activity-bridge-2.jpg',
          caption: 'Góc nhìn chéo toàn bộ nhịp cầu trên bàn học cùng bản phác thảo sơ đồ tính toán ngay tại lớp Kỹ năng mềm.'
        }
      ],
      videos: []
    },
    {
      id: 'egg-drop',
      tabLabel: 'Thử thách Thả trứng',
      badge: 'Hoạt động 02 · Video thực tế tại lớp',
      title: 'Thử thách Thả trứng an toàn',
      date: 'Buổi thực hành Kỹ năng mềm · Lớp 26C10',
      summary:
        'Khoảnh khắc thử nghiệm thực tế khung bảo vệ quả trứng do Nhóm 02 chế tạo ngay tại lớp học — kiểm chứng trực tiếp khả năng hấp thụ xung lực rơi tự do.',
      objective:
        'Thực hành động não sáng tạo (Brainstorming), giải quyết vấn đề với vật liệu hạn chế và kiểm chứng giải pháp bằng thử nghiệm thực tế.',
      process:
        'Nhóm cùng thảo luận các phương án hấp thụ lực va chạm, cân đối trọng tâm khung bảo vệ để giữ quả trứng cố định ở lõi an toàn trước khi tiến hành thả rơi từ độ cao quy định trước cả lớp.',
      lessons:
        'Thực nghiệm trực tiếp mang lại phản hồi trung thực nhất: tinh thần dám thử nghiệm, phối hợp nhịp nhàng và biết rút kinh nghiệm nhanh là yếu tố cốt lõi cho cả hoạt động lớp lẫn đồ án CHRONO CUBE.',
      photos: [],
      videos: [
        {
          src: 'assets/videos/egg-drop-test.mov',
          title: 'Video thử nghiệm thực tế Thử thách Thả trứng tại lớp 26C10',
          caption: 'Ghi hình trực tiếp khoảnh khắc thả khung bảo vệ trứng của Nhóm 02 – Cay 5 môn tại giảng đường.'
        }
      ]
    },
    {
      id: 'project-meetings',
      tabLabel: 'Họp nhóm & Đồ án',
      badge: 'Hoạt động 03 · 07 buổi họp trực tuyến',
      title: 'Các buổi họp nhóm triển khai CHRONO CUBE',
      date: '21/10/2026 – 29/11/2026 · Google Meet',
      summary:
        'Hình ảnh ghi lại các buổi họp định kỳ hàng tuần qua Google Meet (21h30–22h30 / 22h30–23h59) với đầy đủ 5 thành viên để chốt Biên bản thành lập nhóm, thống nhất ý tưởng CHRONO CUBE, nghiệm thu mô hình 3D, Website và Video Animation.',
      objective:
        'Duy trì nhịp độ làm việc ổn định suốt 7 tuần liên tục, đánh giá công việc từng kỳ họp trước và phân công minh bạch cho giai đoạn tiếp theo.',
      process:
        'Mỗi buổi họp đều do Trưởng nhóm Hoàng Nguyễn Phú Minh điều hành, Thư ký Nguyễn Phước Bảo ghi biên bản chính thức (7 bản PDF có chữ ký xác nhận), cùng chia sẻ màn hình rà soát Overleaf LaTeX, Blender 3D, Gantt chart và Website.',
      lessons:
        'Duy trì thói quen họp cố định hàng tuần kèm biên bản đánh giá rõ từng đầu việc (Tốt / Đúng tiến độ / Cần sửa) giúp nhóm sửa kịp hướng đi ngay từ buổi 2 và hoàn thành đúng hạn toàn bộ sản phẩm.',
      photos: [
        {
          src: 'assets/images/meeting-session-1.png',
          caption: 'Buổi họp rà soát trực tiếp Biên bản thành lập nhóm soạn bằng LaTeX trên Overleaf qua Google Meet.'
        },
        {
          src: 'assets/images/team-group-meet.png',
          caption: 'Đầy đủ 5 thành viên Nhóm 02 – Cay 5 môn họp trực tuyến rà soát tiến độ mô hình 3D, Website và Video Animation (Buổi họp lần 5).'
        },
        {
          src: 'assets/images/meeting-session-2.png',
          caption: 'Khoảnh khắc trao đổi sôi nổi và phân công công việc trong phiên họp tối trên Google Meet.'
        }
      ],
      videos: []
    }
  ],

  /* Team Charter, Working Rules, Communication Plan & 7 Real Signed Meeting Minutes PDFs */
  governance: {
    foundingPhoto: 'assets/images/meeting-session-1.png',
    foundingCaption:
      'Ảnh chụp buổi họp thông qua Biên bản thành lập nhóm (gồm 4 mục: Thông tin nhóm, Các nguyên tắc làm việc, Kế hoạch trao đổi và Quy tắc thưởng – phạt) soạn thảo bằng LaTeX trên Overleaf.',

    charter: [
      {
        num: 'Mục I',
        title: 'Thông tin nhóm & Cơ cấu tổ chức',
        items: [
          'Nhóm 02 – Cay 5 môn (Lớp 26C10, môn Kỹ năng mềm – Thực hành, Khoa CNTT, ĐH Khoa học Tự nhiên – ĐHQG-HCM).',
          'Cơ cấu điều hành thống nhất: 01 Trưởng nhóm (Hoàng Nguyễn Phú Minh – 26127283), 01 Thư ký (Nguyễn Phước Bảo – 26127048) và 03 Thành viên (Huỳnh Thị Thanh Vân, Nguyễn Tuấn Anh, Nguyễn Văn Trọng Tín).'
        ]
      },
      {
        num: 'Mục II',
        title: 'Các nguyên tắc làm việc của nhóm',
        items: [
          'Những điều thành viên phải làm: Tham gia họp đúng giờ, hoàn thành đúng hạn công việc được giao và chủ động cập nhật tiến độ cho nhóm.',
          'Những điều thành viên không được làm: Trễ deadline không báo trước, thiếu tôn trọng góp ý của đồng đội hoặc tự ý thay đổi hạng mục chung khi chưa thống nhất.',
          'Những điều khuyến khích: Chủ động đề xuất ý tưởng mới, hỗ trợ kiểm tra chéo (peer review) cho các thành viên khác trước mỗi mốc nộp.'
        ]
      },
      {
        num: 'Mục III',
        title: 'Kế hoạch trao đổi & Họp định kỳ',
        items: [
          'Duy trì họp trực tuyến cố định vào cuối tuần qua Google Meet (21h30–22h30) để đánh giá kết quả kỳ họp trước và phân công giai đoạn tiếp theo.',
          'Mọi buổi họp đều được Thư ký lập Biên bản họp nhóm chính thức (file PDF có chữ ký Trưởng nhóm và Thư ký) và lưu tập trung trên Google Drive.'
        ]
      },
      {
        num: 'Mục IV',
        title: 'Quy tắc thưởng và phạt minh bạch',
        items: [
          'Quy tắc thưởng: Ghi nhận đánh giá "Tốt" / "Hoàn thành trước thời hạn" trực tiếp vào bảng đánh giá biên bản họp tuần và điểm đánh giá chéo cuối kỳ.',
          'Quy tắc phạt: Nhắc nhở riêng khi trễ hạn lần đầu; yêu cầu chỉnh sửa/bổ sung nếu sản phẩm chưa đạt yêu cầu (như tinh thần tự đánh giá thẳng thắn ở Biên bản lần 2 & 4); tái phạm nhiều lần sẽ biểu quyết điều chỉnh mức độ đóng góp.'
        ]
      }
    ],

    rules: [
      {
        title: 'Đánh giá chéo công việc mỗi tuần',
        desc: 'Đầu mỗi buổi họp tuần đều có bảng nghiệm thu kết quả kỳ trước (Đã hoàn thành / Chưa hoàn thành & nhận xét Tốt / Cần chỉnh sửa) đảm bảo mọi vấn đề được xử lý ngay.'
      },
      {
        title: 'Kỷ luật Deadline & Gantt Chart',
        desc: 'Toàn bộ tiến độ từ Sitemap, 3D Blender, Animation, Website đến Báo cáo đều bám sát Gantt Chart và đặt hạn nội bộ trước mốc nộp trên lớp.'
      },
      {
        title: 'Tiêu chuẩn chất lượng đầu ra',
        desc: 'Bất kỳ hạng mục nào chưa đạt thẩm mỹ hoặc chưa đúng yêu cầu (như bản Mindmap/Sitemap đợt đầu) đều được cả nhóm thẳng thắn góp ý làm lại đến khi hoàn thiện.'
      },
      {
        title: 'Văn hóa tôn trọng & Đồng thuận',
        desc: 'Mọi biên bản họp đều ghi nhận sự thống nhất của 5/5 thành viên và có đầy đủ chữ ký xác nhận của Trưởng nhóm và Thư ký cuộc họp.'
      }
    ],

    communication: [
      {
        channel: 'Zalo / Messenger',
        purpose: 'Trao đổi nhanh hàng ngày, nhắc mốc deadline, cập nhật trạng thái công việc giữa tuần.',
        sla: 'Phản hồi sớm trong ngày; xác nhận đã đọc bằng reaction hoặc tin nhắn ngắn.'
      },
      {
        channel: 'Google Meet',
        purpose: 'Kênh họp nhóm trực tuyến chính thức (đã tổ chức đều đặn 7 buổi từ 21/10 đến 29/11/2026).',
        sla: 'Họp cố định tối cuối tuần (21h30–22h30); tham dự đầy đủ 5/5 thành viên.'
      },
      {
        channel: 'Google Drive & Overleaf',
        purpose: 'Lưu trữ 7 biên bản họp PDF, tài liệu LaTeX Biên bản thành lập nhóm, file 3D Blender, Poster và hình ảnh/video.',
        sla: 'Cập nhật ngay sau mỗi buổi họp và trước thời hạn phân công.'
      },
      {
        channel: 'GitHub Repository',
        purpose: 'Lưu trữ mã nguồn Website CHRONO CUBE và triển khai công khai qua GitHub Pages.',
        sla: 'Cập nhật theo từng mốc kiểm thử và đồng bộ ngay sau khi cả nhóm nghiệm thu.'
      }
    ],

    /* 7 Official Signed Meeting Minutes PDFs */
    meetingMinutes: [
      {
        id: 1,
        title: 'Biên bản họp nhóm lần 1',
        date: '21/10/2026',
        time: '22h30 – 23h59',
        place: 'Google Meet (5/5 thành viên)',
        goal: 'Chỉnh sửa Biên bản thành lập nhóm theo góp ý giảng viên và khởi thảo ý tưởng Mindmap sản phẩm ban đầu.',
        highlights: 'Thống nhất làm lại Biên bản thành lập nhóm, phân công thiết kế Mindmap và chuẩn bị kịch bản thuyết trình.',
        pdf: 'assets/docs/bien-ban-hop-lan-1.pdf'
      },
      {
        id: 2,
        title: 'Biên bản họp nhóm lần 2',
        date: '24/10/2026',
        time: '22h30 – 23h59',
        place: 'Google Meet (5/5 thành viên)',
        goal: 'Thống nhất lại đề tài sản phẩm — chính thức khai sinh ý tưởng CHRONO CUBE.',
        highlights: 'Chốt 3 vấn đề (Trì hoãn, Mất tập trung, Burnout) và đồng hồ tích hợp đa phương pháp (Pomodoro, 52/17, Timeboxing, Ultradian, Marathon, Flowtime).',
        pdf: 'assets/docs/bien-ban-hop-lan-2.pdf'
      },
      {
        id: 3,
        title: 'Biên bản họp nhóm lần 3',
        date: '01/11/2026',
        time: '21h30 – 22h30',
        place: 'Google Meet (5/5 thành viên)',
        goal: 'Chốt thiết kế kỹ thuật 6 mặt E-ink + viền LED, kế hoạch truyền thông (Web – Poster – Video) và hậu cần quay.',
        highlights: 'Phân công phác thảo Sitemap Website, bộ nhãn giao diện 6 mặt, phân tích 5 phương pháp và danh sách bối cảnh quay.',
        pdf: 'assets/docs/bien-ban-hop-lan-3.pdf'
      },
      {
        id: 4,
        title: 'Biên bản họp nhóm lần 4',
        date: '08/11/2026',
        time: '21h30 – 22h30',
        place: 'Google Meet (5/5 thành viên)',
        goal: 'Chốt mô phỏng sản phẩm bằng file 3D (hướng in 3D), rà soát Sitemap mới và 2 phương án làm Video.',
        highlights: 'Phân công dựng mô hình 3D & Poster (Thanh Vân, Trọng Tín), làm lại Sitemap & lập trình Website (Phú Minh, Tuấn Anh), viết kịch bản Video & Animation (Phước Bảo).',
        pdf: 'assets/docs/bien-ban-hop-lan-4.pdf'
      },
      {
        id: 5,
        title: 'Biên bản họp nhóm lần 5',
        date: '15/11/2026',
        time: '21h30 – 22h30',
        place: 'Google Meet (5/5 thành viên)',
        goal: 'Nghiệm thu hoàn thành mô hình 3D, chốt phương án Video Animation vẽ tay và kiểm tra Gantt Chart.',
        highlights: 'Chính thức chọn làm Video dạng Animation vẽ tay; phân công lên màu mô hình 3D, vẽ Animation và tiếp tục phát triển Website.',
        pdf: 'assets/docs/bien-ban-hop-lan-5.pdf'
      },
      {
        id: 6,
        title: 'Biên bản họp nhóm lần 6',
        date: '22/11/2026',
        time: '21h30 – 22h30',
        place: 'Google Meet (5/5 thành viên)',
        goal: 'Nghiệm thu lên màu mô hình 3D chính thức, rà soát Website kịp mốc 23/11 và triển khai dựng/lồng tiếng Video.',
        highlights: 'Chốt bản mô hình 3D hoàn chỉnh; phân công kiểm thử Website, hoàn thiện vẽ Animation, dựng/edit video & ghép âm thanh, lồng tiếng.',
        pdf: 'assets/docs/bien-ban-hop-lan-6.pdf'
      },
      {
        id: 7,
        title: 'Biên bản họp nhóm lần 7',
        date: '29/11/2026',
        time: '21h30 – 22h30',
        place: 'Google Meet (5/5 thành viên)',
        goal: 'Nghiệm thu toàn bộ sản phẩm (Website, Animation, Video lồng tiếng) và phân công hoàn thiện cuốn Báo cáo đồ án.',
        highlights: 'Đánh giá "Tốt" 5/5 đầu việc; chốt khung sườn báo cáo và phân chia viết chi tiết từng chương cùng định dạng & soát chính tả hạn 05/12/2026.',
        pdf: 'assets/docs/bien-ban-hop-lan-7.pdf'
      }
    ]
  }
};
