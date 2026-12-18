import type { GameQuestion } from '../types/cultural';

export const CHAPTER_QUESTIONS_PART_2: GameQuestion[] = [
  // =========================================================
  // CHƯƠNG 5: BA NA (Phường Kon Tum – Xã Đăk Rve) - 10 CÂU HỎI
  // =========================================================
  {
    id: 'q-bn-1',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn sinh sống Ba Na',
    prompt:
      'Địa bàn sinh sống tập trung chủ yếu của đồng bào dân tộc Ba Na nằm ở khu vực nào?',
    options: [
      'Tập trung tại khu vực Kon Tum (Phường Kon Tum – Xã Đăk Rve dọc lưu vực sông Đăk Bla), tỉnh Gia Lai và miền núi Bình Định – Phú Yên',
      'Chỉ cư trú tập trung tại vùng núi cao Đèo Lò Xo giáp biên giới Lào – Quảng Nam',
      'Sinh sống chủ yếu tại vùng đồng bằng sông Cửu Long và ven biển Tây Nam Bộ',
      'Cư trú tập trung duy nhất tại các huyện vùng cao Tây Bắc Bộ'
    ],
    correctIndex: 0,
    explanation:
      'Người Ba Na là cộng đồng bản địa lâu đời cư trú tập trung tại vùng Kon Tum (dọc lưu vực sông Đăk Bla như Phường Kon Tum, Xã Đăk Rve), phía Đông tỉnh Gia Lai và vùng miền núi Bình Định – Phú Yên.',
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
    prompt:
      'Những lễ hội cộng đồng đặc trưng trong chu kỳ một năm của người Ba Na là gì?',
    options: [
      'Lễ đâm trâu (Koh Kpo), lễ mừng lúa mới (ăn cơm mới), lễ cúng giọt nước và lễ bỏ mả (Pơ-thi)',
      'Lễ hội Mở cửa kho lúa cài trứng gà lên cầu thang của làng',
      'Lễ hội Đua ghe Ngo và Lễ Ok Om Bok cúng trăng',
      'Lễ hội Cấp sắc 12 đèn và Lễ Lồng Tồng xuống đồng'
    ],
    correctIndex: 0,
    explanation:
      'Đời sống văn hóa tâm linh người Ba Na gắn liền với các đại lễ cộng đồng như Lễ đâm trâu (Koh Kpo) tạ ơn thần linh, Lễ mừng lúa mới, Lễ cúng bến nước và Lễ bỏ mả (Pơ-thi).',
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
    prompt:
      'Trong hoạt động làm nương rẫy, các nghi lễ nông nghiệp gắn với cây lúa của người Ba Na nhằm mục đích gì?',
    options: [
      'Cầu xin thần linh che chở từ lúc phát rẫy, trỉa hạt, lúa trổ đòng đến khi đưa lúa vào kho để mùa màng bội thu',
      'Chỉ tổ chức cúng sau khi toàn bộ ruộng nương đã bỏ hoang nhiều năm',
      'Cấm người dân trồng lúa rẫy để chuyển hẳn sang đánh cá biển',
      'Thực hiện nghi lễ chỉ để chọn người đi buôn gỗ đường dài'
    ],
    correctIndex: 0,
    explanation:
      'Người Ba Na thực hiện chuỗi nghi lễ nông nghiệp theo vòng sinh trưởng của cây lúa (cúng chọn đất phát rẫy, trỉa hạt, cúng lúa trổ đòng và mừng cơm mới) để cầu mưa thuận gió hòa, bảo vệ hạt lúa.',
    sourceCitation: 'Tập quán nông nghiệp và nghi lễ cây lúa Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-bn-4',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'hieu-biet',
    type: 'architecture',
    typeLabel: 'Kiến trúc & Vai trò nhà rông Ba Na',
    prompt:
      'Kiến trúc và vai trò trung tâm của ngôi nhà rông truyền thống trong buôn làng Ba Na là gì?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'ba-na',
      caption: 'Sơ đồ nhà rông Ba Na mái dốc đứng cao vút hình lưỡi rìu.'
    },
    options: [
      'Mái dốc đứng cao vút hình lưỡi rìu (14–18 m) liên kết bằng mộng gỗ và dây mây không dùng đinh sắt; là nơi hội họp, tiếp khách và tổ chức lễ hội',
      'Mái vòm khum thấp hình mai rùa không cần cột cái ở giữa',
      'Kiến trúc nhà dài hàng chục mét chỉ dùng làm chỗ ở riêng của phụ nữ',
      'Nhà sàn mái bằng lợp ngói lưu ly nằm tách biệt ngoài nghĩa địa'
    ],
    correctIndex: 0,
    explanation:
      'Nhà rông Ba Na nổi tiếng với mái dốc đứng cao 14–18 m tựa lưỡi rìu vươn lên trời xanh, ghép bằng mộng gỗ và lạt mây, đóng vai trò trung tâm hội họp, giữ lửa thiêng và sinh hoạt cộng đồng.',
    sourceCitation: 'Di sản kiến trúc nhà rông Ba Na lưu vực Đăk Bla',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-bn-5',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'con-dan',
    type: 'scenario',
    typeLabel: 'Phong tục cưới hỏi Ba Na',
    prompt:
      'Nét đặc trưng thể hiện tính bình đẳng trong phong tục cưới hỏi truyền thống của dân tộc Ba Na là gì?',
    options: [
      'Đôi trẻ tự do tìm hiểu qua người mai mối; sau cưới thường ở luân phiên giữa nhà vợ và nhà chồng trước khi tách ra ở riêng',
      'Cô dâu bắt buộc cắt đứt hoàn toàn quan hệ với nhà đẻ ngay sau ngày cưới',
      'Chỉ nhà gái được quyền nắm tài sản còn người chồng bị cấm về thăm cha mẹ đẻ',
      'Hai bên không cần tổ chức lễ cưới hay sự chứng kiến của hai họ'
    ],
    correctIndex: 0,
    explanation:
      'Trong hôn nhân truyền thống Ba Na (xã hội song hệ), đôi nam nữ tự do tìm hiểu nhờ ông mai dẫn dắt, lễ cưới tôn trọng bình đẳng hai họ và đôi vợ chồng thường cư trú luân phiên bên nhà vợ – nhà chồng.',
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
    prompt:
      'Trang phục cổ truyền tiêu biểu của nam giới dân tộc Ba Na có những đặc điểm nào?',
    options: [
      'Áo chui đầu cổ xẻ, cộc tay, đóng khố chữ T và đầu chít khăn kiểu đầu rìu',
      'Áo dài tay khép kín cổ tròn, đóng khố dài hơn 6 m bản to đỏ – đen',
      'Áo thụng tay rộng thêu rồng phượng và đội mũ cánh chuồn',
      'Mặc áo trắng bông mộc không nhuộm và không quấn khăn đầu'
    ],
    correctIndex: 0,
    explanation:
      'Trang phục nam truyền thống Ba Na gồm áo chui đầu cổ xẻ, cộc tay gọn gàng kết hợp khố chữ T và lối chít khăn trên đầu mang dáng đầu rìu khỏe khoắn.',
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
    prompt:
      'Kiểu dáng áo và váy truyền thống đặc trưng của phụ nữ dân tộc Ba Na được nhận diện qua chi tiết nào?',
    options: [
      'Áo chui đầu không xẻ cổ và váy quấn màu đen bố cục theo các dải băng hoa văn ngang',
      'Áo dài tay cổ tim thêu 5 màu vàng – xanh – đỏ rực toàn thân',
      'Áo cộc tay vai thẳng màu trắng bông mộc hoàn toàn không nhuộm',
      'Áo xẻ tà hai bên hông mặc cùng quần ống rộng màu trắng'
    ],
    correctIndex: 0,
    explanation:
      'Phụ nữ Ba Na mặc áo chui đầu không xẻ cổ kết hợp với tấm váy quấn nền đen được bố cục hài hòa theo các dải băng hoa văn nằm ngang.',
    sourceCitation: 'Nghiên cứu trang phục nữ dân tộc Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-bn-8',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tang ma & Nhà mồ Ba Na',
    prompt:
      'Trong phong tục tang ma và nghi lễ nhà mồ của người Ba Na, việc dựng nhà mồ, tạc tượng gỗ và tổ chức lễ bỏ mả mang ý nghĩa gì?',
    options: [
      'Làm nơi trú ngụ cho linh hồn trong thời gian chờ siêu thoát, sau lễ bỏ mả thì tiễn biệt dứt khoát người mất và chấm dứt tang chế',
      'Dùng nhà mồ làm kho chứa thóc dự trữ của buôn làng hằng năm',
      'Bắt buộc con cháu phải mở cửa nhà mồ vào ở cùng người mất suốt một năm',
      'Là nghi thức đánh dấu ngày bắt đầu lễ hội cồng chiêng đầu xuân dành cho trẻ nhỏ'
    ],
    correctIndex: 0,
    explanation:
      'Người Ba Na dựng nhà mồ và tạc tượng gỗ để gửi gắm tình cảm với người quá cố; đến khi làm lễ bỏ mả, gia đình chính thức tiễn linh hồn về thế giới tổ tiên và khép lại thời kỳ tang chế.',
    sourceCitation: 'Tín ngưỡng tang ma và kiến trúc nhà mồ Ba Na',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-bn-9',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'bac-thay',
    type: 'pattern',
    typeLabel: 'Màu nhuộm & Thổ cẩm Ba Na',
    prompt:
      'Người Ba Na tạo màu nhuộm sợi dệt thổ cẩm từ cây củ rừng và gửi gắm ý nghĩa gì qua hoa văn truyền thống?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'ba-na',
      caption: 'Hoa văn mặt trời 8 cánh, răng cưa và sắc chàm thổ cẩm Ba Na.'
    },
    options: [
      'Nhuộm màu vàng từ củ nghệ/cây kmếch, màu xanh từ nhựa cây truông nhây/kpai; họa tiết mặt trời, dương xỉ biểu trưng khát vọng hòa hợp thiên nhiên',
      'Dùng hoàn toàn thuốc nhuộm hóa học công nghiệp để tạo màu tím neon và hồng phấn',
      'Chỉ sử dụng duy nhất màu trắng nguyên bản không pha nhuộm bất kỳ sắc tố thực vật nào',
      'Thêu chữ Hán cổ màu nhũ vàng để cầu đỗ đạt khoa bảng'
    ],
    correctIndex: 0,
    explanation:
      'Nghệ nhân Ba Na chiết xuất sắc vàng từ nghệ hoặc cây kmếch, sắc xanh từ nhựa cây truông nhây/kpai; các hoa văn mặt trời, răng cưa và lá dương xỉ trên nền đen tôn vinh sự giao hòa giữa con người và núi rừng.',
    sourceCitation: 'Kỹ thuật nhuộm thảo mộc và ý nghĩa hoa văn Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-bn-10',
    localityId: 'kon-tum-dak-bla',
    difficultyTier: 'bac-thay',
    type: 'instrument',
    typeLabel: 'Nhạc cụ & Diễn xướng Ba Na',
    prompt:
      'Những nhạc cụ và loại hình diễn xướng dân gian tiêu biểu gắn với đời sống tinh thần người Ba Na là gì?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'ba-na',
      caption: 'Âm thanh đàn T’rưng và dàn cồng chiêng đặc trưng của dân tộc Ba Na.'
    },
    options: [
      'Đàn T’rưng, dàn cồng chiêng, đàn K’ni, hát kể sử thi H’amon và điệu múa Xoang',
      'Đàn táp đinh bổ và bộ Chiêng Tha chỉ gồm đúng 2 chiếc',
      'Đàn bầu độc huyền, hát quan họ đối đáp và múa rối nước',
      'Kèn Saranai, trống Paranưng và điệu múa Apsara cung đình'
    ],
    correctIndex: 0,
    explanation:
      'Người Ba Na tự hào với âm thanh trong trẻo của đàn T’rưng, sự hùng tráng của dàn cồng chiêng, tiếng đàn K’ni độc đáo cùng nghệ thuật hát kể sử thi H’amon và vòng múa Xoang rộn ràng bên nhà rông.',
    sourceCitation: 'Kho tàng âm nhạc và diễn xướng dân gian Ba Na',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },

  // =========================================================
  // CHƯƠNG 6: RƠ MĂM (Xã Sa Thầy – Xã Mô Rai) - 10 CÂU HỎI
  // =========================================================
  {
    id: 'q-rm-1',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn cư trú Rơ Măm',
    prompt:
      'Cộng đồng dân tộc Rơ Măm hiện nay cư trú tập trung chủ yếu tại địa bàn nào?',
    options: [
      'Làng Le, xã Mô Rai, tỉnh Quảng Ngãi (trước đây thuộc huyện Sa Thầy, tỉnh Kon Tum)',
      'Làng Đắk Mế, xã Bờ Y, tỉnh Quảng Ngãi (huyện Ngọc Hồi cũ)',
      'Làng Teng, xã Ba Thành, huyện Ba Tơ, tỉnh Quảng Ngãi',
      'Làng Kon Klor, phường Kon Tum, tỉnh Quảng Ngãi'
    ],
    correctIndex: 0,
    explanation:
      'Người Rơ Măm là một trong những dân tộc rất ít người của Việt Nam, sinh sống tập trung chủ yếu tại làng Le, xã Mô Rai, tỉnh Quảng Ngãi (địa bàn huyện Sa Thầy, tỉnh Kon Tum trước đây).',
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
    prompt:
      'Theo số liệu Tổng điều tra dân số và nhà ở năm 2019, tổng dân số của dân tộc Rơ Măm là bao nhiêu người?',
    options: [
      '639 người',
      '6.300 người',
      '525 người',
      '1.460 người'
    ],
    correctIndex: 0,
    explanation:
      'Theo Tổng điều tra dân số năm 2019, dân tộc Rơ Măm chỉ có 639 người, thuộc nhóm các dân tộc có số dân dưới 1.000 người cần được bảo tồn đặc biệt.',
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
    prompt:
      'Tiếng nói truyền thống của dân tộc Rơ Măm được xếp vào nhóm ngôn ngữ nào?',
    options: [
      'Ngữ chi Bahnaric, ngữ tộc Môn – Khơ Me (ngữ hệ Nam Á)',
      'Ngữ hệ Nam Đảo (Malayo – Polynesian)',
      'Ngữ hệ Hán – Tạng',
      'Ngữ hệ Thái – Ka Đai'
    ],
    correctIndex: 0,
    explanation:
      'Ngôn ngữ của người Rơ Măm thuộc ngữ chi Bahnaric trong ngữ tộc Môn – Khơ Me, ngữ hệ Nam Á.',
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
    prompt:
      'Lễ hội lớn nhất trong năm của người Rơ Măm là Lễ Mở cửa kho lúa được thực hiện với các lễ vật đặc trưng nào?',
    options: [
      'Dùng cành lá xanh, trứng gà và ghè rượu cài vào cửa kho lúa và cầu thang để cầu mùa bội thu',
      'Cắm cờ ngũ sắc và thả cá chép xuống sông vào sáng mùng 1 Tết',
      'Dựng cột Gưng cao 5 m để buộc trâu cúng thần Soóc roóc',
      'Nấu bánh chưng xanh và gói nem chua dâng lên đình làng'
    ],
    correctIndex: 0,
    explanation:
      'Trong Lễ Mở cửa kho lúa – lễ hội quan trọng nhất của người Rơ Măm, chủ nhà dùng cành lá xanh, trứng gà và ghè rượu cài lên cửa kho lúa cùng cầu thang nhằm tạ ơn và cầu mong mùa vụ no ấm, bội thu.',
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
    prompt:
      'Trong chu kỳ sản xuất nông nghiệp, người Rơ Măm tiến hành các nghi lễ cúng thần lúa vào những thời điểm quan trọng nào?',
    options: [
      'Khi bắt đầu trỉa giống, khi lúa lên đòng và trước ngày tuốt lúa thu hoạch',
      'Chỉ cúng duy nhất một lần sau khi đã bán hết thóc gạo',
      'Chỉ cúng vào giữa mùa khô khi đất nương chưa phát dọn',
      'Chỉ thực hiện nghi lễ khi có khách phương xa ghé thăm rẫy'
    ],
    correctIndex: 0,
    explanation:
      'Tín ngưỡng nông nghiệp của người Rơ Măm gắn chặt với ba cột mốc sinh trưởng của cây lúa: lễ cúng khi bắt đầu trỉa giống, khi lúa lên đòng và trước ngày tuốt lúa.',
    sourceCitation: 'Tập quán canh tác và cúng thần lúa người Rơ Măm',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-rm-6',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'con-dan',
    type: 'scenario',
    typeLabel: 'Cưới hỏi & Cư trú Rơ Măm',
    prompt:
      'Phong tục cưới hỏi và cư trú sau hôn nhân truyền thống của đôi vợ chồng trẻ người Rơ Măm diễn ra như thế nào?',
    options: [
      'Gồm lễ ăn hỏi và lễ cưới; sau cưới vợ chồng trẻ sống bên nhà vợ 4–5 năm rồi chuyển về nhà chồng hoặc cư trú luân phiên',
      'Bắt buộc tách ra sống riêng hoàn toàn ngay trong đêm tân hôn',
      'Cô dâu về ở hẳn bên nhà chồng ngay từ lễ dạm ngõ đầu tiên',
      'Chú rể phải ở bên nhà vợ trọn đời không bao giờ về nhà cha mẹ đẻ'
    ],
    correctIndex: 0,
    explanation:
      'Hôn nhân truyền thống Rơ Măm gồm hai bước ăn hỏi và lễ cưới; sau khi cưới, đôi trẻ sống bên nhà vợ khoảng 4–5 năm rồi chuyển về nhà chồng hoặc ở luân phiên giữa hai bên gia đình.',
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
    prompt:
      'Không gian kiến trúc truyền thống của làng người Rơ Măm tại làng Le được quy hoạch theo bố cục nào?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'ro-mam',
      caption: 'Nhà sàn dài hai cầu thang và nhà rông trung tâm tại Làng Le.'
    },
    options: [
      'Những ngôi nhà sàn dài xếp quây quanh nhà rông, cửa chính hướng vào khoảng sân chung ở giữa',
      'Các nhà trệt xếp thành hai hàng thẳng dọc theo quốc lộ lớn',
      'Mỗi gia đình dựng nhà đơn lẻ cách biệt sâu trong rừng, không có sân chung',
      'Toàn bộ nhà dân đều quay lưng vào nhà rông trung tâm'
    ],
    correctIndex: 0,
    explanation:
      'Kiến trúc làng Rơ Măm giữ nét cộng đồng gắn bó khi các nếp nhà sàn dài được bố trí xung quanh nhà rông trung tâm và đều mở cửa chính hướng về phía sân chung.',
    sourceCitation: 'Kiến trúc cư trú truyền thống của người Rơ Măm',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-rm-8',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tang ma & Mặt nạ bỏ mả',
    prompt:
      'Điểm độc đáo trong bố trí nghĩa địa và nghi thức múa mặt nạ trong lễ bỏ mả của người Rơ Măm là gì?',
    options: [
      'Nghĩa địa đặt ở phía Tây làng (tránh hướng Đông); trong lễ bỏ mả có hai người đeo mặt nạ nhảy múa (mặt nạ nam 2 sừng, mặt nạ nữ 2 răng nanh), xong lễ treo lại trên nhà mồ',
      'Nghĩa địa đặt ở phía Đông làng; lễ bỏ mả tuyệt đối cấm đeo mặt nạ',
      'Nghĩa địa đặt ngay trước cửa nhà rông; chỉ có một người mặc áo trắng đứng khấn',
      'Không xây dựng nhà mồ và không tổ chức lễ bỏ mả'
    ],
    correctIndex: 0,
    explanation:
      'Người Rơ Măm đặt nghĩa địa ở phía Tây làng để tránh hướng Đông; khi làm lễ bỏ mả có hai nhân vật đeo mặt nạ (nam 2 sừng, nữ 2 răng nanh) nhảy múa tiễn biệt, sau đó treo mặt nạ lại trên nhà mồ.',
    sourceCitation: 'Nghi lễ tang ma và bỏ mả cổ truyền dân tộc Rơ Măm',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-rm-9',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'bac-thay',
    type: 'pattern',
    typeLabel: 'Trang phục trắng mộc Rơ Măm',
    prompt:
      'Trang phục truyền thống đặc trưng của dân tộc Rơ Măm có màu sắc và kiểu dáng nữ giới nào giúp phân biệt rõ với dân tộc Brâu?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'ro-mam',
      caption: 'Thổ cẩm màu trắng bông mộc tự nhiên viền đỏ – đen của người Rơ Măm.'
    },
    options: [
      'Màu vải bông trắng mộc nguyên không nhuộm, điểm viền hoặc hoa văn hình học đỏ; nữ mặc áo cộc tay vai thẳng (không khoét cổ)',
      'Nền vải đen tuyền phối các dải đỏ thẫm và đường sóng nước',
      'Áo dài tay phối 5 màu đen, đỏ, vàng, xanh, trắng',
      'Vải nhuộm chàm xanh đậm kết hợp đường cong hình sin nhiều màu'
    ],
    correctIndex: 0,
    explanation:
      'Khác với nền đen phối đỏ của người Brâu, trang phục Rơ Măm nổi bật với sắc vải bông trắng mộc tự nhiên không nhuộm, điểm viền/hoa văn hình học đỏ tinh tế cùng kiểu áo nữ cộc tay vai thẳng không khoét cổ.',
    sourceCitation: 'Tư liệu trang phục cổ truyền dân tộc Rơ Măm',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-rm-10',
    localityId: 'sa-thay-lang-le',
    difficultyTier: 'bac-thay',
    type: 'instrument',
    typeLabel: 'Tập quán cũ & Âm nhạc Rơ Măm',
    prompt:
      'Khi nhắc đến tập quán làm đẹp cổ truyền của người Rơ Măm trước đây so với đời sống hiện nay, nhận định nào là chính xác nhất?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'ro-mam',
      caption: 'Âm thanh chiêng đồng và trống da trâu Làng Le của người Rơ Măm.'
    },
    options: [
      'Tập quán cũ từng có tục cưa 4 hoặc 6 răng cửa hàm trên và đeo hoa tai vòng to, nhưng ngày nay thế hệ trẻ Rơ Măm đã bỏ tập tục cưa răng này',
      'Hiện nay mọi thanh niên Rơ Măm đều bắt buộc phải cưa răng mới được đi học',
      'Người Rơ Măm chưa từng có tập quán đeo hoa tai hay biến đổi răng trong lịch sử',
      'Chỉ có phụ nữ ngày nay mới thực hiện cưa răng vào dịp lễ Mở cửa kho lúa'
    ],
    correctIndex: 0,
    explanation:
      'Trước đây người Rơ Măm có tập quán cổ truyền cưa 4 hoặc 6 răng cửa hàm trên và đeo hoa tai vòng to như dấu ấn trưởng thành, song trong đời sống hiện đại lớp trẻ đã không còn duy trì tục cưa răng.',
    sourceCitation: 'Khảo cứu phong tục xưa và nay của dân tộc Rơ Măm',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },

  // =========================================================
  // CHƯƠNG 7: GIA RAI (Xã Ia Tơi – Xã Sa Thầy) - 10 CÂU HỎI
  // =========================================================
  {
    id: 'q-jr-1',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn cư trú Gia Rai',
    prompt:
      'Địa bàn cư trú tập trung chủ yếu của đồng bào dân tộc Gia Rai (Jrai) nằm ở khu vực nào?',
    options: [
      'Chủ yếu tại tỉnh Gia Lai, một phần ở vùng Tây Nam Kon Tum cũ (Xã Ia Tơi – Xã Sa Thầy thuộc Tây Quảng Ngãi) và phía Bắc Đắk Lắk',
      'Vùng núi cao dọc dãy Hoàng Liên Sơn thuộc Tây Bắc Bộ',
      'Vùng ven biển duyên hải Nam Trung Bộ từ Bình Định đến Ninh Thuận',
      'Vùng đồng bằng châu thổ sông Cửu Long giáp biên giới Tây Nam'
    ],
    correctIndex: 0,
    explanation:
      'Người Gia Rai là dân tộc thiểu số tại chỗ có số dân đông nhất Tây Nguyên, sinh sống tập trung chủ yếu trên địa bàn tỉnh Gia Lai cùng một số vùng giáp ranh thuộc Tây Nam Kon Tum cũ (Xã Ia Tơi – Xã Sa Thầy) và phía Bắc Đắk Lắk.',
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
    prompt:
      'Trong cấu trúc gia đình truyền thống của người Gia Rai theo chế độ mẫu hệ, quyền thừa kế tài sản và vai trò chủ gia đình thuộc về ai?',
    options: [
      'Thuộc về người phụ nữ và con gái trong gia đình (con cái mang họ mẹ)',
      'Thuộc về con trai trưởng và dòng họ nội (con cái mang họ cha)',
      'Chia đều tuyệt đối cho con trai trưởng và già làng quản lý chung',
      'Chỉ truyền lại cho con rể sau khi tách hộ ra ở riêng'
    ],
    correctIndex: 0,
    explanation:
      'Xã hội truyền thống Gia Rai vận hành theo chế độ mẫu hệ: con cái mang họ mẹ, phụ nữ (đặc biệt là người mẹ và con gái) giữ vai trò trụ cột, quản lý kinh tế và kế thừa tài sản gia đình.',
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
    prompt:
      'Chuỗi lễ hội truyền thống lớn trong năm của cộng đồng người Gia Rai (như Lễ mừng lúa mới, Lễ đâm trâu...) thường hướng tới mục đích chính nào?',
    options: [
      'Tạ ơn các vị thần linh (Yang) đã che chở mùa màng, cầu bình an và gắn kết tình đoàn kết buôn làng',
      'Kỷ niệm ngày thành lập các phường hội thủ công nghiệp đô thị',
      'Thi đấu võ thuật cá nhân để phân chia ranh giới đất đai giữa các gia đình',
      'Cầu may mắn cho những chuyến đi biển đánh bắt dài ngày'
    ],
    correctIndex: 0,
    explanation:
      'Các lễ hội lớn như mừng lúa mới hay đâm trâu của người Gia Rai mang đậm tín ngưỡng đa thần, nhằm tạ ơn các vị thần (Yang) cho mưa thuận gió hòa và thắt chặt tinh thần cộng đồng buôn làng.',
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
    prompt:
      'Trong tập quán làm nương rẫy truyền thống, người Gia Rai thực hiện các nghi lễ cúng Thần Lúa (Yang Padai / Yang Sri) xuyên suốt từ lúc tra hạt đến khi thu hoạch nhằm ý nghĩa gì?',
    options: [
      'Tôn vinh “hồn lúa”, cầu thần linh phù hộ hạt giống nảy mầm tốt tươi và bảo vệ mùa màng bội thu',
      'Để thay thế hoàn toàn công việc làm cỏ và bảo vệ nương rẫy hằng ngày',
      'Để xin phép buôn làng được chuyển sang nghề khai thác gỗ rừng nguyên sinh',
      'Để chấm dứt việc trồng lúa rẫy, chuyển sang chỉ trồng cây công nghiệp'
    ],
    correctIndex: 0,
    explanation:
      'Người Gia Rai tin rằng cây lúa cũng có linh hồn nên tổ chức nghi lễ cúng Thần Lúa từ khi phát rẫy, tra hạt đến lúc đưa lúa vào kho nhằm cầu mong mùa vụ no ấm, tránh thiên tai sâu bệnh.',
    sourceCitation: 'Nghi lễ nông nghiệp truyền thống Gia Rai',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-jr-5',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'con-dan',
    type: 'scenario',
    typeLabel: 'Phong tục cưới hỏi Gia Rai',
    prompt:
      'Đặc trưng nổi bật trong phong tục hôn nhân truyền thống của người Gia Rai là gì?',
    options: [
      'Nhà gái chủ động đi hỏi chồng, chuẩn bị lễ vật sang nhà trai và sau khi cưới người chồng về cư trú bên nhà vợ',
      'Nhà trai chủ động mang sính lễ đi hỏi vợ và cô dâu phải về làm dâu bên nhà chồng',
      'Hai bên gia đình tổ chức bốc thăm ngẫu nhiên không cần lễ vật hay người làm mối',
      'Đôi vợ chồng bắt buộc rời khỏi buôn làng để lập nghiệp ở nơi khác ngay sau lễ cưới'
    ],
    correctIndex: 0,
    explanation:
      'Do theo chế độ mẫu hệ, phía nhà gái Gia Rai chủ động nhờ người mai mối sang dạm hỏi, trao lễ vật (vòng đồng, rượu cần...) cho nhà trai và đón chú rể về cư trú bên nhà vợ.',
    sourceCitation: 'Tập quán hôn nhân mẫu hệ Gia Rai',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-jr-6',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Nhà sàn dài & Nhà rông Gia Rai',
    prompt:
      'Nét đặc trưng của kiến trúc nhà ở và không gian cộng đồng truyền thống của người Gia Rai là gì?',
    visualAid: {
      kind: 'architecture',
      ethnicId: 'gia-rai',
      caption: 'Kiến trúc nhà dài mẫu hệ nối gian của người Gia Rai.'
    },
    options: [
      'Gia đình ở nhà sàn dài (nối thêm gian khi con gái lấy chồng), còn sinh hoạt chung buôn làng tại các vùng Gia Rai có nhà rông mái dốc cao',
      'Toàn bộ các hộ dân đều ở nhà trình tường đất nện sát mặt đất không có sàn gỗ',
      'Nhà sàn xây hoàn toàn bằng gạch nung và mái ngói âm dương khép kín',
      'Mái nhà rông uốn khum thấp tròn như mai rùa và không có sân sinh hoạt phía trước'
    ],
    correctIndex: 0,
    explanation:
      'Người Gia Rai sinh sống trong những ngôi nhà sàn dài bằng gỗ tre nứa nối gian theo dòng họ mẹ, đồng thời tại nhiều buôn làng Gia Rai (như vùng Bắc Gia Lai – Tây Quảng Ngãi) có nhà rông mái cao dốc đứng làm trung tâm hội họp cộng đồng.',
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
    prompt:
      'Đặc điểm nhận diện nổi bật của trang phục truyền thống nữ giới dân tộc Gia Rai là gì?',
    options: [
      'Phối hợp 5 màu chủ đạo (đen, đỏ, vàng, xanh, trắng) cùng kiểu áo tay dài trang trí dải hoa văn ở ngực, tay và gấu áo',
      'Trang phục hoàn toàn dùng vải bông trắng mộc tự nhiên không dệt hoa văn màu sắc',
      'Chỉ dùng duy nhất hai gam màu nâu chàm trơn và không mặc áo dài tay',
      'Mặc áo ngắn tay cổ vuông trên nền vải đỏ rực điểm hoa văn mắt chim ba màu'
    ],
    correctIndex: 0,
    explanation:
      'Trang phục truyền thống Gia Rai nổi bật với hệ 5 màu đen, đỏ, vàng, xanh, trắng; trong đó phụ nữ mặc áo tay dài dệt hoa văn sọc ngang kết hợp váy quấn tạo vẻ khỏe khoắn, trang nhã.',
    sourceCitation: 'Tư liệu trang phục truyền thống dân tộc Gia Rai',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-jr-8',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tang ma & Lễ bỏ mả Gia Rai',
    prompt:
      'Trong phong tục tang ma của người Gia Rai, nghi lễ Pơ-thi (lễ bỏ mả) gắn với dựng nhà mồ và tượng nhà mồ có ý nghĩa sâu xa nào?',
    options: [
      'Tiễn biệt dứt khoát linh hồn người đã khuất về thế giới tổ tiên, chấm dứt tang chế và giải phóng người sống',
      'Bắt đầu thời kỳ để tang kéo dài thêm 10 năm nữa đối với người thân còn sống',
      'Là nghi thức chôn cất tạm thời để chờ dời hài cốt về quê cũ',
      'Chỉ là dịp thi tài nấu ăn giữa các gia đình mà không liên quan đến tín ngưỡng tang ma'
    ],
    correctIndex: 0,
    explanation:
      'Lễ bỏ mả (Pơ-thi) của người Gia Rai là nghi lễ cuối cùng tiễn linh hồn người chết sang thế giới bên kia thông qua không gian nhà mồ và tượng gỗ đặc trưng, chính thức khép lại thời gian chăm nom mộ phần để người sống trở lại sinh hoạt bình thường.',
    sourceCitation: 'Tín ngưỡng tang ma và lễ Pơ-thi của người Gia Rai',
    provenance: 'Tư liệu lịch sử',
    points: 220
  },
  {
    id: 'q-jr-9',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'bac-thay',
    type: 'pattern',
    typeLabel: 'Khố nam Gia Rai',
    prompt:
      'Chiếc khố truyền thống của nam giới dân tộc Gia Rai có đặc điểm kích thước và hoa văn tiêu biểu nào?',
    visualAid: {
      kind: 'pattern',
      ethnicId: 'gia-rai',
      caption: 'Hoa văn thổ cẩm bậc thang kỷ hà và tông đỏ – đen truyền thống Gia Rai.'
    },
    options: [
      'Dài hơn 6 m, rộng khoảng 30 cm, hai đầu có tua rua và dệt hoa văn bản to màu đỏ – đen',
      'Ngắn khoảng 1,5 m, bản hẹp dưới 10 cm và để trơn không có tua rua',
      'Dài 2 m, rộng 50 cm, chỉ thêu hoa văn xanh lá cây trên nền vải trắng tinh',
      'May liền thành quần ống rộng có túi bên hông, không quấn vòng quanh hông'
    ],
    correctIndex: 0,
    explanation:
      'Khố nam Gia Rai gây ấn tượng mạnh với chiều dài hơn 6 m, bề rộng khoảng 30 cm để quấn nhiều vòng chắc chắn, nổi bật hai đầu tua rua và mảng hoa văn bản to hai màu đỏ – đen.',
    sourceCitation: 'Nghiên cứu trang phục nam và khố truyền thống Gia Rai',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  },
  {
    id: 'q-jr-10',
    localityId: 'sa-thay-ia-chim-ia-hdrai',
    difficultyTier: 'bac-thay',
    type: 'instrument',
    typeLabel: 'Cồng chiêng, Sử thi & Tượng nhà mồ',
    prompt:
      'Ba loại hình nghệ thuật dân gian đặc sắc, tiêu biểu nhất cho đời sống tinh thần của người Gia Rai gồm những yếu tố nào?',
    visualAid: {
      kind: 'instrument',
      ethnicId: 'gia-rai',
      caption: 'Âm hưởng cồng chiêng và đàn Goong truyền thống của người Gia Rai.'
    },
    options: [
      'Diễn tấu cồng chiêng, nghệ thuật hát kể sử thi và điêu khắc tượng gỗ nhà mồ',
      'Ca trù thính phòng, tranh khắc gỗ Đông Hồ và múa rối nước',
      'Hát quan họ đối đáp, đàn bầu độc huyền và nghề khảm trai',
      'Đờn ca tài tử, múa lân sư rồng và hát tuồng cổ cung đình'
    ],
    correctIndex: 0,
    explanation:
      'Di sản nghệ thuật dân gian Gia Rai kết tinh rực rỡ qua tiếng cồng chiêng lễ hội, những trường ca sử thi hát kể bên bếp lửa nhà dài và nghệ thuật tạc tượng gỗ nhà mồ giàu cảm xúc nhân văn.',
    sourceCitation: 'Kho tàng nghệ thuật dân gian Gia Rai Tây Nguyên',
    provenance: 'Thông tin nghiên cứu',
    points: 220
  }
];
