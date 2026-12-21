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
    "levelLabel": "Chặng 1 · Làm quen",
    "questionCount": 5,
    "pointsPerQuestion": 100,
    "description": "Làm quen với hoa văn thổ cẩm, nếp nhà rông – nhà sàn, nhạc cụ và điệu múa Xoang của từng cộng đồng.",
    "accentHex": "#86EFAC"
  },
  {
    "id": "con-dan",
    "order": 2,
    "name": "Con dân",
    "levelLabel": "Chặng 2 · Am hiểu",
    "questionCount": 5,
    "pointsPerQuestion": 150,
    "description": "Tìm hiểu sâu hơn về cội nguồn buôn làng, phong tục cưới hỏi, nghề thủ công và hương vị ẩm thực địa phương.",
    "accentHex": "#F59E0B"
  },
  {
    "id": "bac-thay",
    "order": 3,
    "name": "Bậc thầy",
    "levelLabel": "Chặng 3 · Chuyên sâu",
    "questionCount": 5,
    "pointsPerQuestion": 220,
    "description": "Khám phá cách tạo âm của nhạc cụ, ý nghĩa biểu tượng truyền thống và cách ứng xử văn minh để giữ gìn di sản.",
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
    "id": "tq-4",
    "localityId": "sa-thay-lang-le",
    "difficultyTier": "hieu-biet",
    "type": "pattern",
    "typeLabel": "Thổ cẩm Rơ Măm",
    "prompt": "Màu nền chính của thổ cẩm người Rơ Măm là gì?",
    "options": [
      "Màu trắng bông mộc",
      "Màu đen chàm sẫm",
      "Màu đỏ sẫm vỏ cây",
      "Màu nâu đất mộc"
    ],
    "correctIndex": 0,
    "explanation": "Trang phục Rơ Măm Làng Le nổi tiếng với nền vải bông trắng mộc không nhuộm, điểm viền hoặc hoa văn hình học đỏ.",
    "sourceCitation": "Tư liệu trang phục dân tộc Rơ Măm",
    "provenance": "Thông tin nghiên cứu",
    "points": 100
  },
  {
    "id": "tq-6",
    "localityId": "kon-tum-dak-bla",
    "difficultyTier": "con-dan",
    "type": "architecture",
    "typeLabel": "Nhà rông Ba Na",
    "prompt": "Cột kèo nhà rông Ba Na nối với nhau bằng gì?",
    "options": [
      "Mộng gỗ và dây mây",
      "Chốt tre và nẹp nứa",
      "Khung sắt bọc kẽm",
      "Dây dù bện chặt"
    ],
    "correctIndex": 0,
    "explanation": "Kỹ thuật ghép mộng gỗ và buộc dây mây giúp mái nhà rông đàn hồi bền bỉ qua nhiều mùa gió mưa.",
    "sourceCitation": "Di sản kiến trúc nhà rông Ba Na",
    "provenance": "Tư liệu lịch sử",
    "points": 150
  },
  {
    "id": "tq-8",
    "localityId": "sa-thay-ia-chim-ia-hdrai",
    "difficultyTier": "con-dan",
    "type": "architecture",
    "typeLabel": "Nhà dài Jrai (Gia Rai) Tây Quảng Ngãi",
    "prompt": "Tại vùng Tây Quảng Ngãi, nhà sàn dài của người Jrai (Gia Rai) nối thêm gian mới khi nào?",
    "options": [
      "Khi con gái lập gia đình",
      "Khi kho thóc rẫy đầy ắp",
      "Khi con trai lớn dựng vợ",
      "Khi già làng cho phép mở rộng"
    ],
    "correctIndex": 0,
    "explanation": "Nhà dài của đồng bào Jrai (Gia Rai) ở Tây Quảng Ngãi nối gian phản ánh cấu trúc gia đình mẫu hệ quây quần gắn bó qua các thế hệ.",
    "sourceCitation": "Dân tộc học Jrai (Gia Rai) Tây Quảng Ngãi",
    "provenance": "Tư liệu lịch sử",
    "points": 150
  },
  {
    "id": "tq-13",
    "localityId": "kon-tum-dak-bla",
    "difficultyTier": "bac-thay",
    "type": "history",
    "typeLabel": "Thủy văn & Địa văn hóa",
    "prompt": "Con sông nào chảy qua vùng người Ba Na?",
    "options": [
      "Sông Đăk Bla",
      "Sông Trà Bồng",
      "Sông Pô Kô",
      "Sông Trà Khúc"
    ],
    "correctIndex": 0,
    "explanation": "Sông Đăk Bla chảy từ Đông sang Tây qua vùng Ba Na trước khi hợp dòng với Pô Kô hình thành sông Sê San.",
    "sourceCitation": "Địa chí thủy văn vùng phía Tây tỉnh Quảng Ngãi",
    "provenance": "Tư liệu lịch sử",
    "points": 220
  },
  {
    "id": "tq-14",
    "localityId": "sa-thay-ia-chim-ia-hdrai",
    "difficultyTier": "bac-thay",
    "type": "history",
    "typeLabel": "Ngữ hệ dân tộc Tây Quảng Ngãi",
    "prompt": "Trong 7 dân tộc cư trú tại vùng Tây Quảng Ngãi, dân tộc nào thuộc ngữ hệ Nam Đảo?",
    "options": [
      "Dân tộc Jrai (Gia Rai)",
      "Dân tộc Xơ Đăng",
      "Dân tộc Ba Na",
      "Dân tộc Hrê"
    ],
    "correctIndex": 0,
    "explanation": "Trong 7 dân tộc tại vùng Tây Quảng Ngãi, có 6 dân tộc thuộc ngữ hệ Nam Á và riêng người Jrai (Gia Rai) thuộc ngữ hệ Nam Đảo.",
    "sourceCitation": "Phân loại ngữ hệ học các dân tộc Tây Quảng Ngãi",
    "provenance": "Thông tin nghiên cứu",
    "points": 220
  },
  {
    "id": "tq-15",
    "localityId": "sa-thay-ia-chim-ia-hdrai",
    "difficultyTier": "bac-thay",
    "type": "music",
    "typeLabel": "Múa Xoang & ý nghĩa",
    "prompt": "Trong lễ hội Tây Quảng Ngãi, múa Xoang thường đi cùng nhạc cụ nào?",
    "options": [
      "Cồng chiêng",
      "Đàn T’rưng",
      "Sáo Đinh Tút",
      "Trống Hơ-gơr"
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
    "description": "Khép lại chặng đường tìm hiểu cộng đồng đầu tiên trên bản đồ di sản.",
    "conditionLabel": "Hoàn thành tối thiểu 1/7 chương",
    "accentHex": "#86EFAC"
  },
  {
    "id": "gong-keeper",
    "title": "Người Giữ Nhịp Chiêng Biên Cương",
    "description": "Nghe trọn tiếng Đinh Tút của người Giẻ Triêng và âm vang Chiêng Tha của đồng bào Brâu.",
    "conditionLabel": "Hoàn thành Chương 1 & Chương 2",
    "accentHex": "#DC2626"
  },
  {
    "id": "highland-architect",
    "title": "Nghệ Nhân Mái Rông Đại Ngàn",
    "description": "Ghé thăm mái nhà rông Xơ Đăng dưới chân Ngọc Linh và dáng mái lưỡi rìu Ba Na bên sông Đăk Bla.",
    "conditionLabel": "Hoàn thành Chương 3 & Chương 5",
    "accentHex": "#F59E0B"
  },
  {
    "id": "lang-teng-weaver",
    "title": "Sứ Giả Mắt Chim Làng Teng",
    "description": "Chạm tay vào ba sắc thổ cẩm Làng Teng và lắng nghe tiếng đàn Broóc của người Hrê.",
    "conditionLabel": "Hoàn thành Chương 4",
    "accentHex": "#991B1B"
  },
  {
    "id": "rare-heritage-friend",
    "title": "Người Bạn Cộng Đồng Rất Ít Người",
    "description": "Đồng hành cùng hai cộng đồng rất ít người là Brâu (Đăk Mế) và Rơ Măm (Làng Le).",
    "conditionLabel": "Hoàn thành Chương 2 & Chương 6",
    "accentHex": "#E5DEC9"
  },
  {
    "id": "master-explorer",
    "title": "Người giữ lửa của Đại Ngàn",
    "description": "Đi trọn 7 miền di sản và cùng thắp sáng vòng múa Xoang bên bếp lửa 7 dân tộc.",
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
