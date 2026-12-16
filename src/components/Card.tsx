// Dark card with a glowing orange line along the top
import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export default function Card({ title, children }: Props) {
  return (
    <div className="card-gradient relative rounded-2xl p-4 lg:rounded-[20px] lg:p-5">
      <span className="absolute inset-x-6 top-0 h-[3px] bg-linear-to-r from-transparent via-accent to-transparent lg:inset-x-7" />
      <h3 className="text-[18px] font-bold text-accent lg:text-[20px]">
        {title}
      </h3>
      <p className="mt-2 text-[13px] text-cardtext">{children}</p>
    </div>
  );
}
