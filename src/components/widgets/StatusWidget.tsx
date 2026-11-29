import { cn } from "cn";
import { Calendar } from "lucide-react";
import WidgetCard from "../containers/WidgetCard";
import StatusBadge, { StatusBadgeProps } from "../customUi/StatusBadge";
import { buttonVariants } from "../ui/button";
import RESUME from "@/constants/resume";
import BIO from "@/constants/bio";

function StatusWidget() {
  return (
    <WidgetCard
      title="Status"
      action={<StatusBadge status={RESUME.status.mode as StatusBadgeProps['status']} />}
    >
      <div className="flex flex-col gap-2 h-full justify-between">
        <div className="text-muted-foreground">
          {RESUME.status.message}
        </div>
        <a
          className={cn(
            buttonVariants({ variant: "secondary", size: "sm" }),
            'min-h-max py-2'
          )}
          href={BIO.appointment_url}
          target="_blank"
        >
          <Calendar />
          <span className="whitespace-normal">Book Appointment</span>
        </a>
      </div>
    </WidgetCard>
  );
}

export default StatusWidget;