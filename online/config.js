// 눈꽃마을 온라인 설정 (빌드 불필요 — 이 파일만 고치면 됨)
// 비워 두면 "로컬 테스트 모드": 같은 브라우저의 탭끼리만 서로 보이고, 카카오/구글 로그인은 꺼져요.
// 설정 방법은 docs/온라인_설정.md 참고. anonKey 는 공개용 키(anon/publishable)라 저장소에 올려도 돼요.
window.SV_ONLINE = {
  url: '',        // 예: 'https://abcdefgh.supabase.co'
  anonKey: '',    // 예: 'eyJhbGciOi...' 또는 'sb_publishable_...'
  room: 'sv-village', // 같은 room 끼리 한 마을에서 만나요
  table: 'sv_saves',  // 저장 테이블 이름
  // logo: 'assets/logo.png', // 로고 이미지 경로 (파일이 있으면 글자 로고 대신 사용)
};
