import type { GameQuestion } from '../types/cultural';

export const CHAPTER_QUESTIONS_PART_1: GameQuestion[] = [
  // =========================================================
  // CHƯƠNG 1: GIẺ TRIÊNG (Xã Đăk Pek) - 10 CÂU HỎI
  // =========================================================
  {
    id: 'q-gt-1',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn & 4 nhóm địa phương',
    prompt:
      'Đồng bào Giẻ Triêng sinh sống tập trung chủ yếu ở vùng núi cao phía Bắc Tây Nguyên – Tây Quảng Ngãi và gồm 4 nhóm địa phương nào?',
    options: [
      'Gié (Giẻ), Triêng, Ve, Bnoong',
      'A-ráp, Hơ-drung, Mthur, Chor',
      'Rơ Ngao, Tơ-lô, Giơ-lơng, Krem',
      'Xơ Teng, Tơ-đrá, Mơ-nâm, Hà Lăng'
    ],
    correctIndex: 0,
    explanation:
      'Cộng đồng Giẻ Triêng cư trú tập trung tại vùng Xã Đăk Pek – Ngọc Hồi (Tây Quảng Ngãi) và miền núi Nam Giang, Phước Sơn (Quảng Nam cũ), gồm 4 nhóm địa phương là Gié (Giẻ), Triêng, Ve và Bnoong.',
    sourceCitation: 'Tư liệu dân tộc học Giẻ Triêng vùng Xã Đăk Pek – Ngọc Linh',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-gt-2',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Ngôn ngữ & Không gian Ngọc Linh',
    prompt:
      'Ngôn ngữ của dân tộc Giẻ Triêng thuộc nhóm ngôn ngữ nào trong không gian văn hóa quanh quần sơn Ngọc Linh?',
    options: [
      'Nhóm Môn – Khơ Me (ngữ hệ Nam Á)',
      'Nhóm Malayo – Polynesian (ngữ hệ Nam Đảo)',
      'Nhóm Tày – Thái (ngữ hệ Thái – Ka Đai)',
      'Nhóm H’Mông – Dao'
    ],
    correctIndex: 0,
    explanation:
      'Người Giẻ Triêng nói tiếng thuộc nhóm Môn – Khơ Me (ngữ hệ Nam Á), có quan hệ gần gũi về lịch sử và văn hóa với các cư dân bản địa quanh khối núi Ngọc Linh.',
    sourceCitation: 'Ngôn ngữ học các dân tộc Trường Sơn – Tây Nguyên',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-gt-3',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Nghi lễ nông nghiệp & Cha Kchah',
    prompt:
      'Chuỗi nghi lễ nông nghiệp gắn với nương rẫy, tỉa lúa và lễ mừng lúa mới (Cha Kchah) của người Giẻ Triêng nhằm thể hiện điều gì?',
    options: [
      'Cảm tạ thần linh đã ban mùa màng no đủ, cầu sức khỏe và làm mới ngọn lửa cộng đồng cho năm sản xuất tiếp theo',
      'Kỷ niệm ngày chấm dứt hoàn toàn việc trồng trọt trên nương rẫy',
      'Chỉ dành riêng cho các gia đình làm nghề rèn tổ chức tại nhà',
      'Cầu may mắn cho nghề buôn bán đường sông vùng hạ lưu'
    ],
    correctIndex: 0,
    explanation:
      'Từ khâu phát rẫy, trỉa hạt đến lúc thu hoạch, người Giẻ Triêng tổ chức cúng thần linh cầu mùa thuận hòa; đặc biệt lễ mừng lúa mới và ăn than mới (Cha Kchah) là dịp rước lửa thiêng và chung vui của cả làng.',
    sourceCitation: 'Di sản lễ hội truyền thống Giẻ Triêng vùng Xã Đăk Pek',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-gt-4',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Giọt nước & Nghi lễ cộng đồng',
    prompt:
      'Người Giẻ Triêng gắn bó mật thiết với "giọt nước" (máng nước) đầu nguồn qua nghi lễ cộng đồng nào?',
    options: [
      'Lễ cúng giọt nước nhằm tạ ơn thần nước, bảo vệ rừng đầu nguồn và cầu nguồn nước sạch dồi dào cho cả buôn làng',
      'Lễ ngăn dòng suối để giữ nước riêng cho một gia đình',
      'Nghi thức thả đèn hoa đăng dọc bờ biển vào rằm tháng Bảy',
      'Cuộc thi bơi lội trên hồ thủy điện lớn nhất vùng'
    ],
    correctIndex: 0,
    explanation:
      'Giọt nước dẫn qua ống lồ ô từ khe núi về làng là mạch sống của buôn làng Giẻ Triêng, vì vậy cộng đồng tổ chức lễ cúng giọt nước trang trọng để nhắc nhở nhau giữ gìn rừng thiêng và nguồn nước chung.',
    sourceCitation: 'Phong tục bảo vệ nguồn nước của người Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-gt-5',
    localityId: 'dak-pek',
    difficultyTier: 'con-dan',
    type: 'scenario',
    typeLabel: 'Tục củi hứa hôn',
    prompt:
      'Trong phong tục "củi hứa hôn" (củi tình yêu) của người Giẻ Triêng, người phụ nữ chuẩn bị của hồi môn về nhà chồng như thế nào?',
    options: [
      'Chọn gỗ dẻ, thông đỏ (nay dùng thêm bời lời), cắt đều dài khoảng 80 cm và xếp trên 100 bó',
      'Chọn gỗ mục ngâm suối, cắt dài 2 m và bó thành đúng 10 bó nhỏ',
      'Chỉ dùng thân tre nứa khô ghép thành 30 bó đặt trước cửa nhà rông',
      'Thu gom củi tạp từ nương cũ, không quy định chiều dài hay số lượng'
    ],
    correctIndex: 0,
    explanation:
      'Thiếu nữ Giẻ Triêng tự tay vào rừng chọn loại gỗ tốt như dẻ, thông đỏ (ngày nay dùng thêm gỗ bời lời), chẻ và cắt đều dài khoảng 80 cm, xếp thành hơn 100 bó ngay ngắn làm lễ vật về nhà chồng.',
    sourceCitation: 'Tập quán hôn nhân Giẻ Triêng – Củi hứa hôn',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-gt-6',
    localityId: 'dak-pek',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Nhà kho lúa cộng đồng',
    prompt:
      'Trong đời sống tích trữ lương thực, nhà kho lúa truyền thống của người Giẻ Triêng có đặc điểm kiến trúc và vai trò nổi bật nào?',
    options: [
      'Dựng tách biệt hoặc thành cụm cao ráo trên cột gỗ có đĩa chắn chống chuột, giữ nguồn thóc giống và lương thực an toàn',
      'Xây chìm hoàn toàn dưới lòng đất bằng đá tảng',
      'Làm chung bên trong khoang bếp lửa trung tâm của nhà rông',
      'Xây bằng gạch nung hai tầng lợp ngói lưu ly'
    ],
    correctIndex: 0,
    explanation:
      'Nhà kho lúa Giẻ Triêng thường được dựng trên hệ cột sàn cao ngoài khu nhà ở (hoặc đầu làng) để tránh hỏa hoạn, ẩm mốc và thú rừng, bảo đảm nguồn thóc giống và lương thực qua mùa giáp hạt.',
    sourceCitation: 'Văn hóa tích trữ nông sản Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-gt-7',
    localityId: 'dak-pek',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Nhà rông Giẻ Triêng',
    prompt:
      'Nhà rông truyền thống của người Giẻ Triêng có vai trò và dáng vẻ tiêu biểu nào trong sinh hoạt buôn làng?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'gie-trieng',
      caption: 'Mặt cắt kiến trúc nhà rông Giẻ Triêng mái khum hình mai rùa.'
    },
    options: [
      'Ngôi nhà chung giữa làng có mái khum vững chãi như mai rùa chịu gió núi cao, nơi hội họp, tiếp khách và tổ chức lễ hội',
      'Nơi ở riêng của từng cặp vợ chồng mới cưới suốt đời',
      'Chỉ dùng làm kho chứa củi hứa hôn của thanh niên trong làng',
      'Kiến trúc nhà trệt không có sàn, chuyên dùng để nhốt gia súc'
    ],
    correctIndex: 0,
    explanation:
      'Nhà rông Giẻ Triêng nổi bật với kiểu mái vòm khum hình mai rùa giúp chống chịu gió lạnh vùng cao, đóng vai trò trái tim tinh thần nơi diễn ra hội họp, truyền dạy luật tục và lễ hội buôn làng.',
    sourceCitation: 'Kiến trúc cổ truyền Giẻ Triêng',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-gt-8',
    localityId: 'dak-pek',
    difficultyTier: 'bac-thay',
    type: 'history',
    typeLabel: 'Ý nghĩa củi hứa hôn',
    prompt:
      'Những bó "củi hứa hôn" của người phụ nữ Giẻ Triêng mang ý nghĩa nhân văn sâu sắc nào trong hôn nhân?',
    options: [
      'Thể hiện sự khéo tay, đức tính chăm chỉ, kiên trì và tấm lòng thủy chung, tình yêu bền chặt dành cho gia đình chồng',
      'Dùng để bán đổi lấy chiêng đồng làm tài sản riêng cho cô dâu',
      'Là vật trang trí dùng riêng trong các nghi lễ tang ma về sau',
      'Chứng minh người phụ nữ không cần tham gia lao động nương rẫy sau khi kết hôn'
    ],
    correctIndex: 0,
    explanation:
      'Từng bó củi thẳng tắp, cháy đượm không khói là thước đo sự khéo léo, cần cù của cô gái Giẻ Triêng, đồng thời gửi gắm lời chúc ngọn lửa tình yêu và bếp lửa gia đình mới luôn ấm áp, bền lâu.',
    sourceCitation: 'Nghiên cứu phong tục cưới hỏi Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-gt-9',
    localityId: 'dak-pek',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tang ma & Kiêng kỵ',
    prompt:
      'Trong tang ma và phong tục kiêng kỵ truyền thống, người Giẻ Triêng ứng xử như thế nào để bảo vệ sự bình an cho cộng đồng?',
    options: [
      'Làm lễ tiễn đưa chu đáo và tuân thủ nghiêm ngặt các kiêng kỵ như tạm ngừng vào rừng, tránh động khu mộ hoặc kiêng người lạ vào làng',
      'Tổ chức ca hát vui chơi náo nhiệt suốt nhiều tuần trong làng không cần kiêng cữ',
      'Chỉ chôn cất vào ban đêm mà không làm bất kỳ nghi lễ tiễn biệt nào',
      'Đưa toàn bộ tài sản của gia đình sang nhà hàng xóm vĩnh viễn'
    ],
    correctIndex: 0,
    explanation:
      'Người Giẻ Triêng rất coi trọng sự tôn nghiêm trong tang ma; khi làng có người mất hoặc thực hiện lễ kiêng, bà con tuân thủ các quy ước kiêng đi rẫy, kiêng tiếp xúc khu vực hành lễ để giữ sự yên ổn cho cộng đồng.',
    sourceCitation: 'Luật tục và tín ngưỡng tang ma Giẻ Triêng',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-gt-10',
    localityId: 'dak-pek',
    difficultyTier: 'bac-thay',
    type: 'instrument',
    typeLabel: 'Thổ cẩm & Nhạc cụ Đinh Tút',
    prompt:
      'Nét đặc sắc trong trang phục, hoa văn thổ cẩm và âm nhạc truyền thống của người Giẻ Triêng là gì?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'gie-trieng',
      caption: 'Âm sắc dàn ống thổi Đinh Tút của dân tộc Giẻ Triêng.'
    },
    options: [
      'Dệt vải bông tự nhiên với các đường sọc ngang cùng hoa văn hình thoi mai rùa, hòa âm độc đáo với dàn ống thổi Đinh Tút và cồng chiêng',
      'Mặc áo dài tứ thân và sử dụng đàn tranh 16 dây làm nhạc cụ chính',
      'Dùng lụa tơ tằm nhuộm vàng rực toàn bộ và chỉ chơi đàn bầu độc huyền',
      'Trang phục hoàn toàn không có hoa văn và cấm sử dụng nhạc cụ tre nứa'
    ],
    correctIndex: 0,
    explanation:
      'Thổ cẩm Giẻ Triêng dệt từ sợi bông tự nhiên nổi bật với sọc ngang và họa tiết mai rùa, song hành cùng âm vang dàn ống nứa thổi tập thể Đinh Tút và tiếng cồng chiêng giữa núi rừng Ngọc Linh.',
    sourceCitation: 'Di sản thổ cẩm và âm nhạc Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },

  // =========================================================
  // CHƯƠNG 2: BRÂU (Xã Bờ Y – Xã Ngọc Hồi) - 10 CÂU HỎI
  // =========================================================
  {
    id: 'q-br-1',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn cư trú Brâu',
    prompt:
      'Cộng đồng dân tộc Brâu (Brao) ở Việt Nam cư trú tập trung chủ yếu tại địa bàn nào?',
    options: [
      'Thôn/làng Đắk Mế, xã Bờ Y, tỉnh Quảng Ngãi (trước đây thuộc huyện Ngọc Hồi, tỉnh Kon Tum)',
      'Làng Le, xã Mô Rai, tỉnh Quảng Ngãi (huyện Sa Thầy cũ)',
      'Vùng thung lũng Ba Tơ, tỉnh Quảng Ngãi',
      'Huyện Krông Pa, tỉnh Gia Lai'
    ],
    correctIndex: 0,
    explanation:
      'Người Brâu sinh sống tập trung tại làng Đắk Mế, xã Bờ Y, vùng ngã ba biên giới thuộc tỉnh Quảng Ngãi (trước đây là huyện Ngọc Hồi, tỉnh Kon Tum).',
    sourceCitation: 'Hồ sơ văn hóa dân tộc Brâu – Xã Bờ Y, Xã Ngọc Hồi',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-br-2',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Quy mô dân số Brâu',
    prompt:
      'Theo số liệu Tổng điều tra dân số năm 2019 và thống kê cộng đồng tại làng Đắk Mế năm 2025, quy mô dân số của dân tộc Brâu là bao nhiêu?',
    options: [
      '525 người (Tổng điều tra năm 2019); tại Đắk Mế có khoảng 146 hộ với 546 nhân khẩu (năm 2025)',
      '639 người (năm 2019) và khoảng 850 nhân khẩu tại Đắk Mế (năm 2025)',
      '5.250 người (năm 2019) và hơn 1.200 hộ tại Đắk Mế (năm 2025)',
      '1.920 người (năm 2019) và 320 hộ tại Đắk Mế (năm 2025)'
    ],
    correctIndex: 0,
    explanation:
      'Theo Tổng điều tra năm 2019, dân số dân tộc Brâu toàn quốc chỉ có 525 người; riêng tại địa bàn tập trung làng Đắk Mế năm 2025 ghi nhận khoảng 146 hộ với 546 nhân khẩu.',
    sourceCitation: 'Tổng điều tra dân số năm 2019 & Thống kê cộng đồng Đắk Mế năm 2025',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-br-3',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Ngữ hệ dân tộc Brâu',
    prompt: 'Ngôn ngữ của người Brâu (Brao) thuộc nhóm ngôn ngữ nào?',
    options: [
      'Nhóm Môn – Khơ Me (ngữ hệ Nam Á)',
      'Nhóm Malayo – Polynesian (ngữ hệ Nam Đảo)',
      'Nhóm Tày – Nùng',
      'Nhóm Tạng – Miến'
    ],
    correctIndex: 0,
    explanation:
      'Tiếng Brâu thuộc nhóm ngôn ngữ Môn – Khơ Me trong ngữ hệ Nam Á, tương đồng về gốc ngữ hệ với nhiều tộc người bản địa Bắc Tây Nguyên.',
    sourceCitation: 'Ngữ hệ các dân tộc rất ít người Việt Nam',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-br-4',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Lễ hội & Kiêng làng Brâu',
    prompt:
      'Chuỗi lễ hội và nghi thức cộng đồng chính trong năm của đồng bào Brâu gồm những lễ nào sau đây?',
    options: [
      'Lễ phát rẫy, trỉa lúa, mừng lúa mới (Bra Moóc), Tết cuối năm và lễ kiêng làng (Bon-Xơ Ruk)',
      'Lễ hội Đua ghe Ngo và Lễ Ok Om Bok',
      'Lễ hội Lồng Tồng xuống đồng và Lễ cấp sắc 12 đèn',
      'Lễ hội Katê và Lễ Ramưwan'
    ],
    correctIndex: 0,
    explanation:
      'Đời sống tâm linh của người Brâu gắn với chu kỳ nương rẫy qua các lễ phát rẫy, trỉa lúa, mừng lúa mới (Bra Moóc), Tết cuối năm cùng nghi lễ kiêng làng nghiêm trang gọi là Bon-Xơ Ruk.',
    sourceCitation: 'Hệ thống lễ hội truyền thống dân tộc Brâu tại Đắk Mế',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-br-5',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'con-dan',
    type: 'festival',
    typeLabel: 'Cây nêu & Cột Gưng',
    prompt:
      'Trong nghi lễ lớn của người Brâu, cây cột lễ dùng để buộc trâu hiến tế bên cạnh cây nêu cúng thần Soóc roóc có tên và chiều cao khoảng bao nhiêu?',
    options: [
      'Cột Gưng cao khoảng 5 m',
      'Cột Kơ-lơng cao 12 m',
      'Cột Blang cao 1,5 m',
      'Cột Xoang cao 8 m'
    ],
    correctIndex: 0,
    explanation:
      'Trong các đại lễ hiến sinh cộng đồng, người Brâu dựng cây nêu cúng thần Soóc roóc và cây cột Gưng cao khoảng 5 m được trang trí hoa văn để buộc trâu tế thần.',
    sourceCitation: 'Nghi lễ hiến tế cổ truyền dân tộc Brâu',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-br-6',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'con-dan',
    type: 'scenario',
    typeLabel: 'Phong tục cưới hỏi Brâu',
    prompt:
      'Phong tục cưới hỏi truyền thống của dân tộc Brâu có quy ước đặc biệt nào về địa điểm tổ chức, chi phí và nơi cư trú sau cưới?',
    options: [
      'Lễ cưới tổ chức tại nhà gái nhưng nhà trai chịu chi phí, và chú rể có tục ở rể bên nhà vợ',
      'Tổ chức hoàn toàn tại nhà trai, nhà gái chịu toàn bộ chi phí và cô dâu về nhà chồng ngay',
      'Tổ chức ở giữa rừng thiêng, hai bên không cần gặp mặt gia đình nhau',
      'Do già làng tổ chức tập trung và các cặp đôi phải ra ở riêng biệt lập ngay'
    ],
    correctIndex: 0,
    explanation:
      'Theo phong tục truyền thống của người Brâu, đám cưới được cử hành tại nhà gái nhưng phía nhà trai lo liệu chi phí lễ vật, sau lễ cưới người chồng thực hiện nghĩa vụ ở rể bên nhà vợ.',
    sourceCitation: 'Tập quán hôn nhân dân tộc Brâu – Ngọc Hồi',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-br-7',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Quy hoạch làng & Nhà sàn Brâu',
    prompt:
      'Bố cục quy hoạch làng truyền thống và kiểu dáng nhà sàn của người Brâu mang nét đặc trưng nào?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'brau',
      caption: 'Nhà rông và bố cục không gian làng truyền thống của người Brâu.'
    },
    options: [
      'Làng bố trí hình tròn như nan hoa quay quanh nhà làng/nhà rông trung tâm; nhà sàn có mái dốc cao',
      'Làng xếp theo hình bàn cờ vuông vức không có nhà công cộng trung tâm',
      'Nhà xây bằng đá ong thấp lè tè, mái bằng đổ đất nện',
      'Các nhà sàn nối dài thành một dãy thẳng duy nhất dài hàng trăm mét bên sông lớn'
    ],
    correctIndex: 0,
    explanation:
      'Ngôi làng truyền thống của người Brâu được tổ chức theo hình tròn hướng tâm như các nan hoa xoay quanh nhà rông trung tâm, kết hợp những nếp nhà sàn mái dốc cao vững chãi.',
    sourceCitation: 'Kiến trúc cư trú cổ truyền dân tộc Brâu',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-br-8',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tang ma truyền thống Brâu',
    prompt:
      'Tập quán tang ma truyền thống của người Brâu có đặc điểm nào về chiếc quan tài và đồ vật chia cho người đã khuất?',
    options: [
      'Quan tài làm từ thân cây khoét rỗng chôn nửa chìm nửa nổi; đồ vật chia cho người chết bị bẻ gãy hoặc chọc thủng một phần',
      'Quan tài ghép ván mỏng chôn sâu dưới đáy suối; đồ chia giữ nguyên vẹn như mới',
      'Hỏa táng rồi đặt tro cốt trong tháp gạch trước sân nhà',
      'Không dùng quan tài mà chỉ bó chiếu rải hoa quanh gốc đa'
    ],
    correctIndex: 0,
    explanation:
      'Người Brâu dùng quan tài bằng thân cây gỗ khoét rỗng đặt chôn nửa chìm nửa nổi theo tập quán cổ, đồng thời bẻ gãy hoặc chọc thủng một phần vật dụng chia cho người mất với quan niệm để đồ vật sang thế giới bên kia cùng chủ nhân.',
    sourceCitation: 'Phong tục tang ma cổ truyền dân tộc Brâu',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-br-9',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'bac-thay',
    type: 'pattern',
    typeLabel: 'Trang phục & Tập quán xưa',
    prompt:
      'Tên gọi trang phục truyền thống nam – nữ của người Brâu và cách nhìn nhận đúng về các tập quán làm đẹp xưa (cưa răng, căng tai, xăm mặt) là gì?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'brau',
      caption: 'Sắc phục truyền thống nền đen phối đỏ của dân tộc Brâu.'
    },
    options: [
      'Nam đóng khố chơ rái, nữ mặc váy quấn chơ lang; tập quán xưa có cưa bằng 4 răng cửa hàm trên, căng tai, xăm mặt nhưng nay lớp trẻ không còn duy trì phổ biến',
      'Nam đóng khố trắng viền đỏ, nữ mặc áo cộc tay vai thẳng; hiện nay ai cũng vẫn giữ tục cưa răng',
      'Nam mặc áo dài năm thân, nữ mặc váy đụp; không từng có tập quán xăm mặt hay căng tai',
      'Nam mặc khố Hpen dham, nữ mặc bộ Ca tuư iu ’nhoh; mọi người hiện vẫn căng tai bằng ngà voi'
    ],
    correctIndex: 0,
    explanation:
      'Trang phục cổ truyền Brâu gồm khố chơ rái (nam) và váy quấn chơ lang (nữ); các tập quán cổ như cưa bằng 4 răng cửa hàm trên, căng tai hay xăm mặt vốn thuộc về phong tục xưa và ngày nay thế hệ trẻ không còn duy trì phổ biến.',
    sourceCitation: 'Tư liệu trang phục và phong tục xưa – nay dân tộc Brâu',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-br-10',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'bac-thay',
    type: 'instrument',
    typeLabel: 'Chiêng đồng & Táp đinh bổ',
    prompt:
      'Kho tàng nhạc cụ truyền thống quý báu của dân tộc Brâu gồm những loại chiêng và đàn đặc trưng nào?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'brau',
      caption: 'Âm thanh Chiêng Tha hai chiếc linh thiêng của dân tộc Brâu.'
    },
    options: [
      '3 loại chiêng đồng (coong, mam, tha) và đàn táp đinh bổ (klông pút)',
      'Bộ chiêng Arap, đàn T’rưng và sáo Đinh Pơng',
      'Đàn đá Khánh Sơn, kèn Saranai và trống Paranưng',
      'Đàn tính Tày, sáo trúc Mèo và khèn bè Thái'
    ],
    correctIndex: 0,
    explanation:
      'Người Brâu gìn giữ ba bộ chiêng đồng quý là coong, mam và bộ tha (Chiêng Tha 2 chiếc linh thiêng), hòa tấu cùng nhạc cụ ống nứa vỗ hơi táp đinh bổ (klông pút).',
    sourceCitation: 'Di sản nhạc cụ dân tộc Brâu tại Đắk Mế',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },

  // =========================================================
  // CHƯƠNG 3: XƠ ĐĂNG (Xã Măng Ri – Xã Đăk Tô – Xã Đăk Hà) - 10 CÂU HỎI
  // =========================================================
  {
    id: 'q-xd-1',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn & Nhánh địa phương',
    prompt:
      'Dân tộc Xơ Đăng cư trú tập trung chủ yếu ở khu vực nào và gồm những nhánh địa phương tiêu biểu nào?',
    options: [
      'Chủ yếu tại vùng núi Tây Quảng Ngãi (Kon Tum cũ) và miền núi Quảng Nam cũ, với các nhánh như Xơ Teng, Tơ-đrá, Mơ-nâm, Ca-dong, Hà Lăng',
      'Chủ yếu ở các huyện Ba Tơ, Minh Long và An Lão với tên gọi duy nhất là Làng Teng',
      'Tập trung tại vùng châu thổ sông Hồng gồm các nhóm Tày, Nùng, Sán Chay',
      'Sống ven biển Phú Yên – Khánh Hòa, không chia thành các nhánh địa phương'
    ],
    correctIndex: 0,
    explanation:
      'Xơ Đăng là dân tộc bản địa đông dân bậc nhất vùng Bắc Tây Nguyên – Tây Quảng Ngãi, hội tụ nhiều nhánh địa phương gắn bó mật thiết như Xơ Teng, Tơ-đrá, Mơ-nâm, Ca-dong và Hà Lăng.',
    sourceCitation: 'Tư liệu dân tộc học Xơ Đăng vùng Ngọc Linh – Xã Măng Ri',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-xd-2',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'craft',
    typeLabel: 'Địa hình & Sản xuất Xơ Đăng',
    prompt:
      'Địa hình cư trú và hoạt động sản xuất truyền thống nổi bật của người Xơ Đăng gắn liền với nét đặc thù nào?',
    options: [
      'Vùng núi cao quanh dãy Ngọc Linh và các thung lũng suối; canh tác nương rẫy kết hợp ruộng bậc thang và nổi tiếng với nghề rèn Tơ-đrá',
      'Đồng bằng phù sa ngập mặn ven biển chuyên nghề làm muối',
      'Đảo san hô ngoài khơi chuyên đánh bắt cá ngừ đại dương',
      'Vùng cát trắng bán hoang mạc chuyên chăn thả lạc đà'
    ],
    correctIndex: 0,
    explanation:
      'Sinh sống trên địa hình đồi núi cao dốc quanh khối núi Ngọc Linh, người Xơ Đăng giỏi làm rẫy, khai khẩn ruộng bậc thang ven khe suối và nổi danh khắp vùng với kỹ nghệ rèn sắt truyền thống của nhóm Tơ-đrá.',
    sourceCitation: 'Kinh tế – thủ công truyền thống Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-xd-3',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Lễ hội nhà rông & Đâm trâu',
    prompt:
      'Hai nghi lễ cộng đồng quy mô lớn gắn với sức mạnh đoàn kết và tín ngưỡng của buôn làng Xơ Đăng là gì?',
    options: [
      'Lễ hội mừng nhà rông mới và lễ đâm trâu tạ ơn thần linh',
      'Lễ hội Đua bò Bảy Núi và Lễ hội Nghinh Ông',
      'Lễ hội Tịch điền và Lễ hội Đền Hùng',
      'Lễ hội Chùa Hương và Lễ Cầu Ngư'
    ],
    correctIndex: 0,
    explanation:
      'Khi dựng xong mái nhà rông mới hoặc tạ ơn thần linh sau mùa vụ, buôn làng Xơ Đăng tổ chức lễ mừng nhà rông mới và lễ đâm trâu long trọng nhằm cầu bình an, khẳng định tình đoàn kết cộng đồng.',
    sourceCitation: 'Lễ hội truyền thống các nhánh Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-xd-4',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Nghi lễ làm nương & Cúng lúa',
    prompt:
      'Trong chu kỳ sản xuất nương rẫy, các nghi lễ làm nương và cúng lúa theo mùa vụ của người Xơ Đăng thể hiện niềm tin nào?',
    options: [
      'Trình báo thần linh từ lúc chọn đất phát rẫy, trỉa hạt, bảo vệ lúa đến khi thu hoạch để cầu mưa thuận gió hòa và giữ gìn nguồn sống',
      'Chỉ cúng khi thời tiết có tuyết rơi phủ trắng đỉnh núi',
      'Cấm toàn bộ phụ nữ tham gia bất kỳ công đoạn gieo trồng nào',
      'Chỉ làm lễ vào buổi trưa nắng gắt mà không cần lễ vật nông sản'
    ],
    correctIndex: 0,
    explanation:
      'Nghi lễ nông nghiệp Xơ Đăng diễn ra nhịp nhàng theo mùa vụ từ cúng chọn rẫy, tra hạt, cúng máng nước đến mừng lúa mới, gửi gắm lòng biết ơn thiên nhiên và mong ước mùa màng no đủ.',
    sourceCitation: 'Tín ngưỡng nông nghiệp dân tộc Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-xd-5',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'con-dan',
    type: 'music',
    typeLabel: 'Múa Chiêu & Múa xoang',
    prompt:
      'Trong không gian lễ hội trước sân nhà rông, hai điệu múa cộng đồng truyền thống đặc sắc của người Xơ Đăng xoay quanh cây nêu là gì?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'xo-dang',
      caption: 'Âm thanh nhạc cụ tre nứa và nhịp điệu lễ hội của người Xơ Đăng.'
    },
    options: [
      'Điệu múa Chiêu và múa xoang quanh cây nêu',
      'Múa Sạp và múa Khăn Piêu',
      'Múa Lân và múa Rối cạn',
      'Múa Chăm Apsara và múa Quạt'
    ],
    correctIndex: 0,
    explanation:
      'Dưới ánh lửa và nhịp cồng chiêng vang dội trước nhà rông, người Xơ Đăng hòa mình vào điệu múa Chiêu khỏe khoắn của nam giới cùng vòng múa xoang nhịp nhàng quanh cây nêu lễ hội.',
    sourceCitation: 'Nghệ thuật diễn xướng dân gian Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-xd-6',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'con-dan',
    type: 'scenario',
    typeLabel: 'Phong tục cưới hỏi Xơ Đăng',
    prompt:
      'Nét đặc trưng trong phong tục cưới hỏi truyền thống của cộng đồng Xơ Đăng là gì?',
    options: [
      'Thanh niên tự do tìm hiểu qua sinh hoạt cộng đồng, nhờ người làm mối thưa chuyện hai họ và tổ chức lễ cưới trao lễ vật gắn kết gia đình',
      'Nam nữ hoàn toàn bị cấm tìm hiểu trước khi cưới',
      'Bắt buộc chỉ tổ chức cưới vào ban đêm tại ngoài nghĩa địa',
      'Không có sự tham gia của họ hàng hai bên hay già làng'
    ],
    correctIndex: 0,
    explanation:
      'Trong hôn nhân Xơ Đăng, đôi trẻ được tự do tìm hiểu, sau đó nhờ người mai mối đứng ra bàn bạc sính lễ giữa hai gia đình và tổ chức lễ cưới ấm áp trước sự chứng kiến của họ hàng, buôn làng.',
    sourceCitation: 'Tập quán hôn nhân dân tộc Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-xd-7',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Kiến trúc nhà rông Xơ Đăng',
    prompt:
      'Kiến trúc nhà rông truyền thống của dân tộc Xơ Đăng có cấu trúc vật liệu và trang trí đặc trưng nào?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'xo-dang',
      caption: 'Kết cấu kiến trúc nhà rông truyền thống của dân tộc Xơ Đăng.'
    },
    options: [
      'Kết cấu sàn gỗ vững chãi, mái lợp tranh cao, vách bằng nứa hoặc ván gỗ, trang trí hoa văn khắc chạm cả bên trong lẫn bên ngoài',
      'Xây tường gạch chịu lực, lợp mái tôn xanh công nghiệp',
      'Làm hoàn toàn bằng kính cường lực và khung thép tiền chế',
      'Mái nhà bằng phẳng không có độ dốc, chỉ cao ngang đầu người'
    ],
    correctIndex: 0,
    explanation:
      'Nhà rông Xơ Đăng được dựng từ gỗ rừng, mái tranh dốc cao, sàn gỗ chắc chắn cùng vách nứa/ván gỗ được chạm khắc, trang trí hoa văn truyền thống sinh động ở cả mặt trong và mặt ngoài.',
    sourceCitation: 'Kiến trúc nhà rông truyền thống người Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-xd-8',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tang ma & Kiêng kỵ Xơ Đăng',
    prompt:
      'Phong tục tang ma và các quy ước kiêng kỵ trong cộng đồng người Xơ Đăng nhằm mục đích cốt lõi nào?',
    options: [
      'Tiễn biệt người mất chu đáo theo phong tục và tuân thủ kiêng kỵ làng nhằm giữ sự yên ổn, tránh xui rủi cho buôn làng',
      'Để khoe khoang địa vị cá nhân bằng lăng tẩm bê tông cao tầng',
      'Ép buộc cả làng phải di dời nhà cửa sang tỉnh khác ngay lập tức',
      'Cấm người thân nhắc lại bất kỳ kỷ niệm nào về người đã khuất ngay trong ngày đầu'
    ],
    correctIndex: 0,
    explanation:
      'Khi có tang hoặc vào ngày kiêng lễ, người Xơ Đăng thực hiện nghi thức tiễn đưa trang nghiêm cùng các điều kiêng kỵ nghiêm ngặt (như kiêng làm rẫy hay ra vào khu vực hành lễ) để bảo vệ bình an chung cho cộng đồng.',
    sourceCitation: 'Luật tục và tín ngưỡng cộng đồng Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-xd-9',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'bac-thay',
    type: 'pattern',
    typeLabel: 'Trang phục lễ hội Xơ Đăng',
    prompt:
      'Điểm nhấn nhận diện đặc trưng trong trang phục lễ hội của đàn ông dân tộc Xơ Đăng là chi tiết nào?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'xo-dang',
      caption: 'Hoa văn thổ cẩm sọc đa sắc và sóng sin hoa nhỏ của người Xơ Đăng.'
    },
    options: [
      'Mặc khố – áo thổ cẩm sọc đa sắc và trong lễ hội thường quấn thêm tấm vải thổ cẩm chéo trên ngực',
      'Đội mũ cánh chuồn và mặc áo thụng gấm thêu rồng',
      'Mặc trang phục toàn bộ màu trắng mộc không có sọc màu',
      'Mặc áo dài ngũ thân màu tím than và đội khăn đóng'
    ],
    correctIndex: 0,
    explanation:
      'Bên cạnh sắc phục thổ cẩm phối màu xanh đậm, đỏ, xanh lá, xanh nước biển cùng đường sóng sin hoa nhỏ, đàn ông Xơ Đăng khi dự lễ hội thường quấn thêm một tấm vải thổ cẩm vắt chéo qua ngực đầy trang trọng.',
    sourceCitation: 'Nghiên cứu trang phục lễ hội dân tộc Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-xd-10',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'bac-thay',
    type: 'history',
    typeLabel: 'Già làng & Nghệ nhân Xơ Đăng',
    prompt:
      'Trong đời sống xã hội buôn làng Xơ Đăng, già làng và các nghệ nhân giữ vai trò then chốt nào?',
    options: [
      'Là chỗ dựa tinh thần, phân xử theo luật tục truyền thống, truyền dạy nghệ thuật cồng chiêng – đan lát – rèn và giữ gìn nếp sinh hoạt nhà rông',
      'Chỉ phụ trách việc thu thuế hành chính hằng tháng',
      'Chỉ xuất hiện một lần mỗi mười năm để đổi tên làng mới',
      'Quản lý giao dịch thương mại quốc tế cho toàn khu vực'
    ],
    correctIndex: 0,
    explanation:
      'Già làng là người am hiểu luật tục, giữ gìn kỷ cương đoàn kết buôn làng, còn các nghệ nhân trực tiếp truyền lửa nghề thủ công, nhạc cụ và ký ức văn hóa cho thế hệ trẻ quanh mái nhà rông Xơ Đăng.',
    sourceCitation: 'Thiết chế tự quản buôn làng Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },

  // =========================================================
  // CHƯƠNG 4: HRÊ (Xã Măng Đen – Xã Kon Plông) - 10 CÂU HỎI
  // =========================================================
  {
    id: 'q-hr-1',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn cư trú Hrê',
    prompt:
      'Địa bàn sinh sống tập trung chủ yếu của dân tộc Hrê nằm ở những khu vực nào?',
    options: [
      'Các huyện Sơn Hà, Ba Tơ, Minh Long (Quảng Ngãi), An Lão (Bình Định) và một phần ở Kon Plông',
      'Vùng đồng bằng sông Hồng và trung du Bắc Bộ',
      'Các huyện biên giới Tây Nam thuộc tỉnh Tây Ninh và An Giang',
      'Vùng núi đá vôi Đồng Văn – Mèo Vạc thuộc Hà Giang'
    ],
    correctIndex: 0,
    explanation:
      'Người Hrê là cư dân bản địa đông đảo nhất ở miền núi tỉnh Quảng Ngãi (tập trung tại Ba Tơ, Sơn Hà, Minh Long), mở rộng sang huyện An Lão (Bình Định) và một bộ phận cư trú tại Kon Plông.',
    sourceCitation: 'Địa chí văn hóa dân tộc Hrê Quảng Ngãi – Kon Plông',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-hr-2',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'craft',
    typeLabel: 'Nông nghiệp & Cây lúa Hrê',
    prompt:
      'Đặc trưng trong hoạt động sản xuất nông nghiệp và nghi lễ cây lúa của người Hrê là gì?',
    options: [
      'Kết hợp canh tác lúa nước ở các thung lũng ven sông suối với làm nương rẫy, thực hiện các nghi lễ cúng thần lúa theo chu kỳ mùa vụ',
      'Chỉ đánh bắt hải sản xa bờ, hoàn toàn không trồng lúa',
      'Chỉ trồng cây công nghiệp dài ngày mà không có nghi lễ nông nghiệp',
      'Canh tác lúa nước hoàn toàn bằng máy móc từ thời cổ'
    ],
    correctIndex: 0,
    explanation:
      'Khác với nhiều tộc người thuần rẫy cao nguyên, người Hrê sớm phát triển nghề làm ruộng nước dọc các thung lũng sông Trà Khúc, sông Vệ, sông Re kết hợp nương rẫy cùng hệ thống nghi lễ tôn vinh cây lúa.',
    sourceCitation: 'Văn hóa nông nghiệp truyền thống người Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-hr-3',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'festival',
    typeLabel: 'Lễ đâm trâu & Tết tháng 10',
    prompt:
      'Lễ hội lớn nhất trong đời sống cộng đồng Hrê và thời điểm bà con thường ăn Tết sau mùa thu hoạch là khi nào?',
    options: [
      'Lễ đâm trâu là lễ hội lớn nhất; Tết truyền thống (mừng cơm mới) thường diễn ra sau vụ thu hoạch khoảng tháng 10 âm lịch',
      'Lễ hội đua thuyền rồng tổ chức vào đúng dịp rằm tháng Giêng',
      'Lễ hội chọi trâu tổ chức vào giữa mùa hè tháng Sáu',
      'Lễ hội thả đèn trời vào đêm Giao thừa dương lịch hằng năm'
    ],
    correctIndex: 0,
    explanation:
      'Lễ đâm trâu là nghi lễ cộng đồng quy mô lớn nhất của người Hrê để tạ ơn thần linh và cầu an, còn dịp Tết mừng mùa màng thắng lợi thường được tổ chức sau thu hoạch vào khoảng tháng 10.',
    sourceCitation: 'Lễ hội truyền thống dân tộc Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-hr-4',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'architecture',
    typeLabel: 'Nhà sàn truyền thống Hrê',
    prompt:
      'Kiến trúc nhà ở và không gian sinh hoạt truyền thống của làng người Hrê có đặc điểm nào sau đây?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'hre',
      caption: 'Kiến trúc nhà sàn 3–5 gian có hiên dệt vải của người Hrê.'
    },
    options: [
      'Ở nhà sàn dài bằng gỗ, tre nứa, mái lợp lá cọ hoặc tranh có hiên rộng để giã gạo, dệt vải và sinh hoạt cộng đồng làng gắn với nhà sàn, bến nước',
      'Dựng nhà rông mái nhọn cao vút 18 m hình lưỡi rìu làm nơi sinh hoạt chính',
      'Toàn bộ dân làng sống trong các căn nhà trệt trình tường đất dày',
      'Dựng nhà nổi trên mặt hồ thủy điện không có cột chống'
    ],
    correctIndex: 0,
    explanation:
      'Người Hrê không dựng kiểu nhà rông cao vút như người Ba Na hay Xơ Đăng; không gian cư trú đặc trưng của họ là những nếp nhà sàn truyền thống thoáng rộng, hiên nhà là nơi dệt thổ cẩm và gắn kết sinh hoạt làng.',
    sourceCitation: 'Kiến trúc nhà sàn truyền thống dân tộc Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-hr-5',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'con-dan',
    type: 'scenario',
    typeLabel: 'Cưới hỏi & Gia đình Hrê',
    prompt:
      'Trong phong tục cưới hỏi và đời sống gia đình người Hrê, món quà ý nghĩa nào thường được người mẹ chuẩn bị trao cho con gái khi về nhà chồng?',
    options: [
      'Bộ váy áo thổ cẩm truyền thống do chính tay người mẹ dệt hoặc gìn giữ',
      'Một chiếc thuyền gỗ lớn dùng để đánh cá biển',
      'Một bộ đồ gốm sứ men ngọc nhập từ miền xuôi',
      'Chỉ trao tiền mặt mà không có lễ vật truyền thống'
    ],
    correctIndex: 0,
    explanation:
      'Trong hôn nhân người Hrê, người mẹ thường trao tặng con gái đi lấy chồng bộ váy áo thổ cẩm truyền thống như lời chúc hạnh phúc và sự tiếp nối nét đẹp khéo léo của phụ nữ trong gia đình.',
    sourceCitation: 'Phong tục cưới hỏi người Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-hr-6',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'con-dan',
    type: 'pattern',
    typeLabel: 'Trang phục 3 màu Hrê',
    prompt:
      'Trang phục truyền thống của người Hrê nổi bật với 3 gam màu chủ đạo nào và tên gọi bộ thổ cẩm, khố nam truyền thống là gì?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'hre',
      caption: 'Thổ cẩm 3 màu đen – trắng – đỏ truyền thống của dân tộc Hrê.'
    },
    options: [
      'Ba màu đen – trắng – đỏ trên nền đen chủ đạo; bộ thổ cẩm gọi là Ca tuư iu ’nhoh, khố nam gọi là Hpen dham',
      'Năm màu đen – đỏ – vàng – xanh – trắng rực rỡ',
      'Màu trắng bông mộc nguyên bản điểm viền đen mảnh',
      'Màu chàm xanh nhạt kết hợp hoa văn thêu chỉ bạc toàn thân'
    ],
    correctIndex: 0,
    explanation:
      'Thổ cẩm Hrê sử dụng ba sắc màu truyền thống đen, trắng, đỏ với nền đen chủ đạo; trong đó trang phục thổ cẩm mang tên gọi Ca tuư iu ’nhoh và chiếc khố nam truyền thống là Hpen dham.',
    sourceCitation: 'Nghiên cứu trang phục truyền thống dân tộc Hrê',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-hr-7',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'con-dan',
    type: 'craft',
    typeLabel: 'Làng Teng & Làng Tà Cơm',
    prompt:
      'Nhắc đến nghề thủ công truyền thống nổi tiếng của người Hrê tại Quảng Ngãi, hai địa danh gắn liền với nghề dệt thổ cẩm và trang sức cườm mã não là nơi nào?',
    options: [
      'Làng Teng (dệt thổ cẩm) và làng Tà Cơm (trang sức cườm mã não)',
      'Làng Đăk Mế (dệt) và Làng Le (cườm mã não)',
      'Làng Kon Klor (dệt) và làng Kon Kơ Tu (đồ gốm)',
      'Làng Phù Lãng (dệt) và làng Bát Tràng (cườm mã não)'
    ],
    correctIndex: 0,
    explanation:
      'Làng Teng (huyện Ba Tơ) là cái nôi bảo tồn nghề dệt thổ cẩm truyền thống Hrê đã được công nhận Di sản văn hóa phi vật thể quốc gia, còn làng Tà Cơm nổi tiếng với chuỗi hạt cườm mã não quý giá.',
    sourceCitation: 'Hồ sơ Di sản Quốc gia nghề dệt Làng Teng & Tà Cơm',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-hr-8',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tang ma truyền thống Hrê',
    prompt:
      'Phong tục tang ma truyền thống của người Hrê có dấu ấn đặc biệt nào về quan tài, nấm mộ và đồ chia cho người khuất?',
    options: [
      'Dùng quan tài độc mộc dáng chiếc thuyền, đắp mộ gò dài có mái nhà mồ che và thực hiện tục chia của cho người chết',
      'Hỏa táng hoàn toàn rồi rải tro xuống dòng sông lớn ngay trong ngày',
      'Đặt quan tài lên các cành cây cổ thụ giữa rừng sâu không chôn lấp',
      'Xây lăng mộ bằng đá cẩm thạch nhiều tầng giữa trung tâm làng'
    ],
    correctIndex: 0,
    explanation:
      'Người Hrê chế tác quan tài bằng thân cây gỗ khoét rỗng mang dáng chiếc thuyền, đắp gò mộ thuôn dài có dựng nhà mồ bên trên và chia một phần vật dụng sinh hoạt kèm theo cho người quá cố.',
    sourceCitation: 'Phong tục tang ma truyền thống dân tộc Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-hr-9',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'bac-thay',
    type: 'pattern',
    typeLabel: 'Hoa văn hình học Hrê',
    prompt:
      'Họa tiết hoa văn trên vải dệt thổ cẩm và đồ đan lát của người Hrê mang phong cách đặc trưng nào?',
    options: [
      'Hoa văn hình học cân đối như hình mắt chim, hình thoi, răng cưa và các dải sọc ngang',
      'Vẽ tranh thủy mặc phong cảnh cung đình bằng bút lông',
      'Chỉ dệt hình các con vật biển như cá heo và san hô',
      'Phun sơn hiện đại tạo mảng màu trừu tượng ngẫu hứng'
    ],
    correctIndex: 0,
    explanation:
      'Trên nền vải dệt thủ công cũng như nan tre đan lát gùi, rổ, nghệ nhân Hrê tạo nên hệ thống hoa văn hình học tinh xảo với các mô-típ quen thuộc như mắt chim, hình thoi, đường zích zắc và sọc ngang.',
    sourceCitation: 'Mỹ thuật trang trí trên thổ cẩm và đan lát Hrê',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-hr-10',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'bac-thay',
    type: 'instrument',
    typeLabel: 'Dân ca & Truyện cổ Hrê',
    prompt:
      'Trong kho tàng văn nghệ dân gian Hrê, các làn điệu dân ca tiêu biểu và thể loại truyện cổ dân gian được gọi bằng tên nào?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'hre',
      caption: 'Âm hưởng đàn Broóc và làn điệu dân ca truyền thống của người Hrê.'
    },
    options: [
      'Điệu dân ca Katê, Ka choi và truyện cổ Hmon',
      'Điệu hát Quan họ và truyện cười Trạng Quỳnh',
      'Điệu hát Ví dặm và truyện thơ Kiều',
      'Điệu hát Xẩm và truyền thuyết Lạc Long Quân'
    ],
    correctIndex: 0,
    explanation:
      'Đời sống tinh thần người Hrê phong phú với những làn điệu dân ca giao duyên, trữ tình như Katê, Ka choi vang lên bên bếp lửa cùng kho tàng truyện cổ dân gian Hmon truyền qua nhiều thế hệ.',
    sourceCitation: 'Văn học dân gian và âm nhạc Hrê',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  }
];
