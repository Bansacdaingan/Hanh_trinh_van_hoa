import type { ContentProvenanceType, EthnicGroupId } from '../types/cultural';
import type { FolkMelodyPlaybackNote } from '../utils/audioEngine';

export interface FolkSongEntry {
  id: string;
  title: string;
  genre: string;
  occasion: string;
  accompaniment: string;
  waveType: OscillatorType;
  scaleNote: string;
  ethnicLanguageLabel: string;
  ethnicLyricLines: string[];
  lyricExcerpt: string[];
  lyricNote: string;
  culturalMeaning: string;
  provenance: ContentProvenanceType;
  sourceCitation: string;
  melodyNotes: FolkMelodyPlaybackNote[];
}

export interface FolkloreAnecdote {
  id: string;
  setting: string;
  title: string;
  narrative: string[];
  culturalLesson: string;
  provenance: ContentProvenanceType;
  sourceCitation?: string;
}

export interface EthnicFolkloreProfile {
  ethnicId: EthnicGroupId;
  archiveCode: string;
  regionLabel: string;
  heroCaption: string;
  folkSongs: FolkSongEntry[];
  originAndHistory: {
    title: string;
    summary: string;
    paragraphs: string[];
    milestones: Array<{
      period: string;
      event: string;
    }>;
    provenance: ContentProvenanceType;
    sourceCitation: string;
  };
  anecdotes: FolkloreAnecdote[];
  epic: {
    title: string;
    localGenreName: string;
    heroOrTheme: string;
    keyQuote: string;
    performanceContext: string;
    synopsis: string[];
    provenance: ContentProvenanceType;
    sourceCitation: string;
  };
}

export const ETHNIC_FOLKLORE_MAP: Record<EthnicGroupId, EthnicFolkloreProfile> = {
  "xo-dang": {
    "ethnicId": "xo-dang",
    "archiveCode": "HS-XD-01",
    "regionLabel": "Xã Măng Ri · Xã Đăk Tô · Xã Đăk Hà · Núi Ngọc Linh",
    "heroCaption": "Không gian đại ngàn Ngọc Linh và mái nhà rông truyền thống của đồng bào Xơ Đăng.",
    "folkSongs": [
      {
        "id": "xd-song-1",
        "title": "Hát gọi nước suối Ngọc Linh",
        "genre": "Dân ca lao động & nghi lễ máng nước",
        "occasion": "Lễ sửa máng nước đầu mùa khô và nghỉ tay trên nương rẫy",
        "accompaniment": "Đàn ống vỗ Klong Put",
        "waveType": "triangle",
        "scaleNote": "Thang âm ngũ cung trầm ấm mô phỏng nhịp vỗ hơi Klong Put (D4–E4–G4–A4–C5)",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Xơ Đăng",
        "ethnicLyricLines": [
          "Đak prêh Ngọc Linh chảy xuôi về buôn làng ta",
          "Ống nứa dẫn dòng nước mát nuôi cây lúa trĩu bông",
          "Nắm tay vòng Xoang tạ ơn rừng già giữ nước"
        ],
        "lyricExcerpt": [
          "Dòng suối Ngọc Linh trong lành chảy xuôi về buôn làng ta,",
          "Máng nứa dẫn nguồn nước mát nuôi cây lúa nương trĩu hạt,",
          "Cả buôn nắm tay bước vòng Xoang cảm ơn rừng thiêng giữ nước."
        ],
        "lyricNote": "Phụ đề tiếng Xơ Đăng sử dụng phiên âm phổ thông minh họa phục vụ học tập văn hóa.",
        "culturalMeaning": "Gắn kết tình yêu thiên nhiên, ý thức bảo vệ rừng đầu nguồn và tinh thần đoàn kết buôn làng.",
        "provenance": "Thông tin nghiên cứu",
        "sourceCitation": "Tư liệu dân ca Xơ Đăng vùng Xã Măng Ri – Xã Đăk Tô",
        "melodyNotes": [
          {
            "freq": 293.66,
            "dur": 0.52,
            "gap": 0.48
          },
          {
            "freq": 329.63,
            "dur": 0.45,
            "gap": 0.42
          },
          {
            "freq": 392,
            "dur": 0.62,
            "gap": 0.56
          },
          {
            "freq": 440,
            "dur": 0.48,
            "gap": 0.44
          },
          {
            "freq": 523.25,
            "dur": 0.6,
            "gap": 0.55
          },
          {
            "freq": 440,
            "dur": 0.45,
            "gap": 0.42
          },
          {
            "freq": 392,
            "dur": 0.52,
            "gap": 0.48
          },
          {
            "freq": 329.63,
            "dur": 0.48,
            "gap": 0.44
          },
          {
            "freq": 293.66,
            "dur": 0.9,
            "gap": 0.8
          }
        ]
      },
      {
        "id": "xd-song-2",
        "title": "Khúc hát bên bếp lửa nhà rông",
        "genre": "Hát ru & sinh hoạt cộng đồng",
        "occasion": "Buổi tối quây quần bên bếp lửa giữa nhà rông",
        "accompaniment": "Sáo trúc Đinh Pơng & Klong Put",
        "waveType": "sine",
        "scaleNote": "Nhịp điệu chậm rãi, khoan thai theo nhịp thở của núi rừng",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Xơ Đăng",
        "ethnicLyricLines": [
          "Lửa hồng sáng giữa nhà rông, gió ngoài kia nhẹ thổi",
          "Già làng kể chuyện giữ rừng từ thuở ông bà xưa",
          "Đứa trẻ lớn lên nghe tiếng chiêng và nhịp múa Xoang"
        ],
        "lyricExcerpt": [
          "Ngọn lửa hồng tỏa sáng giữa sàn nhà rông ấm áp,",
          "Già làng kể chuyện giữ rừng từ thuở cha ông mở đất,",
          "Con cháu lớn lên cùng tiếng cồng chiêng và vòng múa Xoang."
        ],
        "lyricNote": "Làn điệu ru truyền thống giúp trẻ nhỏ làm quen với âm điệu bản địa.",
        "culturalMeaning": "Truyền lửa ký ức cộng đồng qua các thế hệ bên bếp lửa thiêng.",
        "provenance": "Nội dung mô phỏng trò chơi",
        "sourceCitation": "Sưu tầm văn nghệ dân gian Xơ Đăng",
        "melodyNotes": [
          {
            "freq": 392,
            "dur": 0.55,
            "gap": 0.5
          },
          {
            "freq": 329.63,
            "dur": 0.5,
            "gap": 0.45
          },
          {
            "freq": 293.66,
            "dur": 0.65,
            "gap": 0.58
          },
          {
            "freq": 329.63,
            "dur": 0.5,
            "gap": 0.45
          },
          {
            "freq": 392,
            "dur": 0.72,
            "gap": 0.64
          },
          {
            "freq": 293.66,
            "dur": 0.95,
            "gap": 0.85
          }
        ]
      }
    ],
    "originAndHistory": {
      "title": "Cư dân bản địa lâu đời quanh đỉnh Ngọc Linh",
      "summary": "Người Xơ Đăng thuộc ngữ hệ Nam Á (Môn – Khơ Me), cư trú bền vững trên những dải núi cao xung quanh khối núi Ngọc Linh.",
      "paragraphs": [
        "Cộng đồng Xơ Đăng gồm nhiều nhóm địa phương gắn bó như Xơ Teng, Tơ-đrá, Mơ-nâm, Ca-dong và Hà Lăng. Mỗi nhóm thích nghi khéo léo với điều kiện địa hình từ đỉnh núi cao Xã Măng Ri đến các thung lũng Xã Đăk Tô, Xã Đăk Hà và Xã Kon Plông.",
        "Trong lịch sử, người Xơ Đăng nổi tiếng với nghề rèn Tơ-đrá chế tác nông cụ sắc bén và luật tục nghiêm ngặt bảo vệ rừng đầu nguồn, coi rừng là nguồn sống chung của cả buôn làng."
      ],
      "milestones": [
        {
          "period": "Truyền thống lâu đời",
          "event": "Hình thành các buôn làng định cư quanh vùng núi Ngọc Linh."
        },
        {
          "period": "Nghề thủ công đặc sắc",
          "event": "Phát triển nghề rèn ống thổi hai xi-lanh của nhóm Tơ-đrá và dệt thổ cẩm."
        },
        {
          "period": "Hiện nay",
          "event": "Bảo tồn cồng chiêng, Klong Put, múa Xoang và phát triển vùng Sâm Ngọc Linh."
        }
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Địa chí văn hóa các dân tộc thiểu số phía Tây tỉnh Quảng Ngãi"
    },
    "anecdotes": [
      {
        "id": "xd-anec-1",
        "setting": "Bên lò rèn thủ công vùng Tơ-đrá",
        "title": "Bí quyết ống thổi hơi hai xi-lanh và tiếng Klong Put",
        "narrative": [
          "Người xưa kể rằng khi các chàng trai Tơ-đrá dùng ống nứa làm pít-tông thổi gió cho bếp than rèn rựa, các cô gái Xơ Đăng cũng nhận ra luồng hơi đẩy qua ống nứa có thể vang thành nhạc.",
          "Từ sự quan sát tinh tế trong lao động đó, đàn Klong Put ra đời như lời đối đáp dịu dàng sau một ngày rèn nông cụ và lên nương vất vả."
        ],
        "culturalLesson": "Nghệ thuật dân gian nảy nở trực tiếp từ trí tuệ quan sát thiên nhiên và lao động.",
        "provenance": "Nội dung giới thiệu"
      }
    ],
    "epic": {
      "title": "Truyền thuyết giữ rừng đầu nguồn Ngọc Linh",
      "localGenreName": "Truyện kể dân gian bên bếp lửa",
      "heroOrTheme": "Già làng giữ luật tục bảo vệ rừng thiêng và nguồn nước chung",
      "keyQuote": "“Còn cây rừng Ngọc Linh thì suối còn nước mát, còn buôn làng bình yên.”",
      "performanceContext": "Kể trong đêm họp làng hoặc lễ cúng máng nước tại nhà rông.",
      "synopsis": [
        "Câu chuyện kể về giao ước thiêng liêng giữa dân làng với núi rừng Ngọc Linh: không chặt phá rừng đầu nguồn, chia đều nguồn nước máng tre cho mọi nhà và cùng nhau sửa sang khi mùa khô tới."
      ],
      "provenance": "Thông tin nghiên cứu",
      "sourceCitation": "Kho tàng truyện kể dân gian Xơ Đăng"
    }
  },
  "ba-na": {
    "ethnicId": "ba-na",
    "archiveCode": "HS-BN-02",
    "regionLabel": "Phường Kon Tum · Xã Đăk Rve · Lưu vực Đăk Bla",
    "heroCaption": "Không gian cồng chiêng và đàn T’rưng truyền thống của đồng bào Ba Na.",
    "folkSongs": [
      {
        "id": "bn-song-1",
        "title": "Tiếng suối Đăk Bla gọi mùa lúa mới",
        "genre": "Dân ca lễ hội & hòa tấu T’rưng",
        "occasion": "Lễ mừng lúa mới và hội sân nhà rông Kon Klor",
        "accompaniment": "Đàn T’rưng & Chiêng Ba Na",
        "waveType": "triangle",
        "scaleNote": "Thang âm sáng giòn của ống tre vát đầu (C5–D5–E5–G5–A5)",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Ba Na",
        "ethnicLyricLines": [
          "Đak Bla chảy về hướng mặt trời lặn, lúa vàng đầy chòi",
          "Nhịp T’rưng rộn ràng gọi thanh niên bước ra sân nhà rông",
          "Vòng Xoang nối tay quanh cây nêu chúc buôn làng ấm no"
        ],
        "lyricExcerpt": [
          "Dòng sông Đăk Bla chảy ngược hiền hòa, lúa vàng đầy kho,",
          "Tiếng đàn T’rưng giòn vang gọi thanh niên tụ họp sân nhà rông,",
          "Vòng múa Xoang nối tay quanh cây nêu mừng mùa màng no ấm."
        ],
        "lyricNote": "Âm sắc tre nứa tươi vui kết hợp tiếng chiêng đồng đệm nhịp.",
        "culturalMeaning": "Khẳng định niềm vui lao động và sự gắn kết bền chặt quanh mái nhà rông.",
        "provenance": "Thông tin nghiên cứu",
        "sourceCitation": "Âm nhạc dân gian Ba Na lưu vực sông Đăk Bla",
        "melodyNotes": [
          {
            "freq": 523.25,
            "dur": 0.34,
            "gap": 0.3
          },
          {
            "freq": 587.33,
            "dur": 0.34,
            "gap": 0.3
          },
          {
            "freq": 659.25,
            "dur": 0.38,
            "gap": 0.34
          },
          {
            "freq": 783.99,
            "dur": 0.45,
            "gap": 0.42
          },
          {
            "freq": 880,
            "dur": 0.38,
            "gap": 0.34
          },
          {
            "freq": 783.99,
            "dur": 0.36,
            "gap": 0.32
          },
          {
            "freq": 659.25,
            "dur": 0.4,
            "gap": 0.36
          },
          {
            "freq": 587.33,
            "dur": 0.38,
            "gap": 0.34
          },
          {
            "freq": 523.25,
            "dur": 0.72,
            "gap": 0.65
          }
        ]
      }
    ],
    "originAndHistory": {
      "title": "Chủ nhân những mái nhà rông bên dòng Đăk Bla",
      "summary": "Người Ba Na là một trong những cư dân bản địa lâu đời nhất dọc lưu vực sông Đăk Bla chảy ngược từ Đông sang Tây.",
      "paragraphs": [
        "Với các nhóm địa phương như Rơ-ngao, Giơ-lơng, Tơ-lô, người Ba Na xây dựng nền văn hóa rực rỡ kết tinh qua kiến trúc nhà rông mái lưỡi rìu cao vút, nghệ thuật tạc tượng gỗ và kho tàng sử thi H’amon.",
        "Nhà rông Kon Klor, Kon Kơ Tu không chỉ là nơi hội họp mà còn là biểu tượng tự hào về kỹ nghệ dựng gỗ không dùng đinh sắt của cộng đồng."
      ],
      "milestones": [
        {
          "period": "Thời kỳ cổ truyền",
          "event": "Định cư ổn định ven sông Đăk Bla, hình thành thiết chế nhà rông."
        },
        {
          "period": "Thế kỷ XIX–XX",
          "event": "Lưu truyền sử thi Dam Noi và kỹ thuật dựng mái rông 14–18 m."
        },
        {
          "period": "Hiện nay",
          "event": "Là hạt nhân trong Không gian văn hóa Cồng chiêng Tây Nguyên."
        }
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Văn hóa dân tộc Ba Na – Lưu vực Đăk Bla"
    },
    "anecdotes": [
      {
        "id": "bn-anec-1",
        "setting": "Dưới mái nhà rông Kon Kơ Tu",
        "title": "Dựng mái lưỡi rìu bằng dây mây và lòng dân",
        "narrative": [
          "Khi dựng một ngôi nhà rông mới cao tới 18 mét, hàng trăm người dân từ các nóc nhà cùng góp gỗ, chẻ lạt mây và đan phên tranh.",
          "Không một chiếc đinh sắt nào được đóng vào cột kèo; tất cả bám chặt bằng ngàm mộng và sự đồng lòng của cả buôn làng."
        ],
        "culturalLesson": "Kiến trúc nhà rông là biểu tượng sống động của tinh thần tập thể vượt trên sức mạnh cá nhân.",
        "provenance": "Thông tin nghiên cứu"
      }
    ],
    "epic": {
      "title": "Sử thi H’amon Dam Noi",
      "localGenreName": "Hát kể H’amon",
      "heroOrTheme": "Chàng anh hùng Dam Noi dũng cảm bảo vệ sự bình yên cho buôn làng",
      "keyQuote": "“Đêm bếp lửa hồng, câu hát H’amon nối liền đất trời với bước chân cha ông.”",
      "performanceContext": "Nghệ nhân nằm hoặc ngồi bên bếp lửa nhà rông hát kể thâu đêm.",
      "synopsis": [
        "H’amon Dam Noi ca ngợi phẩm chất chính trực, lòng quả cảm và nghĩa tình cộng đồng trước thiên tai, nghịch cảnh, được truyền miệng qua nhiều thế hệ nghệ nhân Ba Na."
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Bộ Sử thi Tây Nguyên – Tập sử thi Ba Na"
    }
  },
  "gie-trieng": {
    "ethnicId": "gie-trieng",
    "archiveCode": "HS-GT-03",
    "regionLabel": "Xã Đăk Pek · Đèo Lò Xo · Thượng nguồn Pô Kô",
    "heroCaption": "Nghề đan lát thủ công và chế tác dàn ống thổi Đinh Tút của người Giẻ Triêng.",
    "folkSongs": [
      {
        "id": "gt-song-1",
        "title": "Hòa tấu Đinh Tút mừng Cha Kchah",
        "genre": "Hòa tấu hơi tập thể & dân ca lễ hội",
        "occasion": "Lễ hội Ăn than mới (Cha Kchah) và đón khách quý",
        "accompaniment": "Dàn 6–8 ống nứa thổi Đinh Tút",
        "waveType": "triangle",
        "scaleNote": "Hòa âm ống nứa trầm – trung đan xen tạo bè đầy đặn",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Giẻ Triêng",
        "ethnicLyricLines": [
          "Than hồng nhóm lên giữa nhà rông mai rùa ấm áp",
          "Ống Đinh Tút hòa tiếng gọi cả làng bước vòng Xoang",
          "Đèo Lò Xo mây phủ nhưng lòng người luôn sáng lửa"
        ],
        "lyricExcerpt": [
          "Than hồng mới được thắp sáng giữa mái nhà rông hình mai rùa,",
          "Dàn ống Đinh Tút hòa thanh mời cả buôn bước vào vòng múa Xoang,",
          "Núi cao Đèo Lò Xo giăng sương vẫn rực ấm tình đoàn kết."
        ],
        "lyricNote": "Âm thanh mô phỏng nhiều ống thổi hòa quyện nối tiếp nhau.",
        "culturalMeaning": "Thể hiện tinh thần đồng đội vì không ai có thể thổi trọn bản Đinh Tút một mình.",
        "provenance": "Thông tin nghiên cứu",
        "sourceCitation": "Văn hóa dân tộc Giẻ Triêng vùng Xã Đăk Pek – Lưu vực Pô Kô",
        "melodyNotes": [
          {
            "freq": 261.63,
            "dur": 0.62,
            "gap": 0.54
          },
          {
            "freq": 329.63,
            "dur": 0.6,
            "gap": 0.52
          },
          {
            "freq": 392,
            "dur": 0.62,
            "gap": 0.54
          },
          {
            "freq": 440,
            "dur": 0.58,
            "gap": 0.5
          },
          {
            "freq": 523.25,
            "dur": 0.72,
            "gap": 0.62
          },
          {
            "freq": 392,
            "dur": 0.62,
            "gap": 0.54
          },
          {
            "freq": 329.63,
            "dur": 0.65,
            "gap": 0.56
          },
          {
            "freq": 261.63,
            "dur": 0.95,
            "gap": 0.8
          }
        ]
      }
    ],
    "originAndHistory": {
      "title": "Cư dân núi cao nơi thượng nguồn sông Pô Kô",
      "summary": "Người Giẻ Triêng (gồm các nhóm Giẻ, Triêng, Ve, Bơ-noong) gắn bó lâu đời với vùng núi cao Đăk Pek giáp ranh Trường Sơn.",
      "paragraphs": [
        "Khí hậu lạnh và gió mạnh vùng thung lũng Pô Kô đã hun đúc nên kiểu kiến trúc nhà rông mái khum hình mai rùa độc đáo, vừa chắc chắn vừa giữ ấm bếp lửa cộng đồng.",
        "Đời sống văn hóa Giẻ Triêng gắn liền với lễ hội Cha Kchah (Ăn than mới), dàn ống thổi Đinh Tút và tập quán chuẩn bị củi hứa hôn đầy trách nhiệm."
      ],
      "milestones": [
        {
          "period": "Truyền thống",
          "event": "Định cư ven thượng nguồn sông Pô Kô và xây dựng nhà rông mai rùa."
        },
        {
          "period": "Sinh hoạt hội hè",
          "event": "Phát triển lễ hội Cha Kchah và hòa tấu Đinh Tút tập thể."
        }
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Tư liệu dân tộc học Giẻ Triêng – thung lũng Pô Kô"
    },
    "anecdotes": [
      {
        "id": "gt-anec-1",
        "setting": "Bên hiên nhà sàn vùng Đăk Pek",
        "title": "Những bó củi hứa hôn ngay ngắn và lời hứa thủy chung",
        "narrative": [
          "Trước khi lập gia đình, cô gái Giẻ Triêng tự tay lên rừng đốn và xếp những bó củi thẳng tắp, đều răm rắp dưới gầm sàn nhà trai.",
          "Đó không chỉ là thử thách sức khỏe mà còn là minh chứng cho sự chăm chỉ, khéo léo và trách nhiệm giữ ấm bếp lửa gia đình."
        ],
        "culturalLesson": "Đề cao giá trị lao động, sự bền bỉ và nghĩa tình trong đời sống gia đình.",
        "provenance": "Thông tin nghiên cứu"
      }
    ],
    "epic": {
      "title": "Lời dặn bên bếp than hồng Cha Kchah",
      "localGenreName": "Truyện kể phong tục Giẻ Triêng",
      "heroOrTheme": "Làm mới ngọn lửa, giữ gìn nông cụ và mở đầu mùa vụ no ấm",
      "keyQuote": "“Một ống nứa chỉ có một tiếng, cả làng cùng thổi mới thành khúc Đinh Tút ngân vang.”",
      "performanceContext": "Kể và hát trong lễ hội Cha Kchah cuối mùa thu hoạch.",
      "synopsis": [
        "Truyền thống Cha Kchah nhắc nhở con cháu biết quý trọng hạt lúa, tri ân công cụ lao động và giữ sự đồng thuận của cả cộng đồng."
      ],
      "provenance": "Thông tin nghiên cứu",
      "sourceCitation": "Di sản lễ hội Giẻ Triêng"
    }
  },
  "brau": {
    "ethnicId": "brau",
    "archiveCode": "HS-BR-04",
    "regionLabel": "Xã Bờ Y · Xã Ngọc Hồi · Làng Đăk Mế",
    "heroCaption": "Bộ Chiêng Tha linh thiêng và sắc phục đen phối đỏ của người Brâu tại Đăk Mế.",
    "folkSongs": [
      {
        "id": "br-song-1",
        "title": "Âm vang Chiêng Tha làng Đăk Mế",
        "genre": "Nhạc lễ truyền thống & hát chào khách",
        "occasion": "Lễ Tết Chăm Cha B’rí, lễ trỉa lúa và đón khách quý",
        "accompaniment": "Bộ Chiêng Tha 2 chiếc",
        "waveType": "sine",
        "scaleNote": "Âm đồng trầm sâu với quãng năm vang dài đặc trưng (C3–G3–D3)",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Brâu",
        "ethnicLyricLines": [
          "Hai chiếc Chiêng Tha cất tiếng gọi tổ tiên về Đăk Mế",
          "Áo đen viền đỏ bước khoan thai trong vòng múa Xoang",
          "Ngã ba biên giới giữ bình yên cho thế hệ mai sau"
        ],
        "lyricExcerpt": [
          "Hai chiếc Chiêng Tha vang lên trầm hùng mời tổ tiên về Đăk Mế,",
          "Người Brâu trong sắc phục đen phối đỏ bước chậm trong vòng múa Xoang,",
          "Nơi ngã ba biên giới giữ trọn tiếng nói và hồn cốt cha ông."
        ],
        "lyricNote": "Âm thanh tập trung vào độ ngân dài sâu lắng của hai chiếc chiêng đồng cổ.",
        "culturalMeaning": "Gìn giữ báu vật văn hóa quý hiếm của dân tộc Brâu tại vùng biên giới.",
        "provenance": "Thông tin nghiên cứu",
        "sourceCitation": "Hồ sơ Di sản Chiêng Tha dân tộc Brâu – Xã Bờ Y",
        "melodyNotes": [
          {
            "freq": 130.81,
            "dur": 1.2,
            "gap": 0.85
          },
          {
            "freq": 196,
            "dur": 1.1,
            "gap": 0.8
          },
          {
            "freq": 130.81,
            "dur": 1,
            "gap": 0.72
          },
          {
            "freq": 146.83,
            "dur": 1.1,
            "gap": 0.82
          },
          {
            "freq": 196,
            "dur": 1.2,
            "gap": 0.88
          },
          {
            "freq": 130.81,
            "dur": 1.5,
            "gap": 1.1
          }
        ]
      }
    ],
    "originAndHistory": {
      "title": "Làng Đăk Mế – Ngôi nhà chung của người Brâu Việt Nam",
      "summary": "Người Brâu là một trong năm dân tộc rất ít người ở Việt Nam, sinh sống tập trung chủ yếu tại làng Đăk Mế (Xã Bờ Y, tỉnh Quảng Ngãi; trước đây thuộc huyện Ngọc Hồi).",
      "paragraphs": [
        "Dù dân số khiêm tốn, cộng đồng Brâu vẫn bảo tồn nguyên vẹn tiếng nói riêng thuộc ngữ hệ Môn – Khơ Me, trang phục nền đen phối đỏ và nghi thức trình diễn bộ Chiêng Tha gồm hai chiếc cổ quý giá.",
        "Mỗi dịp lễ Tết hay trỉa lúa, làng Đăk Mế lại rộn ràng tiếng chiêng, điệu múa Xoang và nghề dệt thổ cẩm truyền thống."
      ],
      "milestones": [
        {
          "period": "Lịch sử định cư",
          "event": "Hình thành cộng đồng Brâu gắn bó với vùng ngã ba biên giới Xã Bờ Y."
        },
        {
          "period": "Bảo tồn di sản",
          "event": "Phục dựng nhà rông Đăk Mế, nghề dệt đen phối đỏ và bảo tồn Chiêng Tha."
        }
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Địa chí dân tộc Brâu – Làng Đăk Mế, Xã Bờ Y"
    },
    "anecdotes": [
      {
        "id": "br-anec-1",
        "setting": "Nhà rông làng Đăk Mế",
        "title": "Vì sao bộ Chiêng Tha chỉ có hai chiếc mà quý như báu vật",
        "narrative": [
          "Khác với nhiều dàn chiêng hàng chục chiếc, Chiêng Tha của người Brâu chỉ gồm hai chiếc (chiêng vợ và chiêng chồng), nhưng hợp kim đồng pha đặc biệt tạo nên những tầng âm ngân rung bất tận.",
          "Ngày xưa, một bộ Chiêng Tha quý từng được cộng đồng trân quý ngang gia tài lớn nhất, cất giữ trang nghiêm và chỉ mang ra vào những đại lễ của làng."
        ],
        "culturalLesson": "Giá trị văn hóa nằm ở chiều sâu tâm thức và sự trân trọng di sản của cộng đồng.",
        "provenance": "Thông tin nghiên cứu"
      }
    ],
    "epic": {
      "title": "Ký ức Chiêng Tha nơi ngã ba Đông Dương",
      "localGenreName": "Truyền thuyết dòng họ Brâu",
      "heroOrTheme": "Âm thanh hai chiếc chiêng giữ gìn tiếng mẹ đẻ và sự đoàn kết Đăk Mế",
      "keyQuote": "“Còn tiếng Chiêng Tha vang giữa Đăk Mế, con cháu Brâu còn nhận ra cội nguồn.”",
      "performanceContext": "Kể bên ché rượu cần trong dịp lễ trọng tại nhà rông Đăk Mế.",
      "synopsis": [
        "Câu chuyện nhắc nhở thế hệ trẻ Brâu tự hào về tiếng nói, sắc phục đen phối đỏ và nghệ thuật trình diễn Chiêng Tha độc nhất vô nhị."
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Tư liệu bảo tồn văn hóa Brâu"
    }
  },
  "ro-mam": {
    "ethnicId": "ro-mam",
    "archiveCode": "HS-RM-05",
    "regionLabel": "Xã Sa Thầy · Xã Mô Rai · Làng Le",
    "heroCaption": "Lễ hội Mở kho lúa và trang phục bông trắng mộc tại Làng Le của người Rơ Măm.",
    "folkSongs": [
      {
        "id": "rm-song-1",
        "title": "Nhịp trống mở kho lúa Làng Le",
        "genre": "Dân ca lễ hội nông nghiệp",
        "occasion": "Lễ Mở kho lúa (Pơ Rơ) sau mùa thu hoạch",
        "accompaniment": "Trống da trâu & Chiêng đồng Rơ Măm",
        "waveType": "triangle",
        "scaleNote": "Nhịp điệu chắc chắn, ấm áp trên âm trầm F3–A3–C4",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Rơ Măm",
        "ethnicLyricLines": [
          "Trống Làng Le gọi mặt trời lên trên nương lúa chín",
          "Áo trắng bông mộc viền chỉ đỏ cùng nắm tay Xoang",
          "Mở cửa kho lúa chia niềm vui no ấm cho mọi nhà"
        ],
        "lyricExcerpt": [
          "Tiếng trống Làng Le gióng lên đón ánh bình minh trên nương lúa,",
          "Sắc phục trắng bông mộc viền chỉ đỏ đen cùng bước vào vòng Xoang,",
          "Mở cửa kho lúa mới sẻ chia niềm vui no ấm cho cả cộng đồng."
        ],
        "lyricNote": "Kết hợp âm chiêng trầm với tiếng trống da trâu giữ nhịp khoan thai.",
        "culturalMeaning": "Tôn vinh hạt lúa thiêng và tinh thần tương thân tương ái của dân tộc Rơ Măm.",
        "provenance": "Thông tin nghiên cứu",
        "sourceCitation": "Hồ sơ văn hóa dân tộc Rơ Măm – Làng Le, Xã Mô Rai",
        "melodyNotes": [
          {
            "freq": 174.61,
            "dur": 0.72,
            "gap": 0.64
          },
          {
            "freq": 220,
            "dur": 0.65,
            "gap": 0.58
          },
          {
            "freq": 261.63,
            "dur": 0.68,
            "gap": 0.6
          },
          {
            "freq": 220,
            "dur": 0.6,
            "gap": 0.54
          },
          {
            "freq": 196,
            "dur": 0.68,
            "gap": 0.6
          },
          {
            "freq": 174.61,
            "dur": 1.05,
            "gap": 0.9
          }
        ]
      }
    ],
    "originAndHistory": {
      "title": "Cộng đồng Rơ Măm gắn bó bên thung lũng Làng Le",
      "summary": "Người Rơ Măm là một trong những dân tộc rất ít người của Việt Nam, sinh sống tập trung tại Làng Le (xã Mô Rai, trước đây thuộc huyện Sa Thầy).",
      "paragraphs": [
        "Bản sắc Rơ Măm tỏa sáng qua tập quán trồng bông kéo sợi dệt nên những bộ trang phục màu trắng tự nhiên giản dị mà thanh cao, chỉ điểm thêm các đường viền đen – đỏ mảnh.",
        "Lễ hội Mở kho lúa (Pơ Rơ) hằng năm là dịp quan trọng để bà con tạ ơn thần linh, thắt chặt tình làng nghĩa xóm và gìn giữ tiếng chiêng, điệu múa Xoang."
      ],
      "milestones": [
        {
          "period": "Truyền thống",
          "event": "Cư trú bền bỉ tại vùng thung lũng Mô Rai – Làng Le."
        },
        {
          "period": "Hiện nay",
          "event": "Lễ Mở kho lúa và nghề dệt vải trắng truyền thống được tích cực bảo tồn."
        }
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Tư liệu dân tộc học Rơ Măm – Làng Le"
    },
    "anecdotes": [
      {
        "id": "rm-anec-1",
        "setting": "Kho lúa đầu làng Le",
        "title": "Sắc trắng sợi bông và nghi thức mở cửa kho thóc đầu năm",
        "narrative": [
          "Tại Làng Le, trước ngày Mở kho lúa không ai tự ý lấy thóc mới ăn trước khi già làng cúng tạ thần lúa.",
          "Ngày hội đến, người dân mặc trang phục bông trắng tinh khôi vừa kéo sợi xong, bước đều quanh sân làng thể hiện lòng biết ơn với đất trời."
        ],
        "culturalLesson": "Sự trân trọng thành quả lao động và kỷ cương cộng đồng giúp dân tộc ít người giữ vững bản sắc.",
        "provenance": "Thông tin nghiên cứu"
      }
    ],
    "epic": {
      "title": "Lời khấn thần lúa trong ngày hội Pơ Rơ",
      "localGenreName": "Văn khấn & hát kể Làng Le",
      "heroOrTheme": "Cầu mưa thuận gió hòa, bảo vệ từng hạt thóc nuôi sống Làng Le",
      "keyQuote": "“Hạt lúa trắng như sợi bông sạch, nuôi lớn tình thương giữa các nóc nhà Làng Le.”",
      "performanceContext": "Thực hành trước kho lúa truyền thống vào sáng sớm ngày hội.",
      "synopsis": [
        "Nghi thức gửi gắm ước vọng về mùa màng tươi tốt, sức khỏe bình an và sự tiếp nối bền bỉ của thế hệ trẻ Rơ Măm."
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Văn hóa dân gian Làng Le"
    }
  },
  "hre": {
    "ethnicId": "hre",
    "archiveCode": "HS-HR-06",
    "regionLabel": "Xã Măng Đen · Xã Kon Plông · Hành lang Làng Teng",
    "heroCaption": "Nhà sàn truyền thống và khung cửi thổ cẩm mắt chim của đồng bào Hrê.",
    "folkSongs": [
      {
        "id": "hr-song-1",
        "title": "Điệu hát Ta-lêu bên khung cửi Làng Teng",
        "genre": "Dân ca giao duyên Ta-lêu & Ka-choi",
        "occasion": "Đêm trăng bên hiên nhà sàn và dịp giao lưu lễ hội",
        "accompaniment": "Đàn dây bầu cộng hưởng Broóc",
        "waveType": "triangle",
        "scaleNote": "Thang âm tự tình ngân rung theo hộp bầu cộng hưởng (E4–G4–A4–C5)",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Hrê",
        "ethnicLyricLines": [
          "Ta-lêu vang nhẹ bên khung cửi dệt mắt chim đỏ đen trắng",
          "Cây đàn Broóc áp vào ngực ngân lời hẹn qua đèo Violak",
          "Bước chân Xoang nối tình Đông – Tây Quảng Ngãi keo sơn"
        ],
        "lyricExcerpt": [
          "Làn điệu Ta-lêu cất lên êm ái bên khung cửi dệt mắt chim,",
          "Tiếng đàn Broóc áp vào ngực ngân vang lời hẹn qua đèo Violak,",
          "Vòng múa Xoang gắn kết tình nghĩa anh em khắp núi rừng."
        ],
        "lyricNote": "Âm sắc dây gảy thanh mảnh mô phỏng hộp cộng hưởng quả bầu khô.",
        "culturalMeaning": "Tôn vinh vẻ đẹp tâm hồn, sự khéo léo và tình giao lưu văn hóa Đông – Tây Trường Sơn.",
        "provenance": "Thông tin nghiên cứu",
        "sourceCitation": "Âm nhạc dân gian Hrê & Di sản Làng Teng",
        "melodyNotes": [
          {
            "freq": 329.63,
            "dur": 0.48,
            "gap": 0.42
          },
          {
            "freq": 392,
            "dur": 0.48,
            "gap": 0.42
          },
          {
            "freq": 440,
            "dur": 0.62,
            "gap": 0.55
          },
          {
            "freq": 523.25,
            "dur": 0.52,
            "gap": 0.46
          },
          {
            "freq": 440,
            "dur": 0.45,
            "gap": 0.4
          },
          {
            "freq": 392,
            "dur": 0.48,
            "gap": 0.42
          },
          {
            "freq": 293.66,
            "dur": 0.52,
            "gap": 0.46
          },
          {
            "freq": 329.63,
            "dur": 0.9,
            "gap": 0.78
          }
        ]
      }
    ],
    "originAndHistory": {
      "title": "Nhịp cầu văn hóa qua đèo Violak – Làng Teng",
      "summary": "Người Hrê là cộng đồng cư dân bản địa quan trọng kết nối vùng núi Đông Quảng Ngãi với cao nguyên Kon Plông – Măng Đen.",
      "paragraphs": [
        "Nghề dệt thổ cẩm Làng Teng của người Hrê đã được ghi danh Di sản văn hóa phi vật thể quốc gia nhờ kỹ thuật nhuộm màu tự nhiên bền đẹp và hoa văn mắt chim tinh xảo trên ba sắc đỏ – đen – trắng.",
        "Bên cạnh đó, tiếng đàn Broóc cùng làn điệu hát đối đáp Ta-lêu, Ka-choi đã nuôi dưỡng đời sống tinh thần giàu thi vị bên hiên nhà sàn 3–5 gian."
      ],
      "milestones": [
        {
          "period": "Giao lưu lịch sử",
          "event": "Hình thành tuyến giao thương muối – thổ cẩm qua đèo Violak lên Kon Plông."
        },
        {
          "period": "Di sản Quốc gia",
          "event": "Nghề dệt thổ cẩm Làng Teng được công nhận Di sản văn hóa phi vật thể quốc gia."
        }
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Hồ sơ Di sản Quốc gia Nghề dệt thổ cẩm Làng Teng"
    },
    "anecdotes": [
      {
        "id": "hr-anec-1",
        "setting": "Hiên nhà sàn Hrê mùa se sợi",
        "title": "Con mắt chim trên tấm vải đỏ đen trắng",
        "narrative": [
          "Nghệ nhân Làng Teng quan niệm đôi mắt chim rừng tinh anh giúp người đi rừng tránh thú dữ và nhận ra đường về.",
          "Vì vậy, từng hình thoi mắt chim nhỏ li ti được dệt cẩn thận bằng sợi trắng giữa nền đỏ – đen như lời chúc bình an gửi theo người thân."
        ],
        "culturalLesson": "Hoa văn thổ cẩm luôn chứa đựng triết lý nhân sinh và lời chúc bình an sâu sắc.",
        "provenance": "Thông tin nghiên cứu"
      }
    ],
    "epic": {
      "title": "Khúc hát giao duyên qua đèo mây Violak",
      "localGenreName": "Trường ca & dân ca Ta-lêu",
      "heroOrTheme": "Tình người thủy chung nối liền miền núi Đông và Tây Trường Sơn",
      "keyQuote": "“Sợi chàm nhuộm sương, mắt chim dẫn lối — tiếng đàn Broóc nối gần hai đầu đèo.”",
      "performanceContext": "Hát đối đáp trong đêm hội hoặc bên khung cửi dệt vải.",
      "synopsis": [
        "Những câu hát Ta-lêu kể về hành trình vượt đèo mang theo tấm vải Làng Teng, tiếng chiêng ba và tình đoàn kết giữa các cộng đồng vùng cao."
      ],
      "provenance": "Thông tin nghiên cứu",
      "sourceCitation": "Văn học dân gian Hrê"
    }
  },
  "gia-rai": {
    "ethnicId": "gia-rai",
    "archiveCode": "HS-JR-07",
    "regionLabel": "Xã Ia Tơi · Xã Sa Thầy · Hạ lưu sông Sê San",
    "heroCaption": "Hoa văn thổ cẩm cam đất – chàm và không gian cồng chiêng Jrai (Gia Rai) bên sông Sê San.",
    "folkSongs": [
      {
        "id": "jr-song-1",
        "title": "Khúc đàn Goong bên bến nước Sê San",
        "genre": "Dân ca trữ tình & nhạc hội mẫu hệ",
        "occasion": "Chiều xuống bên bến nước và lễ hội cộng đồng bên nhà dài",
        "accompaniment": "Đàn ống tre Goong & Cồng chiêng",
        "waveType": "triangle",
        "scaleNote": "Âm sắc dây kim loại trên ống tre khỏe khoắn, vang sáng (G3–B3–D4–G4)",
        "ethnicLanguageLabel": "Phiên âm minh họa tiếng Jrai (Gia Rai)",
        "ethnicLyricLines": [
          "Sông Sê San lấp lánh ánh chiều, đàn Goong cất tiếng gọi",
          "Nhà dài nối thêm gian mới đón niềm vui thế hệ trẻ",
          "Vòng Xoang rộn rã bước chân bên hàng tượng gỗ lễ hội"
        ],
        "lyricExcerpt": [
          "Dòng sông Sê San lấp lánh ánh chiều, tiếng đàn Goong gọi bạn,",
          "Ngôi nhà dài nối thêm gian mới chào đón thế hệ tiếp nối,",
          "Cả buôn làng bước vòng múa Xoang rộn rã trong lễ hội lớn."
        ],
        "lyricNote": "Âm điệu dây gảy rộn rã hòa cùng điểm chiêng đồng trầm ấm.",
        "culturalMeaning": "Ca ngợi tình cảm gia đình mẫu hệ, sức sống khỏe khoắn và khát vọng tự do.",
        "provenance": "Thông tin nghiên cứu",
        "sourceCitation": "Âm nhạc dân gian Jrai (Gia Rai) – Lưu vực Sê San",
        "melodyNotes": [
          {
            "freq": 196,
            "dur": 0.5,
            "gap": 0.44
          },
          {
            "freq": 246.94,
            "dur": 0.45,
            "gap": 0.4
          },
          {
            "freq": 293.66,
            "dur": 0.5,
            "gap": 0.44
          },
          {
            "freq": 392,
            "dur": 0.56,
            "gap": 0.48
          },
          {
            "freq": 329.63,
            "dur": 0.44,
            "gap": 0.38
          },
          {
            "freq": 293.66,
            "dur": 0.48,
            "gap": 0.42
          },
          {
            "freq": 246.94,
            "dur": 0.46,
            "gap": 0.4
          },
          {
            "freq": 196,
            "dur": 0.92,
            "gap": 0.8
          }
        ]
      }
    ],
    "originAndHistory": {
      "title": "Cộng đồng ngữ hệ Nam Đảo bên dòng Pô Kô – Sê San",
      "summary": "Người Jrai (Gia Rai) (nhóm A-ráp tại khu vực phía Tây tỉnh Quảng Ngãi) thuộc ngữ hệ Nam Đảo, nổi bật với chế độ mẫu hệ và nhà dài nối gian.",
      "paragraphs": [
        "Trong ngôi nhà dài Jrai (Gia Rai), người phụ nữ giữ vai trò chủ trì dòng họ và truyền nối tài sản, bếp lửa. Mỗi khi người con gái lập gia đình, ngôi nhà lại được nối dài thêm một gian mới hướng về phía mặt trời.",
        "Không gian văn hóa Jrai (Gia Rai) còn đặc sắc bởi nghệ thuật điêu khắc tượng nhà mồ trong lễ Pơ-thi, dàn cồng chiêng lớn và truyền thống hát kể sử thi Khan."
      ],
      "milestones": [
        {
          "period": "Cộng đồng mẫu hệ",
          "event": "Hình thành các buôn nhà dài Jrai (Gia Rai) ven hợp lưu sông Pô Kô – Sê San."
        },
        {
          "period": "Nghệ thuật tổng hợp",
          "event": "Phát triển tượng nhà mồ, đàn Goong và kho tàng sử thi Khan."
        }
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Dân tộc học Jrai (Gia Rai) Tây Quảng Ngãi"
    },
    "anecdotes": [
      {
        "id": "jr-anec-1",
        "setting": "Dưới mái nhà dài bên sông Sê San",
        "title": "Vì sao ngôi nhà dài Jrai (Gia Rai) có thể dài hàng chục mét",
        "narrative": [
          "Khách phương xa đến buôn Jrai (Gia Rai) thường ngạc nhiên khi thấy những ngôi nhà sàn kéo dài hàng chục mét với nhiều cầu thang gỗ.",
          "Đó là dấu ấn của chế độ mẫu hệ: các thế hệ con gái cùng sống quây quần dưới một mái nhà chung, chỉ cần dựng nối thêm kèo cột chứ không tách lìa tình thân."
        ],
        "culturalLesson": "Kiến trúc nhà dài phản ánh trực tiếp cấu trúc gia đình mẫu hệ gắn bó bền chặt.",
        "provenance": "Thông tin nghiên cứu"
      }
    ],
    "epic": {
      "title": "Hát Khan bên bếp lửa đại ngàn",
      "localGenreName": "Sử thi Khan Jrai (Gia Rai)",
      "heroOrTheme": "Ca ngợi người anh hùng bảo vệ buôn làng và khát vọng chinh phục thiên nhiên",
      "keyQuote": "“Ngồi nghe nghệ nhân hát Khan một đêm, thấy cả núi rừng và dòng sông Sê San chuyển mình.”",
      "performanceContext": "Nghệ nhân ngâm kể nhịp nhàng bên bếp lửa nhà dài suốt đêm hội.",
      "synopsis": [
        "Sử thi Khan truyền tải lý tưởng sống hào hiệp, lòng dũng cảm và đạo lý tôn trọng cộng đồng qua ngôn từ giàu hình ảnh."
      ],
      "provenance": "Tư liệu lịch sử",
      "sourceCitation": "Tổng tập Sử thi Khan Jrai (Gia Rai)"
    }
  }
};
