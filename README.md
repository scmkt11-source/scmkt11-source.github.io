# solchain.co.kr 정적 홈페이지 (크리에이터링크 복제)

기존 `https://solchain.co.kr`(크리에이터링크) 라이브 화면을 그대로 옮긴 **정적 HTML/CSS/JS 사이트**입니다.
GitHub Pages 등 정적 호스팅 루트에 그대로 올려 쓰도록 구성했습니다. (`.nojekyll` 포함)

## 페이지 구성

| 주소 | 파일 | 비고 |
| --- | --- | --- |
| `/` | `index.html` | 메인(INTRO) |
| `/AX11` | `AX11/index.html` | AI스마트제조 › AX11 |
| `/DX11` | `DX11/index.html` | AI스마트제조 › DX11 |
| `/AIOT` | `AIOT/index.html` | AI스마트제조 › AIOT |
| `/홈페이지제작` | `홈페이지제작/index.html` | AI디지털마케팅 › 홈페이지제작 |
| `/SNS마케팅` | `SNS마케팅/index.html` | AI디지털마케팅 › SNS마케팅 |
| `/브랜딩디자인-및-인쇄` | `브랜딩디자인-및-인쇄/index.html` | AI디지털마케팅 › 브랜딩디자인 및 인쇄 |
| `/회사소개` | `회사소개/index.html` | 솔체인 소개 › 회사소개 |
| `/제휴기업` | `제휴기업/index.html` | 솔체인 소개 › 제휴기업 (실제 내용은 '함께성장프로그램') |
| `/함께성장프로그램` | `함께성장프로그램/index.html` | 메인 하단 '자세히 보기' 링크 대상. 원본에선 404 응답이었으나 제휴기업과 같은 내용을 보여줌 → `noindex, follow`, canonical은 `/제휴기업` |
| `/AI스마트제조` · `/AI디지털마케팅` · `/솔체인-소개` | 각 폴더 `index.html` | 원본에서 `/`로 302 되던 옛 주소 → 메타 리프레시로 `/` 이동 |

## 폴더 구조

```
solchain-site/
├─ index.html
├─ AX11/ DX11/ AIOT/ 홈페이지제작/ SNS마케팅/ 브랜딩디자인-및-인쇄/ 회사소개/ 제휴기업/ 함께성장프로그램/
├─ AI스마트제조/ AI디지털마케팅/ 솔체인-소개/   (→ / 리다이렉트)
├─ assets/
│  ├─ css/vendor/     원본 스타일시트 21종(부트스트랩·공통·메뉴·갤러리 등) 로컬 사본
│  ├─ css/site.css    복제 추가분(드롭다운/라이트박스)
│  ├─ css/fonts/      FontAwesome·Glyphicons 웹폰트
│  ├─ css/assets/     원본 CSS가 참조하는 폰트·배경 등
│  ├─ img/            페이지 이미지·로고·파비콘·포스터·유튜브 썸네일·폰트(로컬화)
│  ├─ video/          배경 동영상(mp4/webm)
│  └─ js/site.js      크리에이터링크 런타임 대체 스크립트(헤더 높이·모바일 메뉴·갤러리 라이트박스·맨위로)
├─ robots.txt · sitemap.xml · user-sitemap · .nojekyll
```

## 원본과 달라진 점

- **외부 저장소 이미지 전부 로컬화**: 원본의 `storage.googleapis.com/cr-resource/...`, `lh3.googleusercontent.com/...`,
  `storage.googleapis.com/i.addblock.net/...`, `img.youtube.com/...` URL을 모두 `assets/` 로컬 파일로 바꿨습니다.
- **문의/신청 폼 없음**: 원본 페이지에도 실제 `<form>`이 없습니다(연락은 대표전화 `070-7867-9077`).
- **유튜브**: 배경 영상·영상 블록은 원본처럼 YouTube iframe 임베드입니다(영상 파일 자체는 다운로드하지 않고 포스터 이미지만 로컬화).
  자체 호스팅 동영상(배경 mp4/webm)은 `assets/video/`로 내려받았습니다.
- **크리에이터링크 스크립트 제거**: 추적/빌더 스크립트와 AOS 스크롤 애니메이션을 빼고, 메뉴·드롭다운·모바일 서랍·갤러리 라이트박스·맨위로를
  `assets/js/site.js`(≈230줄)로 대체했습니다. AOS로 가려져 있던 블록들은 처음부터 보이도록 했습니다.
- **메타태그**: 기존 `author/title/description/keywords/인증 메타/OG/Twitter/canonical` 유지.
  OG 이미지는 `https://solchain.co.kr/assets/img/og-image.jpg`(원본 650px 이미지 로컬 사본)로 바꿨고,
  `WebSite`·`Organization` JSON-LD를 추가했습니다.
- 링크는 원본과 같은 루트 상대 경로(`/AX11`, `/홈페이지제작` 등)이므로 **solchain.co.kr 도메인 연결(또는 저장소 루트 배포)** 전제입니다.

## 로컬 확인

```bash
cd solchain-site && python3 -m http.server 8000
# http://localhost:8000/
```
