import { useEffect, useRef, useState } from 'react'

/**
 * Wraps content and fades it up into place the first time it scrolls into
 * view. Respects prefers-reduced-motion via the .rl-reveal CSS rules.
 */
export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const Tag = as
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`rl-reveal ${visible ? 'rl-visible' : ''} ${className}`}
      style={visible && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
