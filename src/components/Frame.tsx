// Orange corner frame for Hero and Contact: orange strips and triangles around a dark panel
import type { ReactNode } from "react";

type Props = {
  id?: string;
  grow?: boolean; // true = the panel grows with its content (used by Contact)
  children: ReactNode;
};

export default function Frame({ id, grow = false, children }: Props) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden bg-frame ${
        grow
          ? "pt-3 pr-[14px] pb-[14px] pl-[14px] lg:px-[50px] lg:pt-[30px] lg:pb-7"
          : "min-h-screen"
      }`}
    >
      {/* orange strip down the left side */}
      <div className="absolute inset-y-0 left-0 w-[14px] bg-accent lg:w-[50px]" />

      {/* orange tab at the top left */}
      <div className="absolute top-0 left-0 h-3 w-[106px] bg-accent [clip-path:polygon(0_0,100%_0,94%_100%,0_100%)] lg:h-[30px] lg:w-[208px]" />

      {/* orange tab at the bottom left */}
      <div className="absolute bottom-0 left-0 h-[14px] w-[210px] bg-accent [clip-path:polygon(0_0,97.7%_0,100%_100%,0_100%)] lg:h-7 lg:w-[430px]" />

      {/* orange triangles in the top right and bottom right corners */}
      <div className="absolute top-0 right-0 h-3 w-[14px] bg-accent [clip-path:polygon(0_0,100%_0,100%_100%)] lg:h-[30px] lg:w-[30px]" />
      <div className="absolute right-0 bottom-0 h-[14px] w-[14px] bg-accent [clip-path:polygon(100%_0,100%_100%,0_100%)] lg:h-[30px] lg:w-[30px]" />

      {/* the dark panel inside the frame, the page content goes in here */}
      <div
        className={
          grow
            ? "relative flex min-h-[calc(100vh-26px)] flex-col overflow-hidden bg-panel lg:min-h-[calc(100vh-58px)]"
            : "absolute top-3 right-[14px] bottom-[14px] left-[14px] overflow-hidden bg-panel lg:top-[30px] lg:right-[50px] lg:bottom-7 lg:left-[50px]"
        }
      >
        {children}
      </div>
    </section>
  );
}
