import { cn } from "cn";

type Props = {
  direction?: "row" | "col" | "row-reverse" | "col-reverse";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  align?: "start" | "center" | "end" | "stretch" | "baseline" | null;
  gap?: number; 
  className?: string;
  children: React.ReactNode;
}

function FlexBox({
  direction = "row",
  justify = "start",
  align = null,
  gap = 1,
  children,
  className,
}: Props) {

  const alignClass = align ? `items-${align}` : (direction === "col" ? "items-start" : "items-center"); 

  return (
    <div className={cn(
      "flex",
      `flex-${direction}`, `justify-${justify}`, alignClass, `gap-${gap}`, `gap-${gap}`, className
    )}>
      {children}
    </div>
  )
}

export default FlexBox;