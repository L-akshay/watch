import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  titleJp?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  titleJp,
  align = "left",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow && (
        <span className="font-jp text-[12px] tracking-[0.3em] text-gin">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-[40px] font-light leading-[1.05] text-ai md:text-[56px] lg:text-[64px]">
        {title}
      </h2>
      {titleJp && (
        <span className="font-jp text-[18px] tracking-[0.2em] text-ai/60">
          {titleJp}
        </span>
      )}
    </div>
  );
}
