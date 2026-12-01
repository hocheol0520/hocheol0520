import { Product } from '../types/store';

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_variation_campaign_1796089505999.jpg';

export const FREE_SHIPPING_THRESHOLD = 50000;
export const STANDARD_SHIPPING_FEE = 3000;

export const PRODUCTS: Product[] = [
  {
    id: 'vr-balmacaan-coat',
    sku: 'VR-26O01',
    name: '미니멀 울 블렌드 싱글 발마칸 코트',
    englishName: 'Minimal Wool Blend Single Balmacaan Coat',
    category: 'OUTER',
    price: 189000,
    summary: '고밀도 이중지 울 블렌드 원단으로 완성한 절제된 래글런 실루엣의 싱글 발마칸 코트입니다.',
    description:
      '어깨 라인을 자연스럽게 감싸는 래글런 패턴과 히든 플라켓 여밈으로 군더더기 없는 미니멀한 실루엣을 구현했습니다. 고밀도 이중지 울 블렌드 원단을 사용해 가벼우면서도 탄탄한 드레이프와 뛰어난 보온성을 제공합니다. 넥 스트랩 비조 디테일로 칼라를 세워 입으면 한층 구조적인 무드를 연출할 수 있습니다.',
    image: '/src/assets/images/product_balmacaan_coat_1796089504883.jpg',
    gallery: [
      {
        id: 'full',
        label: '전체 룩',
        caption: '무릎 아래로 매끄럽게 떨어지는 맥시 롱 기장과 절제된 A라인 실루엣',
        image: '/src/assets/images/product_balmacaan_coat_1796089504883.jpg',
        objectPosition: 'center 25%',
        scale: 1,
      },
      {
        id: 'collar',
        label: '칼라 & 숄더',
        caption: '래글런 숄더 패턴과 탈부착 가능한 넥 비조 스트랩, 히든 플라켓 마감',
        image: '/src/assets/images/product_balmacaan_coat_1796089504883.jpg',
        objectPosition: 'center 24%',
        scale: 1.85,
      },
      {
        id: 'drape',
        label: '소재 & 헴라인',
        caption: '고밀도 매트 울 원단의 묵직한 드레이프와 정교한 웰트 포켓 디테일',
        image: '/src/assets/images/product_balmacaan_coat_1796089504883.jpg',
        objectPosition: 'center 58%',
        scale: 1.75,
      },
    ],
    colors: [
      { name: 'Black', labelKo: '블랙 (Black)', hex: '#111111' },
      { name: 'Charcoal', labelKo: '차콜 (Charcoal)', hex: '#3A3A3C' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '울 70%, 폴리에스터 25%, 나일론 5% (안감: 트윌 비스코스 100%)',
    fit: '세미 오버핏 (Semi-Overfit)',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: 'Model 184cm / 68kg · L (100-105) 착용',
    detailPoints: [
      {
        index: '01',
        title: '이중지 울 블렌드 패브릭',
        description:
          '보풀이 적고 결이 고운 720g 고중량 이중지 울 원단을 사용하여 구김이 덜하며 겨울철에도 안정적인 형태감을 유지합니다.',
      },
      {
        index: '02',
        title: '히든 플라켓 & 래글런 설계',
        description:
          '앞단추가 드러나지 않는 히든 플라켓 구조와 인체공학적 2피스 래글런 소매로 두꺼운 니트 위에도 자연스럽게 떨어집니다.',
      },
      {
        index: '03',
        title: '천연 소뿔 버튼 & 백 벤트',
        description:
          '은은한 무광 천연 소뿔 단추와 깊은 뒤트임(센터 벤트)을 적용해 보행 시 활동성과 고급스러운 마감을 동시에 잡았습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '가슴단면', '화장(목~소매)', '밑단단면'],
      rows: [
        { 사이즈: 'M (95-100)', 총장: '112', 가슴단면: '61', '화장(목~소매)': '85', 밑단단면: '65' },
        { 사이즈: 'L (100-105)', 총장: '115', 가슴단면: '63.5', '화장(목~소매)': '87.5', 밑단단면: '67.5' },
        { 사이즈: 'XL (105-110)', 총장: '118', 가슴단면: '66', '화장(목~소매)': '90', 밑단단면: '70' },
      ],
      note: '단위: cm (단면 측정 기준, 측정 방법에 따라 1~2cm 오차가 발생할 수 있습니다.)',
    },
  },
  {
    id: 'vr-cropped-blouson',
    sku: 'VR-26O02',
    name: '헤비 트윌 크롭 워크 블루종 자켓',
    englishName: 'Heavy Twill Cropped Work Blouson Jacket',
    category: 'OUTER',
    price: 128000,
    summary: '탄탄한 12oz 고밀도 코튼 트윌로 제작한 미니멀 박스 실루엣의 크롭 블루종입니다.',
    description:
      '클래식 워크 자켓의 비율을 현대적인 무채색 미니멀 감성으로 재해석한 크롭 블루종입니다. 넉넉한 품과 정돈된 크롭 기장의 밸런스가 다리를 길어 보이게 연출하며, 투웨이 메탈 지퍼와 히든 스냅 플라켓으로 깔끔한 전면 디자인을 완성했습니다.',
    image: '/src/assets/images/product_cropped_blouson_1796089508218.jpg',
    gallery: [
      {
        id: 'full',
        label: '전체 룩',
        caption: '와이드 슬랙스와 이상적인 비율을 이루는 구조적 크롭 박스 실루엣',
        image: '/src/assets/images/product_cropped_blouson_1796089508218.jpg',
        objectPosition: 'center 22%',
        scale: 1,
      },
      {
        id: 'upper',
        label: '칼라 & 플라켓',
        caption: '각이 살아있는 스탠다드 칼라와 히든 스냅 여밈의 깔끔한 프론트 라인',
        image: '/src/assets/images/product_cropped_blouson_1796089508218.jpg',
        objectPosition: 'center 30%',
        scale: 1.9,
      },
      {
        id: 'detail',
        label: '트윌 텍스처',
        caption: '바이오 워싱 가공을 거친 매트한 고밀도 12oz 트윌 원단과 밑단 비조 탭',
        image: '/src/assets/images/product_cropped_blouson_1796089508218.jpg',
        objectPosition: 'center 42%',
        scale: 2.1,
      },
    ],
    colors: [
      { name: 'Matte Charcoal', labelKo: '매트 차콜 (Matte Charcoal)', hex: '#262628' },
      { name: 'Jet Black', labelKo: '제트 블랙 (Jet Black)', hex: '#0D0D0D' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 100% (12oz 고밀도 바이오 워싱 트윌)',
    fit: '크롭 릴렉스드 핏 (Cropped Relaxed Fit)',
    origin: '대한민국 (MADE IN KOREA)',
    care: '찬물 단독 세탁 또는 드라이클리닝',
    modelInfo: 'Model 184cm / 68kg · L (100-105) 착용',
    detailPoints: [
      {
        index: '01',
        title: '12oz 헤비 코튼 트윌',
        description:
          '조직감이 치밀한 12온스 코튼 트윌에 바이오 워싱 공정을 더해 부드러운 터치감과 자연스러운 매트 톤을 구현했습니다.',
      },
      {
        index: '02',
        title: 'YKK 투웨이 지퍼 & 히든 스냅',
        description:
          '상하 개폐가 가능한 YKK 엑셀라 투웨이 지퍼와 매트 흑니켈 히든 스냅으로 다양한 레이어링 스타일링이 가능합니다.',
      },
      {
        index: '03',
        title: '사이즈 조절 헴 비조',
        description:
          '양쪽 밑단 사이드에 배치된 2단계 버튼 탭으로 취향에 따라 직선 핏 또는 살짝 조여지는 블루종 실루엣으로 조절할 수 있습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨너비', '가슴단면', '소매길이'],
      rows: [
        { 사이즈: 'M (95-100)', 총장: '63', 어깨너비: '51', 가슴단면: '60', 소매길이: '61' },
        { 사이즈: 'L (100-105)', 총장: '65', 어깨너비: '53', 가슴단면: '62.5', 소매길이: '62.5' },
        { 사이즈: 'XL (105-110)', 총장: '67', 어깨너비: '55', 가슴단면: '65', 소매길이: '64' },
      ],
      note: '단위: cm (단면 측정 기준, 크롭 기장으로 평소 착용하시는 정사이즈 선택을 권장합니다.)',
    },
  },
  {
    id: 'vr-silket-shirt',
    sku: 'VR-26T01',
    name: '코튼 실켓 오버핏 릴렉스드 셔츠',
    englishName: 'Cotton Silket Overfit Relaxed Shirt',
    category: 'TOP',
    price: 64000,
    summary: '은은한 광택과 매끄러운 드레이프가 돋보이는 고밀도 60수 실켓 코튼 오버핏 셔츠입니다.',
    description:
      '단독 착용부터 자켓·코트 이너까지 사계절 활용도가 높은 베리에이션의 시그니처 셔츠입니다. 60수 고밀도 코튼에 실켓 가공을 적용해 구김이 적고 피부에 닿는 촉감이 쾌적하며, 자연스럽게 드롭되는 어깨선과 깔끔한 세미 와이드 칼라로 정제된 인상을 줍니다.',
    image: '/src/assets/images/product_overfit_shirt_1796089510478.jpg',
    gallery: [
      {
        id: 'full',
        label: '전체 룩',
        caption: '턱인·턱아웃 모두 균형 잡힌 기장과 여유 있는 오버핏 드레이프',
        image: '/src/assets/images/product_overfit_shirt_1796089510478.jpg',
        objectPosition: 'center 20%',
        scale: 1,
      },
      {
        id: 'collar',
        label: '칼라 & 숄더',
        caption: '부드럽게 떨어지는 드롭 숄더와 미니멀한 16mm 단추 플라켓 디테일',
        image: '/src/assets/images/product_overfit_shirt_1796089510478.jpg',
        objectPosition: 'center 28%',
        scale: 1.85,
      },
      {
        id: 'cuff',
        label: '원단 & 커프스',
        caption: '60수 실켓 가공 특유의 매끄러운 표면감과 입체감 있는 원버튼 커프스',
        image: '/src/assets/images/product_overfit_shirt_1796089510478.jpg',
        objectPosition: 'center 42%',
        scale: 2.0,
      },
    ],
    colors: [
      { name: 'Optic White', labelKo: '옵틱 화이트 (Optic White)', hex: '#FAFAFA' },
      { name: 'Pitch Black', labelKo: '피치 블랙 (Pitch Black)', hex: '#141414' },
      { name: 'Ash Grey', labelKo: '애쉬 그레이 (Ash Grey)', hex: '#B4B4B8' },
    ],
    sizes: ['M (95-100)', 'L (100-105)', 'XL (105-110)'],
    fabric: '코튼 78%, 나일론 19%, 폴리우레탄 3% (60수 실켓 가공)',
    fit: '릴렉스드 오버핏 (Relaxed Overfit)',
    origin: '대한민국 (MADE IN KOREA)',
    care: '세탁망 찬물 중성세탁 권장',
    modelInfo: 'Model 184cm / 68kg · L (100-105) 착용',
    detailPoints: [
      {
        index: '01',
        title: '이지 케어 실켓 코튼 혼방',
        description:
          '고밀도 코튼에 나일론과 스판을 소량 혼방하여 세탁 후에도 수축과 구김이 적고 다림질 없이도 깔끔한 핏을 유지합니다.',
      },
      {
        index: '02',
        title: '정교한 싱글 니들 봉제',
        description:
          '3mm 좁은 시접의 고급 드레스 셔츠 봉제 기법(본봉 스티치)을 적용해 안쪽 마감까지 정갈하게 완성했습니다.',
      },
      {
        index: '03',
        title: '천연 자개 버튼',
        description:
          '원단 톤에 맞춘 천연 백자개·흑자개 단추를 사용해 미니멀한 무드 속 은은한 디테일을 더했습니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '어깨너비', '가슴단면', '소매길이'],
      rows: [
        { 사이즈: 'M (95-100)', 총장: '75', 어깨너비: '52', 가슴단면: '60', 소매길이: '60.5' },
        { 사이즈: 'L (100-105)', 총장: '77', 어깨너비: '54', 가슴단면: '62.5', 소매길이: '62' },
        { 사이즈: 'XL (105-110)', 총장: '79', 어깨너비: '56', 가슴단면: '65', 소매길이: '63.5' },
      ],
      note: '단위: cm (단면 측정 기준, 여유 있는 실루엣으로 제작되었습니다.)',
    },
  },
  {
    id: 'vr-wide-slacks',
    sku: 'VR-26B01',
    name: '투턱 와이드 테이퍼드 울 슬랙스',
    englishName: 'Two-Tuck Wide Tapered Wool Slacks',
    category: 'BOTTOM',
    price: 79000,
    summary: '깊은 투턱 플리츠로 입체적인 볼륨과 깔끔한 수직 드레이프를 만든 울 블렌드 슬랙스입니다.',
    description:
      '허리부터 허벅지까지 여유롭게 떨어지면서 밑단으로 미세하게 정돈되는 와이드 테이퍼드 실루엣의 시그니처 슬랙스입니다. 앞면의 깊은 더블 턱과 견고한 익스텐션 허리 여밈으로 셔츠를 넣어 입었을 때 더욱 세련된 허리 라인을 연출합니다.',
    image: '/src/assets/images/product_wide_slacks_1796089509067.jpg',
    gallery: [
      {
        id: 'full',
        label: '전체 룩',
        caption: '발등에 자연스럽게 얹히는 세미 와이드 테이퍼드 핏과 선명한 센터 프레스',
        image: '/src/assets/images/product_wide_slacks_1796089509067.jpg',
        objectPosition: 'center 45%',
        scale: 1,
      },
      {
        id: 'waist',
        label: '투턱 & 허리',
        caption: '테일러드 익스텐션 훅 여밈과 깊이감 있는 더블 플리츠 디테일',
        image: '/src/assets/images/product_wide_slacks_1796089509067.jpg',
        objectPosition: 'center 16%',
        scale: 1.85,
      },
      {
        id: 'hem',
        label: '밑단 & 드레이프',
        caption: '구김 복원력이 우수한 트로피컬 울 블렌드 수팅 원단의 유려한 흐름',
        image: '/src/assets/images/product_wide_slacks_1796089509067.jpg',
        objectPosition: 'center 75%',
        scale: 1.75,
      },
    ],
    colors: [
      { name: 'Jet Black', labelKo: '제트 블랙 (Jet Black)', hex: '#101010' },
      { name: 'Slate Charcoal', labelKo: '슬레이트 차콜 (Slate Charcoal)', hex: '#434447' },
    ],
    sizes: ['S (28-29)', 'M (30-31)', 'L (32-33)', 'XL (34)'],
    fabric: '울 35%, 폴리에스터 62%, 폴리우레탄 3% (TR 울 블렌드)',
    fit: '와이드 테이퍼드 핏 (Wide Tapered Fit)',
    origin: '대한민국 (MADE IN KOREA)',
    care: '드라이클리닝 권장',
    modelInfo: 'Model 184cm / 68kg · M (30-31) 착용',
    detailPoints: [
      {
        index: '01',
        title: '사계절 TR 울 수팅 원단',
        description:
          '호주산 메리노 울과 고탄성 폴리에스터를 황금 비율로 혼방하여 장시간 착용에도 무릎 늘어짐과 구김을 최소화했습니다.',
      },
      {
        index: '02',
        title: '인워드 투턱 & 클린 크리즈',
        description:
          '안쪽으로 접히는 인워드 투턱 설계가 복부와 허벅지 라인을 안정감 있게 커버하며 다리가 곧고 길어 보이도록 돕습니다.',
      },
      {
        index: '03',
        title: '마벨트 논슬립 테이핑',
        description:
          '허리 안쪽 전용 테일러링 마벨트와 실리콘 논슬립 마감을 적용해 셔츠 턱인 스타일링 시 빠짐을 방지합니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장', '허리단면', '허벅지단면', '밑위', '밑단단면'],
      rows: [
        { 사이즈: 'S (28-29)', 총장: '101', 허리단면: '38', 허벅지단면: '33.5', 밑위: '30', 밑단단면: '22.5' },
        { 사이즈: 'M (30-31)', 총장: '103', 허리단면: '40.5', 허벅지단면: '35', 밑위: '31', 밑단단면: '23.5' },
        { 사이즈: 'L (32-33)', 총장: '105', 허리단면: '43', 허벅지단면: '36.5', 밑위: '32', 밑단단면: '24.5' },
        { 사이즈: 'XL (34)', 총장: '106.5', 허리단면: '45.5', 허벅지단면: '38', 밑위: '33', 밑단단면: '25.5' },
      ],
      note: '단위: cm (단면 측정 기준, 정사이즈 허리 스펙으로 제작되었습니다.)',
    },
  },
  {
    id: 'vr-calfskin-belt',
    sku: 'VR-26A01',
    name: '이탈리안 카프스킨 스퀘어 버클 벨트',
    englishName: 'Italian Calfskin Square Buckle Belt',
    category: 'ACC',
    price: 52000,
    summary: '이탈리아산 풀그레인 카프스킨과 무광 브러시드 스퀘어 버클이 조화를 이루는 미니멀 벨트입니다.',
    description:
      '슬랙스와 데님 모두에 정갈하게 어울리는 30mm 스탠다드 폭의 가죽 벨트입니다. 결이 치밀한 이탈리아산 풀그레인 카프스킨을 사용하여 사용할수록 자연스러운 윤기가 살아나며, 절제된 직선미의 무광 실버 스퀘어 버클이 룩의 완성도를 높여줍니다.',
    image: '/src/assets/images/product_leather_belt_1796089509914.jpg',
    gallery: [
      {
        id: 'full',
        label: '전체 뷰',
        caption: '미니멀한 30mm 스트랩 비율과 브러시드 실버 스퀘어 버클',
        image: '/src/assets/images/product_leather_belt_1796089509914.jpg',
        objectPosition: 'center 45%',
        scale: 1,
      },
      {
        id: 'buckle',
        label: '버클 디테일',
        caption: '모서리를 미세하게 면취한 솔리드 황동 베이스 무광 실버 도금 버클',
        image: '/src/assets/images/product_leather_belt_1796089509914.jpg',
        objectPosition: 'center 62%',
        scale: 1.9,
      },
      {
        id: 'leather',
        label: '가죽 & 스티치',
        caption: '이탈리안 풀그레인 카프스킨의 밀도 높은 표면과 톤온톤 엣지 코트 마감',
        image: '/src/assets/images/product_leather_belt_1796089509914.jpg',
        objectPosition: 'center 38%',
        scale: 2.0,
      },
    ],
    colors: [
      { name: 'Matte Black / Silver', labelKo: '매트 블랙 / 무광 실버', hex: '#141414' },
    ],
    sizes: ['FREE (28-32인치 / 95cm)', 'LONG (32-36인치 / 105cm)'],
    fabric: '천연 소가죽 100% (Italian Full-Grain Calfskin) · 브러시드 솔리드 브라스 버클',
    fit: '폭 3.0cm 스탠다드 드레스 & 캐주얼 겸용',
    origin: '대한민국 (이탈리아 원피 직수입 가공)',
    care: '가죽 전용 클리너 사용, 물기 접촉 시 마른 천으로 가볍게 닦아 그늘 건조',
    modelInfo: '벨트 폭 30mm · 버클 42 × 40mm · 7홀 간격 2.5cm',
    detailPoints: [
      {
        index: '01',
        title: '이탈리안 풀그레인 카프스킨',
        description:
          '표면 보정을 최소화한 프리미엄 송아지 가죽을 2겹 본딩 후 엣지 페인팅 마감하여 갈라짐 없이 견고하게 유지됩니다.',
      },
      {
        index: '02',
        title: '브러시드 스퀘어 솔리드 버클',
        description:
          '유광의 번들거림을 배제한 헤어라인 무광 실버 도금과 미세 베벨 컷으로 차분한 모노크롬 감도를 완성했습니다.',
      },
      {
        index: '03',
        title: '정밀 7홀 & 전용 더스트백',
        description:
          '2.5cm 간격의 7개 벨트 홀로 다양한 체형과 바지 밑위 높이에 맞추어 세밀하게 착용 가능하며, 코튼 더스트백에 담아 배송됩니다.',
      },
    ],
    sizeChart: {
      columns: ['사이즈', '총장(버클포함)', '추천 허리', '스트랩 폭', '버클 크기'],
      rows: [
        { 사이즈: 'FREE (95cm)', '총장(버클포함)': '106', '추천 허리': '28~32인치', '스트랩 폭': '3.0', '버클 크기': '4.2 × 4.0' },
        { 사이즈: 'LONG (105cm)', '총장(버클포함)': '116', '추천 허리': '32~36인치', '스트랩 폭': '3.0', '버클 크기': '4.2 × 4.0' },
      ],
      note: '단위: cm (측정 위치에 따라 약간의 오차가 있을 수 있습니다.)',
    },
  },
];

export function formatKRW(amount: number): string {
  return `₩${amount.toLocaleString('ko-KR')}`;
}
