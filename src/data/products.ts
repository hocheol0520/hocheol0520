import { LookbookSlide, Product, ProductGalleryFrame } from '../types/store';
import { ARCHIVE_PRODUCTS } from './productsArchive';
import { EXTRA_PRODUCTS } from './productsExtra';

export const FREE_SHIPPING_THRESHOLD = 50000;
export const STANDARD_SHIPPING_FEE = 3000;

export const LOOKBOOK_SLIDES: LookbookSlide[] = [
  {
    id: 'slide-fw-archive',
    kicker: '26 F/W COLLECTION',
    title: '매일 손이 가는 기본 아우터 & 레이어드',
    subtitle: '도르세 울 로브 코트 · 카미 싱글 맥 코트 재입고 완료',
    ctaLabel: 'OUTER 보기',
    targetCategory: 'OUTER',
    image: '/src/assets/images/catalog/banner_1_fw.jpg',
    objectPosition: '58% 28%',
  },
  {
    id: 'slide-daily-knit',
    kicker: 'WEEKLY BEST TOP',
    title: '단독·이너 모두 활용도 높은 겨울 니트 & 맨투맨',
    subtitle: '런델 케이블 하프집업 · 스탠다드 헤비 크롭 맨투맨',
    ctaLabel: 'TOP 보기',
    targetCategory: 'TOP',
    image: '/src/assets/images/catalog/banner_2_knit.jpg',
    objectPosition: 'center 25%',
  },
  {
    id: 'slide-season-off',
    kicker: 'SEASON OFF UP TO 25%',
    title: '스웨이드 무스탕 & 빈티지 워싱 와이드 데님',
    subtitle: '베리에이션 시즌 인기 품목 한정 할인 · 5만 원 이상 무료배송',
    ctaLabel: 'BOTTOM 보기',
    targetCategory: 'BOTTOM',
    image: '/src/assets/images/catalog/banner_3_season.jpg',
    objectPosition: 'center 30%',
  },
];

function makeGallery(
  image: string,
  fullCaption: string,
  upperLabel: string,
  upperCaption: string,
  detailLabel: string,
  detailCaption: string,
  upperPos = 'center 25%',
  detailPos = 'center 62%'
): ProductGalleryFrame[] {
  return [
    {
      id: 'full',
      label: '전체 핏',
      caption: fullCaption,
      image,
      objectPosition: 'center 25%',
      scale: 1,
    },
    {
      id: 'upper',
      label: upperLabel,
      caption: upperCaption,
      image,
      objectPosition: upperPos,
      scale: 1.65,
    },
    {
      id: 'detail',
      label: detailLabel,
      caption: detailCaption,
      image,
      objectPosition: detailPos,
      scale: 1.8,
    },
  ];
}

const BASE_PRODUCTS: Product[] = [
  // ==================== OUTER (6) ====================
  {
    id: 'dorse-wool-robe-coat',
    sku: 'VR-26O01',
    name: '도르세 울 로브 롱코트 (2color)',
    category: 'OUTER',
    price: 139000,
    originalPrice: 168000,
    discountPercent: 17,
    isBest: true,
    isSameDay: true,
    baseReviewCount: 64,
    baseRating: 4.9,
    releasedAt: '2026.10.18',
    summary: '묵직하게 떨어지는 이중지 울 혼방 원단으로 겨울철 내내 편하게 걸치기 좋은 세미오버 로브 코트입니다.',
    description:
      '과하지 않은 세미오버 숄더 라인과 무릎 아래로 자연스럽게 떨어지는 롱 기장으로 니트·맨투맨·셔츠 어디에나 무난하게 어울립니다. 허리 스트랩으로 오픈 착용과 여밈 착용 두 가지 실루엣을 연출할 수 있으며, 740g 고중량 이중지 원단을 사용해 한겨울에도 안정적인 보온성을 유지합니다.',
    image: '/src/assets/images/catalog/o1_robe_coat.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/o1_robe_coat.jpg',
      '178cm / 68kg · L 착용 기준 무릎 아래로 떨어지는 여유 있는 롱 실루엣',
      '라펠 & 숄더',
      '부드럽게 떨어지는 드롭 숄더와 클래식 노치드 라펠 라인',
      '원단 텍스처',
      '보풀을 최소화한 고밀도 울 혼방 이중지 패브릭',
      'center 18%',
      'center 52%'
    ),
    colors: [
      { name: 'Charcoal', labelKo: '다크 차콜', hex: '#2B2C2E' },
      { name: 'Black', labelKo: '블랙', hex: '#121212' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '울 65%, 폴리에스터 30%, 나일론 5%',
    fit: '세미 오버핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: 'Model 178cm / 68kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '740g 이중지 울 블렌드',
        description: '흐물거리지 않고 코트 본연의 각과 드레이프를 살려주는 고중량 이중지 원단입니다.',
      },
      {
        index: '02',
        title: '탈부착 웨이스트 스트랩',
        description: '평소에는 오픈해서 편하게 입고, 찬 바람이 불 때는 로브 형태로 묶어 실루엣을 잡을 수 있습니다.',
      },
      {
        index: '03',
        title: '안감 2온스 누빔 옵션 마감',
        description: '몸판 안쪽에 얇은 2온스 본딩 처리를 더해 부해 보이지 않으면서 보온력을 높였습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '112', 어깨: '51', 가슴: '60', 소매: '61' },
        { 사이즈: 'L', 총장: '115', 어깨: '53', 가슴: '62.5', 소매: '62.5' },
        { 사이즈: 'XL', 총장: '117', 어깨: '55', 가슴: '65', 소매: '64' },
      ],
      note: '단위: cm (단면 측정 기준, 측정 방법에 따라 1~2cm 오차가 있을 수 있습니다.)',
    },
  },
  {
    id: 'kami-hidden-mac-coat',
    sku: 'VR-26O02',
    name: '카미 히든 싱글 맥 코트 (2color)',
    category: 'OUTER',
    price: 148000,
    isBest: true,
    isRestock: true,
    baseReviewCount: 51,
    baseRating: 4.9,
    releasedAt: '2026.10.05',
    summary: '앞단추가 보이지 않는 히든 플라켓과 래글런 소매로 군더더기 없이 떨어지는 싱글 맥 코트입니다.',
    description:
      '지난해 3차 리오더까지 완판되었던 베리에이션 시그니처 발마칸 맥 코트의 26 F/W 리뉴얼 버전입니다. 넥 비조 스트랩으로 카라를 세워 착용할 수 있으며, 암홀에 여유를 두어 두꺼운 케이블 니트나 후드 위에도 불편함 없이 걸칠 수 있습니다.',
    image: '/src/assets/images/catalog/o2_balmacaan_coat.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/o2_balmacaan_coat.jpg',
      '히든 플라켓 여밈과 깔끔한 A라인 발마칸 실루엣',
      '카라 & 비조',
      '넥 스트랩 비조 디테일로 하이넥 스타일링 가능',
      '소매 & 포켓',
      '래글런 소매 비조 탭과 사선 웰트 포켓 마감',
      'center 12%',
      'center 48%'
    ),
    colors: [
      { name: 'Black', labelKo: '블랙', hex: '#111111' },
      { name: 'Charcoal', labelKo: '차콜', hex: '#3B3C3E' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '울 70%, 폴리에스터 25%, 나일론 5%',
    fit: '오버핏 래글런',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: 'Model 181cm / 70kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '히든 버튼 & 천연 소뿔 단추',
        description: '전면 단추를 감춰 미니멀한 인상을 주며, 내부에 무광 소뿔 단추를 적용했습니다.',
      },
      {
        index: '02',
        title: '2피스 래글런 패턴',
        description: '어깨 체형에 구애받지 않고 자연스럽게 흘러내리는 입체 패턴으로 제작했습니다.',
      },
      {
        index: '03',
        title: '깊은 백 벤트',
        description: '뒤트임 길이를 넉넉하게 확보해 보행 시 다리 움직임이 편안합니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '가슴', '화장(목~소매)', '밑단'],
      rows: [
        { 사이즈: 'M', 총장: '113', 가슴: '61', '화장(목~소매)': '85', 밑단: '65' },
        { 사이즈: 'L', 총장: '116', 가슴: '63.5', '화장(목~소매)': '87.5', 밑단: '67.5' },
        { 사이즈: 'XL', 총장: '118', 가슴: '66', '화장(목~소매)': '90', 밑단: '70' },
      ],
      note: '단위: cm (단면 측정 기준, 정사이즈 선택 시 세미오버 핏으로 착용됩니다.)',
    },
  },
  {
    id: 'cher-highneck-mustang',
    sku: 'VR-26O03',
    name: '체르 하이넥 스웨이드 무스탕 (2color)',
    category: 'OUTER',
    price: 136000,
    originalPrice: 159000,
    discountPercent: 14,
    isBest: true,
    isSameDay: true,
    baseReviewCount: 47,
    baseRating: 4.8,
    releasedAt: '2026.11.02',
    summary: '부드러운 매트 스웨이드 겉면과 밀도 높은 에코 시어링 안감으로 가볍고 따뜻한 크롭 무스탕입니다.',
    description:
      '무스탕 특유의 무겁고 부한 느낌을 덜어내고, 일상에서 데일리로 입기 좋은 세미 크롭 기장으로 비율을 다듬었습니다. 하이넥 카라 버클을 잠그면 목까지 포근하게 감싸주며, 슬랙스와 데님 모두에 깔끔하게 매치됩니다.',
    image: '/src/assets/images/catalog/o3_suede_mustang.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/o3_suede_mustang.jpg',
      '크롭 기장과 매트 블랙 스웨이드 톤의 안정적인 비율',
      '하이넥 & 버클',
      '목을 감싸는 하이넥 카라와 무광 메탈 버클 디테일',
      '시어링 안감',
      '털 빠짐을 최소화한 고밀도 블랙 보아 퍼 본딩 안감',
      'center 14%',
      'center 36%'
    ),
    colors: [
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Dark Brown', labelKo: '다크 브라운', hex: '#3A2E2A' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    soldOutSizes: ['XL (105-110)'],
    fabric: '폴리에스터 100% (페이크 스웨이드 + 에코 시어링 본딩)',
    fit: '세미 크롭 릴렉스드',
    origin: '대한민국 (MADE IN KOREA)',
    care: '가죽·스웨이드 전문 드라이클리닝',
    modelInfo: 'Model 178cm / 68kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '매트 스웨이드 본딩 가공',
        description: '번들거림 없는 차분한 무광 스웨이드 원단과 보아 퍼를 고압 본딩해 방풍력이 우수합니다.',
      },
      {
        index: '02',
        title: '투웨이 YKK 메탈 지퍼',
        description: '앉거나 이동할 때 하단 지퍼를 살짝 열어 편안한 핏으로 조절할 수 있습니다.',
      },
      {
        index: '03',
        title: '경량 패턴 설계',
        description: '기존 무스탕 대비 무게감을 20% 이상 줄여 장시간 착용해도 어깨 피로가 적습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '64', 어깨: '51', 가슴: '60', 소매: '61' },
        { 사이즈: 'L', 총장: '66', 어깨: '53', 가슴: '62.5', 소매: '62.5' },
        { 사이즈: 'XL', 총장: '68', 어깨: '55', 가슴: '65', 소매: '64' },
      ],
      note: '단위: cm (XL 사이즈는 12월 중순 재입고 예정입니다.)',
    },
  },
  {
    id: 'roa-cropped-work-jacket',
    sku: 'VR-26O04',
    name: '로아 워시드 크롭 워크 자켓 (3color)',
    category: 'OUTER',
    price: 89000,
    originalPrice: 112000,
    discountPercent: 21,
    isSameDay: true,
    baseReviewCount: 38,
    baseRating: 4.8,
    releasedAt: '2026.09.14',
    summary: '탄탄한 12oz 바이오 워싱 코튼 트윌로 제작해 간절기부터 초겨울 레이어드까지 활용도 높은 워크 자켓입니다.',
    description:
      '히든 스냅 플라켓과 각 잡힌 스탠다드 카라로 워크웨어의 투박함을 정돈한 데일리 블루종 자켓입니다. 흰 티셔츠와 와이드 슬랙스 위에 가볍게 걸치기만 해도 비율이 깔끔하게 떨어집니다.',
    image: '/src/assets/images/catalog/o4_work_blouson.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/o4_work_blouson.jpg',
      '와이드 슬랙스와 자연스럽게 어우러지는 크롭 박스 실루엣',
      '카라 & 플라켓',
      '매트 흑니켈 히든 스냅과 견고한 스티치 마감',
      '바이오 트윌',
      '워싱 가공을 거쳐 부드럽고 탄탄한 12oz 코튼 트윌',
      'center 14%',
      'center 36%'
    ),
    colors: [
      { name: 'Charcoal', labelKo: '워시드 차콜', hex: '#2A2B2D' },
      { name: 'Black', labelKo: '블랙', hex: '#121212' },
      { name: 'Stone', labelKo: '스톤 그레이', hex: '#8E8E90' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 100% (12oz 고밀도 바이오 트윌)',
    fit: '크롭 박스 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 단독 세탁 또는 드라이클리닝',
    modelInfo: 'Model 181cm / 70kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '12oz 바이오 워싱 트윌',
        description: '세탁 후 수축이 거의 없으며 입을수록 자연스러운 에이징이 살아납니다.',
      },
      {
        index: '02',
        title: '밑단 2단계 비조 탭',
        description: '사이드 버튼으로 밑단 폭을 조절해 직선 핏 또는 블루종 핏으로 연출 가능합니다.',
      },
      {
        index: '03',
        title: '실용적인 내부 포켓',
        description: '안쪽 가슴 포켓을 추가해 지갑·이어폰 등 소지품 수납이 편리합니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '63', 어깨: '51', 가슴: '60', 소매: '61' },
        { 사이즈: 'L', 총장: '65', 어깨: '53', 가슴: '62.5', 소매: '62.5' },
        { 사이즈: 'XL', 총장: '67', 어깨: '55', 가슴: '65', 소매: '64' },
      ],
      note: '단위: cm (크롭 기장으로 평소 입으시는 정사이즈 권장)',
    },
  },
  {
    id: 'henry-suede-blouson',
    sku: 'VR-26O05',
    name: '헨리 스웨이드 크롭 블루종 (2color)',
    category: 'OUTER',
    price: 109000,
    isNew: true,
    baseReviewCount: 19,
    baseRating: 4.9,
    releasedAt: '2026.11.15',
    summary: '결이 고운 스웨이드 터치 원단에 2온스 누빔 안감을 더해 초겨울까지 입기 좋은 크롭 블루종입니다.',
    description:
      '어깨와 소매 통에 여유를 준 미니멀한 크롭 기장으로 체형을 보완해 줍니다. 지퍼를 끝까지 올리면 하이넥 무드로, 오픈해서 입으면 자연스러운 카라 라인으로 연출할 수 있습니다.',
    image: '/src/assets/images/catalog/o5_suede_blouson.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/o5_suede_blouson.jpg',
      '차분한 다크 모카-차콜 톤의 매트 스웨이드 블루종',
      '넥 & 지퍼',
      '부드럽게 여닫히는 실버 투웨이 메탈 지퍼',
      '소매 커프스',
      '깔끔한 스티치 라인과 안정적인 소매 실루엣',
      'center 16%',
      'center 52%'
    ),
    colors: [
      { name: 'Dark Mocha', labelKo: '다크 모카', hex: '#38322E' },
      { name: 'Black', labelKo: '블랙', hex: '#151515' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '폴리에스터 95%, 스판 5% (안감 2oz 누빔)',
    fit: '세미 크롭 오버핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: 'Model 178cm / 68kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '고밀도 스웨이드 터치',
        description: '실제 가죽에 가까운 매트한 결감과 가벼운 무게로 관리 부담이 적습니다.',
      },
      {
        index: '02',
        title: '2온스 다이아몬드 누빔',
        description: '간절기부터 겨울 초입까지 이너 조절만으로 폭넓게 활용할 수 있습니다.',
      },
      {
        index: '03',
        title: '와이드 팬츠 최적화 기장',
        description: '허리선 부근에 떨어지는 기장으로 다리가 길어 보이는 비율을 만듭니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '63.5', 어깨: '52', 가슴: '61', 소매: '60.5' },
        { 사이즈: 'L', 총장: '65.5', 어깨: '54', 가슴: '63.5', 소매: '62' },
        { 사이즈: 'XL', 총장: '67.5', 어깨: '56', 가슴: '66', 소매: '63.5' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },
  {
    id: 'ron-twill-field-jacket',
    sku: 'VR-26O06',
    name: '론 헤비 트윌 필드 자켓 (2color)',
    category: 'OUTER',
    price: 98000,
    originalPrice: 124000,
    discountPercent: 21,
    baseReviewCount: 27,
    baseRating: 4.7,
    releasedAt: '2026.09.26',
    summary: '워싱 처리된 코튼 트윌 원단과 넉넉한 품으로 니트·후드 위에도 편하게 걸치는 필드 자켓입니다.',
    description:
      '데일리 캐주얼과 미니멀 룩 사이에서 균형을 잡은 필드 점퍼 스타일입니다. 생활 발수 가공이 더해져 궂은 날씨에도 부담 없이 착용할 수 있으며, 톤온톤 스티치로 깔끔하게 마감했습니다.',
    image: '/src/assets/images/catalog/o6_field_jacket.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/o6_field_jacket.jpg',
      '넉넉한 가슴 품과 정돈된 어깨 라인의 데일리 필드 자켓',
      '카라 디테일',
      '힘 있게 잡히는 트윌 카라와 히든 여밈',
      '원단 조직',
      '고밀도 트윌 원단 특유의 탄탄한 직조감',
      'center 18%',
      'center 55%'
    ),
    colors: [
      { name: 'Ash Charcoal', labelKo: '애쉬 차콜', hex: '#393B3E' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 65%, 나일론 35%',
    fit: '릴렉스드 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 중성세탁 또는 드라이클리닝',
    modelInfo: 'Model 181cm / 70kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '코튼·나일론 혼방 원단',
        description: '면의 자연스러운 질감에 나일론의 가벼움과 방풍 기능을 더했습니다.',
      },
      {
        index: '02',
        title: '레이어드 최적화 암홀',
        description: '헤비 맨투맨이나 니트와 함께 입어도 겨드랑이 끼임이 없습니다.',
      },
      {
        index: '03',
        title: '미니멀 히든 포켓',
        description: '양쪽 사선 포켓과 안주머니로 실용적인 수납을 지원합니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '66', 어깨: '52', 가슴: '61', 소매: '61.5' },
        { 사이즈: 'L', 총장: '68', 어깨: '54', 가슴: '63.5', 소매: '63' },
        { 사이즈: 'XL', 총장: '70', 어깨: '56', 가슴: '66', 소매: '64.5' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },

  // ==================== TOP (6) ====================
  {
    id: 'rundel-cable-halfzip',
    sku: 'VR-26T01',
    name: '런델 케이블 하프집업 니트 (3color)',
    category: 'TOP',
    price: 44000,
    originalPrice: 56000,
    discountPercent: 21,
    isBest: true,
    isSameDay: true,
    baseReviewCount: 83,
    baseRating: 4.9,
    releasedAt: '2026.10.12',
    summary: '입체적인 꽈배기 케이블 조직과 실버 하프 지퍼로 단독·이너 모두 인기 높은 겨울 베스트 니트입니다.',
    description:
      '7게이지 굵은 원사로 촘촘하게 짜여 보온성이 뛰어나며, 피부 자극을 줄인 소프트 울 블렌드 소재를 사용해 맨살 위에도 까슬거림이 적습니다. 흰 티셔츠를 살짝 레이어드해 입으면 가장 깔끔한 핏이 완성됩니다.',
    image: '/src/assets/images/catalog/t1_cable_halfzip.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/t1_cable_halfzip.jpg',
      '자연스럽게 떨어지는 드롭 숄더와 탄탄한 밑단 시보리',
      '하프 지퍼 카라',
      '오픈 카라·하이넥 두 가지로 연출 가능한 실버 지퍼',
      '케이블 편직',
      '입체감이 살아 있는 7게이지 고밀도 케이블 조직',
      'center 14%',
      'center 36%'
    ),
    colors: [
      { name: 'Charcoal', labelKo: '차콜', hex: '#2F3133' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Ivory', labelKo: '아이보리', hex: '#ECEAE4' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '울 30%, 아크릴 55%, 나일론 15%',
    fit: '세미 오버핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 또는 미지근한 물 울샴푸 손세탁',
    modelInfo: 'Model 178cm / 68kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '7게이지 입체 케이블 짜임',
        description: '부피감은 살리고 늘어짐은 줄인 탄탄한 중량 편직으로 겨울 아우터 이너로 제격입니다.',
      },
      {
        index: '02',
        title: '짱짱한 2x2 리브 시보리',
        description: '소매와 밑단 시보리를 탄탄하게 잡아 여러 번 착용해도 흐트러짐이 적습니다.',
      },
      {
        index: '03',
        title: '부드러운 목 터치감',
        description: '카라 안쪽까지 부드러운 원사를 사용해 지퍼를 끝까지 올려도 편안합니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '66', 어깨: '52', 가슴: '58', 소매: '58' },
        { 사이즈: 'L', 총장: '68', 어깨: '54', 가슴: '60.5', 소매: '59.5' },
        { 사이즈: 'XL', 총장: '70', 어깨: '56', 가슴: '63', 소매: '61' },
      ],
      note: '단위: cm (니트 소재 특성상 1~2cm 오차가 있을 수 있습니다.)',
    },
  },
  {
    id: 'standard-heavy-mtm',
    sku: 'VR-26T02',
    name: '스탠다드 헤비 크롭 맨투맨 (4color)',
    category: 'TOP',
    price: 39000,
    originalPrice: 49000,
    discountPercent: 20,
    isBest: true,
    isSameDay: true,
    baseReviewCount: 92,
    baseRating: 4.9,
    releasedAt: '2026.09.08',
    summary: '900g 헤비 쭈리 원단에 덤블·텐타 워싱을 거쳐 세탁 후 변형이 적은 데일리 크롭 맨투맨입니다.',
    description:
      '베리에이션 상의 누적 판매 1위 제품으로, 적당히 여유로운 가슴 품과 깔끔한 기장감이 돋보입니다. 레이어드 흰 티셔츠와 함께 입었을 때 밑단이 자연스럽게 보이는 비율로 설계했으며, 목 늘어짐 방지 헤리 테이프 마감까지 꼼꼼하게 챙겼습니다.',
    image: '/src/assets/images/catalog/t2_heavy_mtm.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/t2_heavy_mtm.jpg',
      '탄탄한 900g 헤비 코튼이 잡아주는 깔끔한 박스 실루엣',
      '넥라인 시보리',
      '세탁 후에도 쉽게 늘어나지 않는 고밀도 3cm 넥 리브',
      '원단 & 밑단',
      '보풀이 적은 코마사 쭈리 원단과 깔끔한 시보리 마감',
      'center 14%',
      'center 52%'
    ),
    colors: [
      { name: 'Melange Grey', labelKo: '멜란지 그레이', hex: '#9A9D9E' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Charcoal', labelKo: '차콜', hex: '#383A3D' },
      { name: 'Oatmeal', labelKo: '오트밀', hex: '#DFDDD6' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 100% (900g 헤비 쭈리 · 덤블/텐타 가공)',
    fit: '세미 크롭 오버핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 세탁망 단독 세탁 권장 (건조기 사용 자제)',
    modelInfo: 'Model 178cm / 68kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '덤블 워싱 & 텐타 가공',
        description: '원단 단계에서 미리 수축 처리를 마쳐 물세탁 후에도 뒤틀림과 줄어듦이 적습니다.',
      },
      {
        index: '02',
        title: '탄탄한 넥라인 & 삼봉 스티치',
        description: '어깨선과 소매 봉제선에 삼봉 스티치를 적용해 내구성을 높였습니다.',
      },
      {
        index: '03',
        title: '사계절 활용 가능한 논기모 쭈리',
        description: '실내에서도 덥지 않고 가을·겨울·봄 세 계절 내내 편하게 착용할 수 있습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '65', 어깨: '55', 가슴: '61', 소매: '58' },
        { 사이즈: 'L', 총장: '67.5', 어깨: '57', 가슴: '63.5', 소매: '59.5' },
        { 사이즈: 'XL', 총장: '70', 어깨: '59', 가슴: '66', 소매: '61' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },
  {
    id: 'lib-silket-overfit-shirt',
    sku: 'VR-26T03',
    name: '리브 실켓 오버핏 셔츠 (3color)',
    category: 'TOP',
    price: 49000,
    isSameDay: true,
    baseReviewCount: 57,
    baseRating: 4.8,
    releasedAt: '2026.08.24',
    summary: '구김이 적고 매끄러운 60수 실켓 코튼 혼방으로 다림질 부담 없이 입기 좋은 오버핏 셔츠입니다.',
    description:
      '단독 착용부터 코트·자켓 이너까지 사계절 활용되는 기본 셔츠입니다. 적당히 드롭되는 어깨선과 깔끔한 세미 와이드 카라로 슬랙스에 넣어 입거나 빼서 입어도 자연스럽게 떨어집니다.',
    image: '/src/assets/images/catalog/t3_silket_shirt.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/t3_silket_shirt.jpg',
      '턱인·턱아웃 모두 깔끔한 기장의 세미 오버핏 셔츠',
      '카라 & 단추',
      '은은한 천연 자개 단추와 정갈한 플라켓 마감',
      '실켓 원단',
      '구김 복원력이 좋은 60수 실켓 코튼 나일론 혼방',
      'center 12%',
      'center 36%'
    ),
    colors: [
      { name: 'White', labelKo: '화이트', hex: '#F9F9F9' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Ash Grey', labelKo: '애쉬 그레이', hex: '#B4B6BA' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 78%, 나일론 19%, 스판 3%',
    fit: '릴렉스드 오버핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '세탁망 찬물 중성세탁',
    modelInfo: 'Model 181cm / 70kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '이지 케어 구김 최소화',
        description: '세탁 후 탈탈 털어 건조하기만 해도 깔끔한 상태를 유지합니다.',
      },
      {
        index: '02',
        title: '비침 최소화 밀도',
        description: '화이트 컬러도 과하게 비치지 않도록 원사 밀도를 높여 제작했습니다.',
      },
      {
        index: '03',
        title: '정교한 3mm 본봉 스티치',
        description: '안쪽 시접까지 깔끔하게 감싸는 고급 셔츠 봉제 방식을 적용했습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '75', 어깨: '52', 가슴: '60', 소매: '60.5' },
        { 사이즈: 'L', 총장: '77', 어깨: '54', 가슴: '62.5', 소매: '62' },
        { 사이즈: 'XL', 총장: '79', 어깨: '56', 가슴: '65', 소매: '63.5' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },
  {
    id: 'haive-cash-rib-knit',
    sku: 'VR-26T04',
    name: '헤이브 캐시 라운드 니트 (4color)',
    category: 'TOP',
    price: 38000,
    isRestock: true,
    baseReviewCount: 44,
    baseRating: 4.8,
    releasedAt: '2026.10.22',
    summary: '코트 이너로 가장 많이 찾는 촘촘한 하찌 골지 짜임의 부드러운 캐시미어 터치 라운드 니트입니다.',
    description:
      '부피가 과하지 않으면서도 적당한 두께감이 있어 롱코트·무스탕·블루종 안쪽에 받쳐 입기 좋습니다. 넥라인이 쉽게 벌어지지 않도록 이중 립 마감으로 마무리했습니다.',
    image: '/src/assets/images/catalog/t4_ivory_knit.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/t4_ivory_knit.jpg',
      '아우터 이너로 화사한 포인트가 되는 아이보리 골지 니트',
      '넥라인 마감',
      '단정하게 감기는 라운드 넥과 세로 하찌 골지 조직',
      '니트 결감',
      '부드러운 캐시미어 터치 원사로 맨살 착용도 편안함',
      'center 18%',
      'center 52%'
    ),
    colors: [
      { name: 'Ivory', labelKo: '아이보리', hex: '#EEECE4' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Charcoal', labelKo: '차콜', hex: '#3D3E40' },
      { name: 'Oatmeal', labelKo: '오트밀', hex: '#D8D2C5' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '캐시미어 5%, 울 25%, 아크릴 50%, 나일론 20%',
    fit: '세미 레귤러 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: 'Model 178cm / 68kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '세로 하찌 골지 조직',
        description: '세로선 짜임이 상체 라인을 깔끔하고 슬림하게 정돈해 줍니다.',
      },
      {
        index: '02',
        title: '코트 이너 최적화 두께',
        description: '겨울 코트나 자켓 안에 입었을 때 팔이 끼지 않는 적정 두께입니다.',
      },
      {
        index: '03',
        title: '4가지 무채색 컬러 구성',
        description: '아이보리·블랙·차콜·오트밀로 어떤 하의와도 손쉽게 조합됩니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '65', 어깨: '48', 가슴: '55', 소매: '59' },
        { 사이즈: 'L', 총장: '67', 어깨: '50', 가슴: '57.5', 소매: '60.5' },
        { 사이즈: 'XL', 총장: '69', 어깨: '52', 가슴: '60', 소매: '62' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },
  {
    id: 'sed-pigment-brushed-mtm',
    sku: 'VR-26T05',
    name: '세드 기모 피그먼트 맨투맨 (3color)',
    category: 'TOP',
    price: 42000,
    isNew: true,
    baseReviewCount: 23,
    baseRating: 4.8,
    releasedAt: '2026.11.10',
    summary: '은은한 워싱 색감이 매력적인 피그먼트 다잉과 포근한 양기모 안감의 겨울용 맨투맨입니다.',
    description:
      '단조로운 단색 맨투맨에 자연스러운 워싱감을 더해 단독으로 입어도 밋밋하지 않습니다. 안쪽에 부드러운 기모 가공을 적용해 한겨울 이너로도 따뜻하게 착용 가능합니다.',
    image: '/src/assets/images/catalog/t5_charcoal_mtm.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/t5_charcoal_mtm.jpg',
      '깊이감 있는 피그먼트 차콜 워싱과 여유 있는 핏',
      '넥 & 어깨',
      '피그먼트 특유의 자연스러운 봉제선 워싱 디테일',
      '양기모 안감',
      '포근하고 따뜻한 겨울용 고중량 기모 원단',
      'center 18%',
      'center 52%'
    ),
    colors: [
      { name: 'Pigment Charcoal', labelKo: '피그먼트 차콜', hex: '#444649' },
      { name: 'Pigment Black', labelKo: '피그먼트 블랙', hex: '#1E1F21' },
      { name: 'Warm Grey', labelKo: '웜 그레이', hex: '#868789' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 80%, 폴리에스터 20% (헤비 양기모)',
    fit: '오버핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 단독 세탁 (이염 방지)',
    modelInfo: 'Model 178cm / 68kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '고온 피그먼트 워싱',
        description: '봉제선을 따라 은은하게 빠진 빈티지한 무채색 톤이 고급스럽습니다.',
      },
      {
        index: '02',
        title: '겨울용 소프트 기모',
        description: '털 날림을 최소화한 세밀한 기모 처리로 보온성과 착용감을 모두 잡았습니다.',
      },
      {
        index: '03',
        title: '자연스러운 드롭 숄더',
        description: '여유 있는 핏으로 체형을 가리지 않고 편안하게 떨어집니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '66', 어깨: '56', 가슴: '62', 소매: '58' },
        { 사이즈: 'L', 총장: '68.5', 어깨: '58', 가슴: '64.5', 소매: '59.5' },
        { 사이즈: 'XL', 총장: '71', 어깨: '60', 가슴: '67', 소매: '61' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },
  {
    id: 'half-bio-cotton-shirt',
    sku: 'VR-26T06',
    name: '하프 바이오 코튼 릴렉스 셔츠 (3color)',
    category: 'TOP',
    price: 46000,
    originalPrice: 58000,
    discountPercent: 21,
    baseReviewCount: 31,
    baseRating: 4.7,
    releasedAt: '2026.09.19',
    summary: '바이오 워싱 가공을 거친 매트한 40수 고밀도 코튼으로 사계절 캐주얼하게 입기 좋은 릴렉스 셔츠입니다.',
    description:
      '너무 포멀하지 않은 자연스러운 텍스처 덕분에 데님·코튼 팬츠·슬랙스 모두에 잘 어울립니다. 아우터처럼 오픈해서 티셔츠 위에 가볍게 걸치는 스타일링에도 적합합니다.',
    image: '/src/assets/images/catalog/t6_relaxed_shirt.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/t6_relaxed_shirt.jpg',
      '부드러운 바이오 워싱 텍스처와 여유 있는 릴렉스 핏',
      '카라 & 숄더',
      '자연스럽게 떨어지는 드롭 숄더와 깔끔한 카라 라인',
      '소매 커프스',
      '두 단계 조절이 가능한 투버튼 커프스 마감',
      'center 18%',
      'center 52%'
    ),
    colors: [
      { name: 'Off White', labelKo: '오프 화이트', hex: '#F3F2EE' },
      { name: 'Stone Grey', labelKo: '스톤 그레이', hex: '#AEAFB2' },
      { name: 'Black', labelKo: '블랙', hex: '#171717' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 100% (40수 바이오 워싱)',
    fit: '릴렉스드 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 중성세탁',
    modelInfo: 'Model 181cm / 70kg · L 착용',
    detailPoints: [
      {
        index: '01',
        title: '40수 바이오 워싱 코튼',
        description: '빳빳하지 않고 처음 입을 때부터 몸에 부드럽게 감기는 촉감입니다.',
      },
      {
        index: '02',
        title: '아우터 겸용 세미오버 패턴',
        description: '단독 착용은 물론 이너 티셔츠 위 가벼운 셔츠 자켓으로도 활용됩니다.',
      },
      {
        index: '03',
        title: '라운드 밑단 커팅',
        description: '빼서 입었을 때도 정돈된 실루엣을 유지하는 곡선 밑단 설계입니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨', '가슴', '소매'],
      rows: [
        { 사이즈: 'M', 총장: '74', 어깨: '51', 가슴: '59', 소매: '60' },
        { 사이즈: 'L', 총장: '76', 어깨: '53', 가슴: '61.5', 소매: '61.5' },
        { 사이즈: 'XL', 총장: '78', 어깨: '55', 가슴: '64', 소매: '63' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },

  // ==================== BOTTOM (5) ====================
  {
    id: 'her-twotuck-wool-slacks',
    sku: 'VR-26B01',
    name: '헤르 투턱 와이드 울 슬랙스 (3color)',
    category: 'BOTTOM',
    price: 59000,
    originalPrice: 74000,
    discountPercent: 20,
    isBest: true,
    isSameDay: true,
    baseReviewCount: 118,
    baseRating: 4.9,
    releasedAt: '2026.09.02',
    summary: '깊은 투턱 플리츠와 구김 적은 TR 울 혼방 원단으로 베리에이션 재구매율 1위를 기록 중인 와이드 슬랙스입니다.',
    description:
      '허벅지부터 발목까지 일자로 매끄럽게 떨어지는 세미 와이드 테이퍼드 핏입니다. 허리 안쪽 논슬립 마벨트를 적용해 셔츠나 니트를 넣어 입어도 흘러내리지 않으며, 도톰한 사계절~겨울용 TR 울 수팅 원단을 사용해 핏이 무너지지 않습니다.',
    image: '/src/assets/images/catalog/b1_twotuck_slacks.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/b1_twotuck_slacks.jpg',
      '더비 슈즈·스니커즈 모두 깔끔하게 떨어지는 와이드 핏',
      '투턱 & 허리',
      '입체적인 인워드 투턱과 익스텐션 훅 여밈 디테일',
      '원단 드레이프',
      '무릎 늘어짐이 적은 고밀도 TR 울 수팅 패브릭',
      'center 12%',
      'center 72%'
    ),
    colors: [
      { name: 'Black', labelKo: '블랙', hex: '#101010' },
      { name: 'Charcoal', labelKo: '차콜', hex: '#3E4043' },
      { name: 'Medium Grey', labelKo: '미디엄 그레이', hex: '#76787B' },
    ],
    sizes: ['S (28-29)', 'M (30-31)', 'L (32-33)', 'XL (34)'],
    fabric: '울 35%, 폴리에스터 62%, 스판 3%',
    fit: '와이드 테이퍼드 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: 'Model 178cm / 68kg · M (30-31) 착용',
    detailPoints: [
      {
        index: '01',
        title: '인워드 투턱 플리츠',
        description: '허벅지 체형을 자연스럽게 커버하고 다리가 길어 보이도록 잡아줍니다.',
      },
      {
        index: '02',
        title: '논슬립 마벨트 마감',
        description: '허리 안쪽 실리콘 테이핑으로 셔츠 턱인 시 빠짐 현상을 줄였습니다.',
      },
      {
        index: '03',
        title: '구김 복원 TR 울 원단',
        description: '하루 종일 앉아 근무해도 주름과 무릎 발사가 현저히 적습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '허리', '허벅지', '밑위', '밑단'],
      rows: [
        { 사이즈: 'S (28-29)', 총장: '101', 허리: '38', 허벅지: '33.5', 밑위: '30', 밑단: '22.5' },
        { 사이즈: 'M (30-31)', 총장: '103', 허리: '40.5', 허벅지: '35', 밑위: '31', 밑단: '23.5' },
        { 사이즈: 'L (32-33)', 총장: '105', 허리: '43', 허벅지: '36.5', 밑위: '32', 밑단: '24.5' },
        { 사이즈: 'XL (34)', 총장: '106.5', 허리: '45.5', 허벅지: '38', 밑위: '33', 밑단: '25.5' },
      ],
      note: '단위: cm (단면 측정 기준, 정사이즈 허리 스펙)',
    },
  },
  {
    id: 'per-vintage-wide-denim',
    sku: 'VR-26B02',
    name: '페르 빈티지 워싱 와이드 데님 (2color)',
    category: 'BOTTOM',
    price: 64000,
    originalPrice: 78000,
    discountPercent: 18,
    isBest: true,
    isSameDay: true,
    baseReviewCount: 74,
    baseRating: 4.9,
    releasedAt: '2026.09.28',
    summary: '자연스러운 캣 브러쉬와 흑청 워싱을 입힌 13.5oz 탄탄한 와이드 스트레이트 데님입니다.',
    description:
      '과한 디스 없이 차분한 흑청·그레이 톤으로 워싱해 코트나 무스탕, 맨투맨 어디에나 매치하기 좋습니다. 신발 위에 자연스럽게 살짝 얹히는 여유로운 밑단 폭으로 완성도를 높였습니다.',
    image: '/src/assets/images/catalog/b2_washed_denim.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/b2_washed_denim.jpg',
      '스니커즈 위로 자연스럽게 떨어지는 와이드 흑청 실루엣',
      '포켓 & 워싱',
      '과하지 않은 자연스러운 캣 브러쉬 워싱과 무광 리벳',
      '밑단 & 원단',
      '13.5oz 논스판 정통 코튼 데님의 탄탄한 핏 유지력',
      'center 18%',
      'center 75%'
    ),
    colors: [
      { name: 'Washed Black', labelKo: '워시드 흑청', hex: '#2D2F31' },
      { name: 'Vintage Grey', labelKo: '빈티지 그레이', hex: '#63666A' },
    ],
    sizes: ['S (28-29)', 'M (30-31)', 'L (32-33)', 'XL (34)'],
    fabric: '코튼 100% (13.5oz 논스판 데님)',
    fit: '와이드 스트레이트 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '단독 찬물 손세탁 또는 드라이클리닝',
    modelInfo: 'Model 178cm / 68kg · M (30-31) 착용',
    detailPoints: [
      {
        index: '01',
        title: '13.5oz 헤비 논스판 데님',
        description: '흐물거리지 않고 바지 자체의 직선 볼륨이 또렷하게 살아납니다.',
      },
      {
        index: '02',
        title: '수작업 워싱 공정',
        description: '국내 데님 전문 워싱 공장에서 허벅지와 무릎 부분에 자연스러운 음영을 구현했습니다.',
      },
      {
        index: '03',
        title: 'YKK 메탈 지퍼 & 캔톤 버튼',
        description: '잦은 착용에도 잔고장 없는 내구성 높은 부자재를 사용했습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '허리', '허벅지', '밑위', '밑단'],
      rows: [
        { 사이즈: 'S (28-29)', 총장: '103', 허리: '38.5', 허벅지: '33', 밑위: '31', 밑단: '23.5' },
        { 사이즈: 'M (30-31)', 총장: '105', 허리: '41', 허벅지: '34.5', 밑위: '32', 밑단: '24.5' },
        { 사이즈: 'L (32-33)', 총장: '107', 허리: '43.5', 허벅지: '36', 밑위: '33', 밑단: '25.5' },
        { 사이즈: 'XL (34)', 총장: '108.5', 허리: '46', 허벅지: '37.5', 밑위: '34', 밑단: '26.5' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },
  {
    id: 'tommy-semiwide-pintuck-slacks',
    sku: 'VR-26B03',
    name: '토미 세미와이드 핀턱 슬랙스 (4color)',
    category: 'BOTTOM',
    price: 49000,
    isSameDay: true,
    baseReviewCount: 62,
    baseRating: 4.8,
    releasedAt: '2026.08.19',
    summary: '로퍼·더비·운동화 어디에나 단정하게 어울리는 세미 와이드 실루엣의 데일리 차콜 슬랙스입니다.',
    description:
      '너무 넓지 않은 세미 와이드 폭으로 출근룩부터 데일리 캐주얼까지 폭넓게 활용됩니다. 안쪽 히든 밴딩이 허리를 부드럽게 감싸 장시간 착용해도 복부 압박이 적습니다.',
    image: '/src/assets/images/catalog/b3_charcoal_slacks.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/b3_charcoal_slacks.jpg',
      '로퍼와 단정하게 떨어지는 차콜 세미와이드 핀턱 슬랙스',
      '허리 & 프레스',
      '선명한 중앙 크리즈 라인과 깔끔한 포켓 마감',
      '밑단 라인',
      '복숭아뼈 아래를 깔끔하게 덮는 정교한 기장 밸런스',
      'center 18%',
      'center 78%'
    ),
    colors: [
      { name: 'Dark Charcoal', labelKo: '다크 차콜', hex: '#3B3D3F' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Grey', labelKo: '그레이', hex: '#7D7F82' },
      { name: 'Dark Navy', labelKo: '다크 네이비', hex: '#1F242E' },
    ],
    sizes: ['S (28-29)', 'M (30-31)', 'L (32-33)', 'XL (34)'],
    fabric: '폴리에스터 76%, 레이온 20%, 스판 4%',
    fit: '세미 와이드 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 중성세탁 또는 드라이클리닝',
    modelInfo: 'Model 178cm / 68kg · M (30-31) 착용',
    detailPoints: [
      {
        index: '01',
        title: '히든 사이드 밴딩',
        description: '겉으로는 일반 정장 슬랙스처럼 보이면서 양옆 밴딩으로 편안함을 더했습니다.',
      },
      {
        index: '02',
        title: '사계절 TR 스판 원단',
        description: '4% 스판 혼방으로 활동성이 좋고 세탁 관리가 간편합니다.',
      },
      {
        index: '03',
        title: '출근·데이트 겸용 핏',
        description: '셔츠·니트·블루종 어떤 상의와도 무난하게 매치됩니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '허리', '허벅지', '밑위', '밑단'],
      rows: [
        { 사이즈: 'S (28-29)', 총장: '100', 허리: '37.5', 허벅지: '31.5', 밑위: '29', 밑단: '21' },
        { 사이즈: 'M (30-31)', 총장: '102', 허리: '40', 허벅지: '33', 밑위: '30', 밑단: '22' },
        { 사이즈: 'L (32-33)', 총장: '104', 허리: '42.5', 허벅지: '34.5', 밑위: '31', 밑단: '23' },
        { 사이즈: 'XL (34)', 총장: '105.5', 허리: '45', 허벅지: '36', 밑위: '32', 밑단: '24' },
      ],
      note: '단위: cm (단면 측정 기준, 히든 밴딩으로 +2cm 여유)',
    },
  },
  {
    id: 'paro-banding-wide-pants',
    sku: 'VR-26B04',
    name: '파로 릴렉스 밴딩 와이드 팬츠 (4color)',
    category: 'BOTTOM',
    price: 42000,
    originalPrice: 54000,
    discountPercent: 22,
    isBest: true,
    baseReviewCount: 89,
    baseRating: 4.8,
    releasedAt: '2026.08.10',
    summary: '트레이닝 팬츠처럼 편하지만 겉모습은 슬랙스처럼 단정한 이지 밴딩 와이드 팬츠입니다.',
    description:
      '안쪽 스트링과 전체 밴딩을 깔끔하게 숨겨 벨트 없이도 편하게 착용할 수 있습니다. 찰랑거리면서도 탄탄한 이중직 TR 원단이라 운동화와 매치했을 때 꾸안꾸 데일리 룩으로 완성도가 높습니다.',
    image: '/src/assets/images/catalog/b4_banding_pants.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/b4_banding_pants.jpg',
      '스니커즈와 매치하기 좋은 유려한 블랙 와이드 드레이프',
      '허리 & 포켓',
      '안쪽 스트링으로 깔끔하게 조절되는 이지 웨이스트',
      '밑단 떨어짐',
      '구김이 거의 생기지 않는 이중직 폴리 레이온 원단',
      'center 18%',
      'center 76%'
    ),
    colors: [
      { name: 'Black', labelKo: '블랙', hex: '#121212' },
      { name: 'Charcoal', labelKo: '차콜', hex: '#383A3C' },
      { name: 'Grey', labelKo: '그레이', hex: '#838588' },
      { name: 'Cream', labelKo: '크림', hex: '#EAE7DF' },
    ],
    sizes: ['M (28-31)', 'L (31-34)', 'XL (34-36)'],
    fabric: '폴리에스터 78%, 레이온 18%, 스판 4%',
    fit: '릴렉스 와이드 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '세탁망 찬물 기계세탁 가능',
    modelInfo: 'Model 178cm / 68kg · M 착용',
    detailPoints: [
      {
        index: '01',
        title: '벨트 불필요 히든 스트링',
        description: '허리 안쪽 면 끈으로 사이즈를 간편하게 조절할 수 있습니다.',
      },
      {
        index: '02',
        title: '세탁기 관리 가능한 원단',
        description: '구김이 잘 생기지 않아 매일 입고 가볍게 물세탁하기 좋습니다.',
      },
      {
        index: '03',
        title: '여유로운 통기성과 활동성',
        description: '장거리 이동이나 장시간 착석 시에도 매우 편안합니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '허리(밴딩)', '허벅지', '밑위', '밑단'],
      rows: [
        { 사이즈: 'M (28-31)', 총장: '102', '허리(밴딩)': '34~42', 허벅지: '34.5', 밑위: '31', 밑단: '24' },
        { 사이즈: 'L (31-34)', 총장: '104.5', '허리(밴딩)': '37~45', 허벅지: '36', 밑위: '32', 밑단: '25' },
        { 사이즈: 'XL (34-36)', 총장: '106', '허리(밴딩)': '40~48', 허벅지: '37.5', 밑위: '33', 밑단: '26' },
      ],
      note: '단위: cm (허리 밴딩 특성상 유연하게 착용 가능합니다.)',
    },
  },
  {
    id: 'greyish-straight-cotton-pants',
    sku: 'VR-26B05',
    name: '그레이쉬 바이오 코튼 스트레이트 팬츠 (2color)',
    category: 'BOTTOM',
    price: 54000,
    isNew: true,
    baseReviewCount: 24,
    baseRating: 4.8,
    releasedAt: '2026.10.29',
    summary: '바이오 워싱 코튼 트윌로 제작해 군더더기 없는 일자 라인을 만드는 스트레이트 팬츠입니다.',
    description:
      '슬랙스보다 조금 더 캐주얼하고 데님보다 단정한 매트 코튼 팬츠입니다. 앞면 원턱 디테일이 허벅지 라인을 여유롭게 잡아주며, 화이트 스니커즈와 매치했을 때 깔끔한 무채색 밸런스를 보여줍니다.',
    image: '/src/assets/images/catalog/b5_straight_pants.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/b5_straight_pants.jpg',
      '화이트 스니커즈와 깔끔하게 어울리는 다크 그레이 일자 핏',
      '원턱 디테일',
      '자연스러운 볼륨감을 만드는 앞면 원턱 플리츠',
      '밑단 핏',
      '발등에 단정하게 떨어지는 스트레이트 밑단',
      'center 18%',
      'center 76%'
    ),
    colors: [
      { name: 'Dark Grey', labelKo: '다크 그레이', hex: '#343638' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
    ],
    sizes: ['S (28-29)', 'M (30-31)', 'L (32-33)', 'XL (34)'],
    fabric: '코튼 98%, 스판 2% (고밀도 바이오 트윌)',
    fit: '세미 스트레이트 핏',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 단독 세탁 권장',
    modelInfo: 'Model 181cm / 70kg · M (30-31) 착용',
    detailPoints: [
      {
        index: '01',
        title: '탄탄한 고밀도 트윌 코튼',
        description: '적당한 두께감으로 가을·겨울·초봄까지 안정감 있게 입을 수 있습니다.',
      },
      {
        index: '02',
        title: '2% 스판 블렌드',
        description: '코튼 특유의 단단함은 유지하면서 앉고 일어설 때 무릎이 편안합니다.',
      },
      {
        index: '03',
        title: '셋업 연출 가능',
        description: '로아 워시드 크롭 워크 자켓과 톤을 맞춰 셋업처럼 코디할 수 있습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '허리', '허벅지', '밑위', '밑단'],
      rows: [
        { 사이즈: 'S (28-29)', 총장: '101', 허리: '38', 허벅지: '32', 밑위: '29.5', 밑단: '21.5' },
        { 사이즈: 'M (30-31)', 총장: '103', 허리: '40.5', 허벅지: '33.5', 밑위: '30.5', 밑단: '22.5' },
        { 사이즈: 'L (32-33)', 총장: '105', 허리: '43', 허벅지: '35', 밑위: '31.5', 밑단: '23.5' },
        { 사이즈: 'XL (34)', 총장: '106.5', 허리: '45.5', 허벅지: '36.5', 밑위: '32.5', 밑단: '24.5' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },

  // ==================== ACC (3) ====================
  {
    id: 'our-square-leather-belt',
    sku: 'VR-26A01',
    name: '아워 스퀘어 소가죽 벨트 (2color)',
    category: 'ACC',
    price: 29000,
    originalPrice: 38000,
    discountPercent: 24,
    isBest: true,
    isSameDay: true,
    baseReviewCount: 68,
    baseRating: 4.9,
    releasedAt: '2026.07.15',
    summary: '무광 실버 스퀘어 버클과 매트한 천연 소가죽 스트랩으로 슬랙스·데님 어디에나 어울리는 기본 벨트입니다.',
    description:
      '가장 활용도가 높은 30mm 폭으로 제작해 정장 슬랙스부터 와이드 데님까지 폭넓게 착용할 수 있습니다. 2겹 통가죽 본딩과 엣지 코트 마감으로 갈라짐 없이 오래 사용할 수 있습니다.',
    image: '/src/assets/images/catalog/a1_leather_belt.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/a1_leather_belt.jpg',
      '30mm 스탠다드 폭과 브러시드 무광 실버 스퀘어 버클',
      '스퀘어 버클',
      '유광 번들거림을 배제한 무광 실버 솔리드 버클',
      '소가죽 스트랩',
      '결이 고운 천연 소가죽과 7홀 간격 정밀 타공',
      'center 62%',
      'center 36%'
    ),
    colors: [
      { name: 'Black / Silver', labelKo: '블랙 / 무광 실버', hex: '#141414' },
      { name: 'Black / Matte Black', labelKo: '블랙 / 무광 블랙', hex: '#28282A' },
    ],
    sizes: ['FREE (28-32인치)', 'LONG (32-36인치)'],
    fabric: '천연 소가죽 100% · 솔리드 브라스 버클',
    fit: '폭 3.0cm 스탠다드',
    origin: '대한민국 (MADE IN KOREA)',
    care: '마른 천으로 닦아 그늘 보관',
    modelInfo: '폭 30mm · 버클 42 × 40mm · 더스트백 증정',
    detailPoints: [
      {
        index: '01',
        title: '천연 풀그레인 소가죽',
        description: '합성피혁과 달리 사용할수록 자연스러운 윤기가 올라오며 내구성이 높습니다.',
      },
      {
        index: '02',
        title: '무광 헤어라인 스퀘어 버클',
        description: '미니멀한 모노크롬 코디에 자연스럽게 녹아드는 절제된 실버 톤입니다.',
      },
      {
        index: '03',
        title: '전용 코튼 더스트백 동봉',
        description: '선물용으로도 손색없도록 전용 파우치에 담아 발송됩니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장(버클포함)', '추천 허리', '스트랩 폭', '버클'],
      rows: [
        { 사이즈: 'FREE', '총장(버클포함)': '106', '추천 허리': '28~32인치', '스트랩 폭': '3.0', 버클: '4.2 × 4.0' },
        { 사이즈: 'LONG', '총장(버클포함)': '116', '추천 허리': '32~36인치', '스트랩 폭': '3.0', 버클: '4.2 × 4.0' },
      ],
      note: '단위: cm (측정 방법에 따라 약간의 오차가 있을 수 있습니다.)',
    },
  },
  {
    id: 'muffin-suede-shopper-bag',
    sku: 'VR-26A02',
    name: '머핀 스웨이드 쇼퍼백 (3color)',
    category: 'ACC',
    price: 39000,
    originalPrice: 52000,
    discountPercent: 25,
    isSameDay: true,
    baseReviewCount: 41,
    baseRating: 4.8,
    releasedAt: '2026.10.03',
    summary: '16인치 노트북까지 넉넉하게 수납되는 자연스러운 쉐입의 매트 스웨이드 쇼퍼백입니다.',
    description:
      '코트나 자켓 어깨에 툭 걸쳤을 때 자연스럽게 처지는 실루엣이 멋스러운 데일리 토트·숄더백입니다. 내부 마그네틱 스냅과 지퍼 보조 포켓이 있어 출퇴근·통학용으로도 실용적입니다.',
    image: '/src/assets/images/catalog/a2_suede_bag.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/a2_suede_bag.jpg',
      '자연스럽게 떨어지는 쉐입의 매트 블랙 스웨이드 쇼퍼백',
      '스트랩 버클',
      '어깨 길이에 맞춰 조절 가능한 메탈 리벳 스트랩',
      '스웨이드 결',
      '부드럽고 먼지가 덜 붙는 고밀도 페이크 스웨이드',
      'center 42%',
      'center 75%'
    ),
    colors: [
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Charcoal', labelKo: '차콜', hex: '#383A3D' },
      { name: 'Dark Brown', labelKo: '다크 브라운', hex: '#3F342D' },
    ],
    sizes: ['FREE (가로 40 × 세로 38)'],
    fabric: '폴리에스터 100% (고밀도 매트 스웨이드)',
    fit: '숄더 & 토트 겸용',
    origin: '대한민국 (MADE IN KOREA)',
    care: '부드러운 브러쉬로 먼지 제거, 부분 오염 시 중성세제 가볍게 닦아 건조',
    modelInfo: '가로 40cm · 세로 38cm · 밑면 폭 12cm · 끈 높이 29cm',
    detailPoints: [
      {
        index: '01',
        title: '넉넉한 수납 & 내부 포켓',
        description: '노트북, 태블릿, 전공 서적까지 수납 가능하며 내부 지퍼 포켓이 분리되어 있습니다.',
      },
      {
        index: '02',
        title: '겨울 아우터 최적화 스트랩',
        description: '두꺼운 코트나 패딩을 입고도 어깨에 편하게 걸 수 있도록 스트랩 길이를 여유롭게 잡았습니다.',
      },
      {
        index: '03',
        title: '가벼운 420g 무게',
        description: '가방 자체 무게가 가벼워 데일리로 들고 다니기 부담이 없습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '가로', '세로', '밑면 폭', '스트랩 높이'],
      rows: [
        { 사이즈: 'FREE', 가로: '40', 세로: '38', '밑면 폭': '12', '스트랩 높이': '29' },
      ],
      note: '단위: cm (측정 위치에 따라 1~2cm 오차가 있을 수 있습니다.)',
    },
  },
  {
    id: 'reggae-cash-wool-muffler',
    sku: 'VR-26A03',
    name: '레게 캐시 울 머플러 (5color)',
    category: 'ACC',
    price: 24000,
    isSameDay: true,
    isRestock: true,
    baseReviewCount: 53,
    baseRating: 4.9,
    releasedAt: '2026.10.25',
    summary: '목에 닿는 촉감이 포근하고 보온력이 뛰어난 넉넉한 폭의 겨울 데일리 울 머플러입니다.',
    description:
      '코트나 무스탕에 무심하게 한 번 둘러주기만 해도 보온성과 스타일을 동시에 챙길 수 있는 기본 머플러입니다. 까슬거림을 최소화한 소프트 울 혼방 원사로 피부에 자극 없이 부드럽게 감깁니다.',
    image: '/src/assets/images/catalog/a3_wool_muffler.jpg',
    gallery: makeGallery(
      '/src/assets/images/catalog/a3_wool_muffler.jpg',
      '풍성한 볼륨감과 차분한 다크 차콜 톤의 울 머플러',
      '원단 결감',
      '부드럽게 기모 처리된 포근한 캐시 울 블렌드',
      '태슬 마감',
      '깔끔하게 꼬아 마감한 10cm 프린지 디테일',
      'center 30%',
      'center 72%'
    ),
    colors: [
      { name: 'Charcoal', labelKo: '차콜', hex: '#343638' },
      { name: 'Black', labelKo: '블랙', hex: '#141414' },
      { name: 'Heather Grey', labelKo: '헤더 그레이', hex: '#8F9194' },
      { name: 'Ivory', labelKo: '아이보리', hex: '#ECEAE2' },
      { name: 'Deep Navy', labelKo: '딥 네이비', hex: '#1D2330' },
    ],
    sizes: ['FREE (32 × 195cm)'],
    fabric: '울 50%, 캐시미어 터치 아크릴 50%',
    fit: '와이드 롱 머플러',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: '폭 32cm · 길이 195cm (프린지 포함)',
    detailPoints: [
      {
        index: '01',
        title: '까슬거림 없는 소프트 터치',
        description: '민감한 목 피부에도 부담 없이 닿도록 브러싱 가공을 거쳤습니다.',
      },
      {
        index: '02',
        title: '여유로운 195cm 길이',
        description: '원루프·투루프·숄 스타일 등 다양한 연출이 가능합니다.',
      },
      {
        index: '03',
        title: '5가지 데일리 컬러',
        description: '차콜·블랙·헤더 그레이 등 겨울 아우터에 실패 없는 무채색 위주로 구성했습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '폭', '총장(프린지 제외)', '프린지 길이'],
      rows: [
        { 사이즈: 'FREE', 폭: '32', '총장(프린지 제외)': '175', '프린지 길이': '10 × 2' },
      ],
      note: '단위: cm (단면 측정 기준)',
    },
  },
];

function buildBalancedCatalog(...groups: Product[][]): Product[] {
  const combined = groups.flat();
  const outer = combined.filter((p) => p.category === 'OUTER');
  const top = combined.filter((p) => p.category === 'TOP');
  const bottom = combined.filter((p) => p.category === 'BOTTOM');
  const acc = combined.filter((p) => p.category === 'ACC');

  const result: Product[] = [];
  const maxLen = Math.max(outer.length, top.length, bottom.length, acc.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (outer[i]) result.push(outer[i]);
    if (top[i]) result.push(top[i]);
    if (bottom[i]) result.push(bottom[i]);
    if (acc[i]) result.push(acc[i]);
  }
  return result;
}

export const PRODUCTS: Product[] = buildBalancedCatalog(
  BASE_PRODUCTS,
  EXTRA_PRODUCTS,
  ARCHIVE_PRODUCTS
);

export function formatKRW(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}
