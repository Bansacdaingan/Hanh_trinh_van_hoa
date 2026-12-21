import type { EthnicGroupId } from '../types/cultural';

export interface InstrumentShowcaseSubtitle {
  index: number;
  phaseLabel: string;
  ethnicLine: string;
  vietnameseLine: string;
  acousticCue: string;
}

export interface InstrumentAudioProfile {
  ethnicId: EthnicGroupId;
  instrumentName: string;
  ethnicTerm: string;
  organologyCategory: string;
  materials: string;
  playingTechnique: string;
  acousticTimbre: string;
  ethnicLanguageLabel: string;
  quizClueSafeSubtitle: {
    ethnicPhonetic: string;
    vietnameseAcousticDesc: string;
  };
  showcaseSubtitles: InstrumentShowcaseSubtitle[];
}

export const INSTRUMENT_AUDIO_PROFILE_MAP: Record<EthnicGroupId, InstrumentAudioProfile> = {
  "xo-dang": {
    "ethnicId": "xo-dang",
    "instrumentName": "Đàn Klong Put",
    "ethnicTerm": "Klong Pút",
    "organologyCategory": "Nhạc cụ hơi cộng hưởng ống nứa (Không dùng dây, không thổi trực tiếp)",
    "materials": "5–9 ống nứa già có độ dài và đường kính khác nhau gác song song trên giá tre",
    "playingTechnique": "Chụm hai bàn tay vỗ dứt khoát trước miệng ống tạo luồng khí ép vang thành cao độ",
    "acousticTimbre": "Âm trầm ấm, êm sâu, mô phỏng tiếng gió lùa khe núi và hơi thở rừng Ngọc Linh",
    "ethnicLanguageLabel": "Phụ đề tiếng Xơ Đăng (minh họa phiên âm)",
    "quizClueSafeSubtitle": {
      "ethnicPhonetic": "“Pút... pút... klong đak prêh Ngọc Linh...”",
      "vietnameseAcousticDesc": "Âm ống nứa vỗ hơi trầm ấm dội nhẹ từ thấp lên cao."
    },
    "showcaseSubtitles": [
      {
        "index": 0,
        "phaseLabel": "Hồi 01 · Đánh thức ống nứa",
        "ethnicLine": "“Pút êm klong nứa, gọi gió đèo cao...”",
        "vietnameseLine": "Nhịp vỗ tay mở màn đánh thức luồng hơi trầm trong lòng ống nứa dài.",
        "acousticCue": "Cộng hưởng âm gốc trầm (293–392 Hz), độ ngân nhẹ"
      },
      {
        "index": 1,
        "phaseLabel": "Hồi 02 · Tiếng suối rẫy nương",
        "ethnicLine": "“Đak chảy qua đá, nương rẫy xanh màu...”",
        "vietnameseLine": "Các ống nứa ngắn hơn đáp lời liên tiếp như dòng suối mát đầu nguồn.",
        "acousticCue": "Quãng trung sáng (440–523 Hz), nhịp vỗ linh hoạt"
      },
      {
        "index": 2,
        "phaseLabel": "Hồi 03 · Lắng đọng bên bếp lửa",
        "ethnicLine": "“Hơ-ơ... lửa nhà rông giữ ấm buôn làng...”",
        "vietnameseLine": "Hồi âm khép lại bằng hai tiếng vỗ trầm sâu lan tỏa khắp mái nhà rông.",
        "acousticCue": "Hạ về quãng trầm lắng, ngân dài ấm áp"
      }
    ]
  },
  "ba-na": {
    "ethnicId": "ba-na",
    "instrumentName": "Đàn T’rưng & Chiêng Ba Na",
    "ethnicTerm": "Tơ-rưng",
    "organologyCategory": "Nhạc cụ gõ bằng tre nứa kết hợp chiêng đồng",
    "materials": "12–16 ống lồ ô vát vát một đầu treo thành dãy trên khung dây",
    "playingTechnique": "Dùng hai dùi gỗ gõ trực tiếp vào thân ống kết hợp điểm tiếng chiêng nền",
    "acousticTimbre": "Trong trẻo, giòn tan, rộn rã như tiếng thác nước đổ xuống đá suối Đăk Bla",
    "ethnicLanguageLabel": "Phụ đề tiếng Ba Na (minh họa phiên âm)",
    "quizClueSafeSubtitle": {
      "ethnicPhonetic": "“Tơ-rưng... ting tang đak suối Đăk Bla...”",
      "vietnameseAcousticDesc": "Âm gõ ống tre giòn vang đi kèm hồi chiêng trầm phía sau."
    },
    "showcaseSubtitles": [
      {
        "index": 0,
        "phaseLabel": "Hồi 01 · Suối sớm Đăk Bla",
        "ethnicLine": "“Ting tang đak rơ-ngao, sớm mai trên nương...”",
        "vietnameseLine": "Chuỗi âm tre nứa nhảy nhót đi lên gợi tiếng nước suối reo buổi sớm.",
        "acousticCue": "Gõ dứt khoát trên thang âm ngũ cung sáng (523–784 Hz)"
      },
      {
        "index": 1,
        "phaseLabel": "Hồi 02 · Rộn rã sân nhà rông",
        "ethnicLine": "“Xoang đi vòng tròn, chiêng vang Kon Klor...”",
        "vietnameseLine": "Nhịp đàn T’rưng dồn dập hòa tiếng chiêng đồng gọi bà con múa Xoang.",
        "acousticCue": "Âm thanh dồn nhanh kết hợp âm nền chiêng đồng ấm"
      },
      {
        "index": 2,
        "phaseLabel": "Hồi 03 · Dư âm mái lưỡi rìu",
        "ethnicLine": "“Ơ... tiếng tre còn ngân trên mái nhà rông...”",
        "vietnameseLine": "Nốt kết rải nhẹ để lại dư âm thanh khiết của tre già núi cao.",
        "acousticCue": "Giảm tốc dần, nhấn âm cuối vang sáng"
      }
    ]
  },
  "gie-trieng": {
    "ethnicId": "gie-trieng",
    "instrumentName": "Dàn ống thổi Đinh Tút",
    "ethnicTerm": "Đinh Tút",
    "organologyCategory": "Nhạc cụ hơi đa thanh tập thể",
    "materials": "6–8 ống nứa rỗng có độ dài từ ngắn đến dài hơn 1 mét",
    "playingTechnique": "Mỗi người cầm một ống đặt sát môi thổi phối hợp nối tiếp tạo hợp âm",
    "acousticTimbre": "Âm hơi dày, mộc mạc, vang xa giữa thung lũng gió sông Pô Kô",
    "ethnicLanguageLabel": "Phụ đề tiếng Giẻ Triêng (minh họa phiên âm)",
    "quizClueSafeSubtitle": {
      "ethnicPhonetic": "“Tút... hù... hơ... Đinh Tút Pô Kô...”",
      "vietnameseAcousticDesc": "Âm thổi ống nứa mộc mạc từng nốt chồng dần thành hợp âm."
    },
    "showcaseSubtitles": [
      {
        "index": 0,
        "phaseLabel": "Hồi 01 · Hơi thở mở nhịp",
        "ethnicLine": "“Hù... ống lớn mở đường gió núi...”",
        "vietnameseLine": "Những ống nứa dài nhất cất tiếng nền sâu lắng gọi cả đội vào nhịp.",
        "acousticCue": "Âm hơi dày ở quãng trầm (261–329 Hz)"
      },
      {
        "index": 1,
        "phaseLabel": "Hồi 02 · Đáp lời tập thể",
        "ethnicLine": "“Tút... tút... cùng bước vòng Cha Kchah...”",
        "vietnameseLine": "Các ống trung và ngắn luân phiên đáp lời nhịp nhàng không dứt.",
        "acousticCue": "Nối âm bậc 3–5 rộn ràng theo nhịp bước"
      },
      {
        "index": 2,
        "phaseLabel": "Hồi 03 · Hợp âm đại ngàn",
        "ethnicLine": "“Cả làng hòa chung một hơi thở...”",
        "vietnameseLine": "Tất cả các ống cùng thổi vang tạo thành hợp âm đầy đặn, gắn kết.",
        "acousticCue": "Hợp âm đa thanh vang đều rồi tan chậm"
      }
    ]
  },
  "brau": {
    "ethnicId": "brau",
    "instrumentName": "Bộ Chiêng Tha",
    "ethnicTerm": "Chiêng Tha (Tha)",
    "organologyCategory": "Nhạc cụ tự thân vang (Đồng pha kim loại quý)",
    "materials": "Chỉ 2 chiếc chiêng cổ không núm đúc thủ công quý giá",
    "playingTechnique": "Hai người cầm dùi gỗ bọc vải đánh luân phiên và giữ cộng hưởng mặt đồng",
    "acousticTimbre": "Âm trầm hùng, ngân dài sâu thẳm với bồi âm dập dờn như tiếng sấm rền",
    "ethnicLanguageLabel": "Phụ đề tiếng Brâu (minh họa phiên âm)",
    "quizClueSafeSubtitle": {
      "ethnicPhonetic": "“Tha... gầm... ngân sâu nơi Đăk Mế...”",
      "vietnameseAcousticDesc": "Tiếng hai chiếc chiêng đồng trầm hùng ngân vang rất lâu."
    },
    "showcaseSubtitles": [
      {
        "index": 0,
        "phaseLabel": "Hồi 01 · Tiếng chiêng mẹ mở lễ",
        "ethnicLine": "“Tha kêu mời tổ tiên về Đăk Mế...”",
        "vietnameseLine": "Chiếc chiêng trầm vang lên đầu tiên với độ ngân sâu thẳm trang nghiêm.",
        "acousticCue": "Tần số gốc thấp (130 Hz) giàu bồi âm kim loại"
      },
      {
        "index": 1,
        "phaseLabel": "Hồi 02 · Đối đáp âm dương",
        "ethnicLine": "“Hai tiếng đồng hòa quyện giữ hồn làng...”",
        "vietnameseLine": "Chiêng thứ hai hòa nhịp tạo sóng âm giao thoa dập dờn đặc trưng.",
        "acousticCue": "Sóng phách giữa 130 Hz và 196 Hz"
      },
      {
        "index": 2,
        "phaseLabel": "Hồi 03 · Dư vang biên giới",
        "ethnicLine": "“Ngân dài qua ba con suối, giữ bình yên...”",
        "vietnameseLine": "Hồi chiêng cuối ngân lâu lan tỏa khắp không gian làng Đăk Mế.",
        "acousticCue": "Đuôi âm ngân dài hơn 1.7 giây"
      }
    ]
  },
  "ro-mam": {
    "ethnicId": "ro-mam",
    "instrumentName": "Chiêng & Trống da trâu Làng Le",
    "ethnicTerm": "Chiêng – Hơ-gơr Rơ Măm",
    "organologyCategory": "Nhạc cụ tự thân vang & màng rung",
    "materials": "Dàn chiêng đồng kết hợp trống thân gỗ khoét rỗng bịt da trâu",
    "playingTechnique": "Trống đánh giữ nhịp gốc chắc nịch, dàn chiêng đánh rải theo vòng lễ hội",
    "acousticTimbre": "Trầm chắc, mộc mạc mà trang trọng trong ngày lễ Mở kho lúa Làng Le",
    "ethnicLanguageLabel": "Phụ đề tiếng Rơ Măm (minh họa phiên âm)",
    "quizClueSafeSubtitle": {
      "ethnicPhonetic": "“Tùng... tùng... Pơ Rơ mở kho lúa Làng Le...”",
      "vietnameseAcousticDesc": "Nhịp trống da trâu chắc nịch đi cùng tiếng chiêng trầm ấm."
    },
    "showcaseSubtitles": [
      {
        "index": 0,
        "phaseLabel": "Hồi 01 · Nhịp trống mở kho",
        "ethnicLine": "“Tùng... tiếng trống gọi lúa về làng...”",
        "vietnameseLine": "Nhịp trống da trâu đánh thức sân hội Làng Le trước giờ làm lễ.",
        "acousticCue": "Âm trống màng rung thấp (78 Hz) kèm tiếng chiêng mở"
      },
      {
        "index": 1,
        "phaseLabel": "Hồi 02 · Nhịp xoang Làng Le",
        "ethnicLine": "“Bước chân trắng tinh khôi quay quanh bếp lửa...”",
        "vietnameseLine": "Dàn chiêng đối đáp theo nhịp đều đưa vòng múa Xoang nối dài.",
        "acousticCue": "Hòa nhịp chiêng quãng trung (196–261 Hz) và trống đệm"
      },
      {
        "index": 2,
        "phaseLabel": "Hồi 03 · Tạ ơn mùa màng",
        "ethnicLine": "“Ơn hạt thóc no ấm cho cả buôn làng...”",
        "vietnameseLine": "Một hồi chiêng trầm khép lại trang trọng, gửi lời cầu mùa năm mới.",
        "acousticCue": "Âm trầm lắng 174 Hz tan chậm"
      }
    ]
  },
  "hre": {
    "ethnicId": "hre",
    "instrumentName": "Đàn Broóc (Vroóc)",
    "ethnicTerm": "Broóc",
    "organologyCategory": "Nhạc cụ dây gảy có hộp cộng hưởng quả bầu khô",
    "materials": "Cần tre thẳng, 2 dây đồng mảnh và nửa quả bầu khô úp vào ngực người chơi",
    "playingTechnique": "Gảy dây kết hợp nhấp mở miệng quả bầu vào ngực để tạo âm rung (vibrato)",
    "acousticTimbre": "Thanh mảnh, ấm áp và giàu chất tự sự bên hiên nhà sàn Hrê",
    "ethnicLanguageLabel": "Phụ đề tiếng Hrê (minh họa phiên âm)",
    "quizClueSafeSubtitle": {
      "ethnicPhonetic": "“Broóc... tơ-lêu... vang bên khung cửi Làng Teng...”",
      "vietnameseAcousticDesc": "Tiếng dây gảy thanh mảnh có độ ngân rung từ hộp bầu khô."
    },
    "showcaseSubtitles": [
      {
        "index": 0,
        "phaseLabel": "Hồi 01 · Dạo dây bên khung cửi",
        "ethnicLine": "“Broóc ngân lên câu chào đêm trăng...”",
        "vietnameseLine": "Những tiếng gảy nhẹ đầu tiên ngân rung khi hộp bầu áp vào ngực.",
        "acousticCue": "Âm dây gảy quãng trung sáng (329–440 Hz)"
      },
      {
        "index": 1,
        "phaseLabel": "Hồi 02 · Đệm làn điệu Ta-lêu",
        "ethnicLine": "“Hát Ta-lêu gửi lời thương qua suối...”",
        "vietnameseLine": "Giai điệu uyển chuyển lên xuống như câu hát giao duyên của người Hrê.",
        "acousticCue": "Luyến láy dây liên tiếp mượt mà"
      },
      {
        "index": 2,
        "phaseLabel": "Hồi 03 · Lắng lại cuối đêm",
        "ethnicLine": "“Sợi thổ cẩm đỏ đen trắng giữ lời hẹn...”",
        "vietnameseLine": "Tiếng đàn khép lại bằng một nốt rung sâu lắng và dịu êm.",
        "acousticCue": "Dư âm rung nhẹ tan chậm"
      }
    ]
  },
  "gia-rai": {
    "ethnicId": "gia-rai",
    "instrumentName": "Đàn Goong & Cồng chiêng Jrai (Gia Rai)",
    "ethnicTerm": "Goong",
    "organologyCategory": "Nhạc cụ dây gảy ống tre (Họ đàn ống tre Tây Nguyên)",
    "materials": "Ống tre lồ ô dài gắn nửa quả bầu khô làm hộp cộng hưởng và 10–12 dây kim loại",
    "playingTechnique": "Hai tay gảy luân phiên dây trầm và dây giai điệu, có thể phối với chiêng đồng",
    "acousticTimbre": "Trong sáng, rộn rã và khỏe khoắn mang âm hưởng sông Sê San",
    "ethnicLanguageLabel": "Phụ đề tiếng Jrai (Gia Rai) (minh họa phiên âm)",
    "quizClueSafeSubtitle": {
      "ethnicPhonetic": "“Goong... ting... vang bến nước Sê San...”",
      "vietnameseAcousticDesc": "Tiếng đàn dây ống tre rộn ràng đan xen âm chiêng đệm."
    },
    "showcaseSubtitles": [
      {
        "index": 0,
        "phaseLabel": "Hồi 01 · Chiều xuống bến nước",
        "ethnicLine": "“Goong gọi bạn bên cầu thang nhà dài...”",
        "vietnameseLine": "Tiếng gảy dây rải đều mời gọi bạn bè tụ họp bên bến nước.",
        "acousticCue": "Âm dây gảy rõ nét (196–293 Hz)"
      },
      {
        "index": 1,
        "phaseLabel": "Hồi 02 · Nhịp hội Sê San",
        "ethnicLine": "“Cồng chiêng hòa nhịp, tua rua bay trong gió...”",
        "vietnameseLine": "Giai điệu đàn Goong rộn ràng quyện cùng âm chiêng đồng khỏe khoắn.",
        "acousticCue": "Kết hợp dây gảy nhanh và điểm chiêng nền"
      },
      {
        "index": 2,
        "phaseLabel": "Hồi 03 · Vang vọng sử thi Khan",
        "ethnicLine": "“Đêm lửa hồng kể chuyện anh hùng buôn làng...”",
        "vietnameseLine": "Nốt kết rải đôi vang xa hòa vào không gian đêm lửa đại ngàn.",
        "acousticCue": "Hợp âm quãng năm ngân rộng"
      }
    ]
  }
};
