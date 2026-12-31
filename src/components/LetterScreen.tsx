import Image from "next/image";
import { Be_Vietnam_Pro } from "next/font/google";
import type { ReactNode } from "react";

const body = Be_Vietnam_Pro({ weight: ["400", "600"], subsets: ["latin", "vietnamese"] });

export function LetterScreen({
  background,
  children,
}: {
  background: "sun" | "arc";
  children: ReactNode;
}) {
  return (
    <div className={`${body.className} relative isolate flex min-w-0 flex-1 items-center justify-center px-6 py-8 text-base leading-7 text-white sm:text-xl`}>
      <Image src={`/year-end/${background}.png`} alt="" fill sizes="100vw" loading="eager" className="-z-10 object-cover" />
      <div className="w-full max-w-[480px]">{children}</div>
    </div>
  );
}

export function Brand() {
  return <Image src="/year-end/login.svg" alt="Digital Channels" width={268} height={56} loading="eager" />;
}

export function AdminScreen({ children, show = false }: { children: ReactNode; show?: boolean }) {
  return (
    <div className={`${body.className} relative isolate min-h-dvh bg-[#b8430d] text-white`}>
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <Image
          src={show ? "/year-end/arc.png" : "/year-end/sun.png"}
          alt="" fill sizes="100vw" loading="eager"
          className={show ? "object-cover motion-safe:animate-[pan_18s_ease-in-out_infinite_alternate]" : "object-cover"}
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#351105]/35 via-[#361003]/50 to-[#2c0c03]/70" />
      </div>
      {children}
    </div>
  );
}
