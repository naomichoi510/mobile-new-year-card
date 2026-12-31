# 2027 모바일 연하장

빌드 없이 그대로 열리는 정적 페이지입니다. `main`에 올리면 GitHub Pages로 배포됩니다.

- 문구: `app.js` 맨 위 `PHRASES`
- 첫 화면이 떠 있는 시간: `app.js`의 `INTRO_MS`
- 카카오톡, 인스타그램 등 앱 안에서 열렸을 때의 카드 크기: `app.js`의 `APP_SCALE`
- `app.js`나 `style.css`를 고치면 `index.html`의 `?v=` 숫자도 올려야 예전 화면이 남지 않습니다
- 통계: `app.js`의 `GA_ID`에 구글 애널리틱스 측정 ID(G-...)를 넣으면 켜집니다. 비어 있으면 아무것도 보내지 않습니다
- 카드 위치와 색: `app.js`의 `SPOTS`
- 첫 화면 문구를 바꾸면 `fonts/pretendard-500-intro-3.woff2`에 글자가 없을 수 있으니 폰트도 다시 만들어야 합니다.

폰트는 ABeeZee, Asta Sans, Pretendard이며 모두 SIL OFL 라이선스입니다(`fonts/OFL-*.txt`).
