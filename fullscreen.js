/* 눈꽃마을 전체화면과 화면 방향
   - 휴대폰에서 화면을 처음 누르면 전체화면으로 바꾸고 세로로 잠근다.
     (브라우저 규칙상 들어오자마자는 안 되고, 사람이 한 번 눌러야 한다.
      아이폰 사파리는 웹페이지 전체화면이 없어서 아무 일도 하지 않는다. "홈 화면에 추가"하면 전체화면으로 열린다)
   - 미니게임 창(iframe)이 화면 방향을 부탁하면 그대로 잠근다:
       parent.postMessage({ sv: 1, type: 'orient', value: 'landscape' }, location.origin)  // 가로로
     게임 창 안에서는 방향을 직접 바꿀 수 없어서 맵이 대신 해 준다. 같은 사이트에서 온 부탁만 듣는다.
   - 게임 창(#mgov)이 닫히면 다시 세로로 잠근다 ("나가기" 신호로 닫히든 ✕ 버튼으로 닫히든 같다).
   - 다른 앱에 다녀오거나 화면이 꺼졌다 켜져서 브라우저가 전체화면을 풀었으면, 돌아와서 처음 누를 때 다시 전체화면으로 바꾼다.
     (사용자가 직접 전체화면을 끈 경우에는, 앱을 떠났다 오기 전까지 다시 강요하지 않는다)
   - 미니게임 창(같은 사이트의 iframe) 안을 눌러도 맵이 알아차리게 한다. 게임 화면을 누른 것도 "한 번 누름"으로 친다.
   이 파일은 맵을 다시 만들(빌드) 필요 없이 index.html이 불러 쓰는 바깥 파일이다. */
(function () {
  var MAX_TRIES = 3

  function createSvScreen(win) {
    var done = false
    var tries = 0
    var wanted = false // 한 번이라도 전체화면이 됐었는지 (다녀온 뒤 되살릴지 정할 때 쓴다)
    var orient = 'portrait' // 지금 원하는 화면 방향 (미니게임이 가로를 부탁하면 가로)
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
        done = true // 한 번 성공하면, 사용자가 나가더라도 다시 강요하지 않는다 (앱을 떠났다 오면 rearm이 다시 열어 준다)
        wanted = true
        lock(orient)
      }, function () {})
    }

    // 미니게임이 보낸 방향 부탁
    function onMessage(e) {
      if (e.origin !== win.location.origin) return // 다른 사이트에서 온 신호는 무시
      var d = e.data
      if (!d || d.sv !== 1 || d.type !== 'orient') return
      if (d.value === 'landscape' || d.value === 'portrait') {
        orient = d.value
        lock(d.value)
      }
    }

    // 다른 앱에 다녀와서(또는 화면을 껐다 켜서) 전체화면이 풀려 있으면, 다음에 누를 때 다시 전체화면으로
    function rearm() {
      if (doc.visibilityState === 'hidden') return
      if (wanted && !doc.fullscreenElement) {
        done = false
        tries = 0
      }
    }

    // 같은 사이트의 미니게임 창(iframe) 안에서 누른 것도 맵이 듣는다.
    // (창 안을 누르면 브라우저가 맵 쪽에도 "사람이 눌렀다"고 쳐 주므로 맵이 전체화면을 부탁할 수 있다)
    function watchFrame(frame) {
      var hook = function () {
        try {
          var w = frame.contentWindow
          if (!w || w.__svTapHooked) return
          w.__svTapHooked = true
          w.addEventListener('click', function (e) { tap(e.target) }, true)
        } catch (e) {
          // 다른 사이트의 창은 들여다볼 수 없다
        }
      }
      frame.addEventListener('load', hook)
      hook()
    }

    function watchAdded(node) {
      if (!node || node.nodeType !== 1) return
      if (node.tagName === 'IFRAME') watchFrame(node)
      else if (node.querySelectorAll) Array.prototype.forEach.call(node.querySelectorAll('iframe'), watchFrame)
    }

    function install() {
      win.addEventListener('click', function (e) { tap(e.target) }, true)
      win.addEventListener('message', onMessage)
      doc.addEventListener('visibilitychange', rearm)
      win.addEventListener('pageshow', rearm)
      // 게임 창(#mgov)이 지워지면 세로로 돌아간다. 새로 생긴 게임 창(iframe)은 누름을 듣게 한다
      var watch = function () {
        watchAdded(doc.body)
        new win.MutationObserver(function (changes) {
          changes.forEach(function (c) {
            for (var i = 0; i < c.removedNodes.length; i++) {
              if (c.removedNodes[i].id === 'mgov') {
                orient = 'portrait'
                lock('portrait')
              }
            }
            for (var j = 0; j < c.addedNodes.length; j++) watchAdded(c.addedNodes[j])
          })
        }).observe(doc.body, { childList: true, subtree: true })
      }
      if (doc.body) watch()
      else doc.addEventListener('DOMContentLoaded', watch)
    }

    return { tap: tap, lock: lock, rearm: rearm, install: install }
  }

  window.SVScreen = createSvScreen(window)
  window.SVScreen.install()
})()
