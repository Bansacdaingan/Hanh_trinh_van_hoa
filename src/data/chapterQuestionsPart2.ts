import type { GameQuestion } from '../types/cultural';

export const CHAPTER_QUESTIONS_PART_2: GameQuestion[] = [
  // =========================================================
  // CHƯƠNG 5: BA NA (Phường Kon Tum – Xã Đăk Rve) - 10 CÂU HỎI NHẬN BIẾT
  // =========================================================
  {
    id: 'q-bn-1',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn sinh sống Ba Na',
    prompt: 'Ở Tây Quảng Ngãi, người Ba Na sống đông dọc sông nào?',
    options: [
      'Sông Đăk Bla',
      'Sông Trà Bồng',
      'Sông Pô Kô',
      'Sông Trà Khúc'
    ],
    correctIndex: 0,
    explanation:
      'Người Ba Na sống lâu đời dọc sông Đăk Bla (Phường Kon Tum – Xã Đăk Rve, Tây Quảng Ngãi) cùng tỉnh Gia Lai và phía Đông Đắk Lắk.',
    sourceCitation: 'Địa chí dân tộc học người Ba Na vùng Đăk Bla',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-bn-2',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Lễ hội đặc trưng Ba Na',
    prompt: 'Lễ đâm trâu của người Ba Na gọi là gì?',
    options: [
      'Lễ Koh Kpo',
      'Lễ Mừng lúa mới',
      'Lễ Pơ-thi (bỏ mả)',
      'Lễ cúng giọt nước'
    ],
    correctIndex: 0,
    explanation: 'Koh Kpo (lễ đâm trâu) là đại lễ tạ ơn thần linh nổi tiếng trong đời sống người Ba Na.',
    sourceCitation: 'Hệ thống lễ hội truyền thống dân tộc Ba Na',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-bn-3',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Nghi lễ nông nghiệp Ba Na',
    prompt: 'Người Ba Na cúng thần lúa để cầu điều gì?',
    options: [
      'Mùa màng bội thu',
      'Cầu cho đàn gia súc sinh sôi khỏe mạnh',
      'Cầu cho thợ rèn đúc được nhiều giáo mác',
      'Cầu cho chuyến đi săn thuận lợi'
    ],
    correctIndex: 0,
    explanation: 'Các lễ phát rẫy, trỉa hạt, lúa trổ đòng và mừng cơm mới đều cầu cho hạt lúa đầy kho.',
    sourceCitation: 'Tập quán nông nghiệp và nghi lễ cây lúa Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-bn-4',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'hieu-biet',
    type: 'architecture',
    typeLabel: 'Kiến trúc nhà rông Ba Na',
    prompt: 'Mái nhà rông Ba Na có hình dáng gì?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'ba-na',
      caption: 'Sơ đồ nhà rông Ba Na mái dốc đứng cao vút hình lưỡi rìu.'
    },
    options: [
      'Hình lưỡi rìu',
      'Hình mai rùa',
      'Mái bằng thấp trải dài',
      'Mái vách dốc hình thuyền'
    ],
    correctIndex: 0,
    explanation: 'Nhà rông Ba Na nổi tiếng với mái lưỡi rìu cao 14–18 m ghép bằng mộng gỗ và dây mây.',
    sourceCitation: 'Di sản kiến trúc nhà rông Ba Na lưu vực Đăk Bla',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-bn-5',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'con-dan',
    type: 'wedding',
    typeLabel: 'Phong tục cưới hỏi Ba Na',
    prompt: 'Sau khi cưới, vợ chồng người Ba Na thường ở đâu?',
    options: [
      'Luân phiên hai bên nhà',
      'Chỉ ở vĩnh viễn nhà chồng',
      'Chỉ ở vĩnh viễn nhà vợ',
      'Dựng chòi sống biệt lập trong rừng'
    ],
    correctIndex: 0,
    explanation: 'Người Ba Na theo chế độ song hệ, tôn trọng hai bên nên đôi trẻ thường ở luân phiên trước khi ở riêng.',
    sourceCitation: 'Phong tục hôn nhân song hệ của người Ba Na',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-bn-6',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'con-dan',
    type: 'pattern',
    typeLabel: 'Trang phục nam Ba Na',
    prompt: 'Đàn ông Ba Na thường đóng loại khố nào?',
    options: [
      'Khố chữ T',
      'Khố dài quấn buông chân',
      'Quần chàm dệt ống rộng',
      'Váy hoa văn quấn tầng'
    ],
    correctIndex: 0,
    explanation: 'Trang phục nam Ba Na gồm áo chui đầu cổ xẻ cộc tay, khố chữ T và khăn quấn kiểu đầu rìu.',
    sourceCitation: 'Tư liệu trang phục truyền thống dân tộc Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-bn-7',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'con-dan',
    type: 'pattern',
    typeLabel: 'Trang phục nữ Ba Na',
    prompt: 'Váy truyền thống phụ nữ Ba Na có màu nền gì?',
    options: [
      'Màu đen',
      'Màu trắng bông mộc',
      'Màu đỏ tươi trơn',
      'Màu vàng đất vỏ cây'
    ],
    correctIndex: 0,
    explanation: 'Phụ nữ Ba Na mặc áo chui đầu không xẻ cổ cùng váy quấn nền đen có các dải hoa văn ngang.',
    sourceCitation: 'Nghiên cứu trang phục nữ dân tộc Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-bn-8',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'bac-thay',
    type: 'history',
    typeLabel: 'Tang ma & Nhà mồ Ba Na',
    prompt: 'Lễ bỏ mả của người Ba Na có ý nghĩa gì?',
    options: [
      'Tiễn người mất, dứt tang',
      'Cầu mùa màng bội thu cho mùa rẫy',
      'Lễ kết nghĩa anh em giữa các buôn làng',
      'Lễ khánh thành nhà rông mới'
    ],
    correctIndex: 0,
    explanation: 'Sau lễ bỏ mả (Pơ-thi), gia đình Ba Na chính thức tiễn linh hồn người khuất về với tổ tiên và dứt tang.',
    sourceCitation: 'Tín ngưỡng tang ma và kiến trúc nhà mồ Ba Na',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-bn-9',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Vòng múa Xoang Ba Na',
    prompt: 'Khi vào vòng múa Xoang người Ba Na, ta nên làm gì?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'ba-na',
      caption: 'Hoa văn mặt trời 8 cánh, răng cưa và sắc chàm thổ cẩm Ba Na.'
    },
    options: [
      'Nắm tay múa theo chiêng',
      'Tách riêng một góc nhảy tự do',
      'Đi ngược lại chiều di chuyển của vòng Xoang',
      'Chen ngang hàng nghệ nhân đánh chiêng đi trước'
    ],
    correctIndex: 0,
    explanation: 'Bước chân đều nhịp và thái độ vui vẻ, tôn trọng người dẫn vòng thể hiện tinh thần đoàn kết.',
    sourceCitation: 'Di sản cồng chiêng và điệu múa Xoang Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-bn-10',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Nhạc cụ đặc trưng Ba Na',
    prompt: 'Nhạc cụ tre nứa nổi tiếng của người Ba Na là đàn gì?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'ba-na',
      caption: 'Âm thanh đàn T’rưng và dàn cồng chiêng đặc trưng của dân tộc Ba Na.'
    },
    options: [
      'Đàn T’rưng',
      'Đàn Goong',
      'Đàn K’lông pút',
      'Đàn Bro'
    ],
    correctIndex: 0,
    explanation: 'Đàn T’rưng làm từ các ống tre nứa gõ vang tiếng suối reo là nhạc cụ tiêu biểu của người Ba Na.',
    sourceCitation: 'Kiến trúc cổ truyền và xã hội Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },

  // =========================================================
  // CHƯƠNG 6: RƠ MĂM (Xã Sa Thầy – Xã Mô Rai) - 10 CÂU HỎI NHẬN BIẾT
  // =========================================================
  {
    id: 'q-rm-1',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn cư trú Rơ Măm',
    prompt: 'Người Rơ Măm sống tập trung chủ yếu ở làng nào?',
    options: [
      'Làng Le, xã Mô Rai',
      'Làng Đăk Mế, xã Bờ Y',
      'Làng Kon Klor, phường Kon Tum',
      'Làng Vi Rơ Ngheo, xã Đăk Tăng'
    ],
    correctIndex: 0,
    explanation:
      'Người Rơ Măm tập trung tại làng Le, xã Mô Rai, tỉnh Quảng Ngãi (vùng huyện Sa Thầy, tỉnh Kon Tum cũ).',
    sourceCitation: 'Hồ sơ bảo tồn văn hóa dân tộc Rơ Măm tại Làng Le, Xã Mô Rai',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-rm-2',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Quy mô dân số Rơ Măm',
    prompt: 'Theo Tổng điều tra năm 2019, Việt Nam có bao nhiêu người Rơ Măm?',
    options: [
      '639 người',
      '525 người',
      '850 người',
      '1.460 người'
    ],
    correctIndex: 0,
    explanation: 'Năm 2019 cả nước chỉ có 639 người Rơ Măm, thuộc nhóm dân tộc rất ít người cần bảo tồn.',
    sourceCitation: 'Tổng điều tra dân số và nhà ở Việt Nam năm 2019',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-rm-3',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Ngữ chi ngôn ngữ Rơ Măm',
    prompt: 'Tiếng Rơ Măm thuộc ngữ tộc nào?',
    options: [
      'Môn – Khơ Me (Nam Á)',
      'Nam Đảo',
      'Tày – Thái',
      'H’Mông – Dao'
    ],
    correctIndex: 0,
    explanation: 'Tiếng Rơ Măm thuộc ngữ chi Bahnaric, ngữ tộc Môn – Khơ Me (ngữ hệ Nam Á).',
    sourceCitation: 'Ngôn ngữ học dân tộc Rơ Măm',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-rm-4',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Lễ Mở cửa kho lúa',
    prompt: 'Lễ hội lớn nhất trong năm của người Rơ Măm là lễ gì?',
    options: [
      'Lễ Mở cửa kho lúa',
      'Lễ Đâm trâu tạ ơn (Koh Kpo)',
      'Lễ Cúng bến nước buôn làng',
      'Lễ Bỏ mả (Pơ-thi)'
    ],
    correctIndex: 0,
    explanation: 'Trong Lễ Mở cửa kho lúa, người Rơ Măm cài cành lá xanh, trứng gà và ghè rượu lên cửa kho để cầu mùa.',
    sourceCitation: 'Nghi lễ Mở kho lúa tại Làng Le, Xã Mô Rai',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-rm-5',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'con-dan',
    type: 'festival',
    typeLabel: 'Nghi lễ nông nghiệp Rơ Măm',
    prompt: 'Người Rơ Măm cúng thần lúa vào lúc nào?',
    options: [
      'Khi trỉa giống, lúa đòng và trước thu hoạch',
      'Chỉ cúng một lần sau khi gùi lúa vào kho',
      'Chỉ cúng vào đầu mùa khô trước khi phát rẫy',
      'Chỉ cúng trong dịp làm lễ bỏ mả của làng'
    ],
    correctIndex: 0,
    explanation: 'Lễ cúng thần lúa gắn với 3 mốc: trỉa giống, lúa lên đòng và trước ngày tuốt lúa.',
    sourceCitation: 'Tập quán canh tác và cúng thần lúa người Rơ Măm',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-rm-6',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'con-dan',
    type: 'wedding',
    typeLabel: 'Cưới hỏi & Cư trú Rơ Măm',
    prompt: 'Sau khi cưới, đôi trẻ Rơ Măm thường sống ở nhà vợ khoảng bao lâu?',
    options: [
      'Khoảng 4–5 năm',
      'Khoảng 1–2 tháng rồi về hẳn nhà chồng',
      'Bắt buộc ra ở riêng ngay đêm cưới',
      'Ở nhà vợ trọn đời không về nhà chồng'
    ],
    correctIndex: 0,
    explanation: 'Sau lễ cưới, đôi trẻ sống bên nhà vợ 4–5 năm rồi chuyển về nhà chồng hoặc ở luân phiên.',
    sourceCitation: 'Phong tục hôn nhân dân tộc Rơ Măm',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-rm-7',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Kiến trúc làng & Nhà sàn Rơ Măm',
    prompt: 'Cửa chính nhà sàn Rơ Măm ở Làng Le hướng về đâu?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'ro-mam',
      caption: 'Nhà sàn dài hai cầu thang và nhà rông trung tâm tại Làng Le.'
    },
    options: [
      'Hướng vào sân chung quanh nhà rông',
      'Quay lưng lại với nhà rông',
      'Hướng đón dòng chảy của suối Le',
      'Dựng tách biệt sâu trong rừng già'
    ],
    correctIndex: 0,
    explanation: 'Các nhà sàn dài xếp quây quanh nhà rông và mở cửa chính vào sân chung giữa làng.',
    sourceCitation: 'Kiến trúc cư trú truyền thống của người Rơ Măm',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-rm-8',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'bac-thay',
    type: 'history',
    typeLabel: 'Tang ma & Nghĩa địa Rơ Măm',
    prompt: 'Nghĩa địa truyền thống của người Rơ Măm đặt ở hướng nào của làng?',
    options: [
      'Phía Tây làng',
      'Phía Đông làng',
      'Phía Bắc ven suối',
      'Phía Nam sườn đồi'
    ],
    correctIndex: 0,
    explanation: 'Người Rơ Măm đặt nghĩa địa ở phía Tây làng; lễ bỏ mả có 2 người đeo mặt nạ nhảy múa rồi treo lại trên nhà mồ.',
    sourceCitation: 'Nghi lễ tang ma và bỏ mả cổ truyền dân tộc Rơ Măm',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-rm-9',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Sắc trắng mộc thổ cẩm Rơ Măm',
    prompt: 'Màu nền đặc trưng của thổ cẩm người Rơ Măm là màu nào?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'ro-mam',
      caption: 'Thổ cẩm màu trắng bông mộc tự nhiên viền đỏ – đen của người Rơ Măm.'
    },
    options: [
      'Trắng bông mộc điểm viền đỏ – đen',
      'Đen tuyền phủ kín điểm chỉ vàng',
      'Đỏ sẫm nhuộm vỏ rễ cây rừng',
      'Nâu đất mộc không dệt hoa văn'
    ],
    correctIndex: 0,
    explanation: 'Người Rơ Măm giữ sắc trắng mộc tự nhiên của sợi bông, điểm dải viền đỏ – đen giản dị.',
    sourceCitation: 'Bảo tồn nghề dệt vải bông mộc Làng Le – Dân tộc Rơ Măm',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-rm-10',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tập tục xưa và nay Rơ Măm',
    prompt: 'Tục cưa răng của người Rơ Măm thời xưa hiện nay ra sao?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'ro-mam',
      caption: 'Âm thanh chiêng đồng và trống da trâu Làng Le của người Rơ Măm.'
    },
    options: [
      'Đã được bỏ để bảo vệ sức khỏe',
      'Vẫn bắt buộc với mọi thanh niên',
      'Chỉ còn thực hiện tượng trưng trong đại lễ',
      'Chỉ áp dụng với người giữ chức già làng'
    ],
    correctIndex: 0,
    explanation: 'Xưa kia cưa răng là dấu mốc trưởng thành; ngày nay đồng bào đã tự giác bỏ tục này để giữ sức khỏe.',
    sourceCitation: 'Khảo cứu biến đổi văn hóa xã hội dân tộc Rơ Măm',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },

  // =========================================================
  // CHƯƠNG 7: GIA RAI (Xã Ia Tơi – Xã Sa Thầy) - 10 CÂU HỎI NHẬN BIẾT
  // =========================================================
  {
    id: 'q-jr-1',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn cư trú Gia Rai',
    prompt: 'Người Gia Rai sống tập trung đông nhất ở tỉnh nào?',
    options: [
      'Tỉnh Gia Lai (và vùng Xã Ia Tơi – Xã Sa Thầy)',
      'Tỉnh Đắk Lắk và Lâm Đồng',
      'Tỉnh Kon Tum và Quảng Ngãi',
      'Tỉnh Đắk Nông và Bình Phước'
    ],
    correctIndex: 0,
    explanation:
      'Người Gia Rai đông nhất ở tỉnh Gia Lai, một phần ở Xã Ia Tơi – Xã Sa Thầy (Tây Quảng Ngãi; Kon Tum cũ) và phía Bắc Đắk Lắk.',
    sourceCitation: 'Địa chí dân tộc Gia Rai Tây Nguyên',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-jr-2',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Chế độ mẫu hệ Gia Rai',
    prompt: 'Trong gia đình mẫu hệ Gia Rai, con cái mang họ ai?',
    options: [
      'Họ mẹ',
      'Họ cha',
      'Họ già làng',
      'Họ ông nội'
    ],
    correctIndex: 0,
    explanation: 'Người Gia Rai theo chế độ mẫu hệ: con cái mang họ mẹ và phụ nữ giữ vai trò chủ gia đình.',
    sourceCitation: 'Nghiên cứu xã hội mẫu hệ dân tộc Gia Rai',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-jr-3',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Lễ hội truyền thống Gia Rai',
    prompt: 'Từ "Yang" trong lễ hội của người Gia Rai nghĩa là gì?',
    options: [
      'Thần linh',
      'Tổ tiên dòng họ',
      'Chủ buôn (già làng)',
      'Cây nêu thiêng'
    ],
    correctIndex: 0,
    explanation: 'Các lễ mừng lúa mới, đâm trâu của người Gia Rai đều hướng đến tạ ơn thần linh (Yang).',
    sourceCitation: 'Lễ hội cổ truyền của dân tộc Gia Rai',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-jr-4',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Nghi lễ nông nghiệp Gia Rai',
    prompt: 'Người Gia Rai cúng Thần Lúa (Yang Padai) để cầu gì?',
    options: [
      'Hạt lúa tốt tươi, mùa màng bội thu',
      'Bảo vệ nguồn nước và bến nước đầu buôn',
      'Cầu bình an cho đàn trâu bò và voi thuần dưỡng',
      'Cầu may mắn trước mỗi chuyến săn thú rừng'
    ],
    correctIndex: 0,
    explanation: 'Người Gia Rai tin cây lúa có linh hồn nên cúng Thần Lúa từ lúc tra hạt đến lúc gặt về kho.',
    sourceCitation: 'Nghi lễ nông nghiệp truyền thống Gia Rai',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-jr-5',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'con-dan',
    type: 'wedding',
    typeLabel: 'Phong tục cưới hỏi Gia Rai',
    prompt: 'Trong tục cưới người Gia Rai, nhà nào chủ động đi hỏi?',
    options: [
      'Nhà gái đi hỏi chồng',
      'Nhà trai đi hỏi vợ',
      'Do già làng chỉ định ghép đôi',
      'Đôi bên nhờ chủ tế làm mai mối cân bằng'
    ],
    correctIndex: 0,
    explanation: 'Do theo chế độ mẫu hệ, nhà gái Gia Rai chủ động đi hỏi chồng và đón chú rể về nhà vợ.',
    sourceCitation: 'Tập quán hôn nhân mẫu hệ Gia Rai',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-jr-6',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Nhà sàn dài Gia Rai',
    prompt: 'Khi nào nhà sàn dài của người Gia Rai được nối thêm gian mới?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'gia-rai',
      caption: 'Kiến trúc nhà dài mẫu hệ nối gian của người Gia Rai.'
    },
    options: [
      'Khi con gái lấy chồng',
      'Khi kho thóc cũ đã chứa đầy ắp',
      'Khi buôn làng tổ chức lễ hội mừng lúa mới',
      'Khi có người trong gia đình làm già làng'
    ],
    correctIndex: 0,
    explanation: 'Theo chế độ mẫu hệ, mỗi khi con gái lập gia đình, ngôi nhà sàn dài lại được nối thêm một gian mới.',
    sourceCitation: 'Kiến trúc truyền thống dân tộc Gia Rai',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-jr-7',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'con-dan',
    type: 'pattern',
    typeLabel: 'Trang phục 5 màu Gia Rai',
    prompt: 'Trang phục truyền thống người Gia Rai phối hợp mấy màu chủ đạo?',
    options: [
      '5 màu (đen, đỏ, vàng, xanh, trắng)',
      'Chỉ 1 màu trắng bông mộc',
      'Chỉ 2 màu nâu và chàm trơn',
      'Chỉ 3 màu đen, trắng, đỏ'
    ],
    correctIndex: 0,
    explanation: 'Thổ cẩm Gia Rai nổi bật với 5 màu đen, đỏ, vàng, xanh, trắng trên áo tay dài và váy quấn.',
    sourceCitation: 'Tư liệu trang phục truyền thống dân tộc Gia Rai',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-jr-8',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'bac-thay',
    type: 'history',
    typeLabel: 'Tang ma & Lễ bỏ mả Gia Rai',
    prompt: 'Lễ bỏ mả Pơ-thi của người Gia Rai gắn với công trình nào?',
    options: [
      'Nhà mồ và tượng gỗ',
      'Cây nêu thiêng trước sân nhà rông',
      'Bến nước thiêng của buôn làng',
      'Kho thóc kiên cố dựng đầu làng'
    ],
    correctIndex: 0,
    explanation: 'Lễ Pơ-thi diễn ra quanh nhà mồ và tượng gỗ để tiễn người khuất về với tổ tiên, kết thúc tang chế.',
    sourceCitation: 'Tín ngưỡng tang ma và lễ Pơ-thi của người Gia Rai',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-jr-9',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Khố nam Gia Rai',
    prompt: 'Khố nam truyền thống của người Gia Rai dài khoảng bao nhiêu?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'gia-rai',
      caption: 'Hoa văn thổ cẩm bậc thang kỷ hà và tông đỏ – đen truyền thống Gia Rai.'
    },
    options: [
      'Dài hơn 6 m',
      'Dài khoảng 3 đến 4 m',
      'Dài khoảng 1,5 đến 2 m',
      'Dài dưới 1 m'
    ],
    correctIndex: 0,
    explanation: 'Khố nam Gia Rai dài hơn 6 m hoa văn đỏ – đen, được quấn gọn nhiều vòng quanh hông và thả tà trước sau.',
    sourceCitation: 'Nghiên cứu trang phục và văn hóa mặc dân tộc Gia Rai',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-jr-10',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Ứng xử với cồng chiêng Gia Rai',
    prompt: 'Thấy dàn cồng chiêng treo trong nhà dài Gia Rai, ta nên làm gì?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'gia-rai',
      caption: 'Âm hưởng cồng chiêng và đàn Goong truyền thống của người Gia Rai.'
    },
    options: [
      'Chỉ quan sát, không tự ý gõ nghịch',
      'Tự ý nhấc dùi gõ thử âm vang',
      'Đổi chỗ treo các chiêng trong bộ',
      'Tháo chiêng mang ra sân ngoài chụp ảnh'
    ],
    correctIndex: 0,
    explanation: 'Cồng chiêng là vật thiêng, chỉ diễn tấu trong dịp lễ trang trọng dưới sự cho phép của gia đình hoặc nghệ nhân.',
    sourceCitation: 'Không gian văn hóa Cồng chiêng Tây Nguyên – UNESCO',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  }
];
