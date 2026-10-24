import RESUME from "@/constants/resume";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import { Timeline, TimelineContent, TimelineDate, TimelineHeader, TimelineIndicator, TimelineItem, TimelineSeparator, TimelineTitle } from "../reui/timeline";
import { Separator } from "../ui/separator";
import Quote from "../containers/Quote";
import ReactCountryFlag from "react-country-flag";

function EducationWidget() {

  return (
    <WidgetCard
      title="Education"
      expandable
      collapsedHeight={200}
    >
      <Timeline defaultValue={100} className="w-full max-w-md">
        {RESUME.education.map((item, index) => (
          <TimelineItem key={index} step={index + 1}>
            <TimelineHeader>
              <TimelineDate>{item.date}</TimelineDate>
              <TimelineTitle>{item.degree}</TimelineTitle>
            </TimelineHeader>
            <TimelineIndicator className="justify-center items-center" />
            <TimelineSeparator />
            <TimelineContent>
              <FlexBox justify="between">
                <FlexBox className="h-4">
                  <div>{item.institution}</div>
                  <Separator orientation="vertical" className="h-[75%] !self-center" />
                  <div>{item.location}</div>
                </FlexBox>
                <ReactCountryFlag countryCode={item.countryCode} svg className="!h-4 !w-4" />
              </FlexBox>
              <Quote>
                {item.description}
              </Quote>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </WidgetCard>
  )
}

export default EducationWidget;