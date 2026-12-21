import type { GameQuestion } from '../types/cultural';

export const CHAPTER_QUESTIONS_PART_1: GameQuestion[] = [
  // =========================================================
  // PHẦN I. DÂN TỘC GIẺ TRIÊNG (dak-pek) - 8 kiến thức + 2 tình huống
  // =========================================================
  {
    id: 'q-gt-1',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Ngôn ngữ Giẻ Triêng',
    prompt: 'Ngôn ngữ của người Giẻ Triêng thuộc nhóm ngôn ngữ nào?',
    options: [
      'Môn – Khơ-me',
      'Tày – Thái',
      "H'Mông – Dao",
      'Nam Đảo'
    ],
    correctIndex: 0,
    explanation: 'Ngôn ngữ của người Giẻ Triêng thuộc nhóm Môn – Khơ-me (ngữ hệ Nam Á).',
    sourceCitation: 'Tư liệu dân tộc học người Giẻ Triêng',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-gt-2',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Nhóm địa phương Giẻ Triêng',
    prompt: 'Người Giẻ Triêng có những nhóm địa phương nào được ghi nhận?',
    options: [
      'Gié, Triêng, Ve, Bnoong',
      'Tơ Đrá, Mnâm, Ca Dong, Xơ Teng',
      'Kinh, Mường, Thái, Tày',
      'Ê Đê, Jrai (Gia Rai), Ba Na, Chăm'
    ],
    correctIndex: 0,
    explanation: 'Các nhóm địa phương được ghi nhận của người Giẻ Triêng gồm Gié, Triêng, Ve và Bnoong.',
    sourceCitation: 'Tư liệu dân tộc học người Giẻ Triêng',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-gt-3',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'craft',
    typeLabel: 'Sản xuất truyền thống Giẻ Triêng',
    prompt: 'Hoạt động sản xuất truyền thống giữ vai trò quan trọng trong đời sống của người Giẻ Triêng là gì?',
    options: [
      'Trồng trọt trên rẫy',
      'Làm ruộng bậc thang chuyên canh',
      'Chăn nuôi đại gia súc thả đồi',
      'Săn bắn và hái lượm lâm sản'
    ],
    correctIndex: 0,
    explanation: 'Trồng trọt trên rẫy là hoạt động sản xuất truyền thống giữ vai trò quan trọng trong đời sống người Giẻ Triêng.',
    sourceCitation: 'Tư liệu dân tộc học người Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-gt-4',
    localityId: 'dak-pek',
    difficultyTier: 'hieu-biet',
    type: 'instrument',
    typeLabel: 'Nhạc cụ truyền thống Giẻ Triêng',
    prompt: 'Nhạc cụ nào giữ vị trí quan trọng trong đời sống âm nhạc truyền thống của người Giẻ Triêng?',
    options: [
      'Cồng chiêng',
      'Đàn Đinh Tút',
      'Sáo Đinh Năm',
      'Trống Hơ-gơr'
    ],
    correctIndex: 0,
    explanation: 'Cồng chiêng giữ vị trí quan trọng trong đời sống âm nhạc truyền thống của người Giẻ Triêng.',
    sourceCitation: 'Tư liệu âm nhạc dân gian Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-gt-5',
    localityId: 'dak-pek',
    difficultyTier: 'con-dan',
    type: 'music',
    typeLabel: 'Âm nhạc dân gian Giẻ Triêng',
    prompt: 'Đàn m’bin puil và sáo talẹl được biết đến trong lĩnh vực văn hóa nào của người Giẻ Triêng?',
    options: [
      'Âm nhạc dân gian',
      'Nghề dệt thổ cẩm',
      'Nghề rèn sắt',
      'Nghề đan lát mây tre'
    ],
    correctIndex: 0,
    explanation: 'Đàn m’bin puil và sáo talẹl thuộc lĩnh vực âm nhạc dân gian của người Giẻ Triêng.',
    sourceCitation: 'Tư liệu âm nhạc dân gian Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-gt-6',
    localityId: 'dak-pek',
    difficultyTier: 'con-dan',
    type: 'music',
    typeLabel: 'Diễn xướng truyền thống Giẻ Triêng',
    prompt: 'Trong sinh hoạt âm nhạc truyền thống, người Giẻ Triêng thường trình diễn cồng chiêng cùng với hoạt động nào?',
    options: [
      'Múa và các hình thức diễn xướng dân gian',
      'Thi bắn cung nỏ truyền thống',
      'Nghi thức dệt vải đầu mùa',
      'Hội thi đấu vật giữa các làng'
    ],
    correctIndex: 0,
    explanation: 'Người Giẻ Triêng thường trình diễn cồng chiêng cùng múa và các hình thức diễn xướng dân gian.',
    sourceCitation: 'Tư liệu âm nhạc dân gian Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-gt-7',
    localityId: 'dak-pek',
    difficultyTier: 'con-dan',
    type: 'craft',
    typeLabel: 'Nghề đan lát Giẻ Triêng',
    prompt: 'Vật dụng nào được biết đến với kỹ thuật đan lát công phu trong đời sống của người Giẻ Triêng?',
    options: [
      'Gùi',
      'Nơm bắt cá suối',
      'Chiếu cói dệt tay',
      'Thúng tre sảy thóc'
    ],
    correctIndex: 0,
    explanation: 'Gùi là vật dụng được biết đến với kỹ thuật đan lát công phu trong đời sống của người Giẻ Triêng.',
    sourceCitation: 'Tư liệu thủ công truyền thống Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-gt-8',
    localityId: 'dak-pek',
    difficultyTier: 'con-dan',
    type: 'wedding',
    typeLabel: 'Dân ca nghi lễ Giẻ Triêng',
    prompt: 'Những làn điệu Nêng – Rẹt được ghi nhận trong sinh hoạt văn hóa nào của người Giẻ Triêng?',
    options: [
      'Hát đối đáp trong đám cưới',
      'Hát trong lễ mừng rẫy lúa trổ bông',
      'Hát khi cùng nhau đi săn thú rừng',
      'Hát kể khan bên bếp lửa mùa đông'
    ],
    correctIndex: 0,
    explanation: 'Những làn điệu Nêng – Rẹt được ghi nhận trong sinh hoạt hát đối đáp đám cưới của người Giẻ Triêng.',
    sourceCitation: 'Tư liệu sinh hoạt văn hóa Giẻ Triêng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-gt-9',
    localityId: 'dak-pek',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi được giới thiệu về một nhạc cụ truyền thống của người Giẻ Triêng, em nên làm gì để tìm hiểu đúng?',
    options: [
      'Tìm hiểu nguồn gốc, cách sử dụng và ý nghĩa của nhạc cụ',
      'Tự đặt tên mới cho nhạc cụ',
      'Cho rằng nhạc cụ đó thuộc tất cả các dân tộc',
      'Chỉ xem bề ngoài mà không tìm hiểu nguồn gốc'
    ],
    correctIndex: 0,
    explanation: 'Tìm hiểu nguồn gốc, cách sử dụng và ý nghĩa giúp em hiểu đúng và tôn trọng giá trị nhạc cụ truyền thống.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  },
  {
    id: 'q-gt-10',
    localityId: 'dak-pek',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi tham gia một chương trình giới thiệu văn hóa Giẻ Triêng, em phát hiện một thông tin về lễ hội chưa được kiểm chứng. Em nên làm gì?',
    options: [
      'Kiểm tra lại bằng tài liệu đáng tin cậy hoặc hỏi người am hiểu',
      'Giữ nguyên vì nghe có vẻ hợp lý',
      'Tự sửa thành một tên gọi khác',
      'Chia sẻ ngay để mọi người cùng biết'
    ],
    correctIndex: 0,
    explanation: 'Kiểm tra lại qua tài liệu đáng tin cậy hoặc hỏi người am hiểu giúp bảo đảm thông tin văn hóa chính xác.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  },

  // =========================================================
  // PHẦN II. DÂN TỘC BRÂU (bo-y-ngoc-hoi) - 8 kiến thức + 2 tình huống
  // =========================================================
  {
    id: 'q-br-1',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Địa bàn cư trú Brâu',
    prompt: 'Người Brâu ở Việt Nam tập trung sinh sống lâu đời tại địa bàn nào?',
    options: [
      'Làng Đăk Mế, khu vực Bờ Y, Kon Tum trước đây',
      'Vùng núi cao Hoàng Liên Sơn',
      'Lưu vực sông Ba tỉnh Gia Lai',
      'Vùng cao nguyên Đắk Lắk'
    ],
    correctIndex: 0,
    explanation: 'Người Brâu tập trung sinh sống lâu đời tại làng Đăk Mế, khu vực Bờ Y, Kon Tum trước đây.',
    sourceCitation: 'Tư liệu dân tộc học người Brâu',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-br-2',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Ngôn ngữ Brâu',
    prompt: 'Tiếng nói của người Brâu thuộc nhóm ngôn ngữ nào?',
    options: [
      'Môn – Khơ-me',
      'Tày – Thái',
      'Nam Đảo',
      "H'Mông – Dao"
    ],
    correctIndex: 0,
    explanation: 'Tiếng nói của người Brâu thuộc nhóm Môn – Khơ-me (ngữ hệ Nam Á).',
    sourceCitation: 'Tư liệu dân tộc học người Brâu',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-br-3',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'instrument',
    typeLabel: 'Chiêng Tha Brâu',
    prompt: 'Chiêng Tha của người Brâu có đặc điểm nổi bật nào?',
    options: [
      'Gồm hai chiếc chiêng',
      'Gồm bộ ba chiếc chiêng ba âm',
      'Gồm sáu ống sáo tre',
      'Gồm ba chiếc đàn dây'
    ],
    correctIndex: 0,
    explanation: 'Bộ Chiêng Tha của người Brâu gồm hai chiếc chiêng.',
    sourceCitation: 'Tư liệu di sản Chiêng Tha dân tộc Brâu',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-br-4',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'hieu-biet',
    type: 'instrument',
    typeLabel: 'Nhạc cụ Krông pút Brâu',
    prompt: 'Nhạc cụ Krông pút của người Brâu tạo ra âm thanh bằng cách nào?',
    options: [
      'Vỗ tay vào khoảng không gần miệng ống để tạo âm thanh',
      'Dùng cung kéo trên dây đàn',
      'Thổi hơi vào miệng sáo',
      'Dùng dùi gõ vào mặt trống'
    ],
    correctIndex: 0,
    explanation: 'Krông pút tạo ra âm thanh khi vỗ tay vào khoảng không gần miệng ống.',
    sourceCitation: 'Tư liệu âm nhạc dân gian người Brâu',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-br-5',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Kiến trúc truyền thống Brâu',
    prompt: 'Nhà ở truyền thống của người Brâu thường thuộc kiểu kiến trúc nào?',
    options: [
      'Nhà sàn',
      'Nhà trệt tường đất',
      'Nhà chòi canh rẫy trên cây',
      'Nhà vách nứa mái dốc đứng'
    ],
    correctIndex: 0,
    explanation: 'Nhà ở truyền thống của người Brâu thường thuộc kiểu nhà sàn.',
    sourceCitation: 'Tư liệu kiến trúc dân gian người Brâu',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-br-6',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'con-dan',
    type: 'architecture',
    typeLabel: 'Cấu trúc nhà sàn Brâu',
    prompt: 'Trong cấu trúc nhà sàn truyền thống được giới thiệu của người Brâu, không gian sinh hoạt được phân chia như thế nào?',
    options: [
      'Có phần sàn cao và phần sàn thấp với công năng khác nhau',
      'Tất cả không gian đều nằm dưới mặt đất',
      'Chia thành các dãy phòng riêng biệt cho từng dòng họ',
      'Không phân chia gian mà để trống hoàn toàn làm kho thóc'
    ],
    correctIndex: 0,
    explanation: 'Không gian nhà sàn truyền thống của người Brâu được chia thành phần sàn cao và phần sàn thấp với công năng khác nhau.',
    sourceCitation: 'Tư liệu kiến trúc dân gian người Brâu',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-br-7',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'con-dan',
    type: 'festival',
    typeLabel: 'Lễ hội truyền thống Brâu',
    prompt: 'Những lễ hội nào được ghi nhận trong đời sống văn hóa truyền thống của người Brâu?',
    options: [
      'Lễ gieo mạ, lễ cho Tha ăn, lễ mừng lúa mới',
      'Lễ cúng bến nước và mừng nhà rông mới',
      'Lễ Pơ-thi (bỏ mả) và cúng giọt nước',
      'Lễ kết nghĩa anh em và thổi tai cho trẻ'
    ],
    correctIndex: 0,
    explanation: 'Đời sống văn hóa truyền thống của người Brâu ghi nhận lễ gieo mạ, lễ cho Tha ăn và lễ mừng lúa mới.',
    sourceCitation: 'Tư liệu lễ hội dân tộc Brâu',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-br-8',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'con-dan',
    type: 'music',
    typeLabel: 'Trò chơi dân gian Brâu',
    prompt: 'Hoạt động nào là trò chơi dân gian từng được ghi nhận trong đời sống của người Brâu?',
    options: [
      'Đi cà kheo',
      'Bắn nỏ trúng đích',
      'Đẩy gậy buôn làng',
      'Kéo co truyền thống'
    ],
    correctIndex: 0,
    explanation: 'Đi cà kheo là trò chơi dân gian từng được ghi nhận trong đời sống của người Brâu.',
    sourceCitation: 'Tư liệu sinh hoạt văn hóa dân tộc Brâu',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-br-9',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi tham gia hoạt động tìm hiểu về Chiêng Tha, em nên ứng xử như thế nào?',
    options: [
      'Lắng nghe người hướng dẫn và tôn trọng ý nghĩa của nhạc cụ',
      'Tự ý sử dụng khi chưa được cho phép',
      'Đùa nghịch và làm hỏng nhạc cụ',
      'Cho rằng mọi loại chiêng đều giống nhau'
    ],
    correctIndex: 0,
    explanation: 'Lắng nghe người hướng dẫn và tôn trọng ý nghĩa của Chiêng Tha thể hiện thái độ đúng mực với di sản cộng đồng.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  },
  {
    id: 'q-br-10',
    localityId: 'bo-y-ngoc-hoi',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi làm sản phẩm giới thiệu về người Brâu, em thấy một hình ảnh văn hóa của dân tộc khác bị ghi nhầm thành văn hóa Brâu. Em nên làm gì?',
    options: [
      'Kiểm tra tư liệu và chỉnh sửa cho đúng cộng đồng',
      'Giữ nguyên vì hình ảnh đẹp',
      'Xóa tên dân tộc để tránh phải sửa',
      'Ghi tất cả thành văn hóa chung của Tây Nguyên'
    ],
    correctIndex: 0,
    explanation: 'Kiểm tra tư liệu và chỉnh sửa đúng cộng đồng giúp tránh nhầm lẫn bản sắc giữa các dân tộc.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  },

  // =========================================================
  // PHẦN III. DÂN TỘC XƠ ĐĂNG (tu-mo-rong-dak-to) - 8 kiến thức + 2 tình huống
  // =========================================================
  {
    id: 'q-xd-1',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Ngôn ngữ Xơ Đăng',
    prompt: 'Tiếng nói của người Xơ Đăng thuộc nhóm ngôn ngữ nào?',
    options: [
      'Môn – Khơ-me',
      'Tày – Thái',
      'Nam Đảo',
      "H'Mông – Dao"
    ],
    correctIndex: 0,
    explanation: 'Tiếng nói của người Xơ Đăng thuộc nhóm Môn – Khơ-me (ngữ hệ Nam Á).',
    sourceCitation: 'Tư liệu dân tộc học người Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-xd-2',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Nhóm địa phương Xơ Đăng',
    prompt: 'Người Xơ Đăng có những nhóm địa phương nào được ghi nhận?',
    options: [
      'Ca Dong, Tơ Đrá, Mnâm, Ha-lăng, Xơ-teng',
      'Gié, Triêng, Ve, Bnoong',
      'Ê Đê, Jrai (Gia Rai), Chăm, Raglai',
      'Kinh, Mường, Tày, Nùng'
    ],
    correctIndex: 0,
    explanation: 'Các nhóm địa phương được ghi nhận của người Xơ Đăng gồm Ca Dong, Tơ Đrá, Mnâm, Ha-lăng và Xơ-teng.',
    sourceCitation: 'Tư liệu dân tộc học người Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-xd-3',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'pattern',
    typeLabel: 'Nghệ thuật trang trí Xơ Đăng',
    prompt: 'Ba màu truyền thống thường được nhắc đến trong nghệ thuật trang trí của người Xơ Đăng là gì?',
    options: [
      'Đen, đỏ, trắng',
      'Xanh, vàng, tím',
      'Hồng, cam, nâu',
      'Xanh dương, bạc, vàng'
    ],
    correctIndex: 0,
    explanation: 'Đen, đỏ và trắng là ba màu truyền thống thường được nhắc đến trong nghệ thuật trang trí của người Xơ Đăng.',
    sourceCitation: 'Tư liệu nghệ thuật trang trí dân tộc Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-xd-4',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'hieu-biet',
    type: 'architecture',
    typeLabel: 'Kiến trúc cộng đồng Xơ Đăng',
    prompt: 'Công trình kiến trúc nào thường giữ vai trò quan trọng trong sinh hoạt cộng đồng của nhiều làng Xơ Đăng?',
    options: [
      'Nhà rông',
      'Nhà mồ có tượng bao quanh',
      'Nhà chòi canh rẫy chung',
      'Kho thóc cộng đồng của làng'
    ],
    correctIndex: 0,
    explanation: 'Nhà rông là công trình kiến trúc giữ vai trò quan trọng trong sinh hoạt cộng đồng của nhiều làng Xơ Đăng.',
    sourceCitation: 'Tư liệu kiến trúc truyền thống người Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-xd-5',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'con-dan',
    type: 'instrument',
    typeLabel: 'Nhạc cụ truyền thống Xơ Đăng',
    prompt: 'Nhạc cụ nào sau đây được biết đến trong âm nhạc truyền thống của người Xơ Đăng?',
    options: [
      'Đàn t’rưng',
      'Đàn Đinh Tút',
      'Sáo trúc Klông Pút',
      'Trống Chiêng Tha'
    ],
    correctIndex: 0,
    explanation: 'Đàn t’rưng được biết đến trong đời sống âm nhạc truyền thống của người Xơ Đăng.',
    sourceCitation: 'Tư liệu âm nhạc dân gian người Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-xd-6',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'con-dan',
    type: 'craft',
    typeLabel: 'Nghề thủ công Xơ Đăng',
    prompt: 'Nghề thủ công nào được ghi nhận trong đời sống truyền thống của người Xơ Đăng?',
    options: [
      'Đan lát và dệt thổ cẩm',
      'Đẽo tượng gỗ và làm thuyền độc mộc',
      'Làm đồ gốm nung thủ công',
      'Chế tác cung nỏ săn bắn'
    ],
    correctIndex: 0,
    explanation: 'Đan lát và dệt thổ cẩm là các nghề thủ công được ghi nhận trong đời sống truyền thống người Xơ Đăng.',
    sourceCitation: 'Tư liệu thủ công truyền thống người Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-xd-7',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'con-dan',
    type: 'craft',
    typeLabel: 'Nghề kim loại Xơ Đăng',
    prompt: 'Trong một số nhóm người Xơ Đăng, nghề truyền thống nào gắn với việc chế tác công cụ lao động bằng kim loại?',
    options: [
      'Nghề rèn',
      'Nghề đan gùi',
      'Nghề tạc tượng',
      'Nghề dệt vải'
    ],
    correctIndex: 0,
    explanation: 'Nghề rèn gắn với việc chế tác công cụ lao động bằng kim loại ở một số nhóm người Xơ Đăng.',
    sourceCitation: 'Tư liệu thủ công truyền thống người Xơ Đăng',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-xd-8',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'con-dan',
    type: 'festival',
    typeLabel: 'Nghi lễ truyền thống Xơ Đăng',
    prompt: 'Các nghi lễ truyền thống của người Xơ Đăng thường gắn với những mong ước nào?',
    options: [
      'Cầu mùa, cầu an và tạ ơn thần linh',
      'Cầu săn bắt được nhiều muông thú trên rừng',
      'Cầu bình an cho đàn trâu bò không bị dịch bệnh',
      'Cầu cho bến nước của buôn làng luôn dồi dào'
    ],
    correctIndex: 0,
    explanation: 'Các nghi lễ truyền thống của người Xơ Đăng thường hướng đến cầu mùa, cầu an và tạ ơn thần linh.',
    sourceCitation: 'Tư liệu nghi lễ dân tộc Xơ Đăng',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-xd-9',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi tham quan nhà rông Xơ Đăng, em thấy một số hiện vật truyền thống được trưng bày. Em nên làm gì?',
    options: [
      'Quan sát, tìm hiểu và không tự ý di chuyển hiện vật',
      'Tự ý mang hiện vật ra ngoài',
      'Khắc tên mình lên hiện vật',
      'Sử dụng hiện vật làm đồ chơi'
    ],
    correctIndex: 0,
    explanation: 'Quan sát, tìm hiểu và không tự ý di chuyển hiện vật là cách ứng xử tôn trọng không gian di sản.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  },
  {
    id: 'q-xd-10',
    localityId: 'tu-mo-rong-dak-to',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi được giao thực hiện một sản phẩm giới thiệu trang phục Xơ Đăng, em nên làm gì để sản phẩm có độ chính xác cao?',
    options: [
      'Tìm hiểu hoa văn, màu sắc và tư liệu thực tế của cộng đồng',
      'Tự thêm mọi hoa văn mình thích rồi khẳng định là truyền thống',
      'Sao chép trang phục của dân tộc khác',
      'Chỉ sử dụng hình ảnh trang phục hiện đại'
    ],
    correctIndex: 0,
    explanation: 'Tìm hiểu hoa văn, màu sắc và tư liệu thực tế của cộng đồng giúp sản phẩm phản ánh đúng văn hóa Xơ Đăng.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  },

  // =========================================================
  // PHẦN IV. DÂN TỘC HRÊ (mang-den-kon-plong) - 8 kiến thức + 2 tình huống
  // =========================================================
  {
    id: 'q-hr-1',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'history',
    typeLabel: 'Ngôn ngữ Hrê',
    prompt: 'Tiếng nói của người Hrê thuộc nhóm ngôn ngữ nào?',
    options: [
      'Môn – Khơ-me',
      'Tày – Thái',
      'Nam Đảo',
      "H'Mông – Dao"
    ],
    correctIndex: 0,
    explanation: 'Tiếng nói của người Hrê thuộc nhóm Môn – Khơ-me (ngữ hệ Nam Á).',
    sourceCitation: 'Tư liệu dân tộc học người Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-hr-2',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'craft',
    typeLabel: 'Sản xuất truyền thống Hrê',
    prompt: 'Hoạt động sản xuất nào có vai trò quan trọng trong đời sống truyền thống của người Hrê?',
    options: [
      'Trồng lúa nước',
      'Làm nương rẫy du canh vùng núi cao',
      'Chăn thả gia súc du mục',
      'Săn bắn và khai thác lâm thổ sản'
    ],
    correctIndex: 0,
    explanation: 'Trồng lúa nước là hoạt động sản xuất có vai trò quan trọng trong đời sống truyền thống của người Hrê.',
    sourceCitation: 'Tư liệu dân tộc học người Hrê',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-hr-3',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'architecture',
    typeLabel: 'Nhà truyền thống Hrê',
    prompt: 'Kiểu nhà truyền thống của người Hrê được Bảo tàng Dân tộc học Việt Nam giới thiệu là gì?',
    options: [
      'Nhà sàn',
      'Nhà trệt tường đất',
      'Nhà nửa sàn nửa đất',
      'Nhà vách nứa che tạm trên nương'
    ],
    correctIndex: 0,
    explanation: 'Bảo tàng Dân tộc học Việt Nam giới thiệu nhà sàn là kiểu nhà truyền thống của người Hrê.',
    sourceCitation: 'Bảo tàng Dân tộc học Việt Nam – Kiến trúc người Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 100
  },
  {
    id: 'q-hr-4',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'hieu-biet',
    type: 'craft',
    typeLabel: 'Nghề thủ công Hrê',
    prompt: 'Nghề thủ công nào được ghi nhận là phát triển trong đời sống truyền thống của người Hrê?',
    options: [
      'Dệt vải và đan lát',
      'Đẽo thuyền độc mộc và tạc tượng',
      'Làm đồ gốm tráng men',
      'Luyện kim đúc đồng'
    ],
    correctIndex: 0,
    explanation: 'Dệt vải và đan lát phát triển mạnh trong đời sống truyền thống của người Hrê.',
    sourceCitation: 'Tư liệu thủ công truyền thống người Hrê',
    provenance: 'Thông tin nghiên cứu',
    points: 100
  },
  {
    id: 'q-hr-5',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'con-dan',
    type: 'instrument',
    typeLabel: 'Âm nhạc truyền thống Hrê',
    prompt: 'Trong âm nhạc truyền thống của người Hrê, loại nhạc cụ nào có vị trí quan trọng?',
    options: [
      'Cồng chiêng',
      'Đàn T’rưng',
      'Sáo Đinh Tút',
      'Đàn Goong'
    ],
    correctIndex: 0,
    explanation: 'Cồng chiêng giữ vị trí quan trọng trong âm nhạc truyền thống của người Hrê.',
    sourceCitation: 'Tư liệu âm nhạc dân gian người Hrê',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-hr-6',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'con-dan',
    type: 'music',
    typeLabel: 'Dân ca người Hrê',
    prompt: 'Những làn điệu dân ca nào được ghi nhận trong văn hóa âm nhạc của người Hrê?',
    options: [
      'Ka-lêu và Ka-choi',
      'Quan họ và ca trù',
      'Hò mái nhì và hát xoan',
      'Đờn ca tài tử và cải lương'
    ],
    correctIndex: 0,
    explanation: 'Ka-lêu và Ka-choi là những làn điệu dân ca được ghi nhận trong văn hóa âm nhạc người Hrê.',
    sourceCitation: 'Tư liệu âm nhạc dân gian người Hrê',
    provenance: 'Thông tin nghiên cứu',
    points: 150
  },
  {
    id: 'q-hr-7',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'con-dan',
    type: 'instrument',
    typeLabel: 'Chiêng Ba người Hrê',
    prompt: 'Chiêng Ba của người Hrê được cấu thành từ bao nhiêu chiếc chiêng?',
    options: [
      'Ba chiếc',
      'Hai chiếc',
      'Bốn chiếc',
      'Sáu chiếc'
    ],
    correctIndex: 0,
    explanation: 'Bộ Chiêng Ba của người Hrê được cấu thành từ ba chiếc chiêng.',
    sourceCitation: 'Tư liệu nghệ thuật trình diễn Chiêng Ba người Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-hr-8',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'con-dan',
    type: 'instrument',
    typeLabel: 'Nghệ thuật Chiêng Ba Hrê',
    prompt: 'Theo tư liệu về nghệ thuật trình diễn Chiêng Ba của người Hrê, chiếc chiêng lớn nhất được gọi là gì?',
    options: [
      'Chinh Vông hoặc chinh cha',
      'Chinh Túc hoặc chinh con',
      'Chinh Tum hoặc chinh mẹ',
      'Chiêng Tha'
    ],
    correctIndex: 0,
    explanation: 'Trong bộ Chiêng Ba của người Hrê, chiếc chiêng lớn nhất được gọi là Chinh Vông hoặc chinh cha.',
    sourceCitation: 'Tư liệu nghệ thuật trình diễn Chiêng Ba người Hrê',
    provenance: 'Tư liệu lịch sử',
    points: 150
  },
  {
    id: 'q-hr-9',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi được nghe một làn điệu dân ca Hrê, em nên làm gì để thể hiện sự tôn trọng?',
    options: [
      'Lắng nghe, tìm hiểu nội dung và tôn trọng người trình diễn',
      'Cười đùa và cố tình làm gián đoạn',
      'Cho rằng dân ca không còn giá trị',
      'Tự ý thay đổi lời hát rồi giới thiệu là bản gốc'
    ],
    correctIndex: 0,
    explanation: 'Lắng nghe, tìm hiểu nội dung và tôn trọng người trình diễn là cách trân trọng di sản dân ca Hrê.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  },
  {
    id: 'q-hr-10',
    localityId: 'mang-den-kon-plong',
    difficultyTier: 'bac-thay',
    type: 'scenario',
    typeLabel: 'Tình huống xử lý',
    prompt: 'Khi tìm hiểu nghề dệt truyền thống của người Hrê, em muốn giới thiệu nghề này đến các bạn. Cách làm nào phù hợp nhất?',
    options: [
      'Tìm hiểu quy trình dệt và giá trị của nghề từ người có kinh nghiệm',
      'Tự sáng tác một quy trình rồi giới thiệu là truyền thống',
      'Chỉ quan tâm đến giá bán sản phẩm',
      'Cho rằng nghề dệt không cần được bảo tồn'
    ],
    correctIndex: 0,
    explanation: 'Tìm hiểu quy trình dệt và giá trị nghề từ người có kinh nghiệm giúp giới thiệu chính xác và góp phần bảo tồn.',
    sourceCitation: 'Ngân hàng câu hỏi tình huống Sắc Màu Đại Ngàn',
    provenance: 'Nội dung mô phỏng trò chơi',
    points: 200
  }
];
