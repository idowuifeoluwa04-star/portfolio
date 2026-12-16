// Pill button: orange (primary) or outlined (secondary)
import type { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "primary" | "secondary";
  download?: boolean;
  className?: string;
  children: ReactNode;
};

export default function Button({
  href,
  variant = "primary",
  download,
  className = "",
  children,
}: Props) {
  const look =
    variant === "primary"
      ? "bg-accent text-[#111111] shadow-[0_0_24px_rgba(255,149,0,0.35)]"
      : "border-2 border-accent text-white";

  return (
    <a
      href={href}
      download={download}
      className={`flex h-11 items-center justify-center rounded-full text-[16px] font-semibold lg:h-[50px] lg:w-[198px] lg:text-[20px] ${look} ${className}`}
    >
      {children}
    </a>
  );
}
