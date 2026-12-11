import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin gold reading-progress line down the left edge. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 top-0 z-40 w-[2px] bg-gold/15" aria-hidden="true">
      <motion.div className="h-full w-full origin-top bg-gold" style={{ scaleY }} />
    </div>
  )
}
