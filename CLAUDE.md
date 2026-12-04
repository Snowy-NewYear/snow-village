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
- 충돌은 `wHit`(PHBLW 사각형 + 구역 `block`)이고, 꾸밈 소품은 통과 가능하게 해 둠.
- 대사는 모바일 말풍선에 맞게 짧게. 심부름 용어는 "퀘스트" 아닌 **"심부름"**.
- 튜토리얼 테스트 플래그 `ALWAYS=false` 유지(true면 새로고침마다 튜토리얼).

## 하던 일 / 남은 일
- NPC 서사 확장(docs/ 참고), 뱀 어망 심부름 비어 있음, 이야기 심부름이 "오늘의 심부름" 목록에 안 뜸, 용 상점 대화 없음.
- 미니게임: 윷놀이/전/연날리기/풍등/소원나무/눈썰매/떡국 — 친구들이 `minigames/games.js`로 연결.
- 호패(프로필) 동물이 토끼로 고정.
