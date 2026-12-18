# 눈꽃마을 — 작업 인수인계 (Claude Code용)

설날 픽셀아트 마을 월드맵(3×3 타일) + 미니게임 포탈. 한국어로 대화/주석. 결과는 `index.html` 한 파일.

## 구조
- `index.html` — **빌드 결과물**(직접 고치지 말 것). `./build.sh`로 재생성.
- `world/merge/` — 월드 소스. 핵심 파일:
  - `ui_extra.js` — UI·NPC 대화·상점·심부름·초상화·미니게임 연결 API(`window.SnowVillage`, `MINIGAMES`)
  - `tpl_world.html` — 렌더링·충돌·길찾기 화살표(`window.__pf`)·HUD 템플릿
  - `zones.js` — 구역별 NPC/상점(VEN, ROAM, NPC 배열)·구역 이미지
  - `mk_world.py` — 모든 조각을 모아 `world.html` 생성(이미지는 아틀라스로 묶음)
  - `outfit_data.js`(의상 데이터), `snow_help.js`, `snow_inventory.js`
  - `intro.js`/`intro.css` — 시작 화면(로그인 → 로고 → 캐릭터 만들기 → 로딩). 아틀라스보다 먼저 떠야 해서 `intro_build.py`가 atlas_pack **뒤에** body 맨 앞에 끼움. 그림은 기존 에셋을 묶은 intro sheet 1장(동물 12종 idle/walk 포함)
  - `online.js` — 멀티플레이(Supabase Realtime broadcast / 없으면 BroadcastChannel), 내 동물(`window.__ME_CH`), 호패 동물·직업, 클라우드 저장
  - `board.js`/`board_build.py` — 게시판(애완동물 자랑 갤러리·건의함). 눈꽃당 앞 게시판(왼쪽 끝·오른쪽 끝)과 시작 화면 ✉ 버튼. 마을 게시판 4개는 지나가면 `boardAsk`로 "열어 볼까?"를 먼저 물음. 미리 넣은 사진 `world/board/pet*.jpg`는 빌드 때 JPEG 한 장으로 묶음. 서버 없으면 이 기기에만 저장(`sv_board_*`), 테이블은 `docs/온라인_설정.md`
  - `test_toc.html` — 하단 📑 **빠른확인** 목차(소원 할매 심부름 장면 바로가기·다음 날로 넘기기). 팀원 확인용으로 공개 빌드에도 들어감. 빼려면 post.py의 wqToc 부분을 지우면 됨
  - `wish_quest.js`/`gp_book.js` — 소원 할매 심부름 3개·훈장님 화보집(흐름·저장 키는 `docs/소원할매_시뮬_피드백_리포트.md`)
  - `dangsan/` — claude.ai 시험판에서 만든 변경을 빌드 결과에 덧입히는 단계(build.sh가 post.py 다음에 `dangsan/apply.py` 실행). 옛 소원나무 자리=풍등 만들기 마당, 윷놀이 위=당산나무(왼쪽)+정자(오른쪽, 보라 훈장님 설 인사)·소원 할매는 나무 뒤, NPC·가게·게시판은 가까이 가면 노란 테두리+클릭(탭)해야 대화(포탈만 밟으면 열림), 저잣거리 길 넓힘, 건물 모양 이름표 축소, '내 심부름' 줄 목록. `apply.py`는 문자열 치환이라 소스가 바뀌어 기준 문장이 없어지면 빌드가 멈춤(그때 apply.py의 해당 rep를 맞춰 줄 것). 그림은 `sheet.png`(당산나무·정자·보라 훈장·지도 칸 2개, 임베드 1장)·`mapin.png`, 다시 그리려면 `dangsan/src/make_assets.py`
  - `walls/` — 충돌 정리 단계(build.sh가 dangsan 다음에 `walls/apply.py` 실행). **담벼락·맵 경계만 막고 나머지 소품은 통과**: 막는 칸은 `walls/walls.js`의 `WALLS`(월드 좌표 사각형)와 `SEGS`(얇은 선: 떡국 울타리)뿐이고, 건물은 앞면 아래 얇은 띠만 막아 뒤로 돌아갈 수 있음. 저잣거리(`MKT`)·연못 구역(`PND`)·눈꽃당(`NKD`, 게시판·계단 포함)은 예전 판정(`wHit0`) 그대로(연못 오른쪽 아래 돌·왼쪽 물레방아 `PFREE`는 통과). 떡국 가마솥·토끼 방아 뒤 울타리는 막힘, 아래 큰 담은 담 앞 나무 밑동(y 962)까지 막음, 연못 작은 문은 앞쪽(y 925~962)만 양옆 막고(가운데 x 224~235 통과, `gateAssist`가 가운데로 끌어 줌) 들어가서는 지붕 폭 안 좌우 자유. 구조물 밑동만 막음: 떡국 우물 앞, 전 마당 가마솥. 풍등 폭포 연못은 돌 둘레·폭포 바위까지 통째로 막음. 눈꽃당 예전 판정은 y≥290만(위쪽 나무·눈사람은 통과). 그 밖에 모든 나무 뒤 반투명(나무 이름 규칙 `TREE`, 높이 30 이상, 울타리 `hf`·바위/눈더미 `er`·`btr`·전 탁자 `jtab`·`twall`은 나무 아님): 나무 그림 픽셀과 몸이 실제로 겹칠 때만 그 나무만(`__treeBehind`). 정자(당산나무 옆)는 구조물이라 반투명 없음. 길찾기는 칸 여유 4px, 40px 앞 목표점까지 직선이 막히면 더 가까운 점을 노림(`__losBlk`, 모서리 걸림 방지). 못 가는 곳을 누르면 그쪽 가장 가까운 빈 곳으로(`__tapFree`). QA 기록·충돌 지도 `docs/qa/`. 축소 때 아래 남색 빈 곳 안 보이게, 용 말풍선 삭제, 작은 초가집 가림, 게시판 노란 테두리 없앰·저잣거리는 가게 테두리(고정), 당산나무 위 수풀 삭제, 정문 옆 소나무 내림
  - `post.py` — 빌드 마지막 단계: 코드 패치(멱등, 이미 들어간 건 건너뜀) + online.js + 시작 화면 삽입. build.sh가 mk_world.py 다음에 자동 실행
- `world/base/world_base.html.gz` — 예전에 ph/가 저장소에 없을 때 쓰던 우회용 빌드 결과. **지금 build.sh는 안 씀**(ph/ 포함됨, 없으면 `extract_ph.py`로 복구)
- `online/config.js` — Supabase url/anonKey(비우면 로컬 테스트 모드). 설정법 `docs/온라인_설정.md`
- `world/{kite,jeon,lantern,wish,pond,tteok,market,pilot,chars}/`, `world/merge/ph/`, `world/merge/dressed/` — 원본 그림 에셋
- `minigames/games.js` — 친구들이 게임을 붙이는 곳(빌드 불필요), `minigames/example/`
- `docs/` — NPC 서사 의뢰서, 심부름(퀘스트) 목록

## 빌드/확인
```
./build.sh          # index.html 재생성 (python3 + Pillow + numpy 필요)
```
- 물체 그림은 `world/merge/ph/o_*.png`(저장소에 포함). 없어지면 build.sh가 `extract_ph.py`로 지금 index.html에서 자동 복구.
- 소스(`world/merge/*`)를 고친 뒤 build.sh로 index.html을 만들 것. index.html만 고치면 다음 빌드 때 사라짐.
확인은 헤드리스 브라우저(Playwright)로 `index.html`을 열어 콘솔 에러/화면 확인. **실제 폰 확인은 못 한 상태**이므로 모바일 UI 변경은 그렇게 말할 것.

## 꼭 지킬 것
- 임베드 이미지(`data:image/png`)는 **개수 제한**(공유 시 "이미지가 너무 많음") 때문에 mk_world.py 끝에서 `atlas_pack`으로 묶음. 새 이미지를 `data:` 리터럴로 마구 늘리지 말 것(현재 20개 안팎).
- 저장은 localStorage `sv_*` 키. 키 이름을 바꾸면 기존 진행이 사라짐.
- 충돌은 `wHit` = `walls/walls.js`의 `WALLS`(담벼락·건물 앞 띠·폭포 연못) + 맵 경계. 저잣거리·연못·눈꽃당만 예전 `wHit0`(PHBLW + 구역 `block`). 새 담을 그리면 `WALLS`에 사각형을 더할 것.
- 대사는 모바일 말풍선에 맞게 짧게. 심부름 용어는 "퀘스트" 아닌 **"심부름"**.
- 튜토리얼 테스트 플래그 `ALWAYS=false` 유지(true면 새로고침마다 튜토리얼).
- 캐릭터: `sv_char`={animal,job}이 기준(시작 화면·호패·온라인 공용). 예전 `sv_animal`은 읽기만 함. 닉네임은 기존 `nick`. 로그인 모드 `sv_auth`, 클라우드 동기 시각 `sv_cloud_t`.
- 시작 화면 동안 `window.__introOn=true`(이동 막힘, 튜토리얼 대기). 끝나면 `sv-intro-done` 이벤트.
- 플레이어는 `spr('__me',…)`→`sprR`로 그림. 구역 `spr('rabbit',…)`은 NPC 토끼라 walls/apply.py가 원래 토끼 그림(`__aniRef('rabbit')`)으로 그리고 부딪힘 들썩임(BLIFT)도 안 줌(예전엔 내 동물 그림·동작을 따라 함).

## 하던 일 / 남은 일
- NPC 서사 확장(docs/ 참고). 심부름 현황은 `docs/눈꽃마을_퀘스트_목록.md`(뱀 어망·냥그네 추가됨, 이야기 심부름도 심부름 칸에 뜸).
- 미니게임: 윷놀이/전/연날리기/풍등/소원나무/눈썰매/떡국 — 친구들이 `minigames/games.js`로 연결.
- 의상 오버레이는 토끼 걷기 기준으로 그려져 있어, `sprR`의 `WOF`가 동물별 걷기 출렁임 차이만큼 옮겨 그림(신발 제외).
- 로고 이미지·레퍼런스 영상은 아직 없음 → 글자 로고. `online/config.js`의 `logo`에 경로를 넣으면 이미지로 바뀜.
- Supabase 프로젝트 미연결(실제 카카오/구글 로그인·원격 멀티는 미검증).
