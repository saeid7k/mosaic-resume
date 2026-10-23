import RESUME from "@/constants/resume";
import WidgetCard from "../containers/WidgetCard";
import { Timeline, TimelineContent, TimelineDate, TimelineHeader, TimelineIndicator, TimelineItem, TimelineSeparator, TimelineTitle } from "../reui/timeline";

function ExperienceWidget() {

  return (
    <WidgetCard
      title="Experience"
      expandable
      collapsedHeight={200}
    >
      <Timeline defaultValue={100} className="w-full max-w-md">
        {RESUME.experience.map((item, index) => (
          <TimelineItem key={index} step={index + 1}>
            <TimelineHeader>
              <TimelineDate>{item.date}</TimelineDate>
              <TimelineTitle>{item.title}</TimelineTitle>
            </TimelineHeader>
            <TimelineIndicator className="justify-center items-center" />
            <TimelineSeparator />
            <TimelineContent>
              {item.description}
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </WidgetCard>
  )
}

export default ExperienceWidget;