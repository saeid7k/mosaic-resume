import RESUME from "@/constants/resume";
import ReactCountryFlag from "react-country-flag";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import { Timeline, TimelineContent, TimelineDate, TimelineHeader, TimelineIndicator, TimelineItem, TimelineSeparator, TimelineTitle } from "../reui/timeline";

function ExperienceWidget() {

  return (
    <WidgetCard
      title="Experience"
      expandable
      collapsedHeight={250}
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
              <FlexBox justify="between">
                <FlexBox className="h-4 min-h-max italic">
                  <div>{item.company}</div>
                  <div>|</div>
                  <div>{item.location}</div>
                </FlexBox>
                <ReactCountryFlag countryCode={item.countryCode} svg className="!h-4 !w-4" />
              </FlexBox>
              <div>
                {item.description}
              </div>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </WidgetCard>
  )
}

export default ExperienceWidget;