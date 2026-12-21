/* 미니게임 등록 파일 — 친구들은 이 파일만 고치면 돼요 (빌드 필요 없음).
   포탈 id: jeon(전 훔쳐먹기) kite(연날리기) wish(소원나무) pond(눈썰매) yut(윷놀이) lamp(풍등) tteok(떡국 만들기)

   방법 1) iframe: 게임이 독립 HTML 이면 주소만 적기
     MINIGAMES.yut = 'minigames/yut/index.html';
     게임 안에서 월드로 보내는 메시지:
       parent.postMessage({sv:1,type:'reward',coins:30,lines:['🪙 엽전 30개']},'*');  // 보상
       parent.postMessage({sv:1,type:'exit'},'*');                                              // 나가기
       parent.postMessage({sv:1,type:'bgm'},'*');   // 게임에 자기 음악이 있을 때: 마을 음악은 쉬어요 (맵이 {sv:1,type:'bgm',on:켜짐여부}로 답해요)

   방법 2) 함수: 같은 페이지에 직접 그리기 (container=게임 영역 div, api=SnowVillage)
     MINIGAMES.kite = (box, api) => { box.innerHTML='...'; return () => { // 닫힐 때 정리 }; };
*/
// 이 파일은 맵 본체(ui_extra.js)보다 먼저 실행된다. 등록표가 아직 없으면 여기서 만든다 (맵은 있던 표를 그대로 쓴다)
window.MINIGAMES = window.MINIGAMES || {};
// ?v= 는 전 훔쳐먹기를 새로 배포할 때마다 그 커밋으로 바꿔 준다 (브라우저에 남은 옛 버전 대신 새 버전을 열게)
MINIGAMES.jeon = 'https://newsnowyear.me/jesa-game/?v=049d716';   // 전 훔쳐먹기 (오른쪽 위 [나가기], 결과 화면의 '마을로'로 돌아온다)

/* ── 만들어진 연 공유(선택) ──
   서버(예: Supabase, Firebase)에 연을 모으면 '만들어진 연 보기'에 모든 유저 연이 떠요.
   아래 두 함수만 채우면 됨. px = 16×20 칸 숫자 배열(-1=빈칸, 0~15=색).
window.SV_KITE_API = {
  list: async () => (await fetch('https://내서버/kites')).json(),          // → [{name:'토끼', px:[...]}, ...]
  add:  async (k) => fetch('https://내서버/kites', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(k)}),
};
*/
MINIGAMES.yut = 'https://newsnowyear.me/yut-game/';   // 윷놀이 (맵 안에서 열리면 화면이 가로로 바뀌고, 입구의 "마을로"로 돌아온다)
// ?v= 는 연날리기를 새로 배포할 때마다 그 커밋으로 바꿔 준다 (브라우저에 남은 옛 연날리기 대신 새 버전을 열게)
MINIGAMES.kite = 'https://newsnowyear.me/kite-game/?v=6ace887';   // 설맞이 연날리기 (오른쪽 위 [나가기], 결과 화면의 '마을로'로 돌아온다)
MINIGAMES.tteok = 'https://newsnowyear.me/tteokguk/';   // 설날 떡국 만들기 (시작 화면과 끝 화면의 '마을로'로 돌아온다)
// ?v= 는 풍등 만들기를 새로 배포할 때마다 그 커밋으로 바꿔 준다
MINIGAMES.lamp = 'https://newsnowyear.me/lantern-game/?v=09d07fb';   // 소원 풍등 만들기 (시작 화면 오른쪽 위 ✕, 설정의 '마을로 돌아가기', 밤하늘의 '마을로'로 돌아온다)
MINIGAMES.pond = 'https://newsnowyear.me/ice-sled/';   // 얼음 썰매 (시작 화면의 '마을로 돌아가기'로 돌아온다)
