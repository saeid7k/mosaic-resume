import colors from "@/theme/colors";
import { Badge } from "../ui/badge";

export type StatusBadgeProps = {
  status: 'open' | 'busy' | 'offline';
}

function StatusBadge({ status }: StatusBadgeProps) {

  const colorClasses = {
    open: "bg-green-500/10",
    busy: "bg-yellow-500/10",
    offline: "bg-gray-500/10"
  };

  const color = {
    open: "green",
    busy: "yellow",
    offline: "gray"
  } as const;

  return (
    <Badge
      variant="secondary"
      className={colorClasses[status]}
    >
      <span className="relative flex size-2">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
          style={{ backgroundColor: colors[color[status]][400] }}
        ></span>
        <span
          className="relative inline-flex size-2 rounded-full"
          style={{ backgroundColor: colors[color[status]][500] }}
        >
        </span>
      </span>
      <span className="font-normal">
        {status}
      </span>
    </Badge>
  );
}

export default StatusBadge;