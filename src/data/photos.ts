export type Photo = {
  id: number;
  label: string;
  cat: string;
  c1: string;
  c2: string;
  avg: [number, number, number];
  src: string;
};

const photos: Photo[] = [
  // 푸른 바다 (5)
  { id:  1, label: "제주도 에메랄드 바다",        cat: "blue",   c1: "#1A6EAF", c2: "#38BDF8", avg: [100, 106, 135], src: "/photos/DSC00201.JPEG" },
  { id:  2, label: "부산 해운대 여름 바다",        cat: "blue",   c1: "#2563EB", c2: "#60A5FA", avg: [155, 160, 174], src: "/photos/DSC00960.JPEG" },
  { id:  3, label: "통영 한산도 청명한 낮",        cat: "blue",   c1: "#1E40AF", c2: "#93C5FD", avg: [132, 134, 143], src: "/photos/DSC01049.JPEG" },
  { id:  4, label: "거제 외도 투명한 물빛",        cat: "blue",   c1: "#0369A1", c2: "#7DD3FC", avg: [115, 122, 142], src: "/photos/DSC01101.JPEG" },
  { id:  5, label: "울릉도 깊고 짙은 바다",        cat: "blue",   c1: "#1E3A5F", c2: "#2E86AB", avg: [105, 124, 161], src: "/photos/DSC01166.JPEG" },

  // 청록 (4)
  { id:  6, label: "강원도 청정 호수",             cat: "teal",   c1: "#0D9488", c2: "#5EEAD4", avg: [125, 140, 162], src: "/photos/DSC01272.JPEG" },
  { id:  7, label: "제주 협재 청록빛 물결",        cat: "teal",   c1: "#0F766E", c2: "#2DD4BF", avg: [ 96, 118, 121], src: "/photos/DSC02677.JPEG" },
  { id:  8, label: "속초 청초호 이른 아침",        cat: "teal",   c1: "#115E59", c2: "#34D399", avg: [159, 163, 170], src: "/photos/DSC03898.JPEG" },
  { id:  9, label: "남해 다도해 맑은 봄날",        cat: "teal",   c1: "#0E7490", c2: "#67E8F9", avg: [125, 123, 148], src: "/photos/DSC04061.JPEG" },

  // 녹음 (5)
  { id: 10, label: "남이섬 여름 녹음",             cat: "green",  c1: "#15803D", c2: "#86EFAC", avg: [163, 152, 152], src: "/photos/DSC04161.JPEG" },
  { id: 11, label: "설악산 울창한 여름 숲",        cat: "green",  c1: "#166534", c2: "#4ADE80", avg: [ 74,  62,  51], src: "/photos/DSC04180.JPEG" },
  { id: 12, label: "제주 사려니숲길 초록",         cat: "green",  c1: "#14532D", c2: "#6EE7B7", avg: [155, 149, 144], src: "/photos/DSC04209.JPEG" },
  { id: 13, label: "지리산 청록 능선 여름",        cat: "green",  c1: "#16A34A", c2: "#A3E635", avg: [154, 148, 152], src: "/photos/DSC04957.JPG"  },
  { id: 14, label: "담양 대나무숲 빛 사이",        cat: "green",  c1: "#15803D", c2: "#D9F99D", avg: [147, 145, 137], src: "/photos/DSC04989.JPG"  },

  // 황혼 (5)
  { id: 15, label: "해운대 붉은 일몰",             cat: "dusk",   c1: "#DC2626", c2: "#FB923C", avg: [140, 144, 156], src: "/photos/DSC05033.JPG"  },
  { id: 16, label: "경주 첨성대 황혼",             cat: "dusk",   c1: "#EA580C", c2: "#FCD34D", avg: [127, 130, 140], src: "/photos/DSC05075.JPG"  },
  { id: 17, label: "서울 남산 저녁노을",           cat: "dusk",   c1: "#C2410C", c2: "#FB923C", avg: [111, 125, 156], src: "/photos/DSC05176.JPG"  },
  { id: 18, label: "전주 한옥마을 황혼",           cat: "dusk",   c1: "#B45309", c2: "#FDE68A", avg: [106, 112, 163], src: "/photos/DSC05245.JPG"  },
  { id: 19, label: "순천만 갈대 일몰",             cat: "dusk",   c1: "#DC2626", c2: "#FDBA74", avg: [130, 116, 124], src: "/photos/DSC05316.JPG"  },

  // 사막 (4)
  { id: 20, label: "두바이 사막 모래언덕",         cat: "desert", c1: "#D97706", c2: "#FDE68A", avg: [ 85, 101, 140], src: "/photos/DSC05331.JPG"  },
  { id: 21, label: "내몽골 황사빛 평원",           cat: "desert", c1: "#B45309", c2: "#FCD34D", avg: [129, 117, 131], src: "/photos/DSC05363.JPG"  },
  { id: 22, label: "이집트 피라미드 정오",         cat: "desert", c1: "#92400E", c2: "#FEF3C7", avg: [123, 121, 134], src: "/photos/DSC05403.JPG"  },
  { id: 23, label: "사하라 황금빛 새벽",           cat: "desert", c1: "#D97706", c2: "#FBBF24", avg: [149, 149, 150], src: "/photos/DSC05427.JPG"  },

  // 회색 도시 (5)
  { id: 24, label: "서울 강남 빗속 도시",          cat: "gray",   c1: "#374151", c2: "#9CA3AF", avg: [135, 132, 137], src: "/photos/DSC05444.JPG"  },
  { id: 25, label: "부산 항구 흐린 날",            cat: "gray",   c1: "#4B5563", c2: "#D1D5DB", avg: [133, 135,  98], src: "/photos/DSC05511.JPG"  },
  { id: 26, label: "런던 템즈강 안개",             cat: "gray",   c1: "#6B7280", c2: "#E5E7EB", avg: [131, 121,  90], src: "/photos/DSC05522.JPG"  },
  { id: 27, label: "도쿄 시부야 새벽 빗길",        cat: "gray",   c1: "#475569", c2: "#94A3B8", avg: [ 47,  52,  63], src: "/photos/DSC05555.JPG"  },
  { id: 28, label: "홍콩 빌딩숲 야경",             cat: "gray",   c1: "#1F2937", c2: "#6B7280", avg: [ 95,  95, 103], src: "/photos/DSC05592.JPG"  },

  // 핑크/꽃 (3)
  { id: 29, label: "여의도 봄 벚꽃 길",            cat: "pink",   c1: "#EC4899", c2: "#FCA5A5", avg: [124, 128, 139], src: "/photos/DSC05596.JPG"  },
  { id: 30, label: "전주 벚꽃 축제 골목",          cat: "pink",   c1: "#F472B6", c2: "#FDE8EC", avg: [126, 129, 139], src: "/photos/DSC05598.JPG"  },
  { id: 31, label: "경주 보문호 연꽃",             cat: "pink",   c1: "#DB2777", c2: "#FBCFE8", avg: [122, 125, 137], src: "/photos/DSC05599.JPG"  },

  // 보라/오로라 (3)
  { id: 32, label: "아이슬란드 오로라 밤하늘",     cat: "aurora", c1: "#7C3AED", c2: "#A78BFA", avg: [ 99, 109, 114], src: "/photos/DSC05623.JPG"  },
  { id: 33, label: "캐나다 유콘 오로라",           cat: "aurora", c1: "#6D28D9", c2: "#8B5CF6", avg: [107, 101, 104], src: "/photos/DSC05641.JPG"  },
  { id: 34, label: "노르웨이 오로라 피오르드",     cat: "aurora", c1: "#5B21B6", c2: "#DDD6FE", avg: [ 96,  94, 102], src: "/photos/DSC05680.JPG"  },

  // 어둠 (3)
  { id: 35, label: "부산 감천마을 야경",           cat: "dark",   c1: "#1E1B4B", c2: "#4338CA", avg: [ 92, 106, 144], src: "/photos/DSC05724.JPG"  },
  { id: 36, label: "서울 남산타워 야경",           cat: "dark",   c1: "#0F172A", c2: "#334155", avg: [ 93, 109, 144], src: "/photos/DSC05742.JPG"  },
  { id: 37, label: "제주 성산일출봉 새벽 직전",    cat: "dark",   c1: "#111827", c2: "#1E40AF", avg: [103, 120, 156], src: "/photos/DSC05767.JPG"  },

  // 흰 눈 (2)
  { id: 38, label: "강원도 대관령 설경",           cat: "snow",   c1: "#E2E8F0", c2: "#F8FAFC", avg: [ 95, 106, 163], src: "/photos/DSC05783.JPG"  },
  { id: 39, label: "설악산 눈꽃 능선",             cat: "snow",   c1: "#CBD5E1", c2: "#FFFFFF", avg: [ 97, 112, 166], src: "/photos/DSC05797.JPG"  },

  // 따뜻한 갈색 (1)
  { id: 40, label: "경주 황룡사지 가을 흙길",      cat: "brown",  c1: "#92400E", c2: "#D97706", avg: [102, 117, 171], src: "/photos/DSC05818.JPG"  },
];

export default photos;
