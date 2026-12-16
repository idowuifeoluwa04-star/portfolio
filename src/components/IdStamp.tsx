// Your "ID" logo: orange outlined square with a soft glow, links to the top of the page
export default function IdStamp() {
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="flex h-[38px] w-[38px] items-center justify-center rounded-md border-2 border-accent text-[18px] leading-none font-bold text-white shadow-[0_0_14px_rgba(255,149,0,0.45)] lg:h-[52px] lg:w-[52px] lg:text-[22px]"
    >
      ID
    </a>
  );
}
