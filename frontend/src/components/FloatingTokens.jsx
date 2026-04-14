import { motion } from "framer-motion"

export function FloatingTokens() {
    return (
        <div className="absolute inset-0 pointer-events-none z-10 hidden lg:flex items-center justify-end max-w-7xl mx-auto">

            <div className="relative w-[600px] h-[520px]">

                {/* Glow background */}
                <div className="absolute inset-0 bg-green-500/20 blur-[120px] rounded-full" />

                {/* TOP TOKEN (Fox) */}
                <motion.div
                    animate={{ y: [-12, 12, -12], rotateZ: [-3, 3, -3] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 w-44 h-44 
                    bg-gradient-to-br from-green-500/20 to-green-900/40 
                    backdrop-blur-md rounded-3xl border border-green-500/30 
                    flex items-center justify-center 
                    shadow-[0_0_40px_rgba(34,197,94,0.4)]"
                    style={{ transform: "perspective(1000px) rotateX(15deg) rotateY(-10deg)" }}
                >
                    <img
                        src="/rabbit.png"
                        alt="Rabbit"
                        className="w-28 h-28 object-contain"
                    />
                </motion.div>

                {/* BOTTOM LEFT TOKEN (Rabbit) */}
                <motion.div
                    animate={{ y: [10, -10, 10], rotateZ: [4, -4, 4] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-24 left-24 w-40 h-40 
                    bg-gradient-to-br from-green-400/20 to-green-900/40 
                    backdrop-blur-md rounded-3xl border border-green-500/30 
                    flex items-center justify-center 
                    shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                    style={{ transform: "perspective(1000px) rotateX(10deg) rotateY(15deg)" }}
                >
                    <img
                        src="/fox.png"
                        alt="Fox"
                        className="w-24 h-24 object-contain"
                    />
                </motion.div>

                {/* BOTTOM RIGHT TOKEN (Small Fox) */}
                <motion.div
                    animate={{ y: [-8, 8, -8], rotateZ: [-4, 4, -4] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-24 right-24 w-36 h-36 
                    bg-gradient-to-br from-green-600/20 to-green-900/40 
                    backdrop-blur-md rounded-3xl border border-green-500/30 
                    flex items-center justify-center 
                    shadow-[0_0_25px_rgba(34,197,94,0.25)]"
                    style={{ transform: "perspective(1000px) rotateX(20deg) rotateY(-20deg)" }}
                >
                    <img
                        src="/ghost.png"
                        alt="Ghost"
                        className="w-20 h-20 object-contain"
                    />
                </motion.div>

            </div>
        </div>
    )
}