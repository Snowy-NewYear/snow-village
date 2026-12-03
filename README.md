# 눈꽃마을 (Snow Village)

픽셀아트 설날 마을 월드맵. 3×3 타일 맵을 돌아다니다가 **포탈**에서 미니게임을 시작해요.
`index.html` 한 파일로 실행돼요 (브라우저에서 열기 / GitHub Pages 가능).

## 폴더
| 경로 | 설명 |
|---|---|
| `index.html` | 완성본(그림·소리 포함 단일 파일). 이걸 열면 바로 실행 |
| `minigames/games.js` | **미니게임 등록 파일 — 친구들은 여기만 고치면 됨** (빌드 불필요) |
| `online/config.js` | 온라인(함께 하기·카카오/구글 로그인) 설정 — 빌드 불필요, [docs/온라인_설정.md](docs/온라인_설정.md) |
| `minigames/example/` | iframe 방식 예제 게임 |
| `world/` | 월드 소스 + 원본 에셋 (`./build.sh`로 index.html 재생성) |

> 월드 수정 후에는 `./build.sh`로 `index.html`을 다시 만들어요 (python3 + Pillow 필요).

## 미니게임 연결 방법
포탈 id: `jeon`(전 몰래 먹기) `kite`(연날리기) `wish`(소원나무) `pond`(눈썰매) `yut`(윷놀이) `lamp`(풍등) `tteok`(떡국 만들기)

**방법 1 — iframe (독립 HTML 게임, 추천)**
```js
// minigames/games.js
MINIGAMES.yut = 'minigames/yut/index.html';
```
게임 안에서:
```js
parent.postMessage({sv:1, type:'reward', coins:30, pouch:1, lines:['🪙 엽전 30개']}, '*'); // 보상
parent.postMessage({sv:1, type:'exit'}, '*');                                              // 나가기
```

**방법 2 — 함수 (같은 페이지에 그리기)**
```js
MINIGAMES.kite = (box, api) => { box.innerHTML = '…'; return () => { // 닫힐 때 정리 }; };
```

**월드 API (`window.SnowVillage`)**: `coins() pouch() flakes()` · `addCoins(n) addPouch(n)` · `toast(text)` · `reward(['줄1','줄2'])` · `open(id, src)` · `close()`

게임이 열리면 화면 위에 전체화면으로 뜨고 "✕ 나가기" 버튼이 항상 있어요.

## 시작 흐름 · 함께 하기
링크 접속 → **로그인**(일회성으로 바로 시작 / 저장하고 하기 → 카카오·구글) → **로고 화면** → **캐릭터 만들기**(처음 한 번: 닉네임·동물·직업, 나중에 호패에서 변경) → **로딩**(연 날리는 원숭이 + 송편 빚기 + 마을 이야기/꿀팁) → 마을.
마을에서는 같은 방(`room`)에 들어온 친구들의 캐릭터·닉네임·채팅 말풍선이 보여요. `online/config.js`가 비어 있으면 같은 브라우저 탭끼리만 보이는 로컬 테스트 모드예요.

## 알려진 사항
- 튜토리얼은 처음 한 번만 나와요. 다시 보려면 브라우저 저장 데이터(localStorage의 `sv_tut`)를 지우면 돼요.
- 저장은 브라우저 localStorage(`sv_*` 키)예요. "저장하고 하기"로 로그인하면 계정(Supabase)에도 저장돼 기기 간에 이어져요.
- 실제 폰 테스트는 아직 충분히 못 했어요.

## 배경음악
`assets/music/` : worldmap.mp3(월드맵), game_*.mp3(미니게임별: jeon, kite, wishtree, lamp, yut, tteokguk, ssulmae)
