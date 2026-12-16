// Section title: last word in orange, a short orange line, then an italic short line
type Props = {
  first: string;
  last: string;
  line: string;
};

export default function SectionTitle({ first, last, line }: Props) {
  return (
    <div>
      <h2 className="text-[34px] leading-[1.1] font-bold lg:text-[62px]">
        {first} <span className="text-accent">{last}</span>
      </h2>
      <span className="mt-2 block h-[3px] w-[60px] bg-accent lg:w-[90px]" />
      <p className="mt-4 max-w-[600px] text-[17px] text-soft italic lg:text-[24px]">
        {line}
      </p>
    </div>
  );
}
