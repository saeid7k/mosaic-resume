import { cn } from "cn";
import Image, { type StaticImageData } from "next/image";

const colorClasses = {
  red: "text-red-600 bg-red-100",
  orange: "text-orange-600 bg-orange-100",
  yellow: "text-yellow-600 bg-yellow-100",
  cyan: "text-cyan-600 bg-cyan-100",
  blue: "text-blue-600 bg-blue-100",
  green: "text-green-600 bg-green-100",
  purple: "text-purple-600 bg-purple-100",
  violet: "text-violet-600 dark:text-violet-300 bg-violet-500/10",
  slate: "text-slate-600 dark:text-slate-300 bg-slate-500/10",
  stone: "text-stone-600 dark:text-stone-300 bg-stone-500/10",
  light: "text-stone-600 dark:text-stone-300 bg-stone-500/5"
} as const;

const sizeClasses = {
  xs: "text-xs px-1 py-0.5",
  sm: "text-sm px-2 py-1",
  md: "text-base px-2 py-1",
  lg: "text-lg px-3 py-1.5",
  xl: "text-xl px-4 py-2",
} as const;

const borderRadiusClasses = {
  none: "rounded-none",
  xs: "rounded-xs",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
} as const;

const borderClasses = (border: Props["border"]) => {
  if (!border) {
    return "border-none"
  }
  if (typeof border == 'string'){
    switch (border) {
      case "1": return 'border-1'
      case "2": return 'border-2'
      default: return 'border-1'
    }
  } else {
    return 'border-1'
  }
}

const iconSize = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28
}

type Props = {
  title?: string;
  icon?: StaticImageData | string;
  iconDark?: StaticImageData | string;
  color?: keyof typeof colorClasses;
  size?: keyof typeof sizeClasses;
  pill?: boolean;
  borderRadius?: keyof typeof borderRadiusClasses;
  border?: boolean | "1" | "2";
};

function Chips({
  title,
  icon,
  iconDark,
  color = "slate",
  size = "md",
  pill = true,
  borderRadius = "md",
  border = false
}: Props) {

  return (
    <div
      className={cn(
        "flex items-center gap-1",
        colorClasses[color],
        sizeClasses[size],
        pill ? "rounded-full" : borderRadius ? borderRadiusClasses[borderRadius] : "",
        borderClasses(border)
      )}
    >
      {icon && (
        <Image
          src={icon}
          alt={title ?? ""}
          width={iconSize[size]}
          height={iconSize[size]}
          className={iconDark ? "dark:hidden" : undefined}
        />
      )}
      {iconDark && (
        <Image
          src={iconDark}
          alt={title ?? ""}
          width={iconSize[size]}
          height={iconSize[size]}
          className="hidden dark:block"
        />
      )}
      <span>{title}</span>
    </div>
  );
}

export default Chips;