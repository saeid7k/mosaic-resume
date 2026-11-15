import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  size: "sm" | "md" | "lg" | "xl" | "2xl";
  show?: "above" | "below";
};

const displayClasses = {
  sm: { above: "hidden sm:block", below: "sm:hidden" },
  md: { above: "hidden md:block", below: "md:hidden" },
  lg: { above: "hidden lg:block", below: "lg:hidden" },
  xl: { above: "hidden xl:block", below: "xl:hidden" },
  "2xl": { above: "hidden 2xl:block", below: "2xl:hidden" },
} as const;

function ShowResponsive({ children, size, show = "above" }: Props) {
  return <div className={displayClasses[size][show]}>{children}</div>;
}

export default ShowResponsive;