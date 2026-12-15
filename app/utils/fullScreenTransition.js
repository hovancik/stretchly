const SETTLE_TIMEOUT = 3000

const transitioning = new WeakSet()

function trackFullScreenTransition (win) {
  transitioning.add(win)
  win.once('enter-full-screen', () => transitioning.delete(win))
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
  if (!isTransitioningToFullScreen(win)) {
    destroyWindow(win)
    return false
  }
  win.setOpacity(0)
  win.setIgnoreMouseEvents(true)
  let finished = false
  const finish = () => {
    if (finished) return
    finished = true
    clearTimeout(timer)
    transitioning.delete(win)
    destroyWindow(win)
  }
  const timer = setTimeout(finish, timeout)
  win.once('enter-full-screen', () => {
    if (finished || win.isDestroyed()) return
    win.once('leave-full-screen', finish)
    leaveFullScreen(win)
  })
  return true
}

export { trackFullScreenTransition, isTransitioningToFullScreen, destroyWhenSettled }
