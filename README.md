# 모바일 청첩장

햇살 웨딩 화보 시안을 바탕으로 만든 모바일 청첩장입니다. 따뜻한 아이보리 배경, 명조 제목, 고딕 본문으로 구성했습니다.

## 사이트

[청첩장 열기](https://zsef123.github.io/wedding-invitation/)

표지, 초대글과 사진, 예식과 오시는 길, 마음 전하기와 마지막 인사가 한 페이지로 이어집니다. 휴대폰 화면에서는 전체 너비를 사용하고, 넓은 화면에서는 청첩장을 가운데 배치합니다.

## 내용 수정

`config.js`의 `window.WEDDING_CONFIG`에서 예시 문구, 이름, 예식 일시, 장소, 교통 안내, 계좌 정보, 사진 경로를 수정합니다. 각 항목의 주석에 맞춰 값을 입력한 뒤 `main` 브랜치에 커밋하면 배포에 반영됩니다.

계좌번호는 문자열로 입력합니다. 계좌가 비어 있으면 준비 중 안내가 표시됩니다.

‘오시는 길’에는 더컨벤션 잠실에서 제공하는 약도를 사용합니다. 약도를 누르면 교통과 주차 안내가 포함된 원본이 열립니다. [더컨벤션 잠실 공식 홈페이지](https://jamsil.theconvention.co.kr/)

공유 링크를 수집하는 서비스는 처음 받은 HTML의 메타 태그를 사용합니다. 실제 이름과 일시가 정해지면 `index.html`의 제목, description, Open Graph, Twitter 메타 태그도 함께 수정합니다.

## 사진 교체

첨부한 웨딩 사진 여섯 장을 다음 순서로 배치했습니다.

| 파일 | 위치 |
| --- | --- |
| `assets/images/closing.webp` | 표지 · 신랑과 신부가 함께 찍은 가로 사진 |
| `assets/images/hero.webp` | 갤러리 첫 줄 왼쪽 · 꽃다발을 든 신랑 |
| `assets/images/gallery-main.webp` | 갤러리 첫 줄 오른쪽 · 어깨 너머로 돌아보는 신부 |
| `assets/images/gallery-hands.webp` | 갤러리 둘째 줄 왼쪽 · 베일을 쓰고 양손으로 턱을 괸 신부 |
| `assets/images/gallery-couple.webp` | 갤러리 둘째 줄 오른쪽 · 리본 드레스를 입고 앉은 신부 |
| `assets/images/closing-portrait.webp` | 마지막 인사 · 어깨를 기댄 두 사람의 세로 사진 |

공유 미리보기에는 표지 사진을 가로로 자른 `assets/images/social.jpg`(1200×630px)를 사용합니다. 사진을 교체할 때는 `config.js`와 `index.html`의 경로, 버전 값, 크기, 사진 설명을 함께 수정합니다.

## 로컬 확인

```bash
git clone https://github.com/zsef123/wedding-invitation.git
cd wedding-invitation
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다. HTML, CSS, JavaScript로 구성되어 별도 패키지 설치나 빌드 과정 없이 실행됩니다.

## GitHub Pages

저장소의 **Settings → Pages**에서 아래 값을 사용합니다.

| 항목 | 설정 |
| --- | --- |
| Source | Deploy from a branch |
| Branch | main |
| Folder | / (root) |

루트의 `.nojekyll` 파일은 정적 파일을 그대로 배포하도록 지정합니다. 코드와 이미지 경로는 상대경로를 사용하여 `/wedding-invitation/` 주소에서 동작합니다.

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 구조와 공유 메타 정보 |
| `styles.css` | 색상, 글꼴, 여백, 모바일 레이아웃 |
| `config.js` | 청첩장 내용과 이미지 설정 |
| `app.js` | 설정 적용, 지도·계좌·공유 동작 |
| `assets/images/` | 사진 파일 |
