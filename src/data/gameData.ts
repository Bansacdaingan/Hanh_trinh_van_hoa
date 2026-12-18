import type {
  Achievement,
  GameQuestion,
  QuestionDifficultyTier,
  QuestionTierMeta
} from '../types/cultural';
import { CHAPTER_QUESTIONS_PART_1 } from './chapterQuestionsPart1';
import { CHAPTER_QUESTIONS_PART_2 } from './chapterQuestionsPart2';

export const QUESTION_TIERS: QuestionTierMeta[] = [
  {
    "id": "hieu-biet",
    "order": 1,
    "name": "Hiểu biết",
    "levelLabel": "Cấp bậc 1 · Khởi đầu",
    "questionCount": 5,
    "pointsPerQuestion": 100,
    "description": "Nhận diện biểu tượng thổ cẩm, kiến trúc nhà rông –  nhà sàn, nhạc cụ, đặc sản và điệu múa Xoang của từng địa phương.",
    "accentHex": "#86EFAC"
  },
  {
    "id": "con-dan",
    "order": 2,
    "name": "Con dân",
    "levelLabel": "Cấp bậc 2 · Am hiểu",
    "questionCount": 5,
    "pointsPerQuestion": 150,
    "description": "Hiểu sâu lịch sử định cư, phong tục tập quán, kỹ nghệ thủ công, ẩm thực và ý nghĩa cộng đồng của múa Xoang.",
    "accentHex": "#F59E0B"
  },
  {
    "id": "bac-thay",
    "order": 3,
    "name": "Bậc thầy",
    "levelLabel": "Cấp bậc 3 · Chuyên sâu",
    "questionCount": 5,
    "pointsPerQuestion": 220,
    "description": "Phân tích chuyên sâu cơ chế âm học nhạc cụ, triết lý biểu tượng, triết lý vòng múa Xoang và giải pháp bảo tồn di sản.",
    "accentHex": "#FCA5A5"
  }
];

export const QUESTION_TIER_MAP: Record<QuestionDifficultyTier, QuestionTierMeta> = QUESTION_TIERS.reduce(
  (acc, tier) => {
    acc[tier.id] = tier;
    return acc;
  },
  {} as Record<QuestionDifficultyTier, QuestionTierMeta>
);

export const GAME_QUESTIONS: GameQuestion[] = [
  ...CHAPTER_QUESTIONS_PART_1,
  ...CHAPTER_QUESTIONS_PART_2
];

export const TIERED_QUIZ_QUESTIONS: GameQuestion[] = [
  {
    "id": "tq-1",
    "localityId": "dak-pek",
    "difficultyTier": "hieu-biet",
    "type": "architecture",
    "typeLabel": "Kiến trúc bản địa",
    "prompt": "Mái nhà rông của đồng bào Giẻ Triêng vùng Xã Đăk Pek mang hình dáng đặc trưng nào để chống gió núi mạnh?",
    "options": [
      "Mái khum tròn hình mai rùa",
      "Mái bằng lợp tôn phẳng",
      "Mái chóp nhọn bằng kính",
      "Mái ngói cong đình làng"
    ],
    "correctIndex": 0,
    "explanation": "Nhà rông Giẻ Triêng có mái vòm khum tròn tựa mai rùa rất vững chắc trước gió Đèo Lò Xo.",
    "sourceCitation": "Kiến trúc cổ truyền Giẻ Triêng",
    "provenance": "Tư liệu lịch sử",
    "points": 100
  },
  {
    "id": "tq-2",
    "localityId": "bo-y-ngoc-hoi",
    "difficultyTier": "hieu-biet",
    "type": "instrument",
    "typeLabel": "Nhạc cụ quý hiếm",
    "prompt": "Bộ nhạc cụ đồng thiêng của dân tộc Brâu tại làng Đăk Mế (Bờ Y – Ngọc Hồi) chỉ gồm mấy chiếc?",
    "options": [
      "2 chiếc (Bộ Chiêng Tha)",
      "12 chiếc xếp thành dàn treo",
      "24 thanh đá khắc rãnh",
      "1 chiếc trống đồng Đông Sơn"
    ],
    "correctIndex": 0,
    "explanation": "Bộ Chiêng Tha gồm 2 chiếc chiêng vợ và chiêng chồng nhưng có bồi âm trầm ngân vang sâu thẳm.",
    "sourceCitation": "Hồ sơ Di sản Chiêng Tha dân tộc Brâu",
    "provenance": "Thông tin nghiên cứu",
    "points": 100
  },
  {
    "id": "tq-3",
    "localityId": "tu-mo-rong-dak-to",
    "difficultyTier": "hieu-biet",
    "type": "pattern",
    "typeLabel": "Thổ cẩm Xơ Đăng",
    "prompt": "Thổ cẩm dân tộc Xơ Đăng tiêu biểu với sự phối hợp các màu sắc và họa tiết đặc trưng nào?",
    "options": [
      "Xanh đậm, đỏ, xanh lá, xanh nước biển cùng sọc ngang nhiều màu, đường cong hình sin và hoa nhỏ tại điểm uốn",
      "Màu trắng trơn hoàn toàn không chỉ màu",
      "Màu vàng đồng in hoa văn chữ Hán",
      "Màu tím pastel kẻ ca-rô"
    ],
    "correctIndex": 0,
    "explanation": "Thổ cẩm Xơ Đăng nổi bật với gam xanh đậm – đỏ – xanh lá – xanh nước biển và đường sin điểm hoa nhỏ.",
    "sourceCitation": "Tổng hợp hoa văn thổ cẩm 7 dân tộc bản địa Kon Tum",
    "provenance": "Thông tin nghiên cứu",
    "points": 100
  },
  {
    "id": "tq-4",
    "localityId": "sa-thay-lang-le",
    "difficultyTier": "hieu-biet",
    "type": "pattern",
    "typeLabel": "Thổ cẩm Rơ Măm",
    "prompt": "Màu sắc chủ đạo của thổ cẩm truyền thống dân tộc Rơ Măm tại Làng Le (Xã Mô Rai) là màu nào?",
    "options": [
      "Màu vải bông trắng mộc nguyên không nhuộm điểm viền hoặc hoa văn hình học đỏ",
      "Màu đen tuyền toàn thân không có chỉ trắng",
      "Màu xanh lá neon",
      "Màu cam đất pha vàng"
    ],
    "correctIndex": 0,
    "explanation": "Trang phục Rơ Măm Làng Le nổi tiếng với nền vải bông trắng mộc không nhuộm, điểm viền hoặc hoa văn hình học đỏ.",
    "sourceCitation": "Tư liệu trang phục dân tộc Rơ Măm",
    "provenance": "Thông tin nghiên cứu",
    "points": 100
  },
  {
    "id": "tq-5",
    "localityId": "mang-den-kon-plong",
    "difficultyTier": "hieu-biet",
    "type": "music",
    "typeLabel": "Múa Xoang & ý nghĩa",
    "prompt": "Trong lễ hội cộng đồng của các dân tộc Tây Quảng Ngãi, vòng múa Xoang mang ý nghĩa cốt lõi nào?",
    "options": [
      "Gắn kết tình đoàn kết cộng đồng, bày tỏ niềm vui mùa vụ và lòng biết ơn thiên nhiên, tổ tiên",
      "Phân chia thắng thua cá nhân theo điểm số",
      "Cấm người trẻ tuổi tham gia cùng người lớn",
      "Tách biệt từng gia đình không giao lưu với nhau"
    ],
    "correctIndex": 0,
    "explanation": "Vòng tay nối nhịp múa Xoang quanh bếp lửa hoặc cây nêu là biểu tượng đẹp nhất của tinh thần cộng đồng đại ngàn.",
    "sourceCitation": "Nghệ thuật múa Xoang Tây Nguyên",
    "provenance": "Thông tin nghiên cứu",
    "points": 100
  },
  {
    "id": "tq-6",
    "localityId": "kon-tum-dak-bla",
    "difficultyTier": "con-dan",
    "type": "architecture",
    "typeLabel": "Nhà rông Ba Na",
    "prompt": "Nhà rông Ba Na mái lưỡi rìu cao 14–18 m liên kết toàn bộ cột kèo truyền thống bằng vật liệu gì?",
    "options": [
      "Ngàm mộng gỗ và dây lạt mây tự nhiên không dùng đinh sắt",
      "Đinh vít thép và thanh giằng bê tông",
      "Mối hàn điện hồ quang",
      "Keo công nghiệp epoxy"
    ],
    "correctIndex": 0,
    "explanation": "Kỹ thuật ghép mộng gỗ và buộc dây mây giúp mái nhà rông đàn hồi bền bỉ qua nhiều mùa gió mưa.",
    "sourceCitation": "Di sản kiến trúc nhà rông Ba Na",
    "provenance": "Tư liệu lịch sử",
    "points": 150
  },
  {
    "id": "tq-7",
    "localityId": "mang-den-kon-plong",
    "difficultyTier": "con-dan",
    "type": "pattern",
    "typeLabel": "Di sản Làng Teng",
    "prompt": "Nghề dệt thổ cẩm Làng Teng của dân tộc Hrê sử dụng ba sắc màu kinh điển nào cùng họa tiết mắt chim?",
    "options": [
      "Đỏ – Đen – Trắng từ thuốc nhuộm thảo mộc tự nhiên",
      "Xanh dương – Tím – Vàng kim",
      "Xám – Nâu – Bạc ánh kim",
      "Hồng – Trắng – Xanh bạc hà"
    ],
    "correctIndex": 0,
    "explanation": "Thổ cẩm Làng Teng (Di sản quốc gia) nổi tiếng với ba sắc đỏ – đen – trắng và mắt chim hình thoi tinh xảo.",
    "sourceCitation": "Hồ sơ Di sản Quốc gia Làng Teng",
    "provenance": "Tư liệu lịch sử",
    "points": 150
  },
  {
    "id": "tq-8",
    "localityId": "sa-thay-ia-chim-ia-hdrai",
    "difficultyTier": "con-dan",
    "type": "architecture",
    "typeLabel": "Nhà dài Gia Rai",
    "prompt": "Vì sao ngôi nhà dài truyền thống của đồng bào Gia Rai có thể kéo dài qua nhiều gian với nhiều cầu thang?",
    "options": [
      "Theo truyền thống mẫu hệ, mỗi khi con gái lập gia đình lại nối dài thêm một gian mới vào nhà chung",
      "Vì dùng làm nhà kho chứa máy móc công nghiệp",
      "Do quy định bắt buộc phải dài bằng chiều rộng sông Sê San",
      "Để mở siêu thị bán hàng ven quốc lộ"
    ],
    "correctIndex": 0,
    "explanation": "Nhà dài nối gian phản ánh cấu trúc gia đình mẫu hệ quây quần gắn bó qua các thế hệ của người Gia Rai.",
    "sourceCitation": "Dân tộc học Gia Rai Tây Nguyên",
    "provenance": "Tư liệu lịch sử",
    "points": 150
  },
  {
    "id": "tq-9",
    "localityId": "tu-mo-rong-dak-to",
    "difficultyTier": "con-dan",
    "type": "craft",
    "typeLabel": "Kỹ nghệ Xơ Đăng",
    "prompt": "Nhóm địa phương Xơ Đăng nào nổi danh khắp vùng với nghề rèn truyền thống dùng ống thổi gió hai xi-lanh?",
    "options": [
      "Nhóm Xơ Đăng Tơ-đrá",
      "Nhóm Thái Đen",
      "Nhóm Chăm H’roi",
      "Nhóm Mường Bi"
    ],
    "correctIndex": 0,
    "explanation": "Người Xơ Đăng nhóm Tơ-đrá lưu giữ kỹ thuật luyện sắt và rèn rựa, dao đi rừng nổi tiếng toàn Bắc Tây Nguyên.",
    "sourceCitation": "Thủ công truyền thống Bắc Tây Nguyên",
    "provenance": "Tư liệu lịch sử",
    "points": 150
  },
  {
    "id": "tq-10",
    "localityId": "dak-pek",
    "difficultyTier": "con-dan",
    "type": "music",
    "typeLabel": "Múa Xoang & ý nghĩa",
    "prompt": "Vòng múa Xoang truyền thống di chuyển quanh cây nêu hoặc bếp lửa thường xoay theo chiều nào và mang ý nghĩa gì?",
    "options": [
      "Di chuyển ngược chiều kim đồng hồ trong vòng tròn mở, đón mời mọi người hòa nhập bình đẳng",
      "Đứng bất động theo hàng ngang một chiều",
      "Xoay tại chỗ thật nhanh như múa ba-lê đơn",
      "Chạy tách thành hai đội đối kháng"
    ],
    "correctIndex": 0,
    "explanation": "Vòng Xoang mở ngược chiều kim đồng hồ quanh tâm thiêng biểu trưng cho sự tuần hoàn mùa vụ và tấm lòng hiếu khách.",
    "sourceCitation": "Không gian văn hóa Cồng chiêng Tây Nguyên",
    "provenance": "Thông tin nghiên cứu",
    "points": 150
  },
  {
    "id": "tq-11",
    "localityId": "tu-mo-rong-dak-to",
    "difficultyTier": "bac-thay",
    "type": "instrument",
    "typeLabel": "Âm học nhạc cụ",
    "prompt": "So sánh cơ chế tạo âm giữa đàn Klong Put (Xơ Đăng) và đàn Broóc (Hrê), nhận định nào chính xác?",
    "options": [
      "Klong Put vỗ hơi trước miệng ống nứa làm cột khí cộng hưởng, còn Broóc gảy dây đồng kết hợp nhấp mở nửa quả bầu khô vào ngực tạo độ rung",
      "Cả hai đều là nhạc cụ đồng đúc không có bộ phận tre nứa",
      "Klong Put dùng dây thép còn Broóc vỗ bằng tay vào ống lồ ô",
      "Cả hai đều chỉ phát ra đúng một nốt nhạc duy nhất"
    ],
    "correctIndex": 0,
    "explanation": "Klong Put thuộc họ hơi cộng hưởng ống không thổi trực tiếp; Broóc thuộc họ dây gảy có hộp cộng hưởng quả bầu úp ngực.",
    "sourceCitation": "Nhạc khí học các dân tộc Tây Quảng Ngãi",
    "provenance": "Thông tin nghiên cứu",
    "points": 220
  },
  {
    "id": "tq-12",
    "localityId": "bo-y-ngoc-hoi",
    "difficultyTier": "bac-thay",
    "type": "pattern",
    "typeLabel": "Phân biệt bản sắc",
    "prompt": "Cặp nhận diện nào phân biệt CHÍNH XÁC nhất giữa hai cộng đồng rất ít người là Brâu (Đăk Mế) và Rơ Măm (Làng Le)?",
    "options": [
      "Brâu: thổ cẩm nền đen phối đỏ & bộ Chiêng Tha 2 chiếc · Rơ Măm: vải trắng bông mộc viền đỏ & lễ Mở cửa kho lúa",
      "Brâu: vải trắng bông mộc · Rơ Măm: Chiêng Tha 2 chiếc",
      "Cả hai cùng dùng chung một kiểu trang phục và lễ hội giống hệt nhau",
      "Brâu thuộc ngữ hệ Nam Đảo còn Rơ Măm thuộc ngữ hệ Hán – Tạng"
    ],
    "correctIndex": 0,
    "explanation": "Dù cùng là dân tộc rất ít người thuộc ngữ hệ Môn – Khơ Me, Brâu (đen phối đỏ, Chiêng Tha) và Rơ Măm (trắng bông mộc viền đỏ, Mở cửa kho lúa) có bản sắc rất riêng.",
    "sourceCitation": "Đối chiếu di sản Brâu – Rơ Măm",
    "provenance": "Thông tin nghiên cứu",
    "points": 220
  },
  {
    "id": "tq-13",
    "localityId": "kon-tum-dak-bla",
    "difficultyTier": "bac-thay",
    "type": "history",
    "typeLabel": "Thủy văn & Địa văn hóa",
    "prompt": "Hệ thống sông nào trên bản đồ Tây Quảng Ngãi chảy ngược từ Đông sang Tây rồi hợp lưu cùng sông Pô Kô tạo thành dòng Sê San?",
    "options": [
      "Sông Đăk Bla",
      "Sông Trà Bồng",
      "Sông Vệ",
      "Sông Thu Bồn"
    ],
    "correctIndex": 0,
    "explanation": "Sông Đăk Bla chảy từ Đông sang Tây qua vùng Ba Na trước khi hợp dòng với Pô Kô hình thành sông Sê San.",
    "sourceCitation": "Địa chí thủy văn vùng Kon Tum – Tây Quảng Ngãi",
    "provenance": "Tư liệu lịch sử",
    "points": 220
  },
  {
    "id": "tq-14",
    "localityId": "sa-thay-ia-chim-ia-hdrai",
    "difficultyTier": "bac-thay",
    "type": "history",
    "typeLabel": "Ngữ hệ 7 dân tộc",
    "prompt": "Khẳng định nào đúng về bức tranh ngữ hệ của 7 cộng đồng dân tộc Tây Quảng Ngãi trong dự án?",
    "options": [
      "6 dân tộc thuộc ngữ hệ Nam Á (Xơ Đăng, Ba Na, Giẻ Triêng, Brâu, Rơ Măm, Hrê) và 1 dân tộc thuộc ngữ hệ Nam Đảo (Gia Rai)",
      "Tất cả 7 dân tộc đều thuộc ngữ hệ Thái – Ka Đai",
      "Có 4 dân tộc thuộc ngữ hệ Hán – Tạng và 3 dân tộc Nam Đảo",
      "Không có dân tộc nào thuộc nhánh Môn – Khơ Me"
    ],
    "correctIndex": 0,
    "explanation": "Sự hiện diện song hành của nhánh Môn – Khơ Me (Nam Á) và Gia Rai (Nam Đảo) tạo nên chiều sâu giao lưu văn hóa đặc sắc tại Tây Quảng Ngãi.",
    "sourceCitation": "Phân loại ngữ hệ học Việt Nam",
    "provenance": "Thông tin nghiên cứu",
    "points": 220
  },
  {
    "id": "tq-15",
    "localityId": "sa-thay-ia-chim-ia-hdrai",
    "difficultyTier": "bac-thay",
    "type": "music",
    "typeLabel": "Múa Xoang & ý nghĩa",
    "prompt": "Vì sao trong các đại lễ vùng Tây Quảng Ngãi, múa Xoang luôn được xem là một chỉnh thể không thể tách rời khỏi Không gian văn hóa Cồng chiêng?",
    "options": [
      "Vì cồng chiêng tạo ra “nhịp thở” âm thanh dẫn dắt, còn bước chân và vòng tay múa Xoang cụ thể hóa tinh thần cộng đồng thành nghệ thuật sống động",
      "Vì người múa Xoang luôn phải tự mình vác cả bộ chiêng nặng trên vai khi nhảy",
      "Vì luật pháp cấm đánh cồng chiêng nếu không có đèn sân khấu",
      "Vì múa Xoang chỉ xuất hiện vào thế kỷ XXI"
    ],
    "correctIndex": 0,
    "explanation": "Âm nhạc cồng chiêng và vũ điệu Xoang cộng sinh tự nhiên: tiếng chiêng cất lên gọi bước chân nhập vòng, biến lễ hội thành di sản sống.",
    "sourceCitation": "Hồ sơ Không gian văn hóa Cồng chiêng Tây Nguyên",
    "provenance": "Thông tin nghiên cứu",
    "points": 220
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    "id": "first-step",
    "title": "Bước Chân Đầu Đại Ngàn",
    "description": "Hoàn thành trọn vẹn chương địa phương đầu tiên trên bản đồ Tây Quảng Ngãi.",
    "conditionLabel": "Hoàn thành tối thiểu 1/7 chương",
    "accentHex": "#86EFAC"
  },
  {
    "id": "gong-keeper",
    "title": "Người Giữ Nhịp Chiêng Biên Cương",
    "description": "Chinh phục cả Xã Đăk Pek (Đinh Tút) và Xã Bờ Y – Xã Ngọc Hồi (báu vật Chiêng Tha người Brâu).",
    "conditionLabel": "Hoàn thành Chương 1 & Chương 2",
    "accentHex": "#DC2626"
  },
  {
    "id": "highland-architect",
    "title": "Nghệ Nhân Mái Rông Đại Ngàn",
    "description": "Khám phá trọn vẹn miền núi Ngọc Linh Xơ Đăng (Xã Măng Ri – Xã Đăk Tô – Xã Đăk Hà) và mái nhà rông Ba Na bên sông Đăk Bla.",
    "conditionLabel": "Hoàn thành Chương 3 & Chương 5",
    "accentHex": "#F59E0B"
  },
  {
    "id": "lang-teng-weaver",
    "title": "Sứ Giả Mắt Chim Làng Teng",
    "description": "Hoàn thành hành trình cao nguyên Xã Măng Đen – Xã Kon Plông gắn với thổ cẩm Hrê Làng Teng.",
    "conditionLabel": "Hoàn thành Chương 4",
    "accentHex": "#991B1B"
  },
  {
    "id": "rare-heritage-friend",
    "title": "Người Bạn Cộng Đồng Rất Ít Người",
    "description": "Hoàn thành cả hai vùng di sản quý hiếm của dân tộc Brâu (Đăk Mế) và Rơ Măm (Làng Le).",
    "conditionLabel": "Hoàn thành Chương 2 & Chương 6",
    "accentHex": "#E5DEC9"
  },
  {
    "id": "master-explorer",
    "title": "Người giữ lửa của Đại Ngàn",
    "description": "Chinh phục toàn bộ 7/7 chương, mở khóa màn Vinh danh 7 chim thổ cẩm và Múa Xoang đống lửa 2D.",
    "conditionLabel": "Hoàn thành trọn vẹn 7/7 chương",
    "accentHex": "#FDE68A"
  }
];

export function shuffleQuestionOptions(question: GameQuestion): GameQuestion {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex
  }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = tmp;
  }
  return {
    ...question,
    options: indexed.map((item) => item.text),
    correctIndex: Math.max(0, indexed.findIndex((item) => item.isCorrect))
  };
}
