import { motion } from "framer-motion"
import { useMemo } from "react"

function FloatingPaths({ position, active = true }) {
    const paths = useMemo(
        () =>
            Array.from({ length: 36 }, (_, i) => ({
                id: i,
                d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position
                    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${152 - i * 5 * position
                    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position
                    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
                width: 0.5 + i * 0.03,
                opacity: 0.1 + i * 0.03,
                duration: 20 + (i % 10) * 1.5,
            })),
        [position]
    )

    return (
        <svg
            className="absolute inset-0 h-full w-full"
            fill="none"
            viewBox="0 0 696 316"
            preserveAspectRatio="xMidYMid slice"
        >
            <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="50%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#86efac" />
                </linearGradient>
            </defs>

            {paths.map((path) => {
                const shrinkDuration = 6 + (path.id % 10) * 0.6
                return (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="url(#lineGrad)"
                        strokeWidth={path.width}
                        strokeOpacity={path.opacity}
                        strokeLinecap="round"
                        initial={{ pathLength: 0.3, opacity: 0.3 }}
                        animate={
                            active
                                ? {
                                    pathLength: [0.3, 1, 0.3],
                                    opacity: [0.3, 0.6, 0.3],
                                    pathOffset: [0, 1, 0],
                                }
                                : {
                                    // shrink to a subtle, stopped line
                                    pathLength: 0.12,
                                    opacity: 0.12,
                                    pathOffset: 0,
                                }
                        }
                        transition={
                            active
                                ? {
                                    duration: path.duration,
                                    repeat: Infinity,
                                    ease: "linear",
                                }
                                : {
                                    // slowly decrease and stop
                                    duration: shrinkDuration,
                                    ease: "easeOut",
                                }
                        }
                    />
                )
            })}
        </svg>
    )
}

export function BackgroundPaths({ className, children, active = true }) {
    return (
        <div
            className={`fixed inset-0 overflow-hidden bg-neutral-950 text-white ${className || ""}`}
        >
            <FloatingPaths position={1} active={active} />
            <FloatingPaths position={-1} active={active} />

            <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
                style={{
                    width: "min(60vw, 60vh)",
                    height: "min(60vw, 60vh)",
                    background:
                        "radial-gradient(circle, rgba(0, 0, 0, 0.1) 0%, transparent 70%)",
                }}
            />

            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0, 0, 0, 0.8) 100%)",
                }}
            />

            {children && (
                <div className="relative z-10 h-full w-full">{children}</div>
            )}
        </div>
    )
}