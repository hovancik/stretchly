import { EventEmitter } from 'node:events'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  trackFullScreenTransition,
  isTransitioningToFullScreen,
  destroyWhenSettled
} from '../app/utils/fullScreenTransition.js'

function fakeWindow ({ kiosk = true } = {}) {
  const win = new EventEmitter()
  let destroyed = false
  win.hide = vi.fn()
  win.destroy = vi.fn(() => { destroyed = true })
  win.isDestroyed = () => destroyed
  win.setOpacity = vi.fn()
  win.setIgnoreMouseEvents = vi.fn()
  win.isKiosk = () => kiosk
  win.setKiosk = vi.fn()
  win.setFullScreen = vi.fn()
  return win
}

describe('fullScreenTransition', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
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
    expect(isTransitioningToFullScreen(win)).toBe(false)
    expect(destroyWhenSettled(win)).toBe(false)
    expect(win.destroy).toHaveBeenCalledTimes(1)
    expect(win.setKiosk).not.toHaveBeenCalled()
  })

  it('tracks each window separately', () => {
    const tracked = fakeWindow()
    const other = fakeWindow()
    trackFullScreenTransition(tracked)
    expect(isTransitioningToFullScreen(tracked)).toBe(true)
    expect(isTransitioningToFullScreen(other)).toBe(false)
  })

  describe('when the window is moving into fullscreen', () => {
    it('makes the window invisible and click-through without destroying it', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      expect(destroyWhenSettled(win)).toBe(true)
      expect(win.setOpacity).toHaveBeenCalledWith(0)
      expect(win.setIgnoreMouseEvents).toHaveBeenCalledWith(true)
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
      expect(isTransitioningToFullScreen(win)).toBe(false)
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

    it('destroys the window once when it is closed twice', () => {
      const win = fakeWindow()
      trackFullScreenTransition(win)
      destroyWhenSettled(win)
      destroyWhenSettled(win)
      win.emit('enter-full-screen')
      win.emit('leave-full-screen')
      vi.runAllTimers()
      expect(win.destroy).toHaveBeenCalledTimes(1)
    })
  })
})
