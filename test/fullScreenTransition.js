import { EventEmitter } from 'node:events'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  trackFullScreenTransition,
  destroyWhenSettled,
  loadBreakWindow,
  deferQuit
} from '../app/utils/fullScreenTransition.js'

function fakeWindow ({ kiosk = true, focused = false } = {}) {
  const win = new EventEmitter()
  let destroyed = false
  win.hide = vi.fn()
  win.destroy = vi.fn(() => {
    destroyed = true
    win.emit('closed')
  })
  win.loadURL = vi.fn()
  win.setFocusable = vi.fn()
  win.isFocused = () => focused
  win.blur = vi.fn()
  win.isDestroyed = () => destroyed
  win.setOpacity = vi.fn()
  win.setIgnoreMouseEvents = vi.fn()
  win.isKiosk = () => kiosk
  win.setKiosk = vi.fn(value => { kiosk = value })
  win.setFullScreen = vi.fn()
  return win
}

describe('fullScreenTransition', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runAllTimers()
    vi.useRealTimers()
  })

  it('destroys a window that is not entering fullscreen at once', () => {
    const win = fakeWindow()
    expect(destroyWhenSettled(win)).toBe(false)
    expect(win.hide).toHaveBeenCalled()
    expect(win.destroy).toHaveBeenCalledTimes(1)
    expect(win.setOpacity).not.toHaveBeenCalled()
    expect(win.setKiosk).not.toHaveBeenCalled()
  })

  it('destroys a window at once when it is already in fullscreen', () => {
    const win = fakeWindow()
    trackFullScreenTransition(win)
    win.emit('enter-full-screen')
    expect(destroyWhenSettled(win)).toBe(false)
    expect(win.destroy).toHaveBeenCalledTimes(1)
    expect(win.setKiosk).not.toHaveBeenCalled()
  })

  it('delays closing only the window still entering fullscreen', () => {
    const entering = fakeWindow()
    const settled = fakeWindow()
    trackFullScreenTransition(entering)
    trackFullScreenTransition(settled)
    settled.emit('enter-full-screen')

    destroyWhenSettled(settled)
    destroyWhenSettled(entering)
    expect(settled.destroy).toHaveBeenCalledOnce()
    expect(entering.destroy).not.toHaveBeenCalled()

    entering.emit('enter-full-screen')
    entering.emit('leave-full-screen')
    expect(entering.destroy).toHaveBeenCalledOnce()
  })

  describe('when the window is moving into fullscreen', () => {
    it('makes the window invisible and click-through without destroying it', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      expect(destroyWhenSettled(win)).toBe(true)
      expect(win.setOpacity).toHaveBeenCalledWith(0)
      expect(win.setIgnoreMouseEvents).toHaveBeenCalledWith(true)
      expect(win.blur).not.toHaveBeenCalled()
      expect(win.destroy).not.toHaveBeenCalled()
      expect(win.setKiosk).not.toHaveBeenCalled()
    })

    it('leaves kiosk mode after fullscreen is entered and destroys the window after fullscreen is left', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      destroyWhenSettled(win)
      win.emit('enter-full-screen')
      expect(win.setKiosk).toHaveBeenCalledWith(false)
      expect(win.setFullScreen).not.toHaveBeenCalled()
      expect(win.destroy).not.toHaveBeenCalled()
      win.emit('leave-full-screen')
      expect(win.destroy).toHaveBeenCalledTimes(1)
      vi.runAllTimers()
      expect(win.destroy).toHaveBeenCalledTimes(1)
    })

    it('leaves fullscreen of a regular window that is not in kiosk mode', () => {
      const win = fakeWindow({ kiosk: false })
      trackFullScreenTransition(win)
      destroyWhenSettled(win)
      win.emit('enter-full-screen')
      expect(win.setFullScreen).toHaveBeenCalledWith(false)
      expect(win.setKiosk).not.toHaveBeenCalled()
      win.emit('leave-full-screen')
      expect(win.destroy).toHaveBeenCalledTimes(1)
    })

    it('destroys the window after the timeout when fullscreen is never entered', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      destroyWhenSettled(win, 500)
      vi.advanceTimersByTime(499)
      expect(win.destroy).not.toHaveBeenCalled()
      vi.advanceTimersByTime(1)
      expect(win.destroy).toHaveBeenCalledTimes(1)
      win.emit('enter-full-screen')
      expect(win.setKiosk).not.toHaveBeenCalled()
      expect(win.destroy).toHaveBeenCalledTimes(1)
    })

    it('destroys the window after the timeout when fullscreen is never left', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      destroyWhenSettled(win, 500)
      win.emit('enter-full-screen')
      vi.advanceTimersByTime(500)
      expect(win.destroy).toHaveBeenCalledTimes(1)
      win.emit('leave-full-screen')
      expect(win.destroy).toHaveBeenCalledTimes(1)
    })

    it('does not touch a window that was destroyed elsewhere while waiting', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      destroyWhenSettled(win)
      win.destroy()
      win.hide.mockClear()
      win.emit('enter-full-screen')
      expect(win.setKiosk).not.toHaveBeenCalled()
      expect(win.hide).not.toHaveBeenCalled()
      vi.runAllTimers()
      expect(win.destroy).toHaveBeenCalledTimes(1)
    })

    it('requests only one exit across repeated closes before and after entry', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      destroyWhenSettled(win)
      destroyWhenSettled(win)
      win.emit('enter-full-screen')
      expect(win.setKiosk).toHaveBeenCalledTimes(1)
      expect(win.setFullScreen).not.toHaveBeenCalled()
      expect(destroyWhenSettled(win)).toBe(true)
      expect(win.destroy).not.toHaveBeenCalled()
      win.emit('leave-full-screen')
      vi.runAllTimers()
      expect(win.destroy).toHaveBeenCalledTimes(1)
    })

    it('releases keyboard focus on a regular window', () => {
      const win = fakeWindow({ kiosk: false, focused: true })
      trackFullScreenTransition(win)
      destroyWhenSettled(win)
      expect(win.setFocusable).toHaveBeenCalledWith(false)
      expect(win.blur).toHaveBeenCalledOnce()
    })

    it('stops waiting when another caller destroys the window during exit', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      destroyWhenSettled(win)
      win.emit('enter-full-screen')
      win.destroy()
      expect(deferQuit({}, {})).toBe(false)
      win.emit('leave-full-screen')
      vi.runAllTimers()
      expect(win.hide).not.toHaveBeenCalled()
      expect(win.destroy).toHaveBeenCalledOnce()
    })

    it('retries quit once after all windows close and cancels pending loads', () => {
      const app = { quit: vi.fn() }
      const event = { preventDefault: vi.fn() }
      const first = fakeWindow()
      const second = fakeWindow()
      const next = fakeWindow()
      for (const win of [first, second]) {
        trackFullScreenTransition(win)
        destroyWhenSettled(win)
      }
      loadBreakWindow(next, 'mini')
      expect(deferQuit(event, app)).toBe(true)
      first.emit('enter-full-screen')
      first.emit('leave-full-screen')
      expect(deferQuit(event, app)).toBe(true)
      expect(event.preventDefault).toHaveBeenCalledTimes(2)
      vi.advanceTimersByTime(2999)
      expect(second.destroy).not.toHaveBeenCalled()
      expect(app.quit).not.toHaveBeenCalled()
      vi.advanceTimersByTime(1)
      expect(second.destroy).toHaveBeenCalledOnce()
      vi.runAllTimers()
      expect(app.quit).toHaveBeenCalledOnce()
      expect(next.loadURL).not.toHaveBeenCalled()
      expect(deferQuit(event, app)).toBe(false)
    })

    it('loads only surviving windows after the last deferred close', () => {
      const old = fakeWindow()
      const cancelled = fakeWindow()
      const next = fakeWindow()
      loadBreakWindow(old, 'mini')
      expect(old.loadURL).toHaveBeenCalledWith('mini')
      trackFullScreenTransition(old)
      destroyWhenSettled(old)
      loadBreakWindow(cancelled, 'mini')
      cancelled.destroy()
      loadBreakWindow(next, 'long')
      old.emit('enter-full-screen')
      expect(next.loadURL).not.toHaveBeenCalled()
      old.emit('leave-full-screen')
      vi.runAllTimers()
      expect(cancelled.loadURL).not.toHaveBeenCalled()
      expect(next.loadURL).toHaveBeenCalledWith('long')
    })
  })
})
