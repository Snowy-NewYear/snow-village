/* 눈꽃마을 전체화면과 화면 방향
   - 휴대폰에서 화면을 처음 누르면 전체화면으로 바꾸고 세로로 잠근다.
     (브라우저 규칙상 들어오자마자는 안 되고, 사람이 한 번 눌러야 한다.
      아이폰 사파리는 웹페이지 전체화면이 없어서 아무 일도 하지 않는다. "홈 화면에 추가"하면 전체화면으로 열린다)
   - 미니게임 창(iframe)이 화면 방향을 부탁하면 그대로 잠근다:
       parent.postMessage({ sv: 1, type: 'orient', value: 'landscape' }, location.origin)  // 가로로
     게임 창 안에서는 방향을 직접 바꿀 수 없어서 맵이 대신 해 준다. 같은 사이트에서 온 부탁만 듣는다.
   - 게임 창(#mgov)이 닫히면 다시 세로로 잠근다 ("나가기" 신호로 닫히든 ✕ 버튼으로 닫히든 같다).
   이 파일은 맵을 다시 만들(빌드) 필요 없이 index.html이 불러 쓰는 바깥 파일이다. */
(function () {
  var MAX_TRIES = 3

  function createSvScreen(win) {
    var done = false
    var tries = 0
    var doc = win.document

    // 홈 화면에 추가해서 연 앱인지 (이때는 전체화면 요청 없이도 방향을 잠글 수 있다)
    function isApp() {
      return Boolean(win.matchMedia && win.matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches)
    }

    // 화면 방향 잠그기. 전체화면이거나 홈 화면 앱일 때만 되고, 안 되면 조용히 넘어간다
    function lock(value) {
      if (!doc.fullscreenElement && !isApp()) return
      try {
        var p = win.screen && win.screen.orientation && win.screen.orientation.lock && win.screen.orientation.lock(value)
        if (p && p.catch) p.catch(function () {})
      } catch (e) {
        // 잠글 수 없는 기기 (아이폰 등)
      }
    }

    // 화면을 누를 때마다 부른다. 처음 한 번 전체화면 + 세로 잠금
    function tap(target) {
      var root = doc.documentElement
      if (done || tries >= MAX_TRIES || !root.requestFullscreen || doc.fullscreenElement) return
      if (!(win.matchMedia && win.matchMedia('(pointer: coarse)').matches)) return // PC
      if (isApp()) return // 홈 화면에서 연 앱은 이미 전체화면
      if (target && target.closest && target.closest('input, textarea')) return // 채팅처럼 글자를 넣을 때는 키보드가 떠야 한다
      tries++
      var p
      try {
        p = root.requestFullscreen({ navigationUI: 'hide' })
      } catch (e) {
        return
      }
      Promise.resolve(p).then(function () {
        done = true // 한 번 성공하면, 사용자가 나가더라도 다시 강요하지 않는다
        lock('portrait')
      }, function () {})
    }

    // 미니게임이 보낸 방향 부탁
    function onMessage(e) {
      if (e.origin !== win.location.origin) return // 다른 사이트에서 온 신호는 무시
      var d = e.data
      if (!d || d.sv !== 1 || d.type !== 'orient') return
      if (d.value === 'landscape' || d.value === 'portrait') lock(d.value)
    }

    function install() {
      win.addEventListener('click', function (e) { tap(e.target) }, true)
      win.addEventListener('message', onMessage)
      // 게임 창(#mgov)이 지워지면 세로로 돌아간다
      var watch = function () {
        new win.MutationObserver(function (changes) {
          changes.forEach(function (c) {
            for (var i = 0; i < c.removedNodes.length; i++) {
              if (c.removedNodes[i].id === 'mgov') lock('portrait')
            }
          })
        }).observe(doc.body, { childList: true })
      }
      if (doc.body) watch()
      else doc.addEventListener('DOMContentLoaded', watch)
    }

    return { tap: tap, lock: lock, install: install }
  }

  window.SVScreen = createSvScreen(window)
  window.SVScreen.install()
})()
