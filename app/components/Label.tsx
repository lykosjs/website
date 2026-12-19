import { ReactNode } from "react";

export default function Label({ children }: { children: ReactNode }) {
  return (
    <span className="group inline-flex items-center gap-2.5 text-[12px] font-medium tracking-[0.08em] text-[#a9cfff]">
      <span className="relative flex h-4.5 w-4.5 items-center justify-center">
        <span className="absolute left-0 top-0 h-1.75 w-1.75 border-l border-t border-[#8cc8ff]/70" />
        <span className="absolute bottom-0 right-0 h-1.75 w-1.75 border-b border-r border-[#8cc8ff]/70" />
        <span className="size-1 rounded-full bg-[#8cc8ff]" />
      </span>

      <span className="uppercase">{children}</span>

      <span className="h-px w-7 bg-linear-to-r from-[#8cc8ff]/50 to-transparent transition-all duration-500 group-hover:w-12" />
    </span>
  );
}
