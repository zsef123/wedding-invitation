// 이 파일의 문구와 정보를 수정하면 청첩장 화면에 반영됩니다.
// 주소·계좌는 실제 정보가 준비되었을 때 입력해 주세요.
// 카카오톡 등 링크 미리보기는 index.html의 og:* 메타 태그도 함께 수정해 주세요.
// 공유 서비스는 JavaScript를 실행하지 않을 수 있어 메타 태그를 별도로 사용합니다.
window.WEDDING_CONFIG = {
  couple: {
    groom: {
      name: "대웅",
      parents: [],
      relationship: "아들",
    },
    bride: {
      name: "수빈",
      parents: [],
      relationship: "딸",
    },
  },

  ceremony: {
    // 시차가 포함된 ISO 날짜를 사용합니다. 한국 시간은 +09:00입니다.
    dateTime: "2027-03-07T11:10:00+09:00",
    timeZone: "Asia/Seoul",
    venue: "더컨벤션 잠실 3층 비스타홀",
    address: "서울 송파구 올림픽로 319, 교통회관",
    transit: "2호선 잠실역 8번 출구에서 약 300m\n8호선 잠실역 9번 출구에서 약 30m",
    parking: "교통회관 지상·지하 주차장을 이용해 주세요.\n하객께는 2시간 무료 주차가 제공됩니다.\n\n내비게이션에 ‘서울 송파구 올림픽로 319’를 입력해 주세요.\n(구주소 · 서울 송파구 신천동 11-7)\n주차 후 3층 비스타홀로 올라오시면 됩니다.",
    map: {
      // 약도 이미지 경로 또는 HTTPS 지도 임베드 URL 중 하나를 입력합니다.
      image: "assets/images/jamsil-map.webp",
      imageAlt: "잠실역 8번·9번 출구와 더컨벤션 잠실 위치를 표시한 약도",
      fullImage: "assets/images/jamsil-directions.jpg",
      embedUrl: "",
      // 비워 두면 주소를 이용한 지도 검색 링크가 생성됩니다.
      naverUrl: "https://map.naver.com/p/entry/place/13355247",
      kakaoUrl: "https://map.kakao.com/link/to/%EB%8D%94%EC%BB%A8%EB%B2%A4%EC%85%98%20%EC%9E%A0%EC%8B%A4,37.515647,127.105467",
    },
  },

  copy: {
    invitationTitle: "초대합니다",
    // 배열 하나가 한 문단이며, 문장 사이에는 줄바꿈이 들어갑니다.
    invitationParagraphs: [
      ["저희 두 사람이 결혼합니다."],
      ["소중한 분들을 모시고", "그 기쁨을 함께 나누고 싶습니다."],
    ],
    locationTitle: "오시는 길",
    addressPlaceholder: "예식장 주소를 준비하고 있습니다.",
    naverMap: "네이버지도에서 보기",
    kakaoMap: "카카오맵 길찾기",
    transitTitle: "대중교통",
    transitPlaceholder: "대중교통 안내를 준비하고 있습니다.",
    parkingTitle: "주차",
    parkingPlaceholder: "주차 안내를 준비하고 있습니다.",
    giftTitle: "마음 전하실 곳",
    giftDescription: "보내 주시는 마음, 소중히 간직하겠습니다.",
    groomAccounts: "신랑 측 계좌",
    brideAccounts: "신부 측 계좌",
    closingLines: ["함께해 주셔서 고맙습니다.", "서로 아끼며 잘 살겠습니다."],
    shareButton: "청첩장 공유하기",
  },

  photos: {
    // 사진을 바꾸면 src, alt, width, height를 새 파일에 맞춥니다.
    // 갤러리의 frameClass는 썸네일 구도를 지정합니다.
    hero: {
      src: "assets/images/closing.webp?v=studio1",
      alt: "손을 맞대고 카메라를 바라보는 신랑과 신부",
      width: 1536,
      height: 1024,
    },
    gallery: [
      {
        src: "assets/images/hero.webp?v=studio1",
        alt: "작은 흰 꽃다발을 든 베이지색 정장 차림의 신랑",
        width: 1025,
        height: 1536,
        frameClass: "portrait-groom",
      },
      {
        src: "assets/images/gallery-main.webp?v=studio1",
        alt: "어깨 너머로 돌아보는 신부",
        width: 1536,
        height: 1025,
        frameClass: "portrait-bride",
      },
      {
        src: "assets/images/gallery-hands.webp?v=veil2",
        alt: "베일을 쓰고 양손으로 턱을 괸 수빈",
        width: 540,
        height: 540,
        frameClass: "portrait-seated",
      },
      {
        src: "assets/images/gallery-couple.webp?v=ribbon2",
        alt: "리본 장식 드레스를 입고 앉아 고개를 숙인 신부",
        width: 537,
        height: 537,
        frameClass: "portrait-seated",
      },
    ],
    closing: {
      src: "assets/images/closing-portrait.webp",
      alt: "나란히 앉아 대웅의 어깨에 기댄 수빈",
      width: 1025,
      height: 1536,
    },
  },

  accounts: {
    // 각 배열에 아래 모양의 항목을 추가합니다. 여러 가족의 계좌도 넣을 수 있습니다.
    // { holder: "예금주", bank: "은행명", number: "실제 계좌번호" }
    groom: [
      {
        bank: "KB국민은행",
        holder: "안대웅",
        number: "355 21 0272 312",
        kakaoPayUrl: "https://qr.kakaopay.com/281006011142538090007361",
        kakaoPayQrImage: "assets/images/kakaopay-groom-qr.png",
      },
    ],
    bride: [
      {
        bank: "하나은행",
        holder: "이수빈",
        number: "22089095751307",
        kakaoPayUrl: "https://qr.kakaopay.com/281006011188863911006488",
        kakaoPayQrImage: "assets/images/kakaopay-bride-qr.png",
      },
    ],
  },

  share: {
    // 제목을 비우면 두 사람의 이름으로 만들어집니다.
    title: "",
    text: "2027년 3월 7일 일요일 오전 11시 10분, 더컨벤션 잠실 3층 비스타홀에서 뵙겠습니다.",
    url: "https://zsef123.github.io/wedding-invitation/",
  },
};
