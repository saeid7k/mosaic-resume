import WidgetCard from "../containers/WidgetCard";
import { Timeline, TimelineContent, TimelineDate, TimelineHeader, TimelineIndicator, TimelineItem, TimelineSeparator, TimelineTitle } from "../reui/timeline";

function ExperienceWidget() {

  return (
    <WidgetCard
      title="Experience"
      // expandable
    >
      <Timeline defaultValue={100} className="w-full max-w-md">
        <TimelineItem step={1}>
          <TimelineHeader>
            <TimelineDate>March 2024 - Present</TimelineDate>
            <TimelineTitle>Work 1</TimelineTitle>
          </TimelineHeader>
          <TimelineIndicator className="justify-center items-center" />
          <TimelineSeparator />
          <TimelineContent>
            Description of work 1.
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    </WidgetCard>
  )
}

export default ExperienceWidget;