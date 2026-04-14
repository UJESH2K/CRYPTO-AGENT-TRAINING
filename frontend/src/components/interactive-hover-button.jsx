import { ArrowRight } from "lucide-react"

export function InteractiveHoverButton({
  children,
  className,
  ...props
}) {
  return (
    <button
      className={`group relative w-auto cursor-pointer overflow-hidden rounded-full border border-green-500/50 bg-black/40 p-2 px-6 text-center font-semibold text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all hover:border-green-400 hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] ${className || ""}`}
      {...props}>
      <div className="flex items-center gap-2">
        <div
          className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(34,197,94,0.8)] transition-all duration-300 group-hover:scale-[100.8]"></div>
        <span
          className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div
        className="absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-black opacity-0 transition-all duration-300 group-hover:-translate-x-5 group-hover:opacity-100">
        <span>{children}</span>
        <ArrowRight />
      </div>
    </button>
  );
}
