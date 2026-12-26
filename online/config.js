// 눈꽃마을 온라인 설정 (빌드 불필요 — 이 파일만 고치면 됨)
// 비워 두면 "로컬 테스트 모드": 같은 브라우저의 탭끼리만 서로 보이고, 카카오/구글 로그인은 꺼져요.
// 설정 방법은 docs/온라인_설정.md 참고. anonKey 는 공개용 키(anon/publishable)라 저장소에 올려도 돼요.
window.SV_ONLINE = {
  url: 'https://ulwiijcxonluotopyzaj.supabase.co',  // 윷놀이(yut-game)와 같은 Supabase 프로젝트 — 같은 계정·닉네임을 쓴다
  anonKey: 'sb_publishable_8e_UoPH981FLhB7yrhe3UQ_IMdEBqhu',  // 공개 키 (비밀 키 service_role/secret 은 절대 넣지 않는다)
  googleClientId: '692135373453-aelihmdfupi5l85va5g9gers2aoofpoa.apps.googleusercontent.com',  // 구글 로그인 클라이언트 ID (공개돼도 되는 값). 구글 콘솔의 '승인된 리디렉션 URI'에 이 사이트 주소가 있어야 한다
  room: 'sv-village', // 같은 room 끼리 한 마을에서 만나요
  table: 'sv_saves',  // 저장 테이블 이름
  suggestUrl: 'https://script.google.com/macros/s/AKfycbxcrx6RMJ-lc67khwUyF2nB_RIi_XN3f7v1DxzOuktkF20P6eeP4AfcpZ2rybmhdtphgQ/exec',  // 건의함 받는 곳: 구글 Apps Script 웹 앱 주소(…/exec). 설정법 docs/건의함_구글시트_설정.md
  // chat: true,     // 마을 채팅을 다시 켜려면 (지금은 꺼 둠)
  // logo: 'assets/logo.png', // 로고 이미지 경로 (파일이 있으면 글자 로고 대신 사용)
};
