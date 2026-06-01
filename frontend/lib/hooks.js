import { useRef, useEffect, useState } from 'react'

export function useFadeIn(delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.transitionDelay = delay + 'ms'
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add('lk-fade-in--visible'); obs.disconnect() }
    }, { threshold: 0.08 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return ref
}

export function useCountUp(target, { decimal = false, prefix = '', suffix = '' } = {}) {
  const [val, setVal] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || started) return
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setStarted(true); obs.disconnect()
      const dur = 1400, begin = performance.now()
      const animate = (now) => {
        const t = Math.min((now - begin) / dur, 1)
        const ease = 1 - Math.pow(1 - t, 3)
        setVal(decimal ? +(ease * target).toFixed(1) : Math.round(ease * target))
        if (t < 1) requestAnimationFrame(animate)
      }
      requestAnimationFrame(animate)
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, decimal, started])
  const display = decimal ? prefix + val.toFixed(1) + suffix : prefix + val.toLocaleString() + suffix
  return [display, ref]
}
