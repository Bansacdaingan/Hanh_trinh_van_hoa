import type { EthnicGroupId } from '../types/cultural';

export interface EthnicBrocadePhotoEntry {
  src: string;
  alt: string;
  caption: string;
  epicFit?: 'cover' | 'contain';
  bgClass?: string;
}

export const ETHNIC_BROCADE_PHOTO_MAP: Partial<Record<EthnicGroupId, EthnicBrocadePhotoEntry>> = {
  'xo-dang': {
    src: '/assets/aistudio/Messenger_creation_7A4196D0-45A9-4008-BF3F-64959627065E_de0d0179.jpeg',
    alt: 'Ảnh vải thổ cẩm truyền thống dân tộc Xơ Đăng',
    caption: 'Dải thổ cẩm Xơ Đăng nền chàm đen phối đỏ đất, viền trắng và hoa văn hình học vàng sáng tinh xảo.',
    epicFit: 'contain',
    bgClass: 'bg-[#141210]'
  },
  'ba-na': {
    src: '/assets/aistudio/image_78ee778_be91bb14.jpg',
    alt: 'Ảnh vải thổ cẩm truyền thống dân tộc Ba Na',
    caption: 'Dải thổ cẩm Ba Na với sắc chàm, nâu đỏ cùng hoa văn hình thoi và đường viền uốn lượn truyền thống.',
    epicFit: 'contain',
    bgClass: 'bg-[#141210]'
  },
  'gie-trieng': {
    src: '/assets/aistudio/IMG_20261219_120337_16bd0809.jpg',
    alt: 'Ảnh vải thổ cẩm truyền thống dân tộc Giẻ Triêng',
    caption: 'Dải thổ cẩm Giẻ Triêng nền đỏ thẫm dệt sợi vàng và băng hoa văn trung tâm trắng, đen hài hòa.',
    epicFit: 'contain',
    bgClass: 'bg-[#141210]'
  },
  brau: {
    src: '/assets/aistudio/Messenger_creation_EED6D816-C88F-4357-8316-17BF73E7E72A_310d9469.jpeg',
    alt: 'Ảnh vải thổ cẩm truyền thống dân tộc Brâu',
    caption: 'Dải thổ cẩm Brâu với các sọc đen, đỏ, trắng đan xen và băng hoa văn hình học trung tâm sắc nét.',
    epicFit: 'contain',
    bgClass: 'bg-[#141210]'
  },
  'ro-mam': {
    src: '/assets/aistudio/IMG_20261219_140437_c451e693.jpg',
    alt: 'Ảnh vải thổ cẩm truyền thống dân tộc Rơ Măm',
    caption: 'Chất liệu thổ cẩm nền trắng bông mộc với hoa văn truyền thống của người Rơ Măm Làng Le.',
    epicFit: 'cover',
    bgClass: 'bg-[#F7F3EA]'
  },
  hre: {
    src: '/assets/aistudio/image_7a3cacc_f5eb398d.jpg',
    alt: 'Ảnh vải thổ cẩm truyền thống dân tộc Hrê',
    caption: 'Dải thổ cẩm Hrê với sọc hồng cánh sen, xanh chàm, đỏ cùng dải hoa văn hình học ziczac truyền thống.',
    epicFit: 'contain',
    bgClass: 'bg-[#141210]'
  },
  'gia-rai': {
    src: '/assets/aistudio/Messenger_creation_85FF9ED0-5BE7-48D5-9AE3-C4ED6465E76C_13b9489f.jpeg',
    alt: 'Ảnh vải thổ cẩm truyền thống dân tộc Jrai (Gia Rai)',
    caption: 'Dải thổ cẩm Jrai (Gia Rai) sắc cam vàng rực rỡ phối băng hoa văn hình thoi đỏ trắng và đường sọc chàm đặc trưng.',
    epicFit: 'cover',
    bgClass: 'bg-[#141210]'
  }
};
