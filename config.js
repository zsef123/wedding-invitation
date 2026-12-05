// 이 파일의 문구와 정보를 수정하면 청첩장 화면에 반영됩니다.
// 전화번호·주소·계좌는 실제 정보가 준비되었을 때 입력해 주세요.
// 카카오톡 등 링크 미리보기는 index.html의 og:* 메타 태그도 함께 수정해 주세요.
// 공유 서비스는 JavaScript를 실행하지 않을 수 있어 메타 태그를 별도로 사용합니다.
window.WEDDING_CONFIG = {
  couple: {
    groom: {
      name: "대웅",
      parents: ["○○○", "○○○"],
      relationship: "아들",
      phone: "",
    },
    bride: {
      name: "수빈",
      parents: ["○○○", "○○○"],
      relationship: "딸",
      phone: "",
    },
  },

  ceremony: {
    // 시차가 포함된 ISO 날짜를 사용합니다. 한국 시간은 +09:00입니다.
    dateTime: "2027-03-06T14:00:00+09:00",
    timeZone: "Asia/Seoul",
    venue: "더컨벤션 잠실",
    address: "서울 송파구 올림픽로 319, 교통회관",
    transit: "2호선 잠실역 8번 출구에서 약 300m\n8호선 잠실역 9번 출구에서 약 30m",
    parking: "교통회관 지상·지하 주차장을 이용해 주세요.",
    map: {
      // 약도 이미지 경로 또는 HTTPS 지도 임베드 URL 중 하나를 입력합니다.
      image: "",
      imageAlt: "예식장 약도",
      embedUrl: "",
      // 비워 두면 주소를 이용한 지도 검색 링크가 생성됩니다.
      naverUrl: "https://map.naver.com/p/search/%EB%8D%94%EC%BB%A8%EB%B2%A4%EC%85%98%20%EC%9E%A0%EC%8B%A4",
      kakaoUrl: "https://map.kakao.com/link/search/%EB%8D%94%EC%BB%A8%EB%B2%A4%EC%85%98%20%EC%9E%A0%EC%8B%A4",
    },
  },

  copy: {
    invitationTitle: "함께하는 날",
    // 배열 하나가 한 문단이며, 문장 사이에는 줄바꿈이 들어갑니다.
    invitationParagraphs: [
      ["함께하는 일상이 좋아", "평생을 약속합니다."],
      ["저희의 시작을", "함께 축하해 주세요."],
    ],
    groomContact: "신랑에게 연락",
    brideContact: "신부에게 연락",
    locationTitle: "오시는 길",
    addressPlaceholder: "[예식장 주소]",
    mapPlaceholder: "지도 영역",
    naverMap: "네이버지도",
    kakaoMap: "카카오맵",
    transitTitle: "대중교통",
    transitPlaceholder: "[지하철·버스 안내]",
    parkingTitle: "주차",
    parkingPlaceholder: "[주차 위치·무료 주차 안내]",
    giftTitle: "마음 전하실 곳",
    giftDescription: "축하해 주시는 마음에 감사드립니다.",
    groomAccounts: "신랑 측 계좌",
    brideAccounts: "신부 측 계좌",
    closingLines: ["보내주신 마음을 기억하며", "다정하게 잘 살겠습니다."],
    shareButton: "초대장 공유",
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
        src: "assets/images/gallery-hands.webp?v=studio1",
        alt: "흰 부케를 들고 선 신부의 전신 모습",
        width: 1152,
        height: 1536,
        frameClass: "portrait-standing",
      },
      {
        src: "assets/images/gallery-couple.webp?v=studio1",
        alt: "리본 장식 드레스를 입고 앉아 고개를 숙인 신부",
        width: 537,
        height: 537,
        frameClass: "portrait-seated",
      },
    ],
    closing: {
      src: "assets/images/closing.webp?v=studio1",
      alt: "결혼반지를 끼고 맞잡은 두 사람의 손",
      width: 1536,
      height: 1024,
    },
  },

  accounts: {
    // 각 배열에 아래 모양의 항목을 추가합니다. 여러 가족의 계좌도 넣을 수 있습니다.
    // { holder: "예금주", bank: "은행명", number: "실제 계좌번호" }
    groom: [],
    bride: [],
  },

  share: {
    // 제목을 비우면 두 사람의 이름으로 만들어집니다.
    title: "",
    text: "더컨벤션 잠실에서 저희 두 사람의 결혼식을 올립니다.",
    url: "https://zsef123.github.io/wedding-invitation/",
  },
};
