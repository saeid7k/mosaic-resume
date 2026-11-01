import { cn } from "@/lib/utils";

type Props = {
  direction?: "row" | "col" | "row-reverse" | "col-reverse";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | "stretch";
  align?: "start" | "center" | "end" | "stretch" | "baseline" | null;
  wrap?: "nowrap" | "wrap" | "wrap-reverse"; 
  gap?: keyof typeof gapClasses; 
  className?: string;
  children?: React.ReactNode;
}

const directionClasses = {
  row: "flex-row",
  col: "flex-col",
  "row-reverse": "flex-row-reverse",
  "col-reverse": "flex-col-reverse",
} as const;

const justifyClasses = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
  stretch: "justify-stretch",
} as const;

const alignClasses = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const;

const gapClasses: Record<number, string> = {
  0: "gap-0", 1: "gap-1", 2: "gap-2", 3: "gap-3", 4: "gap-4", 5: "gap-5",
  6: "gap-6", 8: "gap-8", 10: "gap-10", 12: "gap-12", 16: "gap-16",
};

const wrapClasses = {
  nowrap: "flex-nowrap",
  wrap: "flex-wrap",
  "wrap-reverse": "flex-wrap-reverse",
} as const;

function FlexBox({
  direction = "row",
  justify = "start",
  align = null,
  wrap = "wrap",
  gap = 1,
  children,
  className,
}: Props) {

  const alignClass = align ? alignClasses[align] : (direction === "col" ? "items-start" : "items-center");

  return (
    <div className={cn(
      "flex",
      directionClasses[direction], justifyClasses[justify], alignClass, wrapClasses[wrap], gapClasses[gap], className
    )}>
      {children}
    </div>
  )
}

export default FlexBox;