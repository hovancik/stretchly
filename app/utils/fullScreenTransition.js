const SETTLE_TIMEOUT = 3000

const transitioning = new WeakSet()
const closing = new Set()
const pendingLoads = new Map()
let pendingQuit = null

// Kiosk windows restore app-wide presentation options when they leave fullscreen.
function loadBreakWindow (win, url) {
  if (closing.size || pendingQuit) {
    pendingLoads.set(win, url)
  } else if (!win.isDestroyed()) {
    win.loadURL(url)
  }
}

function deferQuit (event, app) {
  if (!closing.size && !pendingQuit) return false
  event.preventDefault()
  pendingQuit = () => app.quit()
  return true
}

function resumeAfterClose () {
  if (closing.size) return
  const quit = pendingQuit
  pendingQuit = null
  if (!quit) {
    for (const [win, url] of pendingLoads) loadBreakWindow(win, url)
  }
  pendingLoads.clear()
  if (quit) quit()
}

function trackFullScreenTransition (win) {
  transitioning.add(win)
  const clear = () => {
    transitioning.delete(win)
    win.off('enter-full-screen', clear)
    win.off('closed', clear)
  }
  win.once('enter-full-screen', clear)
  win.once('closed', clear)
}

function isTransitioningToFullScreen (win) {
  return transitioning.has(win)
}

function destroyWindow (win) {
  if (win.isDestroyed()) return
  win.hide()
  win.destroy()
}

function leaveFullScreen (win) {
  if (win.isKiosk()) {
    win.setKiosk(false)
  } else {
    win.setFullScreen(false)
  }
}

// On macOS, destroying a window while it moves into its fullscreen Space
// leaves a phantom window on screen. Such a window is made invisible at once,
// then leaves fullscreen after the transition and is destroyed after that.
function destroyWhenSettled (win, timeout = SETTLE_TIMEOUT) {
  if (closing.has(win)) return true
  if (win.isDestroyed()) return false
  if (!isTransitioningToFullScreen(win)) {
    destroyWindow(win)
    return false
  }
  closing.add(win)
  const onClosed = () => finish(false)
  const finish = (destroy = true) => {
    if (!closing.delete(win)) return
    clearTimeout(timer)
    win.off('enter-full-screen', leave)
    win.off('leave-full-screen', finish)
    win.off('closed', onClosed)
    transitioning.delete(win)
    if (destroy) destroyWindow(win)
    if (!closing.size) setImmediate(resumeAfterClose)
  }
  const leave = () => {
    if (win.isDestroyed()) return finish()
    win.once('leave-full-screen', finish)
    leaveFullScreen(win)
  }
  const timer = setTimeout(finish, timeout)
  win.once('enter-full-screen', leave)
  win.once('closed', onClosed)
  win.setOpacity(0)
  win.setIgnoreMouseEvents(true)
  win.setFocusable(false)
  if (win.isFocused()) win.blur()
  return true
}

export { trackFullScreenTransition, isTransitioningToFullScreen, destroyWhenSettled, loadBreakWindow, deferQuit }
